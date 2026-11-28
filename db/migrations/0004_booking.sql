-- Phase 2 booking. Geography stays nationwide. A postal coverage can accept a
-- booking without claiming that a contractor is available. Oregon is still
-- seed data, not a schema special case.

ALTER TABLE market_coverages
  ADD COLUMN accepts_bookings boolean NOT NULL DEFAULT false;

INSERT INTO market_coverages (market_id, coverage_kind, postal_code_id, accepts_bookings)
SELECT market.id, 'postal_code', postal.id, true
FROM markets AS market
JOIN postal_codes AS postal
  ON postal.country_code = market.country_code
 AND postal.code = '97128'
WHERE market.slug = 'us-or';

CREATE TABLE properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_user_id uuid NOT NULL REFERENCES users (id),
  line1 text NOT NULL CHECK (char_length(btrim(line1)) BETWEEN 4 AND 120),
  city text NOT NULL CHECK (char_length(btrim(city)) BETWEEN 2 AND 80),
  state_code text NOT NULL CHECK (state_code ~ '^[A-Z]{2}$'),
  postal_code text NOT NULL CHECK (postal_code ~ '^[0-9]{5}$'),
  country_code text NOT NULL DEFAULT 'US' REFERENCES countries (code),
  latitude double precision,
  longitude double precision,
  market_id uuid REFERENCES markets (id),
  eligibility text NOT NULL CHECK (
    eligibility IN ('eligible', 'unsupported', 'out_of_market')
  ),
  property_use text NOT NULL CHECK (property_use IN ('residential', 'commercial')),
  declared_stories integer CHECK (declared_stories IS NULL OR declared_stories BETWEEN 1 AND 20),
  exterior_access boolean NOT NULL,
  unusual_height boolean NOT NULL DEFAULT false,
  guards_block_service boolean NOT NULL DEFAULT false,
  safety_blocks_service boolean NOT NULL DEFAULT false,
  access_notes text,
  gate_notes text,
  pets text,
  gutter_guards text,
  unusual_features text,
  detached_structures text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX properties_customer_idx ON properties (customer_user_id, created_at DESC);

CREATE TRIGGER properties_touch BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();

DO $$
DECLARE
  constraint_name text;
BEGIN
  SELECT con.conname INTO constraint_name
  FROM pg_constraint AS con
  JOIN pg_class AS rel ON rel.oid = con.conrelid
  WHERE rel.relname = 'bookings'
    AND con.contype = 'c'
    AND pg_get_constraintdef(con.oid) ILIKE '%status%';
  IF constraint_name IS NULL THEN
    RAISE EXCEPTION 'bookings status constraint was not found';
  END IF;
  EXECUTE format('ALTER TABLE bookings DROP CONSTRAINT %I', constraint_name);
END
$$;

ALTER TABLE bookings
  ADD CONSTRAINT bookings_status_check CHECK (
    status IN (
      'draft',
      'payment_pending',
      'payment_failed',
      'confirmed',
      'matching',
      'assigned',
      'scheduled',
      'in_fulfillment',
      'recovery_required',
      'reschedule_pending',
      'completed',
      'canceled',
      'closed'
    )
  );

ALTER TABLE bookings
  ADD COLUMN confirmation_code text UNIQUE,
  ADD COLUMN service_product_id uuid REFERENCES service_products (id),
  ADD COLUMN price_version_id uuid REFERENCES service_price_versions (id),
  ADD COLUMN property_id uuid REFERENCES properties (id),
  ADD COLUMN amount_cents integer CHECK (amount_cents IS NULL OR amount_cents >= 0),
  ADD COLUMN tax_cents integer NOT NULL DEFAULT 0 CHECK (tax_cents = 0),
  ADD COLUMN discount_cents integer NOT NULL DEFAULT 0 CHECK (discount_cents = 0),
  ADD COLUMN total_cents integer CHECK (total_cents IS NULL OR total_cents >= 0),
  ADD COLUMN schedule_preference text CHECK (
    schedule_preference IS NULL OR schedule_preference IN ('earliest', 'flexible', 'scheduled')
  ),
  ADD COLUMN requested_date date,
  ADD COLUMN requested_window text CHECK (
    requested_window IS NULL OR requested_window IN ('morning', 'afternoon')
  ),
  ADD COLUMN window_starts_at timestamptz,
  ADD COLUMN window_ends_at timestamptz,
  ADD COLUMN idempotency_key text UNIQUE,
  ADD COLUMN customer_name text,
  ADD COLUMN customer_phone text,
  ADD COLUMN stories_uncertain boolean NOT NULL DEFAULT false,
  ADD CONSTRAINT bookings_total_check CHECK (
    total_cents IS NULL
    OR (
      amount_cents IS NOT NULL
      AND total_cents = amount_cents + tax_cents - discount_cents
    )
  );

CREATE INDEX bookings_customer_idx ON bookings (customer_user_id, created_at DESC);

CREATE TABLE customer_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings (id),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  currency_code text NOT NULL DEFAULT 'USD' CHECK (currency_code = 'USD'),
  status text NOT NULL CHECK (status IN ('authorized', 'succeeded', 'failed')),
  provider_key text NOT NULL CHECK (provider_key = 'sandbox'),
  provider_reference text NOT NULL CHECK (char_length(provider_reference) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX jobs_one_dispatch_per_booking
  ON jobs (booking_id)
  WHERE status <> 'canceled';

CREATE UNIQUE INDEX customer_payments_one_accepted
  ON customer_payments (booking_id)
  WHERE status IN ('authorized', 'succeeded');

CREATE TABLE service_area_waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL CHECK (position('@' in email) > 1),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 80),
  phone text,
  line1 text NOT NULL,
  city text NOT NULL,
  state_code text NOT NULL,
  postal_code text NOT NULL,
  country_code text NOT NULL DEFAULT 'US',
  reason text NOT NULL CHECK (reason = 'out_of_market'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX service_area_waitlist_email_idx ON service_area_waitlist (email, created_at DESC);

-- A marketplace job cannot exist unless the booking was paid, the property is
-- in scope, and the postal coverage actually accepts bookings.
CREATE FUNCTION app.enforce_job_dispatch()
RETURNS trigger
LANGUAGE plpgsql
AS $func$
DECLARE
  booking_row bookings%ROWTYPE;
  property_row properties%ROWTYPE;
  price_cents integer;
  expected_stories text;
  product_license boolean;
  product_status text;
  licensed_on boolean;
BEGIN
  SELECT * INTO booking_row FROM bookings WHERE id = NEW.booking_id;
  IF booking_row.id IS NULL THEN
    RAISE EXCEPTION 'job is missing its booking';
  END IF;
  IF booking_row.status NOT IN ('matching', 'confirmed') THEN
    RAISE EXCEPTION 'job requires a paid booking';
  END IF;
  IF booking_row.property_id IS NULL THEN
    RAISE EXCEPTION 'job requires a property';
  END IF;

  SELECT * INTO property_row FROM properties WHERE id = booking_row.property_id;
  IF property_row.eligibility IS DISTINCT FROM 'eligible'
     OR property_row.property_use IS DISTINCT FROM 'residential'
     OR property_row.exterior_access IS NOT TRUE
     OR property_row.unusual_height
     OR property_row.guards_block_service
     OR property_row.safety_blocks_service
     OR (property_row.declared_stories IS NOT NULL AND property_row.declared_stories > 2)
  THEN
    RAISE EXCEPTION 'unsupported property cannot enter dispatch';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM postal_codes AS postal
    JOIN cities AS city ON city.id = postal.city_id
    JOIN counties AS county ON county.id = city.county_id
    JOIN market_coverages AS coverage
      ON coverage.postal_code_id = postal.id
     AND coverage.accepts_bookings
    WHERE postal.country_code = property_row.country_code
      AND postal.code = property_row.postal_code
      AND lower(btrim(city.name)) = lower(btrim(property_row.city))
      AND county.state_code = property_row.state_code
  ) THEN
    RAISE EXCEPTION 'out of market address cannot enter dispatch';
  END IF;

  SELECT price.amount_cents,
         product.requires_trade_license,
         product.status,
         (
           SELECT rules.rules->>'stories'
           FROM service_eligibility_rule_versions AS rules
           WHERE rules.service_product_id = product.id
             AND rules.effective_to IS NULL
           ORDER BY rules.version DESC
           LIMIT 1
         )
    INTO price_cents, product_license, product_status, expected_stories
  FROM service_price_versions AS price
  JOIN service_products AS product ON product.id = price.service_product_id
  WHERE price.id = NEW.price_version_id
    AND price.service_product_id = NEW.service_product_id
    AND price.effective_to IS NULL;

  IF price_cents IS NULL OR product_status IS DISTINCT FROM 'active' THEN
    RAISE EXCEPTION 'job price is not an active catalog price';
  END IF;
  IF price_cents IS DISTINCT FROM booking_row.amount_cents
     OR booking_row.total_cents IS DISTINCT FROM price_cents
  THEN
    RAISE EXCEPTION 'job price does not match the booking';
  END IF;
  IF NEW.requires_trade_license IS DISTINCT FROM product_license THEN
    RAISE EXCEPTION 'job license flag does not match the service';
  END IF;

  SELECT value_boolean INTO licensed_on
  FROM platform_settings
  WHERE key = 'licensed_contracting_enabled';
  IF product_license AND licensed_on IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'licensed contracting is off';
  END IF;

  IF property_row.declared_stories IS NOT NULL
     AND (expected_stories IS NULL OR expected_stories IS DISTINCT FROM property_row.declared_stories::text)
  THEN
    RAISE EXCEPTION 'service does not match the declared stories';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM customer_payments
    WHERE booking_id = NEW.booking_id
      AND status IN ('authorized', 'succeeded')
      AND amount_cents = booking_row.total_cents
      AND provider_key = 'sandbox'
  ) THEN
    RAISE EXCEPTION 'a job requires a successful payment';
  END IF;

  RETURN NEW;
END;
$func$;

CREATE TRIGGER jobs_enforce_dispatch
  BEFORE INSERT ON jobs
  FOR EACH ROW EXECUTE FUNCTION app.enforce_job_dispatch();

CREATE FUNCTION app.proposed_fulfillment_window_minutes()
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT rule.value_integer
  FROM business_rules AS rule
  JOIN business_rule_versions AS version ON version.id = rule.rule_version_id
  WHERE rule.rule_key = 'standard_fulfillment_window_minutes'
  ORDER BY version.version DESC
  LIMIT 1
$$;

REVOKE ALL ON FUNCTION app.proposed_fulfillment_window_minutes() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app.proposed_fulfillment_window_minutes() TO app_user;

GRANT SELECT ON properties, bookings, booking_status_events, jobs, customer_payments, service_area_waitlist TO app_user;

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_area_waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY properties_select ON properties
  FOR SELECT
  USING (customer_user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY bookings_select ON bookings
  FOR SELECT
  USING (customer_user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY booking_events_select ON booking_status_events
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM bookings
      WHERE bookings.id = booking_status_events.booking_id
        AND bookings.customer_user_id = app.current_user_id()
    )
  );

CREATE POLICY jobs_select ON jobs
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM bookings
      WHERE bookings.id = jobs.booking_id
        AND bookings.customer_user_id = app.current_user_id()
    )
  );

CREATE POLICY payments_select ON customer_payments
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM bookings
      WHERE bookings.id = customer_payments.booking_id
        AND bookings.customer_user_id = app.current_user_id()
    )
  );

CREATE POLICY waitlist_select ON service_area_waitlist
  FOR SELECT
  USING (
    app.is_super_admin()
    OR email = (SELECT email FROM users WHERE id = app.current_user_id())
  );

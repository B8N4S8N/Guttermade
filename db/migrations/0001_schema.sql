-- Phase 1 foundation schema.
-- Money is integer cents. Shares and commissions are basis points (5000 = 50%).
-- Oregon is seed data in a later migration, not a special case in this schema.
-- The active catalog is data. Nothing here permanently caps the product count at two.
-- Booking, assignment, and ledger tables are anchors for later phases. They do not
-- implement those workflows.

CREATE SCHEMA IF NOT EXISTS app;

CREATE ROLE app_user NOLOGIN NOINHERIT NOSUPERUSER NOBYPASSRLS;
CREATE ROLE app_server NOLOGIN NOINHERIT NOSUPERUSER NOBYPASSRLS;
GRANT app_user TO app_server;
GRANT USAGE ON SCHEMA public TO app_user;
GRANT USAGE ON SCHEMA app TO app_user;
GRANT USAGE ON SCHEMA public TO app_server;
GRANT USAGE ON SCHEMA app TO app_server;

CREATE FUNCTION app.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Local auth sets app.user_id for the transaction. A Supabase replacement should
-- change this function to return auth.uid() and leave the policies in place.
CREATE FUNCTION app.current_user_id()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT CASE
    WHEN coalesce(current_setting('app.user_id', true), '') = '' THEN NULL
    ELSE current_setting('app.user_id', true)::uuid
  END
$$;

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text,
  auth_provider text NOT NULL DEFAULT 'local_dev' CHECK (auth_provider IN ('local_dev', 'supabase')),
  display_name text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (email = lower(email))
);

CREATE TABLE user_profiles (
  user_id uuid PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  phone text,
  locale text NOT NULL DEFAULT 'en-US',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE user_roles (
  user_id uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  role_id uuid NOT NULL REFERENCES roles (id),
  granted_at timestamptz NOT NULL DEFAULT now(),
  granted_by uuid REFERENCES users (id),
  PRIMARY KEY (user_id, role_id)
);

CREATE FUNCTION app.has_role(target_slug text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, app
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles AS user_role
    JOIN public.roles AS role ON role.id = user_role.role_id
    WHERE user_role.user_id = app.current_user_id()
      AND role.slug = target_slug
  )
$$;

CREATE FUNCTION app.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, app
AS $$
  SELECT app.has_role('super_administrator')
$$;

CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  owner_user_id uuid NOT NULL REFERENCES users (id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE organization_members (
  organization_id uuid NOT NULL REFERENCES organizations (id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  member_role text NOT NULL CHECK (member_role IN ('owner', 'crew')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (organization_id, user_id)
);

CREATE TABLE authentication_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users (id),
  event_type text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX authentication_events_user_id_idx ON authentication_events (user_id, created_at);

CREATE TABLE sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE contractor_profiles (
  user_id uuid PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  approval_status text NOT NULL DEFAULT 'pending' CHECK (
    approval_status IN ('pending', 'approved', 'rejected', 'suspended')
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- License number and verification status for a future licensed-company path.
-- Storing a license does not enable license-required jobs.
CREATE TABLE trade_licenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations (id) ON DELETE CASCADE,
  license_authority text NOT NULL,
  license_number text NOT NULL,
  verification_status text NOT NULL DEFAULT 'unsubmitted' CHECK (
    verification_status IN (
      'unsubmitted',
      'submitted',
      'pending_review',
      'verified',
      'rejected',
      'expired'
    )
  ),
  submitted_at timestamptz,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (organization_id, license_authority, license_number)
);

CREATE TABLE service_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  summary text NOT NULL,
  requires_trade_license boolean NOT NULL DEFAULT false,
  status text NOT NULL CHECK (status IN ('active', 'inactive', 'retired')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE service_products IS
  'Catalog rows are configuration. Launch seed activates two gutter services. Later services can be inserted inactive without a schema change.';

CREATE TABLE service_eligibility_rule_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_product_id uuid NOT NULL REFERENCES service_products (id),
  version integer NOT NULL CHECK (version > 0),
  rules jsonb NOT NULL,
  approval_status text NOT NULL CHECK (
    approval_status IN ('definitive', 'launch_configuration', 'proposed_default')
  ),
  effective_from timestamptz NOT NULL,
  effective_to timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (service_product_id, version)
);

CREATE TABLE service_price_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_product_id uuid NOT NULL REFERENCES service_products (id),
  version integer NOT NULL CHECK (version > 0),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  currency_code text NOT NULL DEFAULT 'USD' CHECK (currency_code = 'USD'),
  approval_status text NOT NULL CHECK (
    approval_status IN ('definitive', 'launch_configuration', 'proposed_default')
  ),
  effective_from timestamptz NOT NULL,
  effective_to timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (service_product_id, version)
);

CREATE TABLE membership_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE membership_plan_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES membership_plans (id),
  version integer NOT NULL CHECK (version > 0),
  effective_from timestamptz NOT NULL,
  effective_to timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (plan_id, version)
);

CREATE TABLE membership_entitlements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_version_id uuid NOT NULL REFERENCES membership_plan_versions (id),
  entitlement_key text NOT NULL,
  value_cents integer CHECK (value_cents IS NULL OR value_cents >= 0),
  value_integer integer,
  value_boolean boolean,
  value_text text,
  unit text NOT NULL,
  approval_status text NOT NULL CHECK (
    approval_status IN ('definitive', 'launch_configuration', 'proposed_default')
  ),
  description text NOT NULL,
  UNIQUE (plan_version_id, entitlement_key),
  CHECK (num_nonnulls(value_cents, value_integer, value_boolean, value_text) = 1)
);

CREATE TABLE business_rule_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version integer NOT NULL UNIQUE CHECK (version > 0),
  label text NOT NULL,
  effective_from timestamptz NOT NULL,
  created_by uuid REFERENCES users (id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE business_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_version_id uuid NOT NULL REFERENCES business_rule_versions (id),
  rule_key text NOT NULL,
  value_cents integer CHECK (value_cents IS NULL OR value_cents >= 0),
  value_integer integer CHECK (value_integer IS NULL OR value_integer >= 0),
  value_boolean boolean,
  value_text text,
  unit text NOT NULL,
  approval_status text NOT NULL CHECK (
    approval_status IN ('definitive', 'launch_configuration', 'proposed_default')
  ),
  description text NOT NULL,
  UNIQUE (rule_version_id, rule_key),
  CHECK (num_nonnulls(value_cents, value_integer, value_boolean, value_text) = 1)
);

CREATE TABLE countries (
  code text PRIMARY KEY CHECK (code ~ '^[A-Z]{2}$'),
  name text NOT NULL
);

CREATE TABLE states (
  country_code text NOT NULL REFERENCES countries (code),
  code text NOT NULL,
  name text NOT NULL,
  PRIMARY KEY (country_code, code)
);

CREATE TABLE counties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code text NOT NULL,
  state_code text NOT NULL,
  name text NOT NULL,
  fips text,
  FOREIGN KEY (country_code, state_code) REFERENCES states (country_code, code),
  UNIQUE (country_code, state_code, name)
);

CREATE TABLE cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  county_id uuid NOT NULL REFERENCES counties (id),
  name text NOT NULL,
  UNIQUE (county_id, name)
);

CREATE TABLE postal_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code text NOT NULL REFERENCES countries (code),
  code text NOT NULL,
  city_id uuid REFERENCES cities (id),
  UNIQUE (country_code, code, city_id)
);

CREATE TABLE markets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code text NOT NULL REFERENCES countries (code),
  state_code text,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  status text NOT NULL CHECK (
    status IN (
      'planned',
      'waitlist',
      'recruitment',
      'limited_launch',
      'active',
      'paused'
    )
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (country_code, state_code) REFERENCES states (country_code, code)
);

CREATE TABLE market_coverages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  market_id uuid NOT NULL REFERENCES markets (id),
  coverage_kind text NOT NULL CHECK (
    coverage_kind IN ('state', 'county', 'city', 'postal_code')
  ),
  state_code text,
  county_id uuid REFERENCES counties (id),
  city_id uuid REFERENCES cities (id),
  postal_code_id uuid REFERENCES postal_codes (id),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    (coverage_kind = 'state' AND state_code IS NOT NULL)
    OR (coverage_kind = 'county' AND county_id IS NOT NULL)
    OR (coverage_kind = 'city' AND city_id IS NOT NULL)
    OR (coverage_kind = 'postal_code' AND postal_code_id IS NOT NULL)
  )
);

-- GeoJSON polygons in SRID 4326. A later migration can add a PostGIS geography
-- column generated from this document without redesigning the hierarchy.
CREATE TABLE geographic_boundaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (
    kind IN ('country', 'state', 'county', 'city', 'market', 'service_area')
  ),
  country_code text REFERENCES countries (code),
  state_code text,
  county_id uuid REFERENCES counties (id),
  city_id uuid REFERENCES cities (id),
  market_id uuid REFERENCES markets (id),
  geojson jsonb NOT NULL,
  srid integer NOT NULL DEFAULT 4326 CHECK (srid = 4326),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (geojson->>'type' IN ('Polygon', 'MultiPolygon')),
  CHECK (jsonb_typeof(geojson->'coordinates') = 'array'),
  CHECK (
    (kind = 'market' AND market_id IS NOT NULL)
    OR (kind = 'city' AND city_id IS NOT NULL)
    OR (kind = 'state' AND state_code IS NOT NULL AND country_code IS NOT NULL)
    OR (kind = 'county' AND county_id IS NOT NULL)
    OR (kind = 'country' AND country_code IS NOT NULL)
    OR (kind = 'service_area' AND market_id IS NOT NULL)
  )
);

CREATE TABLE platform_settings (
  key text PRIMARY KEY,
  value_boolean boolean,
  value_text text,
  description text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(value_boolean, value_text) = 1)
);

CREATE TABLE bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_user_id uuid NOT NULL REFERENCES users (id),
  market_id uuid REFERENCES markets (id),
  status text NOT NULL DEFAULT 'draft' CHECK (
    status IN (
      'draft',
      'payment_pending',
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
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE booking_status_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings (id),
  previous_status text,
  new_status text NOT NULL,
  actor_user_id uuid REFERENCES users (id),
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings (id),
  service_product_id uuid NOT NULL REFERENCES service_products (id),
  price_version_id uuid NOT NULL REFERENCES service_price_versions (id),
  requires_trade_license boolean NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'available', 'assigned', 'completed', 'canceled')
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE job_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES jobs (id),
  contractor_user_id uuid NOT NULL REFERENCES users (id),
  status text NOT NULL CHECK (
    status IN (
      'available',
      'claimed',
      'scheduling_confirmation_pending',
      'scheduled',
      'reconfirmation_required',
      'en_route',
      'arrived',
      'in_progress',
      'completion_submitted',
      'completed',
      'released',
      'revoked',
      'overdue',
      'exception_review'
    )
  ),
  active_assignment boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    (
      active_assignment = true
      AND status IN (
        'claimed',
        'scheduling_confirmation_pending',
        'scheduled',
        'reconfirmation_required',
        'en_route',
        'arrived',
        'in_progress',
        'completion_submitted',
        'overdue',
        'exception_review'
      )
    )
    OR (
      active_assignment = false
      AND status IN ('available', 'released', 'revoked', 'completed')
    )
  )
);

CREATE UNIQUE INDEX job_assignments_one_active
  ON job_assignments (job_id)
  WHERE active_assignment;

-- Integration boundary only. provider_key cannot be stored until a later
-- migration removes that restriction. Status cannot pretend a policy exists.
CREATE TABLE job_insurance_bindings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL UNIQUE REFERENCES jobs (id),
  status text NOT NULL CHECK (status = 'not_configured'),
  provider_key text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (provider_key IS NULL)
);

CREATE TABLE ledger_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_key text NOT NULL UNIQUE,
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  direction text NOT NULL CHECK (direction IN ('debit', 'credit')),
  currency_code text NOT NULL DEFAULT 'USD' CHECK (currency_code = 'USD'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id uuid REFERENCES users (id),
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER users_touch BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER user_profiles_touch BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER organizations_touch BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER contractor_profiles_touch BEFORE UPDATE ON contractor_profiles
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER trade_licenses_touch BEFORE UPDATE ON trade_licenses
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER service_products_touch BEFORE UPDATE ON service_products
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER markets_touch BEFORE UPDATE ON markets
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER platform_settings_touch BEFORE UPDATE ON platform_settings
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER bookings_touch BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();
CREATE TRIGGER jobs_touch BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION app.touch_updated_at();

CREATE FUNCTION app.register_homeowner(p_email text, p_password_hash text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id uuid := gen_random_uuid();
  homeowner_role uuid;
  normalized text := lower(trim(p_email));
BEGIN
  IF normalized IS NULL OR normalized = '' OR position('@' in normalized) = 0 THEN
    RAISE EXCEPTION 'email is required';
  END IF;
  IF p_password_hash IS NULL OR length(p_password_hash) < 20 THEN
    RAISE EXCEPTION 'password hash is required';
  END IF;
  SELECT id INTO homeowner_role FROM roles WHERE slug = 'homeowner';
  IF homeowner_role IS NULL THEN
    RAISE EXCEPTION 'homeowner role is not seeded';
  END IF;
  INSERT INTO users (id, email, password_hash, auth_provider, status)
  VALUES (new_id, normalized, p_password_hash, 'local_dev', 'active');
  INSERT INTO user_profiles (user_id) VALUES (new_id);
  INSERT INTO user_roles (user_id, role_id) VALUES (new_id, homeowner_role);
  INSERT INTO authentication_events (user_id, event_type) VALUES (new_id, 'sign_up');
  RETURN new_id;
END;
$$;

CREATE FUNCTION app.lookup_local_user(p_email text)
RETURNS TABLE (id uuid, email text, password_hash text, status text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT users.id, users.email, users.password_hash, users.status
  FROM users
  WHERE users.email = lower(trim(p_email))
    AND users.auth_provider = 'local_dev'
$$;

CREATE FUNCTION app.create_session(p_user_id uuid, p_token_hash text, p_expires_at timestamptz)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id uuid := gen_random_uuid();
BEGIN
  INSERT INTO sessions (id, user_id, token_hash, expires_at)
  VALUES (new_id, p_user_id, p_token_hash, p_expires_at);
  INSERT INTO authentication_events (user_id, event_type)
  VALUES (p_user_id, 'sign_in');
  RETURN new_id;
END;
$$;

CREATE FUNCTION app.session_user(p_token_hash text)
RETURNS TABLE (user_id uuid, email text, status text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT users.id, users.email, users.status
  FROM sessions
  JOIN users ON users.id = sessions.user_id
  WHERE sessions.token_hash = p_token_hash
    AND sessions.revoked_at IS NULL
    AND sessions.expires_at > now()
    AND users.status = 'active'
$$;

CREATE FUNCTION app.revoke_session(p_token_hash text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  found_user uuid;
BEGIN
  SELECT user_id INTO found_user FROM sessions WHERE token_hash = p_token_hash;
  UPDATE sessions
  SET revoked_at = now()
  WHERE token_hash = p_token_hash
    AND revoked_at IS NULL;
  IF found_user IS NOT NULL THEN
    INSERT INTO authentication_events (user_id, event_type)
    VALUES (found_user, 'sign_out');
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION app.register_homeowner(text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION app.lookup_local_user(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION app.create_session(uuid, text, timestamptz) FROM PUBLIC;
REVOKE ALL ON FUNCTION app.session_user(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION app.revoke_session(text) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION app.register_homeowner(text, text) TO app_server;
GRANT EXECUTE ON FUNCTION app.lookup_local_user(text) TO app_server;
GRANT EXECUTE ON FUNCTION app.create_session(uuid, text, timestamptz) TO app_server;
GRANT EXECUTE ON FUNCTION app.session_user(text) TO app_server;
GRANT EXECUTE ON FUNCTION app.revoke_session(text) TO app_server;

-- Launch seed. Service prices are definitive. Membership fees and shares are the
-- section 5 launch configuration. Quotas, recovery, bonuses, credits, and
-- referrals are proposed defaults. No inactive fake services are inserted.

INSERT INTO roles (id, slug, name, description) VALUES
  ('20000000-0000-4000-8000-000000000001', 'homeowner', 'Homeowner', 'Books and manages residential gutter cleaning.'),
  ('20000000-0000-4000-8000-000000000002', 'independent_contractor', 'Independent contractor', 'Claims and fulfills purchased jobs.'),
  ('20000000-0000-4000-8000-000000000003', 'contractor_business_owner', 'Contractor business owner', 'Manages a contractor organization and its crews.'),
  ('20000000-0000-4000-8000-000000000004', 'crew_member', 'Crew member', 'Performs work assigned by a contractor business.'),
  ('20000000-0000-4000-8000-000000000005', 'customer_support', 'Customer support', 'Handles inquiries, rescheduling, recovery, and authorized refunds.'),
  ('20000000-0000-4000-8000-000000000006', 'quality_assurance', 'Quality assurance', 'Reviews evidence and approves completion.'),
  ('20000000-0000-4000-8000-000000000007', 'regional_operations_manager', 'Regional operations manager', 'Manages assigned markets and dispatch exceptions.'),
  ('20000000-0000-4000-8000-000000000008', 'finance_administrator', 'Finance administrator', 'Reconciles payments, payouts, refunds, and reports.'),
  ('20000000-0000-4000-8000-000000000009', 'super_administrator', 'Super administrator', 'Full platform configuration, including business rules.');

INSERT INTO service_products (id, slug, name, summary, requires_trade_license, status) VALUES
  (
    '11000000-0000-4000-8000-000000000001',
    'single-story-gutter-cleaning',
    'Single-story gutter cleaning',
    'Accessible debris removal, downspout openings, a drainage check where safe, debris cleanup, before-and-after photos, and a digital completion report.',
    false,
    'active'
  ),
  (
    '11000000-0000-4000-8000-000000000002',
    'two-story-gutter-cleaning',
    'Two-story gutter cleaning',
    'The same gutter-cleaning scope for an eligible two-story residential property.',
    false,
    'active'
  );

INSERT INTO service_price_versions (
  id, service_product_id, version, amount_cents, currency_code, approval_status, effective_from
) VALUES
  (
    '11000000-0000-4000-8000-000000000011',
    '11000000-0000-4000-8000-000000000001',
    1, 19900, 'USD', 'definitive', '2026-11-28T00:00:00Z'
  ),
  (
    '11000000-0000-4000-8000-000000000012',
    '11000000-0000-4000-8000-000000000002',
    1, 24900, 'USD', 'definitive', '2026-11-28T00:00:00Z'
  );

INSERT INTO service_eligibility_rule_versions (
  id, service_product_id, version, rules, approval_status, effective_from
) VALUES
  (
    '11000000-0000-4000-8000-000000000021',
    '11000000-0000-4000-8000-000000000001',
    1,
    '{"property_type":"residential","stories":1,"scope":"gutter_cleaning"}'::jsonb,
    'definitive',
    '2026-11-28T00:00:00Z'
  ),
  (
    '11000000-0000-4000-8000-000000000022',
    '11000000-0000-4000-8000-000000000002',
    1,
    '{"property_type":"residential","stories":2,"scope":"gutter_cleaning"}'::jsonb,
    'definitive',
    '2026-11-28T00:00:00Z'
  );

INSERT INTO membership_plans (id, slug, name, description) VALUES
  ('13000000-0000-4000-8000-000000000001', 'free', 'Free', 'Launch membership with the standard contractor share.'),
  ('13000000-0000-4000-8000-000000000002', 'hustler', 'Hustler', 'Launch membership with a higher contractor share.'),
  ('13000000-0000-4000-8000-000000000003', 'pro', 'Pro', 'Launch membership with the highest contractor share.');

INSERT INTO membership_plan_versions (id, plan_id, version, effective_from) VALUES
  ('13000000-0000-4000-8000-000000000011', '13000000-0000-4000-8000-000000000001', 1, '2026-11-28T00:00:00Z'),
  ('13000000-0000-4000-8000-000000000012', '13000000-0000-4000-8000-000000000002', 1, '2026-11-28T00:00:00Z'),
  ('13000000-0000-4000-8000-000000000013', '13000000-0000-4000-8000-000000000003', 1, '2026-11-28T00:00:00Z');

INSERT INTO membership_entitlements (
  plan_version_id, entitlement_key, value_cents, value_integer, value_boolean, value_text, unit, approval_status, description
) VALUES
  ('13000000-0000-4000-8000-000000000011', 'monthly_price_cents', 0, NULL, NULL, NULL, 'cents', 'launch_configuration', 'Free monthly price.'),
  ('13000000-0000-4000-8000-000000000011', 'contractor_share_bps', NULL, 5000, NULL, NULL, 'basis_points', 'launch_configuration', 'Free contractor share.'),
  ('13000000-0000-4000-8000-000000000011', 'daily_job_limit', NULL, 1, NULL, NULL, 'count', 'proposed_default', 'Free daily quota.'),
  ('13000000-0000-4000-8000-000000000011', 'monthly_job_limit', NULL, 10, NULL, NULL, 'count', 'proposed_default', 'Free monthly quota.'),
  ('13000000-0000-4000-8000-000000000011', 'max_unfinished_assignments', NULL, 1, NULL, NULL, 'count', 'proposed_default', 'Free unfinished assignment limit.'),
  ('13000000-0000-4000-8000-000000000011', 'release_delay_minutes', NULL, 120, NULL, NULL, 'minutes', 'proposed_default', 'Free sees a job 120 minutes after Pro.'),
  ('13000000-0000-4000-8000-000000000011', 'referral_commission_eligible', NULL, NULL, false, NULL, 'boolean', 'proposed_default', 'Free referral commission eligibility.'),
  ('13000000-0000-4000-8000-000000000011', 'referral_commission_bps', NULL, 0, NULL, NULL, 'basis_points', 'proposed_default', 'Free referral commission.'),
  ('13000000-0000-4000-8000-000000000012', 'monthly_price_cents', 1400, NULL, NULL, NULL, 'cents', 'launch_configuration', 'Hustler monthly price.'),
  ('13000000-0000-4000-8000-000000000012', 'contractor_share_bps', NULL, 6000, NULL, NULL, 'basis_points', 'launch_configuration', 'Hustler contractor share.'),
  ('13000000-0000-4000-8000-000000000012', 'daily_job_limit', NULL, 2, NULL, NULL, 'count', 'proposed_default', 'Hustler daily quota.'),
  ('13000000-0000-4000-8000-000000000012', 'monthly_job_limit', NULL, 20, NULL, NULL, 'count', 'proposed_default', 'Hustler monthly quota.'),
  ('13000000-0000-4000-8000-000000000012', 'max_unfinished_assignments', NULL, 2, NULL, NULL, 'count', 'proposed_default', 'Hustler unfinished assignment limit.'),
  ('13000000-0000-4000-8000-000000000012', 'release_delay_minutes', NULL, 60, NULL, NULL, 'minutes', 'proposed_default', 'Hustler sees a job 60 minutes after Pro.'),
  ('13000000-0000-4000-8000-000000000012', 'referral_commission_eligible', NULL, NULL, false, NULL, 'boolean', 'proposed_default', 'Hustler referral commission eligibility.'),
  ('13000000-0000-4000-8000-000000000012', 'referral_commission_bps', NULL, 0, NULL, NULL, 'basis_points', 'proposed_default', 'Hustler referral commission.'),
  ('13000000-0000-4000-8000-000000000013', 'monthly_price_cents', 2900, NULL, NULL, NULL, 'cents', 'launch_configuration', 'Pro monthly price.'),
  ('13000000-0000-4000-8000-000000000013', 'contractor_share_bps', NULL, 7000, NULL, NULL, 'basis_points', 'launch_configuration', 'Pro contractor share.'),
  ('13000000-0000-4000-8000-000000000013', 'daily_job_limit', NULL, NULL, NULL, 'unlimited', 'count', 'proposed_default', 'Pro has no membership daily quota.'),
  ('13000000-0000-4000-8000-000000000013', 'monthly_job_limit', NULL, NULL, NULL, 'unlimited', 'count', 'proposed_default', 'Pro has no membership monthly quota.'),
  ('13000000-0000-4000-8000-000000000013', 'max_unfinished_assignments', NULL, 5, NULL, NULL, 'count', 'proposed_default', 'Pro unfinished assignment limit.'),
  ('13000000-0000-4000-8000-000000000013', 'release_delay_minutes', NULL, 0, NULL, NULL, 'minutes', 'proposed_default', 'Pro sees a newly released job immediately.'),
  ('13000000-0000-4000-8000-000000000013', 'referral_commission_eligible', NULL, NULL, true, NULL, 'boolean', 'proposed_default', 'Pro referral commission eligibility.'),
  ('13000000-0000-4000-8000-000000000013', 'referral_commission_bps', NULL, 3000, NULL, NULL, 'basis_points', 'proposed_default', 'Pro referral commission.');

INSERT INTO business_rule_versions (id, version, label, effective_from) VALUES
  ('14000000-0000-4000-8000-000000000001', 1, 'Proposed launch defaults', '2026-11-28T00:00:00Z');

INSERT INTO business_rules (
  rule_version_id, rule_key, value_cents, value_integer, value_boolean, value_text, unit, approval_status, description
) VALUES
  ('14000000-0000-4000-8000-000000000001', 'scheduling_confirmation_deadline_minutes', NULL, 300, NULL, NULL, 'minutes', 'proposed_default', 'Hours after claim to confirm scheduling, stored in minutes.'),
  ('14000000-0000-4000-8000-000000000001', 'standard_fulfillment_window_minutes', NULL, 2880, NULL, NULL, 'minutes', 'proposed_default', 'Standard fulfillment window after booking.'),
  ('14000000-0000-4000-8000-000000000001', 'standard_deadline_reminder_minutes', NULL, 1440, NULL, NULL, 'minutes', 'proposed_default', 'Reminder when this many minutes remain.'),
  ('14000000-0000-4000-8000-000000000001', 'fulfillment_reconfirmation_minutes', NULL, 720, NULL, NULL, 'minutes', 'proposed_default', 'Reconfirmation when this many minutes remain.'),
  ('14000000-0000-4000-8000-000000000001', 'critical_review_minutes', NULL, 360, NULL, NULL, 'minutes', 'proposed_default', 'Critical review when this many minutes remain.'),
  ('14000000-0000-4000-8000-000000000001', 'unstarted_overdue_reclamation_eligible', NULL, NULL, true, NULL, 'boolean', 'proposed_default', 'An unstarted overdue assignment is eligible for reclamation.'),
  ('14000000-0000-4000-8000-000000000001', 'rescue_access', NULL, NULL, NULL, 'immediate_for_eligible_tiers', 'text', 'proposed_default', 'Rescue jobs are not delayed by membership release windows.'),
  ('14000000-0000-4000-8000-000000000001', 'default_rescue_incentive_cents', 2500, NULL, NULL, NULL, 'cents', 'proposed_default', 'Default rescue incentive.'),
  ('14000000-0000-4000-8000-000000000001', 'customer_recovery_credit_cents', 2000, NULL, NULL, NULL, 'cents', 'proposed_default', 'Customer recovery credit when eligible.'),
  ('14000000-0000-4000-8000-000000000001', 'reliability_review_period_days', NULL, 30, NULL, NULL, 'days', 'proposed_default', 'Rolling reliability review period.'),
  ('14000000-0000-4000-8000-000000000001', 'avoidable_missed_deadline_1', NULL, NULL, NULL, 'warning', 'text', 'proposed_default', 'First avoidable missed deadline.'),
  ('14000000-0000-4000-8000-000000000001', 'avoidable_missed_deadline_2', NULL, NULL, NULL, 'restriction_24_hours', 'text', 'proposed_default', 'Second avoidable missed deadline.'),
  ('14000000-0000-4000-8000-000000000001', 'avoidable_missed_deadline_3', NULL, NULL, NULL, 'restriction_7_days', 'text', 'proposed_default', 'Third avoidable missed deadline.'),
  ('14000000-0000-4000-8000-000000000001', 'avoidable_missed_deadline_4', NULL, NULL, NULL, 'account_review', 'text', 'proposed_default', 'Fourth avoidable missed deadline.'),
  ('14000000-0000-4000-8000-000000000001', 'customer_referral_discount_cents', 2000, NULL, NULL, NULL, 'cents', 'proposed_default', 'Proposed customer referral discount.'),
  ('14000000-0000-4000-8000-000000000001', 'customer_referral_commission_bps', NULL, 500, NULL, NULL, 'basis_points', 'proposed_default', 'Proposed customer referral commission.'),
  ('14000000-0000-4000-8000-000000000001', 'recovery_contribution_bps', NULL, 1000, NULL, NULL, 'basis_points', 'proposed_default', 'Recovery contribution concept, disabled.'),
  ('14000000-0000-4000-8000-000000000001', 'recovery_contribution_enabled', NULL, NULL, false, NULL, 'boolean', 'proposed_default', 'Recovery contribution stays off pending approval.');

INSERT INTO countries (code, name) VALUES ('US', 'United States');

INSERT INTO states (country_code, code, name) VALUES
  ('US', 'AL', 'Alabama'),
  ('US', 'AK', 'Alaska'),
  ('US', 'AZ', 'Arizona'),
  ('US', 'AR', 'Arkansas'),
  ('US', 'CA', 'California'),
  ('US', 'CO', 'Colorado'),
  ('US', 'CT', 'Connecticut'),
  ('US', 'DE', 'Delaware'),
  ('US', 'DC', 'District of Columbia'),
  ('US', 'FL', 'Florida'),
  ('US', 'GA', 'Georgia'),
  ('US', 'HI', 'Hawaii'),
  ('US', 'ID', 'Idaho'),
  ('US', 'IL', 'Illinois'),
  ('US', 'IN', 'Indiana'),
  ('US', 'IA', 'Iowa'),
  ('US', 'KS', 'Kansas'),
  ('US', 'KY', 'Kentucky'),
  ('US', 'LA', 'Louisiana'),
  ('US', 'ME', 'Maine'),
  ('US', 'MD', 'Maryland'),
  ('US', 'MA', 'Massachusetts'),
  ('US', 'MI', 'Michigan'),
  ('US', 'MN', 'Minnesota'),
  ('US', 'MS', 'Mississippi'),
  ('US', 'MO', 'Missouri'),
  ('US', 'MT', 'Montana'),
  ('US', 'NE', 'Nebraska'),
  ('US', 'NV', 'Nevada'),
  ('US', 'NH', 'New Hampshire'),
  ('US', 'NJ', 'New Jersey'),
  ('US', 'NM', 'New Mexico'),
  ('US', 'NY', 'New York'),
  ('US', 'NC', 'North Carolina'),
  ('US', 'ND', 'North Dakota'),
  ('US', 'OH', 'Ohio'),
  ('US', 'OK', 'Oklahoma'),
  ('US', 'OR', 'Oregon'),
  ('US', 'PA', 'Pennsylvania'),
  ('US', 'RI', 'Rhode Island'),
  ('US', 'SC', 'South Carolina'),
  ('US', 'SD', 'South Dakota'),
  ('US', 'TN', 'Tennessee'),
  ('US', 'TX', 'Texas'),
  ('US', 'UT', 'Utah'),
  ('US', 'VT', 'Vermont'),
  ('US', 'VA', 'Virginia'),
  ('US', 'WA', 'Washington'),
  ('US', 'WV', 'West Virginia'),
  ('US', 'WI', 'Wisconsin'),
  ('US', 'WY', 'Wyoming');

INSERT INTO counties (id, country_code, state_code, name, fips) VALUES
  ('12000000-0000-4000-8000-000000000010', 'US', 'OR', 'Yamhill', '41071');

INSERT INTO cities (id, county_id, name) VALUES
  ('12000000-0000-4000-8000-000000000020', '12000000-0000-4000-8000-000000000010', 'McMinnville');

INSERT INTO postal_codes (id, country_code, code, city_id) VALUES
  ('12000000-0000-4000-8000-000000000030', 'US', '97128', '12000000-0000-4000-8000-000000000020');

INSERT INTO markets (id, country_code, state_code, name, slug, status) VALUES
  ('12000000-0000-4000-8000-000000000001', 'US', 'OR', 'Oregon', 'us-or', 'recruitment');

INSERT INTO market_coverages (market_id, coverage_kind, state_code) VALUES
  ('12000000-0000-4000-8000-000000000001', 'state', 'OR');

INSERT INTO geographic_boundaries (kind, market_id, country_code, state_code, geojson) VALUES
  (
    'market',
    '12000000-0000-4000-8000-000000000001',
    'US',
    'OR',
    '{"type":"Polygon","coordinates":[[[-124.55,42.00],[-124.55,46.26],[-116.46,46.00],[-117.03,42.00],[-124.55,42.00]]]}'::jsonb
  );

INSERT INTO geographic_boundaries (kind, city_id, geojson) VALUES
  (
    'city',
    '12000000-0000-4000-8000-000000000020',
    '{"type":"Polygon","coordinates":[[[-123.230,45.185],[-123.160,45.185],[-123.160,45.230],[-123.230,45.230],[-123.230,45.185]]]}'::jsonb
  );

INSERT INTO platform_settings (key, value_boolean, description) VALUES
  ('licensed_contracting_enabled', false, 'License-required jobs stay off until this is turned on by a later decision.'),
  ('per_job_insurance_configured', false, 'No carrier is connected. The insurance binder must not report a policy.');

DO $$
DECLARE
  active_count integer;
  price_ok boolean;
BEGIN
  SELECT count(*) INTO active_count FROM service_products WHERE status = 'active';
  IF active_count <> 2 THEN
    RAISE EXCEPTION 'Launch seed must activate exactly two services';
  END IF;

  SELECT count(*) = 2 INTO price_ok
  FROM service_products AS product
  JOIN service_price_versions AS price ON price.service_product_id = product.id
  WHERE product.status = 'active'
    AND product.requires_trade_license = false
    AND price.effective_to IS NULL
    AND price.approval_status = 'definitive'
    AND (
      (product.slug = 'single-story-gutter-cleaning' AND price.amount_cents = 19900)
      OR (product.slug = 'two-story-gutter-cleaning' AND price.amount_cents = 24900)
    );

  IF NOT price_ok THEN
    RAISE EXCEPTION 'Launch prices must be 19900 and 24900 cents';
  END IF;

  IF (SELECT count(*) FROM service_products) <> 2 THEN
    RAISE EXCEPTION 'Do not seed services that are not for sale';
  END IF;

  IF (SELECT value_boolean FROM platform_settings WHERE key = 'licensed_contracting_enabled') IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Licensed contracting must stay off';
  END IF;

  IF (SELECT value_boolean FROM platform_settings WHERE key = 'per_job_insurance_configured') IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Per-job insurance must stay unconfigured';
  END IF;
END
$$;

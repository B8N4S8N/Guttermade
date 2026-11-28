-- Row-level security for the application role. The table owner and superusers
-- bypass these policies, so runtime queries must SET ROLE app_user.

GRANT EXECUTE ON FUNCTION app.current_user_id() TO app_user;
GRANT EXECUTE ON FUNCTION app.has_role(text) TO app_user;
GRANT EXECUTE ON FUNCTION app.is_super_admin() TO app_user;
GRANT EXECUTE ON FUNCTION app.touch_updated_at() TO app_user;

GRANT SELECT ON users, user_profiles, roles, user_roles TO app_user;
GRANT SELECT ON organizations, organization_members, contractor_profiles, trade_licenses TO app_user;
GRANT SELECT ON service_products, service_price_versions, service_eligibility_rule_versions TO app_user;
GRANT SELECT ON membership_plans, membership_plan_versions, membership_entitlements TO app_user;
GRANT SELECT ON business_rule_versions, business_rules TO app_user;
GRANT SELECT ON countries, states, counties, cities, postal_codes TO app_user;
GRANT SELECT ON markets, market_coverages, geographic_boundaries, platform_settings TO app_user;
GRANT SELECT ON authentication_events, audit_logs TO app_user;

GRANT INSERT ON user_roles, business_rule_versions, business_rules, audit_logs, trade_licenses TO app_user;
GRANT UPDATE ON trade_licenses TO app_user;

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE authentication_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contractor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE trade_licenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_eligibility_rule_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_price_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plan_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_rule_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE countries ENABLE ROW LEVEL SECURITY;
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE counties ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE postal_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE markets ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_coverages ENABLE ROW LEVEL SECURITY;
ALTER TABLE geographic_boundaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_status_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_insurance_bindings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ledger_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_select ON users
  FOR SELECT
  USING (id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY user_profiles_select ON user_profiles
  FOR SELECT
  USING (user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY roles_select ON roles
  FOR SELECT
  USING (true);

CREATE POLICY user_roles_select ON user_roles
  FOR SELECT
  USING (user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY user_roles_insert ON user_roles
  FOR INSERT
  WITH CHECK (app.is_super_admin());

CREATE POLICY organizations_select ON organizations
  FOR SELECT
  USING (
    app.is_super_admin()
    OR owner_user_id = app.current_user_id()
    OR EXISTS (
      SELECT 1
      FROM organization_members
      WHERE organization_members.organization_id = organizations.id
        AND organization_members.user_id = app.current_user_id()
    )
  );

CREATE POLICY organization_members_select ON organization_members
  FOR SELECT
  USING (user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY authentication_events_select ON authentication_events
  FOR SELECT
  USING (user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY contractor_profiles_select ON contractor_profiles
  FOR SELECT
  USING (user_id = app.current_user_id() OR app.is_super_admin());

CREATE POLICY trade_licenses_select ON trade_licenses
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM organization_members
      WHERE organization_members.organization_id = trade_licenses.organization_id
        AND organization_members.user_id = app.current_user_id()
    )
  );

CREATE POLICY trade_licenses_insert ON trade_licenses
  FOR INSERT
  WITH CHECK (
    verification_status = 'submitted'
    AND reviewed_at IS NULL
    AND (
      app.is_super_admin()
      OR EXISTS (
        SELECT 1
        FROM organization_members
        WHERE organization_members.organization_id = trade_licenses.organization_id
          AND organization_members.user_id = app.current_user_id()
          AND organization_members.member_role = 'owner'
      )
    )
  );

CREATE POLICY trade_licenses_update ON trade_licenses
  FOR UPDATE
  USING (app.is_super_admin())
  WITH CHECK (app.is_super_admin());

CREATE POLICY service_products_select ON service_products
  FOR SELECT
  USING (status = 'active' OR app.is_super_admin());

CREATE POLICY service_prices_select ON service_price_versions
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM service_products
      WHERE service_products.id = service_price_versions.service_product_id
        AND service_products.status = 'active'
    )
  );

CREATE POLICY service_eligibility_select ON service_eligibility_rule_versions
  FOR SELECT
  USING (
    app.is_super_admin()
    OR EXISTS (
      SELECT 1
      FROM service_products
      WHERE service_products.id = service_eligibility_rule_versions.service_product_id
        AND service_products.status = 'active'
    )
  );

CREATE POLICY membership_plans_select ON membership_plans FOR SELECT USING (true);
CREATE POLICY membership_versions_select ON membership_plan_versions FOR SELECT USING (true);
CREATE POLICY membership_entitlements_select ON membership_entitlements FOR SELECT USING (true);

CREATE POLICY business_rule_versions_select ON business_rule_versions
  FOR SELECT USING (app.is_super_admin());
CREATE POLICY business_rule_versions_insert ON business_rule_versions
  FOR INSERT WITH CHECK (app.is_super_admin());
CREATE POLICY business_rules_select ON business_rules
  FOR SELECT USING (app.is_super_admin());
CREATE POLICY business_rules_insert ON business_rules
  FOR INSERT WITH CHECK (app.is_super_admin());

CREATE POLICY countries_select ON countries FOR SELECT USING (true);
CREATE POLICY states_select ON states FOR SELECT USING (true);
CREATE POLICY counties_select ON counties FOR SELECT USING (true);
CREATE POLICY cities_select ON cities FOR SELECT USING (true);
CREATE POLICY postal_codes_select ON postal_codes FOR SELECT USING (true);
CREATE POLICY markets_select ON markets FOR SELECT USING (true);
CREATE POLICY market_coverages_select ON market_coverages FOR SELECT USING (true);
CREATE POLICY geographic_boundaries_select ON geographic_boundaries FOR SELECT USING (true);
CREATE POLICY platform_settings_select ON platform_settings FOR SELECT USING (true);

CREATE POLICY audit_logs_select ON audit_logs
  FOR SELECT USING (app.is_super_admin());
CREATE POLICY audit_logs_insert ON audit_logs
  FOR INSERT
  WITH CHECK (
    actor_user_id IS NOT DISTINCT FROM app.current_user_id()
    AND app.is_super_admin()
  );

-- Bookings, jobs, assignments, insurance, ledger, and sessions have no policies
-- for app_user. Later phases add the grants those workflows need.
-- Sessions are read and written only through security-definer auth functions.

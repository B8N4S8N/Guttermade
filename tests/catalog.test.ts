import { describe, expect, it } from "vitest";
import { ROLE_SLUGS } from "../src/modules/auth/roles";
import { withRole } from "../src/modules/db/sql";
import { createTestDatabase } from "./database";

describe("launch catalog and geography", () => {
  it("seeds exactly two definitive gutter prices and no other services", async () => {
    const { executor } = await createTestDatabase();
    const products = await executor.query<{
      slug: string;
      amount_cents: number;
      approval_status: string;
      requires_trade_license: boolean;
      status: string;
    }>(`
      SELECT product.slug,
             price.amount_cents,
             price.approval_status,
             product.requires_trade_license,
             product.status
      FROM service_products AS product
      JOIN service_price_versions AS price ON price.service_product_id = product.id
      WHERE price.effective_to IS NULL
      ORDER BY price.amount_cents
    `);

    expect(products.rows).toEqual([
      {
        slug: "single-story-gutter-cleaning",
        amount_cents: 19900,
        approval_status: "definitive",
        requires_trade_license: false,
        status: "active",
      },
      {
        slug: "two-story-gutter-cleaning",
        amount_cents: 24900,
        approval_status: "definitive",
        requires_trade_license: false,
        status: "active",
      },
    ]);

    const total = await executor.query<{ count: string }>(
      "SELECT count(*)::text AS count FROM service_products",
    );
    expect(total.rows[0]?.count).toBe("2");
  });

  it("stores membership quotas and referrals as proposed defaults", async () => {
    const { executor } = await createTestDatabase();
    const shares = await executor.query<{
      slug: string;
      monthly_price_cents: number;
      share_bps: number;
      share_approval: string;
      quota_approval: string;
    }>(`
      SELECT plan.slug,
             price.value_cents AS monthly_price_cents,
             share.value_integer AS share_bps,
             share.approval_status AS share_approval,
             quota.approval_status AS quota_approval
      FROM membership_plans AS plan
      JOIN membership_plan_versions AS version ON version.plan_id = plan.id
      JOIN membership_entitlements AS price
        ON price.plan_version_id = version.id AND price.entitlement_key = 'monthly_price_cents'
      JOIN membership_entitlements AS share
        ON share.plan_version_id = version.id AND share.entitlement_key = 'contractor_share_bps'
      JOIN membership_entitlements AS quota
        ON quota.plan_version_id = version.id AND quota.entitlement_key = 'daily_job_limit'
      ORDER BY price.value_cents
    `);

    expect(shares.rows).toEqual([
      {
        slug: "free",
        monthly_price_cents: 0,
        share_bps: 5000,
        share_approval: "launch_configuration",
        quota_approval: "proposed_default",
      },
      {
        slug: "hustler",
        monthly_price_cents: 1400,
        share_bps: 6000,
        share_approval: "launch_configuration",
        quota_approval: "proposed_default",
      },
      {
        slug: "pro",
        monthly_price_cents: 2900,
        share_bps: 7000,
        share_approval: "launch_configuration",
        quota_approval: "proposed_default",
      },
    ]);

    const referral = await executor.query<{
      approval_status: string;
      value_integer: number;
    }>(`
      SELECT entitlement.approval_status, entitlement.value_integer
      FROM membership_entitlements AS entitlement
      JOIN membership_plan_versions AS version ON version.id = entitlement.plan_version_id
      JOIN membership_plans AS plan ON plan.id = version.plan_id
      WHERE plan.slug = 'pro' AND entitlement.entitlement_key = 'referral_commission_bps'
    `);
    expect(referral.rows[0]).toEqual({
      approval_status: "proposed_default",
      value_integer: 3000,
    });
  });

  it("models the whole country and seeds Oregon without an Oregon-only schema", async () => {
    const { executor } = await createTestDatabase();
    const states = await executor.query<{ count: string }>(
      "SELECT count(*)::text AS count FROM states WHERE country_code = 'US'",
    );
    expect(Number(states.rows[0]?.count)).toBeGreaterThanOrEqual(51);

    const oregonColumns = await executor.query<{ column_name: string }>(
      `SELECT column_name
       FROM information_schema.columns
       WHERE table_schema = 'public' AND column_name ILIKE '%oregon%'`,
    );
    expect(oregonColumns.rows).toEqual([]);

    const market = await executor.query<{
      status: string;
      state_code: string;
      city_name: string;
      postal_code: string;
      boundary_type: string;
    }>(`
      SELECT market.status,
             market.state_code,
             city.name AS city_name,
             postal.code AS postal_code,
             boundary.geojson->>'type' AS boundary_type
      FROM markets AS market
      JOIN states AS state
        ON state.country_code = market.country_code AND state.code = market.state_code
      JOIN counties AS county
        ON county.country_code = state.country_code AND county.state_code = state.code
      JOIN cities AS city ON city.county_id = county.id
      JOIN postal_codes AS postal ON postal.city_id = city.id
      JOIN geographic_boundaries AS boundary
        ON boundary.market_id = market.id AND boundary.kind = 'market'
      WHERE market.slug = 'us-or'
    `);
    expect(market.rows).toEqual([
      {
        status: "recruitment",
        state_code: "OR",
        city_name: "McMinnville",
        postal_code: "97128",
        boundary_type: "Polygon",
      },
    ]);
  });

  it("lets an anonymous request read the two prices and not the rule values", async () => {
    const { executor } = await createTestDatabase();
    const prices = await withRole(executor, null, (sql) =>
      sql.query<{ amount_cents: number }>(
        "SELECT amount_cents FROM service_price_versions ORDER BY amount_cents",
      ),
    );
    expect(prices.rows.map((row) => row.amount_cents)).toEqual([19900, 24900]);

    const rules = await withRole(executor, null, (sql) =>
      sql.query("SELECT rule_key FROM business_rules"),
    );
    expect(rules.rows).toEqual([]);
  });

  it("seeds every application role", async () => {
    const { executor } = await createTestDatabase();
    const roles = await executor.query<{ slug: string }>(
      "SELECT slug FROM roles ORDER BY slug",
    );
    expect(roles.rows.map((row) => row.slug)).toEqual(
      [...ROLE_SLUGS].sort(),
    );
  });
});

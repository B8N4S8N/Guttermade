import type { Sql } from "../db/sql";

export type ActiveService = {
  id: string;
  priceVersionId: string;
  slug: string;
  name: string;
  summary: string;
  amountCents: number;
  requiresTradeLicense: boolean;
  approvalStatus: string;
  stories: number | null;
};

export async function listActiveServices(sql: Sql): Promise<ActiveService[]> {
  const result = await sql.query<{
    id: string;
    price_version_id: string;
    slug: string;
    name: string;
    summary: string;
    amount_cents: number;
    requires_trade_license: boolean;
    approval_status: string;
    stories: string | null;
  }>(`
    SELECT product.id,
           price.id AS price_version_id,
           product.slug,
           product.name,
           product.summary,
           price.amount_cents,
           product.requires_trade_license,
           price.approval_status,
           (
             SELECT rules.rules->>'stories'
             FROM service_eligibility_rule_versions AS rules
             WHERE rules.service_product_id = product.id
               AND rules.effective_to IS NULL
             ORDER BY rules.version DESC
             LIMIT 1
           ) AS stories
    FROM service_products AS product
    JOIN service_price_versions AS price
      ON price.service_product_id = product.id
     AND price.effective_to IS NULL
    WHERE product.status = 'active'
    ORDER BY price.amount_cents
  `);

  return result.rows.map((row) => ({
    id: row.id,
    priceVersionId: row.price_version_id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    amountCents: row.amount_cents,
    requiresTradeLicense: row.requires_trade_license,
    approvalStatus: row.approval_status,
    stories: row.stories == null ? null : Number(row.stories),
  }));
}

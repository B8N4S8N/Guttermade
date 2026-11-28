import type { Sql } from "../db/sql";

export type ActiveService = {
  slug: string;
  name: string;
  summary: string;
  amountCents: number;
  requiresTradeLicense: boolean;
  approvalStatus: string;
};

export async function listActiveServices(sql: Sql): Promise<ActiveService[]> {
  const result = await sql.query<{
    slug: string;
    name: string;
    summary: string;
    amount_cents: number;
    requires_trade_license: boolean;
    approval_status: string;
  }>(`
    SELECT product.slug,
           product.name,
           product.summary,
           price.amount_cents,
           product.requires_trade_license,
           price.approval_status
    FROM service_products AS product
    JOIN service_price_versions AS price
      ON price.service_product_id = product.id
     AND price.effective_to IS NULL
    WHERE product.status = 'active'
    ORDER BY price.amount_cents
  `);

  return result.rows.map((row) => ({
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    amountCents: row.amount_cents,
    requiresTradeLicense: row.requires_trade_license,
    approvalStatus: row.approval_status,
  }));
}

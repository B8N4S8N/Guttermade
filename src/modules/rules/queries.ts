import type { Sql } from "../db/sql";

export type CurrentBusinessRule = {
  ruleKey: string;
  unit: string;
  approvalStatus: string;
  description: string;
  displayValue: string;
};

export async function listCurrentBusinessRules(
  sql: Sql,
): Promise<CurrentBusinessRule[]> {
  const result = await sql.query<{
    rule_key: string;
    unit: string;
    approval_status: string;
    description: string;
    value_cents: number | null;
    value_integer: number | null;
    value_boolean: boolean | null;
    value_text: string | null;
  }>(`
    SELECT rule.rule_key,
           rule.unit,
           rule.approval_status,
           rule.description,
           rule.value_cents,
           rule.value_integer,
           rule.value_boolean,
           rule.value_text
    FROM business_rules AS rule
    JOIN business_rule_versions AS version ON version.id = rule.rule_version_id
    WHERE version.version = (SELECT max(version) FROM business_rule_versions)
    ORDER BY rule.rule_key
  `);

  return result.rows.map((row) => ({
    ruleKey: row.rule_key,
    unit: row.unit,
    approvalStatus: row.approval_status,
    description: row.description,
    displayValue: displayStoredValue(row),
  }));
}

function displayStoredValue(row: {
  unit: string;
  value_cents: number | null;
  value_integer: number | null;
  value_boolean: boolean | null;
  value_text: string | null;
}): string {
  if (row.value_cents !== null) {
    return `${row.value_cents} cents`;
  }
  if (row.value_integer !== null) {
    return `${row.value_integer} ${row.unit}`;
  }
  if (row.value_boolean !== null) {
    return row.value_boolean ? "true" : "false";
  }
  return row.value_text ?? "";
}

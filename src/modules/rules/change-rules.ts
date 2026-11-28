import { AuthorizationError } from "../auth/authorization";
import type { Sql } from "../db/sql";

type StoredRule = {
  unit: string;
  approval_status: string;
};

type ParsedValue = {
  cents: number | null;
  integer: number | null;
  boolean: boolean | null;
  text: string | null;
};

const INTEGER_UNITS = new Set([
  "count",
  "minutes",
  "hours",
  "days",
  "basis_points",
]);

export async function changeBusinessRule(
  sql: Sql,
  input: { ruleKey: string; rawValue: string },
): Promise<{ version: number; approvalStatus: string }> {
  if (!/^[a-z][a-z0-9_]*$/.test(input.ruleKey)) {
    throw new Error("Unknown business rule.");
  }

  const allowed = await sql.query<{ allowed: boolean }>(
    "SELECT app.is_super_admin() AS allowed",
  );
  if (!allowed.rows[0]?.allowed) {
    throw new AuthorizationError(
      "Only a super administrator can change business rules.",
    );
  }

  const current = await sql.query<{ id: string; version: number }>(
    "SELECT id, version FROM business_rule_versions ORDER BY version DESC LIMIT 1",
  );
  const currentVersion = current.rows[0];
  if (!currentVersion) {
    throw new Error("Business rules are not seeded.");
  }

  const existing = await sql.query<StoredRule>(
    `SELECT unit, approval_status
     FROM business_rules
     WHERE rule_version_id = $1 AND rule_key = $2`,
    [currentVersion.id, input.ruleKey],
  );
  const rule = existing.rows[0];
  if (!rule) {
    throw new Error("Unknown business rule.");
  }

  const parsed = parseRuleValue(rule.unit, input.rawValue);
  const inserted = await sql.query<{ id: string; version: number }>(
    `INSERT INTO business_rule_versions (version, label, effective_from, created_by)
     VALUES ($1, $2, now(), app.current_user_id())
     RETURNING id, version`,
    [currentVersion.version + 1, `Version ${currentVersion.version + 1}`],
  );
  const newVersion = inserted.rows[0];
  if (!newVersion) {
    throw new Error("Could not record the new business rule version.");
  }

  await sql.query(
    `INSERT INTO business_rules (
       rule_version_id, rule_key, value_cents, value_integer, value_boolean, value_text,
       unit, approval_status, description
     )
     SELECT $1, rule_key,
       CASE WHEN rule_key = $2 THEN $3::integer ELSE value_cents END,
       CASE WHEN rule_key = $2 THEN $4::integer ELSE value_integer END,
       CASE WHEN rule_key = $2 THEN $5::boolean ELSE value_boolean END,
       CASE WHEN rule_key = $2 THEN $6::text ELSE value_text END,
       unit,
       approval_status,
       description
     FROM business_rules
     WHERE rule_version_id = $7`,
    [
      newVersion.id,
      input.ruleKey,
      parsed.cents,
      parsed.integer,
      parsed.boolean,
      parsed.text,
      currentVersion.id,
    ],
  );

  await sql.query(
    `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, metadata)
     VALUES (app.current_user_id(), 'business_rule.new_version', 'business_rule_version', $1, $2::jsonb)`,
    [
      newVersion.id,
      JSON.stringify({
        ruleKey: input.ruleKey,
        approvalStatus: rule.approval_status,
      }),
    ],
  );

  return { version: newVersion.version, approvalStatus: rule.approval_status };
}

function parseRuleValue(unit: string, rawValue: string): ParsedValue {
  const empty: ParsedValue = {
    cents: null,
    integer: null,
    boolean: null,
    text: null,
  };
  const trimmed = rawValue.trim();

  if (unit === "cents" || INTEGER_UNITS.has(unit)) {
    if (!/^\d+$/.test(trimmed)) {
      throw new Error("Enter a whole number.");
    }
    const value = Number(trimmed);
    if (!Number.isSafeInteger(value)) {
      throw new Error("That number is too large.");
    }
    if (unit === "cents") {
      return { ...empty, cents: value };
    }
    return { ...empty, integer: value };
  }

  if (unit === "boolean") {
    if (trimmed !== "true" && trimmed !== "false") {
      throw new Error("Enter true or false.");
    }
    return { ...empty, boolean: trimmed === "true" };
  }

  if (unit === "text") {
    if (trimmed.length === 0 || trimmed.length > 200) {
      throw new Error("Enter a short text value.");
    }
    return { ...empty, text: trimmed };
  }

  throw new Error("That rule cannot be edited.");
}

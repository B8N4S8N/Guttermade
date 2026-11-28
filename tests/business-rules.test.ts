import { describe, expect, it } from "vitest";
import { AuthorizationError } from "../src/modules/auth/authorization";
import { withRole } from "../src/modules/db/sql";
import { changeBusinessRule } from "../src/modules/rules/change-rules";
import { createTestDatabase, insertUser } from "./database";

const HOMEOWNER_ID = "30000000-0000-4000-8000-000000000001";
const FINANCE_ID = "30000000-0000-4000-8000-000000000002";
const ADMIN_ID = "30000000-0000-4000-8000-000000000003";

describe("business rule changes", () => {
  it("rejects a non-admin and keeps proposed defaults on an admin change", async () => {
    const { executor } = await createTestDatabase();
    await insertUser(executor, {
      id: HOMEOWNER_ID,
      email: "homeowner@example.com",
      role: "homeowner",
    });
    await insertUser(executor, {
      id: FINANCE_ID,
      email: "finance@example.com",
      role: "finance_administrator",
    });
    await insertUser(executor, {
      id: ADMIN_ID,
      email: "admin@example.com",
      role: "super_administrator",
    });

    await expect(
      withRole(executor, HOMEOWNER_ID, (sql) =>
        changeBusinessRule(sql, {
          ruleKey: "default_rescue_incentive_cents",
          rawValue: "2600",
        }),
      ),
    ).rejects.toBeInstanceOf(AuthorizationError);

    await expect(
      withRole(executor, FINANCE_ID, (sql) =>
        changeBusinessRule(sql, {
          ruleKey: "default_rescue_incentive_cents",
          rawValue: "2600",
        }),
      ),
    ).rejects.toBeInstanceOf(AuthorizationError);

    await expect(
      withRole(executor, HOMEOWNER_ID, (sql) =>
        sql.query(
          `INSERT INTO business_rule_versions (version, label, effective_from)
           VALUES (99, 'unauthorized', now())`,
        ),
      ),
    ).rejects.toThrow(/row-level security/i);

    const changed = await withRole(executor, ADMIN_ID, (sql) =>
      changeBusinessRule(sql, {
        ruleKey: "default_rescue_incentive_cents",
        rawValue: "2600",
      }),
    );
    expect(changed.version).toBe(2);
    expect(changed.approvalStatus).toBe("proposed_default");

    const history = await executor.query<{
      version: number;
      value_cents: number;
      approval_status: string;
    }>(`
      SELECT version.version, rule.value_cents, rule.approval_status
      FROM business_rules AS rule
      JOIN business_rule_versions AS version ON version.id = rule.rule_version_id
      WHERE rule.rule_key = 'default_rescue_incentive_cents'
      ORDER BY version.version
    `);
    expect(history.rows).toEqual([
      { version: 1, value_cents: 2500, approval_status: "proposed_default" },
      { version: 2, value_cents: 2600, approval_status: "proposed_default" },
    ]);
  });
});

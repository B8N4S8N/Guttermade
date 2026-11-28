import { describe, expect, it } from "vitest";
import { signUpHomeowner } from "../src/modules/auth/local-dev-adapter";
import { createTestDatabase } from "./database";

describe("local development accounts", () => {
  it("gives a new account only the homeowner role", async () => {
    const { executor } = await createTestDatabase();
    const session = await signUpHomeowner(executor, {
      email: "New.Homeowner@Example.com",
      password: "correct-horse-battery",
    });

    const roles = await executor.query<{ slug: string }>(
      `SELECT role.slug
       FROM user_roles AS user_role
       JOIN roles AS role ON role.id = user_role.role_id
       WHERE user_role.user_id = $1`,
      [session.userId],
    );
    expect(roles.rows.map((row) => row.slug)).toEqual(["homeowner"]);
    expect(session.email).toBe("new.homeowner@example.com");
  });
});

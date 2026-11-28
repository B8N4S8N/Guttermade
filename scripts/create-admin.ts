import { assertEmail } from "../src/modules/auth/local-dev-adapter";
import { assertPasswordPolicy, hashPassword } from "../src/modules/auth/password";
import { closeDatabase, getExecutor } from "../src/modules/db/client";

async function main(): Promise<void> {
  const email = assertEmail(process.env.LOCAL_DEV_ADMIN_EMAIL ?? "");
  const password = process.env.LOCAL_DEV_ADMIN_PASSWORD ?? "";
  assertPasswordPolicy(password);
  const executor = await getExecutor();
  const passwordHash = await hashPassword(password);
  const existing = await executor.query<{ id: string }>(
    "SELECT id FROM users WHERE email = $1",
    [email],
  );
  if (existing.rows[0]) {
    throw new Error("That email already has an account.");
  }
  const created = await executor.query<{ id: string }>(
    `INSERT INTO users (email, password_hash, auth_provider, display_name, status)
     VALUES ($1, $2, 'local_dev', 'Local administrator', 'active')
     RETURNING id`,
    [email, passwordHash],
  );
  const userId = created.rows[0]?.id;
  if (!userId) {
    throw new Error("Could not create the administrator.");
  }
  await executor.query("INSERT INTO user_profiles (user_id) VALUES ($1)", [
    userId,
  ]);
  await executor.query(
    `INSERT INTO user_roles (user_id, role_id)
     SELECT $1, id FROM roles WHERE slug = 'super_administrator'`,
    [userId],
  );
  console.log(`Created a local super administrator for ${email}.`);
  await closeDatabase();
}

main().catch(async (error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  await closeDatabase().catch(() => undefined);
  process.exit(1);
});

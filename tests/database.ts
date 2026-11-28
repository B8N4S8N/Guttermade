import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/modules/db/migrate";
import { pgliteExecutor } from "../src/modules/db/pglite";
import type { Executor } from "../src/modules/db/sql";

export async function createTestDatabase(): Promise<{
  db: PGlite;
  executor: Executor;
}> {
  const db = new PGlite();
  await db.waitReady;
  const executor = pgliteExecutor(db);
  await migrate(executor);
  return { db, executor };
}

export async function insertUser(
  executor: Executor,
  input: { id: string; email: string; role: string },
): Promise<void> {
  await executor.query(
    `INSERT INTO users (id, email, auth_provider, status)
     VALUES ($1, $2, 'local_dev', 'active')`,
    [input.id, input.email],
  );
  await executor.query(
    `INSERT INTO user_profiles (user_id) VALUES ($1)`,
    [input.id],
  );
  await executor.query(
    `INSERT INTO user_roles (user_id, role_id)
     SELECT $1, id FROM roles WHERE slug = $2`,
    [input.id, input.role],
  );
}

import { mkdirSync } from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { migrate } from "./migrate";
import { pgliteExecutor } from "./pglite";
import { postgresExecutor } from "./postgres";
import type { Executor } from "./sql";

type DatabaseHandle = {
  executor: Executor;
  close: () => Promise<void>;
};

const globalForDb = globalThis as unknown as {
  guttermadeDb?: Promise<DatabaseHandle>;
};

export async function getExecutor(): Promise<Executor> {
  const handle = await getDatabase();
  return handle.executor;
}

export async function closeDatabase(): Promise<void> {
  if (!globalForDb.guttermadeDb) {
    return;
  }
  const handle = await globalForDb.guttermadeDb;
  await handle.close();
  globalForDb.guttermadeDb = undefined;
}

function getDatabase(): Promise<DatabaseHandle> {
  if (!globalForDb.guttermadeDb) {
    globalForDb.guttermadeDb = openDatabase().catch((error: unknown) => {
      globalForDb.guttermadeDb = undefined;
      throw error;
    });
  }
  return globalForDb.guttermadeDb;
}

async function openDatabase(): Promise<DatabaseHandle> {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    const pool = new Pool({ connectionString: databaseUrl });
    const executor = postgresExecutor(pool);
    await migrate(executor);
    return { executor, close: () => pool.end() };
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const dataDir = path.join(process.cwd(), ".data", "pglite");
  mkdirSync(dataDir, { recursive: true });
  const db = new PGlite(dataDir);
  await db.waitReady;
  const executor = pgliteExecutor(db);
  await migrate(executor);
  return { executor, close: () => db.close() };
}

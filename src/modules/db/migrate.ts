import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Executor } from "./sql";
import { splitSql } from "./split-sql";

export function migrationsDirectory(): string {
  return path.join(process.cwd(), "db", "migrations");
}

export async function migrate(executor: Executor): Promise<string[]> {
  await executor.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  await executor.exec(
    "ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY",
  );

  const files = readdirSync(migrationsDirectory())
    .filter((file) => file.endsWith(".sql"))
    .sort();
  const applied: string[] = [];

  for (const file of files) {
    const existing = await executor.query<{ filename: string }>(
      "SELECT filename FROM schema_migrations WHERE filename = $1",
      [file],
    );
    if (existing.rows.length > 0) {
      continue;
    }

    const script = readFileSync(path.join(migrationsDirectory(), file), "utf8");
    const statements = splitSql(script);
    try {
      for (const statement of statements) {
        await executor.exec(statement);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Migration ${file} failed: ${message}`);
    }

    await executor.query(
      "INSERT INTO schema_migrations (filename) VALUES ($1)",
      [file],
    );
    applied.push(file);
  }

  return applied;
}

import { Pool, type PoolClient } from "pg";
import type { Executor, QueryResult, Sql } from "./sql";

function clientSql(client: PoolClient | Pool): Sql {
  return {
    async query<T>(
      text: string,
      params?: readonly unknown[],
    ): Promise<QueryResult<T>> {
      const result = await client.query(text, params ? [...params] : undefined);
      return {
        rows: result.rows as T[],
        rowCount: result.rowCount ?? 0,
      };
    },
    async exec(text: string): Promise<void> {
      await client.query(text);
    },
  };
}

export function postgresExecutor(pool: Pool): Executor {
  const poolSql = clientSql(pool);
  return {
    query: (text, params) => poolSql.query(text, params),
    exec: (text) => poolSql.exec(text),
    async transaction<T>(fn: (sql: Sql) => Promise<T>): Promise<T> {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const result = await fn(clientSql(client));
        await client.query("COMMIT");
        return result;
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    },
  };
}

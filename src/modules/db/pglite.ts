import { PGlite } from "@electric-sql/pglite";
import type { Executor, QueryResult, Sql } from "./sql";

type Queryable = {
  query: PGlite["query"];
  exec: PGlite["exec"];
};

function asSql(db: Queryable): Sql {
  return {
    async query<T>(
      text: string,
      params?: readonly unknown[],
    ): Promise<QueryResult<T>> {
      const result = params
        ? await db.query<T>(text, [...params])
        : await db.query<T>(text);
      return {
        rows: result.rows,
        rowCount: result.rowCount ?? result.rows.length,
      };
    },
    async exec(text: string): Promise<void> {
      await db.exec(text);
    },
  };
}

export function pgliteExecutor(db: PGlite): Executor {
  const sql = asSql(db);
  return {
    query: (text, params) => sql.query(text, params),
    exec: (text) => sql.exec(text),
    transaction: (fn) => db.transaction(async (tx) => fn(asSql(tx))),
  };
}

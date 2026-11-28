export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export interface Sql {
  query<T = Record<string, unknown>>(
    text: string,
    params?: readonly unknown[],
  ): Promise<QueryResult<T>>;
  exec(text: string): Promise<void>;
}

export interface Executor extends Sql {
  transaction<T>(fn: (sql: Sql) => Promise<T>): Promise<T>;
}

/**
 * Run fn as the non-owner application role so row-level security applies.
 * A null user id is an anonymous request.
 */
export async function withRole<T>(
  executor: Executor,
  userId: string | null,
  fn: (sql: Sql) => Promise<T>,
): Promise<T> {
  return executor.transaction(async (sql) => {
    await sql.exec("SET LOCAL ROLE app_user");
    await sql.query("SELECT set_config('app.user_id', $1, true)", [
      userId ?? "",
    ]);
    return fn(sql);
  });
}

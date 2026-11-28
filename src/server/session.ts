import { cookies } from "next/headers";
import { withRole } from "@/modules/db/sql";
import { getExecutor } from "@/modules/db/client";
import { hashSessionToken, SESSION_COOKIE } from "@/modules/auth/session-token";

export type CurrentSession = {
  userId: string;
  email: string;
  roles: string[];
};

export async function persistSession(token: string, expires: Date): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function getSession(): Promise<CurrentSession | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const executor = await getExecutor();
  const found = await executor.query<{ user_id: string; email: string }>(
    "SELECT user_id, email FROM app.session_user($1)",
    [hashSessionToken(token)],
  );
  const row = found.rows[0];
  if (!row) {
    return null;
  }

  const roles = await withRole(executor, row.user_id, (sql) =>
    sql.query<{ slug: string }>(
      `SELECT role.slug
       FROM user_roles AS user_role
       JOIN roles AS role ON role.id = user_role.role_id
       ORDER BY role.slug`,
    ),
  );

  return {
    userId: row.user_id,
    email: row.email,
    roles: roles.rows.map((role) => role.slug),
  };
}

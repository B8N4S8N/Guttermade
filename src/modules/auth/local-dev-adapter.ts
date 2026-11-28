/**
 * LOCAL DEVELOPMENT AUTHENTICATION ADAPTER
 *
 * This is the only authentication system in the application. Replace this
 * module with Supabase Auth when a Supabase project is configured. Do not add
 * a second authentication system beside it.
 *
 * The roles table is the role model either way. Database policies call
 * app.current_user_id(). A Supabase replacement should make that function
 * return auth.uid().
 */
import type { Executor } from "../db/sql";
import { assertPasswordPolicy, hashPassword, verifyPassword } from "./password";
import { hashSessionToken, newSessionToken, sessionExpiry } from "./session-token";

export type LocalSession = {
  userId: string;
  email: string;
  token: string;
  expiresAt: Date;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function assertEmail(email: string): string {
  const normalized = normalizeEmail(email);
  if (!EMAIL_PATTERN.test(normalized) || normalized.length > 200) {
    throw new Error("Enter a valid email address.");
  }
  return normalized;
}

export async function signUpHomeowner(
  executor: Executor,
  input: { email: string; password: string },
): Promise<LocalSession> {
  const email = assertEmail(input.email);
  assertPasswordPolicy(input.password);
  const passwordHash = await hashPassword(input.password);
  let userId: string;
  try {
    const created = await executor.query<{ register_homeowner: string }>(
      "SELECT app.register_homeowner($1, $2) AS register_homeowner",
      [email, passwordHash],
    );
    const id = created.rows[0]?.register_homeowner;
    if (!id) {
      throw new Error("Could not create the account.");
    }
    userId = id;
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new Error("An account with that email already exists.");
    }
    throw error;
  }
  return openSession(executor, userId, email);
}

export async function signInWithPassword(
  executor: Executor,
  input: { email: string; password: string },
): Promise<LocalSession> {
  const email = assertEmail(input.email);
  const found = await executor.query<{
    id: string;
    email: string;
    password_hash: string | null;
    status: string;
  }>("SELECT id, email, password_hash, status FROM app.lookup_local_user($1)", [
    email,
  ]);
  const user = found.rows[0];
  const hash = user?.password_hash ?? (await dummyPasswordHash());
  const passwordMatches = await verifyPassword(input.password, hash);
  if (!user || !passwordMatches || user.status !== "active") {
    await executor.query(
      "INSERT INTO authentication_events (user_id, event_type) VALUES ($1, 'sign_in_failed')",
      [user?.id ?? null],
    );
    throw new Error("Email or password is incorrect.");
  }
  return openSession(executor, user.id, user.email);
}

export async function revokePresentedSession(
  executor: Executor,
  rawToken: string,
): Promise<void> {
  await executor.query("SELECT app.revoke_session($1)", [
    hashSessionToken(rawToken),
  ]);
}

async function openSession(
  executor: Executor,
  userId: string,
  email: string,
): Promise<LocalSession> {
  const token = newSessionToken();
  const expiresAt = sessionExpiry();
  await executor.query("SELECT app.create_session($1, $2, $3)", [
    userId,
    token.hash,
    expiresAt.toISOString(),
  ]);
  return { userId, email, token: token.raw, expiresAt };
}

let dummyHash: string | null = null;

async function dummyPasswordHash(): Promise<string> {
  if (!dummyHash) {
    dummyHash = await hashPassword("not-a-real-local-password");
  }
  return dummyHash;
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "23505"
  );
}

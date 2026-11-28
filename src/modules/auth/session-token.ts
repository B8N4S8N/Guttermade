import { createHmac, randomBytes } from "node:crypto";

export const SESSION_COOKIE = "gm_session";
export const SESSION_DAYS = 14;

export function newSessionToken(): { raw: string; hash: string } {
  const raw = randomBytes(32).toString("hex");
  return { raw, hash: hashSessionToken(raw) };
}

export function hashSessionToken(raw: string): string {
  return createHmac("sha256", authSecret()).update(raw).digest("hex");
}

export function sessionExpiry(now = new Date()): Date {
  return new Date(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000);
}

export function authSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Set AUTH_SECRET before running in production.");
  }
  return "local-dev-only-auth-secret";
}

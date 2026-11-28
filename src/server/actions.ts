"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  revokePresentedSession,
  signInWithPassword,
  signUpHomeowner,
} from "@/modules/auth/local-dev-adapter";
import { SESSION_COOKIE } from "@/modules/auth/session-token";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { changeBusinessRule } from "@/modules/rules/change-rules";
import { getSession } from "@/server/session";

export type ActionState = {
  error: string;
};

const attempts = new Map<string, number[]>();

export async function signInAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  try {
    assertRateLimit(`sign-in:${email.trim().toLowerCase()}`);
    const executor = await getExecutor();
    const session = await signInWithPassword(executor, { email, password });
    await writeSessionCookie(session.token, session.expiresAt);
  } catch (error) {
    return { error: messageFrom(error) };
  }
  redirect("/account");
}

export async function signUpAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  try {
    assertRateLimit(`sign-up:${email.trim().toLowerCase()}`);
    const executor = await getExecutor();
    const session = await signUpHomeowner(executor, { email, password });
    await writeSessionCookie(session.token, session.expiresAt);
  } catch (error) {
    return { error: messageFrom(error) };
  }
  redirect("/account");
}

export async function signOutAction(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    const executor = await getExecutor();
    await revokePresentedSession(executor, token);
  }
  store.delete(SESSION_COOKIE);
  redirect("/");
}

export async function updateBusinessRuleAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  try {
    const executor = await getExecutor();
    await withRole(executor, session.userId, (sql) =>
      changeBusinessRule(sql, {
        ruleKey: String(formData.get("ruleKey") ?? ""),
        rawValue: String(formData.get("value") ?? ""),
      }),
    );
  } catch (error) {
    return { error: messageFrom(error) };
  }
  redirect("/admin/rules?updated=1");
}

async function writeSessionCookie(token: string, expires: Date): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

function assertRateLimit(key: string): void {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(
    (timestamp) => now - timestamp < 15 * 60 * 1000,
  );
  if (recent.length >= 8) {
    throw new Error("Too many attempts. Wait a few minutes and try again.");
  }
  recent.push(now);
  attempts.set(key, recent);
}

function messageFrom(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return "Something went wrong. Try again.";
}

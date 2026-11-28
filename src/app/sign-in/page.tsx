import type { Metadata } from "next";
import Link from "next/link";
import { AuthForms } from "@/components/auth-forms";
import { getSession } from "@/server/session";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function SignInPage() {
  const session = await getSession();

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Sign in</h1>
        <p className="max-w-2xl text-muted">
          Local development accounts only. This adapter is the one
          authentication system and is meant to be replaced by Supabase Auth.
        </p>
      </div>
      {session ? (
        <p>
          Signed in as {session.email}.{" "}
          <Link href="/account" className="font-medium text-primary">
            Go to your account
          </Link>
          .
        </p>
      ) : (
        <AuthForms />
      )}
    </div>
  );
}

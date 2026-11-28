"use client";

import { useActionState } from "react";
import { signInAction, signUpAction } from "@/server/actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

const initial = { error: "" };

export function AuthForms() {
  const [signInState, signIn, signInPending] = useActionState(
    signInAction,
    initial,
  );
  const [signUpState, signUp, signUpPending] = useActionState(
    signUpAction,
    initial,
  );

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <form action={signIn} className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold">Sign in</h2>
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          error={signInState.error}
        />
        <Button type="submit" disabled={signInPending}>
          {signInPending ? "Signing in" : "Sign in"}
        </Button>
      </form>
      <form action={signUp} className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold">Create a homeowner account</h2>
        <p className="text-sm text-muted">
          New accounts receive the homeowner role only. Other roles are granted
          by a super administrator.
        </p>
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={12}
          required
          hint="At least 12 characters."
          error={signUpState.error}
        />
        <Button type="submit" disabled={signUpPending}>
          {signUpPending ? "Creating account" : "Create account"}
        </Button>
      </form>
    </div>
  );
}

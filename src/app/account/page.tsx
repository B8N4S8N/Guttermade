import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signOutAction } from "@/server/actions";
import { getSession } from "@/server/session";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Account",
};

export default async function AccountPage() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }

  return (
    <div className="grid max-w-xl gap-6">
      <h1 className="text-4xl font-semibold tracking-tight">Account</h1>
      <dl className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
        <div>
          <dt className="text-sm text-muted">Email</dt>
          <dd className="text-lg">{session.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Roles</dt>
          <dd>
            <ul className="mt-2 grid gap-1">
              {session.roles.map((role) => (
                <li key={role} className="capitalize">
                  {role.replaceAll("_", " ")}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <form action={signOutAction}>
        <Button type="submit" variant="secondary">
          Sign out
        </Button>
      </form>
    </div>
  );
}

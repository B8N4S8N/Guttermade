import type { Metadata } from "next";
import Link from "next/link";
import { canChangeBusinessRules } from "@/modules/auth/authorization";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { listCurrentBusinessRules } from "@/modules/rules/queries";
import { RulesConsole } from "@/components/rules-console";
import { getSession } from "@/server/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Business rules",
};

export default async function BusinessRulesPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string }>;
}) {
  const session = await getSession();
  const params = await searchParams;
  if (!session) {
    return (
      <div className="grid gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Business rules</h1>
        <p>
          <Link href="/sign-in" className="font-medium text-primary">
            Sign in
          </Link>{" "}
          to continue.
        </p>
      </div>
    );
  }

  if (!canChangeBusinessRules(session.roles)) {
    return (
      <div className="grid gap-3" role="alert">
        <h1 className="text-4xl font-semibold tracking-tight">Business rules</h1>
        <p>Only a super administrator can view or change business rules.</p>
      </div>
    );
  }

  const executor = await getExecutor();
  const rules = await withRole(executor, session.userId, listCurrentBusinessRules);

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Business rules</h1>
        <p className="max-w-2xl text-muted">
          Changes append a new version. Proposed defaults stay proposed until a
          separate approval decision exists.
        </p>
      </div>
      {params.updated === "1" ? (
        <p role="status" className="rounded-2xl bg-surface px-4 py-3 text-sm">
          Saved a new rule version.
        </p>
      ) : null}
      <RulesConsole rules={rules} />
    </div>
  );
}

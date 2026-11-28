import type { Metadata } from "next";
import { listActiveServices } from "@/modules/catalog/queries";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { BookingWizard } from "@/components/booking-wizard";
import { getSession } from "@/server/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book",
};

type BookPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  const executor = await getExecutor();
  const [services, session, windowRow] = await Promise.all([
    withRole(executor, null, listActiveServices),
    getSession(),
    withRole(executor, null, (sql) =>
      sql.query<{ minutes: number }>("SELECT app.proposed_fulfillment_window_minutes() AS minutes"),
    ),
  ]);
  const windowMinutes = windowRow.rows[0]?.minutes ?? 0;
  const joined = first(params.waitlist) === "joined";

  return (
    <div className="grid gap-6">
      <h1 className="text-4xl font-semibold tracking-tight">Book gutter cleaning</h1>
      {joined ? (
        <p role="status" className="rounded-3xl border border-border bg-surface p-6">
          You are on the waitlist. That did not create a booking or a job.
        </p>
      ) : null}
      <BookingWizard
        services={services.map((service) => ({
          slug: service.slug,
          name: service.name,
          summary: service.summary,
          amountCents: service.amountCents,
          stories: service.stories,
        }))}
        windowMinutes={windowMinutes}
        signedInEmail={session?.email ?? null}
        initialAddress={{
          line1: first(params.line1),
          city: first(params.city),
          stateCode: first(params.stateCode),
          postalCode: first(params.postalCode),
        }}
      />
    </div>
  );
}

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

import { listActiveServices } from "@/modules/catalog/queries";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { formatUsdFromCents } from "@/modules/money";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const executor = await getExecutor();
  const services = await withRole(executor, null, listActiveServices);

  return (
    <div className="grid gap-10">
      <section className="grid gap-4">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          Jobs, not leads
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Residential gutter cleaning, purchased as a job.
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          GutterMade sells a finished service to the homeowner and gives the
          purchased job to an approved contractor. Booking and payment are not
          open in this foundation build.
        </p>
      </section>
      <section aria-labelledby="services-heading" className="grid gap-4">
        <h2 id="services-heading" className="text-2xl font-semibold">
          Launch services
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.slug}
              className="grid gap-3 rounded-3xl border border-border bg-surface p-6"
            >
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <p className="numeric text-4xl font-semibold">
                {formatUsdFromCents(service.amountCents)}
              </p>
              <p className="text-muted">{service.summary}</p>
              <p className="text-sm text-muted">
                {service.requiresTradeLicense
                  ? "Requires a verified trade license."
                  : "No trade license required."}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

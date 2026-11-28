import type { Metadata } from "next";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { listSeededMarkets } from "@/modules/geography/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Markets",
};

const statusLabels: Record<string, string> = {
  planned: "Planned",
  waitlist: "Waitlist",
  recruitment: "Contractor recruitment",
  limited_launch: "Limited launch",
  active: "Active",
  paused: "Paused",
};

export default async function MarketsPage() {
  const executor = await getExecutor();
  const markets = await withRole(executor, null, listSeededMarkets);

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Markets</h1>
        <p className="max-w-2xl text-muted">
          Coverage is stored as country, state, county, city, ZIP code, and
          polygon. This page lists markets that exist in the database. It does
          not invent city pages or claim that crews are available.
        </p>
      </div>
      <ul className="grid gap-4">
        {markets.map((market) => (
          <li
            key={market.slug}
            className="grid gap-3 rounded-3xl border border-border bg-surface p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-semibold">
                {market.name}
                {market.stateName ? `, ${market.countryCode}` : ""}
              </h2>
              <p className="text-sm font-medium text-primary">
                {statusLabels[market.status] ?? market.status}
              </p>
            </div>
            {market.places.length > 0 ? (
              <div>
                <h3 className="text-sm font-medium text-muted">
                  Places represented in this state
                </h3>
                <ul className="mt-2 grid gap-1">
                  {market.places.map((place) => (
                    <li key={`${place.county}-${place.city}-${place.postalCode}`}>
                      {place.city}, {place.county} County
                      {place.postalCode ? ` ${place.postalCode}` : ""}
                      {place.bookable
                        ? ". A booking can be accepted for this ZIP in this database. Contractor coverage is not claimed."
                        : ""}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-muted">No cities are recorded for this market yet.</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

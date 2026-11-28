import Link from "next/link";
import { listActiveServices } from "@/modules/catalog/queries";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { listSeededMarkets } from "@/modules/geography/queries";
import { formatUsdFromCents } from "@/modules/money";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const executor = await getExecutor();
  const services = await withRole(executor, null, listActiveServices);
  const markets = await withRole(executor, null, listSeededMarkets);
  const bookable = markets.flatMap((market) =>
    market.places
      .filter((place) => place.bookable && place.postalCode)
      .map((place) => ({
        market: market.name,
        status: market.status,
        label: `${place.city}, ${place.county} County ${place.postalCode}`,
      })),
  );

  return (
    <div className="grid gap-16">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="grid gap-4">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Jobs, not leads
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Gutter cleaning. Simplified.
          </h1>
          <p className="max-w-2xl text-lg text-muted">
            Two flat rates. Local professionals. Book in seconds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#book"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-white"
            >
              Get my gutters cleaned
            </Link>
            <Link
              href="/contractors"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-semibold"
            >
              Become a contractor
            </Link>
          </div>
        </div>
        <form id="book" action="/book" className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
          <h2 className="text-xl font-semibold">Check an address</h2>
          <label className="grid gap-2 text-sm font-medium">
            Street address
            <input name="line1" required autoComplete="street-address" className="min-h-11 rounded-2xl border border-border bg-surface px-4 text-base font-normal" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            City
            <input name="city" required autoComplete="address-level2" className="min-h-11 rounded-2xl border border-border bg-surface px-4 text-base font-normal" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-2 text-sm font-medium">
              State
              <input name="stateCode" required maxLength={2} autoComplete="address-level1" className="min-h-11 rounded-2xl border border-border bg-surface px-4 text-base font-normal" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              ZIP code
              <input name="postalCode" required inputMode="numeric" autoComplete="postal-code" className="min-h-11 rounded-2xl border border-border bg-surface px-4 text-base font-normal" />
            </label>
          </div>
          <Button type="submit">Continue</Button>
          <ul className="grid gap-1 text-sm text-muted">
            {services.map((service) => (
              <li key={service.slug}>
                {service.name}: <span className="numeric text-foreground">{formatUsdFromCents(service.amountCents)}</span>
              </li>
            ))}
          </ul>
        </form>
      </section>

      <section className="grid gap-4" aria-labelledby="services-heading">
        <h2 id="services-heading" className="text-2xl font-semibold">Two services</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug} className="grid gap-3 rounded-3xl border border-border bg-surface p-6">
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <p className="numeric text-4xl font-semibold">{formatUsdFromCents(service.amountCents)}</p>
              <p className="text-muted">{service.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-2xl font-semibold">How booking works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          <li className="rounded-3xl border border-border bg-surface p-6">1. Enter the property address.</li>
          <li className="rounded-3xl border border-border bg-surface p-6">2. Choose the single-story or two-story price.</li>
          <li className="rounded-3xl border border-border bg-surface p-6">3. Pay in the sandbox. A job is recorded only after that payment is accepted.</li>
        </ol>
      </section>

      <section className="grid gap-3" aria-labelledby="coverage-heading">
        <h2 id="coverage-heading" className="text-2xl font-semibold">Actual service coverage</h2>
        {bookable.length > 0 ? (
          <ul className="grid gap-2">
            {bookable.map((place) => (
              <li key={place.label}>
                {place.label} can accept a booking in this database. The {place.market} market status is {place.status}. This is not contractor coverage, and no crew is claimed to be available.
              </li>
            ))}
          </ul>
        ) : (
          <p>No place in this database is marked as accepting bookings.</p>
        )}
        <p className="text-muted">
          Every other address can join a waitlist. Waitlist entries do not create jobs.
        </p>
        <Link href="/markets" className="text-sm font-medium text-primary">See recorded markets</Link>
      </section>

      <section className="grid gap-2" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading" className="text-2xl font-semibold">Reviews</h2>
        <p className="text-muted">No verified reviews yet. This page will not show a review until a completed service has one.</p>
      </section>

      <section className="grid gap-2" aria-labelledby="recovery-heading">
        <h2 id="recovery-heading" className="text-2xl font-semibold">Service recovery</h2>
        <p className="text-muted">
          Replacement and refund terms are not approved. This page does not promise a replacement contractor, a deadline, or a refund.
        </p>
      </section>

      <section className="grid gap-2" aria-labelledby="mission-heading">
        <h2 id="mission-heading" className="text-2xl font-semibold">Real work. Real opportunity.</h2>
        <p className="max-w-2xl text-muted">
          GutterMade is built around recovery, rebuilding lives, and jobs rather than leads. Participation in recovery is not required to book or, later, to work. No contribution percentage is advertised, because that program is not approved.
        </p>
      </section>

      <section className="grid gap-3 rounded-3xl border border-border bg-surface p-6" aria-labelledby="recruit-heading">
        <h2 id="recruit-heading" className="text-2xl font-semibold">Real jobs. Your schedule. Your business.</h2>
        <p className="text-muted">Skip the estimates. Claim paid gutter cleaning jobs in your area.</p>
        <p className="text-sm text-muted">Contractor applications are not open in this phase.</p>
        <Link href="/contractors" className="text-sm font-medium text-primary">Become a contractor</Link>
      </section>

      <section className="grid gap-4" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-semibold">Questions</h2>
        <div className="grid gap-4">
          <article className="grid gap-1">
            <h3 className="font-semibold">What do the two prices include?</h3>
            <p className="text-muted">Accessible gutter debris, downspout openings, a drainage check where it is safe, cleanup of debris from the service, photos, and a completion report. The report is not available until a later phase.</p>
          </article>
          <article className="grid gap-1">
            <h3 className="font-semibold">What is not included?</h3>
            <p className="text-muted">Repairs, installation, guards, roof cleaning, soft washing, window washing, and commercial buildings. There is no footage or square-footage price.</p>
          </article>
          <article className="grid gap-1">
            <h3 className="font-semibold">Will a contractor be assigned?</h3>
            <p className="text-muted">Not in this phase. A paid booking is recorded as a job and shown as finding a contractor. Claiming is not built yet.</p>
          </article>
          <article className="grid gap-1">
            <h3 className="font-semibold">Is the card charged?</h3>
            <p className="text-muted">No. Checkout uses a sandbox adapter. A declined sandbox card does not create a job.</p>
          </article>
        </div>
      </section>

      <footer className="grid gap-3 border-t border-border pt-6 text-sm text-muted">
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <Link href="/markets">Markets</Link>
          <Link href="/support">Support</Link>
          <Link href="/sign-in">Sign in</Link>
          <Link href="/bookings">Bookings</Link>
        </nav>
        <p>Legal terms, cancellation rules, and tax treatment are not approved. Nothing on this page is a production charge.</p>
      </footer>
    </div>
  );
}

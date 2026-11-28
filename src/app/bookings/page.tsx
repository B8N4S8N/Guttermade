import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { customerStatusLabel, listCustomerBookings } from "@/modules/bookings/queries";
import { formatWindow } from "@/modules/bookings/schedule";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { formatUsdFromCents } from "@/modules/money";
import { CustomerNav } from "@/components/customer-nav";
import { getSession } from "@/server/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bookings",
};

export default async function BookingsPage() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in?next=/bookings");
  }
  const executor = await getExecutor();
  const bookings = await withRole(executor, session.userId, listCustomerBookings);
  const current = bookings.find((booking) => booking.status === "matching" || booking.status === "confirmed");

  return (
    <div className="grid gap-6">
      <CustomerNav current="/bookings" />
      <h1 className="text-4xl font-semibold tracking-tight">Bookings</h1>
      {current ? (
        <article className="grid gap-3 rounded-3xl border border-border bg-surface p-6">
          <h2 className="text-xl font-semibold">Current booking</h2>
          <BookingFacts booking={current} />
          <Link href={`/bookings/${current.id}`} className="text-sm font-medium text-primary">
            Booking tracking
          </Link>
        </article>
      ) : (
        <p className="text-muted">You do not have a current booking.</p>
      )}
      {bookings.some((booking) => booking.status === "payment_failed") ? (
        <p className="text-sm text-muted">A declined sandbox payment is listed below. It did not create a job.</p>
      ) : null}
      {bookings.length > 0 ? (
        <ul className="grid gap-3">
          {bookings.map((booking) => (
            <li key={booking.id} className="rounded-3xl border border-border bg-surface p-6">
              <Link href={`/bookings/${booking.id}`} className="font-semibold">
                {booking.confirmationCode ?? "Payment attempt"} · {customerStatusLabel(booking.status)}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <Link href="/book" className="text-sm font-medium text-primary">
        Book another cleaning
      </Link>
      <p className="text-sm text-muted">Service reports, seasonal reminders, and messages are not available in this phase.</p>
    </div>
  );
}

function BookingFacts({
  booking,
}: {
  booking: Awaited<ReturnType<typeof listCustomerBookings>>[number];
}) {
  const starts = booking.windowStartsAt ? new Date(booking.windowStartsAt) : null;
  const ends = booking.windowEndsAt ? new Date(booking.windowEndsAt) : null;
  return (
    <dl className="grid gap-3">
      <div>
        <dt className="text-sm text-muted">Status</dt>
        <dd>{customerStatusLabel(booking.status)}</dd>
      </div>
      <div>
        <dt className="text-sm text-muted">Service</dt>
        <dd>
          {booking.serviceName}
          {booking.amountCents != null ? ` · ${formatUsdFromCents(booking.amountCents)}` : ""}
        </dd>
      </div>
      <div>
        <dt className="text-sm text-muted">Saved property</dt>
        <dd>{booking.line1}, {booking.city}, {booking.stateCode} {booking.postalCode}</dd>
      </div>
      {starts && ends ? (
        <div>
          <dt className="text-sm text-muted">Proposed window</dt>
          <dd>{formatWindow(starts, ends)}</dd>
        </div>
      ) : null}
    </dl>
  );
}

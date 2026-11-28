import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { customerStatusLabel, listCustomerBookings } from "@/modules/bookings/queries";
import { formatWindow } from "@/modules/bookings/schedule";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { formatUsdFromCents } from "@/modules/money";
import { CustomerNav } from "@/components/customer-nav";
import { getSession } from "@/server/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Booking",
};

type BookingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookingDetailPage({ params }: BookingPageProps) {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  const { id } = await params;
  const executor = await getExecutor();
  const bookings = await withRole(executor, session.userId, listCustomerBookings);
  const booking = bookings.find((item) => item.id === id);
  if (!booking) {
    notFound();
  }
  const booked = booking.status === "matching" || booking.status === "confirmed";
  const starts = booking.windowStartsAt ? new Date(booking.windowStartsAt) : null;
  const ends = booking.windowEndsAt ? new Date(booking.windowEndsAt) : null;

  return (
    <div className="grid gap-6">
      <CustomerNav current="/bookings" />
      {booked ? <h1 className="text-4xl font-semibold tracking-tight">You&apos;re booked.</h1> : (
        <h1 className="text-4xl font-semibold tracking-tight">{customerStatusLabel(booking.status)}</h1>
      )}
      <dl className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
        <div>
          <dt className="text-sm text-muted">Confirmation number</dt>
          <dd className="text-lg">{booking.confirmationCode ?? "None. This attempt did not create a job."}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Status</dt>
          <dd>{customerStatusLabel(booking.status)}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Service address</dt>
          <dd>{booking.line1}, {booking.city}, {booking.stateCode} {booking.postalCode}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Service</dt>
          <dd>
            {booking.serviceName}
            {booking.amountCents != null ? ` · ${formatUsdFromCents(booking.amountCents)}` : ""}
          </dd>
        </div>
        {starts && ends ? (
          <div>
            <dt className="text-sm text-muted">Expected completion window</dt>
            <dd>{formatWindow(starts, ends)}. This is the stored proposal, not a capacity guarantee.</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-sm text-muted">Matching</dt>
          <dd>
            {booking.jobStatus === "available"
              ? "Finding your contractor. Nobody is assigned, and claiming is not open."
              : "No marketplace job was created."}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Payment</dt>
          <dd>
            {booking.paymentStatus === "succeeded" || booking.paymentStatus === "authorized"
              ? `Sandbox payment ${booking.paymentStatus}. No bank was charged.`
              : "Sandbox payment failed. No bank was charged."}
          </dd>
        </div>
      </dl>
      <p>
        <Link href="/support" className="text-sm font-medium text-primary">Support</Link>
      </p>
    </div>
  );
}

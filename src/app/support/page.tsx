import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support",
};

export default function SupportPage() {
  return (
    <div className="grid max-w-2xl gap-4">
      <h1 className="text-4xl font-semibold tracking-tight">Support</h1>
      <p>
        Support cases are not open in this phase. Keep the confirmation number on a paid booking.
        A declined sandbox payment has no confirmation number and did not create a job.
      </p>
      <Link href="/bookings" className="text-sm font-medium text-primary">View bookings</Link>
    </div>
  );
}

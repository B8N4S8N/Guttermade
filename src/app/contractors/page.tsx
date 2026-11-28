import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contractors",
};

export default function ContractorsPage() {
  return (
    <div className="grid max-w-2xl gap-4">
      <h1 className="text-4xl font-semibold tracking-tight">Real jobs. Your schedule. Your business.</h1>
      <p className="text-lg text-muted">Skip the estimates. Claim paid gutter cleaning jobs in your area.</p>
      <p>
        Contractor applications, memberships, and job claiming are not open. This page does not collect an application.
      </p>
      <Link href="/" className="text-sm font-medium text-primary">Back to GutterMade</Link>
    </div>
  );
}

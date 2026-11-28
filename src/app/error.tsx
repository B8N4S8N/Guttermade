"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className="grid max-w-xl gap-4">
      <h1 className="text-3xl font-semibold">This page could not be loaded.</h1>
      <p className="text-muted">
        The catalog and account data come from the local database. Retry, or
        check that the database finished starting.
      </p>
      <Button type="button" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}

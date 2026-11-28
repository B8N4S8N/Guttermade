export default function Loading() {
  return (
    <div className="grid gap-4" aria-busy="true" aria-live="polite">
      <p className="sr-only">Loading</p>
      <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-border" />
      <div className="h-24 animate-pulse rounded-3xl bg-border" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-40 animate-pulse rounded-3xl bg-border" />
        <div className="h-40 animate-pulse rounded-3xl bg-border" />
      </div>
    </div>
  );
}

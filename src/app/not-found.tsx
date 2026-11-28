import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid max-w-xl gap-4">
      <h1 className="text-3xl font-semibold">That page is not here.</h1>
      <p className="text-muted">
        <Link href="/" className="font-medium text-primary">
          Back to GutterMade
        </Link>
      </p>
    </div>
  );
}

import Link from "next/link";
import { cookies } from "next/headers";
import { ThemeToggle } from "@/components/theme-toggle";
import { Wordmark } from "@/components/wordmark";
import { getSession } from "@/server/session";

export async function SiteHeader() {
  const session = await getSession();
  const theme = (await cookies()).get("gm_theme")?.value;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3">
        <Link href="/" className="order-1 mr-auto inline-flex min-h-11 items-center pr-2 sm:mr-0">
          <Wordmark />
        </Link>
        <div className="order-2 sm:order-3">
          <ThemeToggle initialDark={theme === "dark"} />
        </div>
        <nav aria-label="Primary" className="order-3 flex w-full flex-wrap items-center gap-1 sm:order-2 sm:w-auto sm:flex-1">
          <HeaderLink href="/markets">Markets</HeaderLink>
          {session ? (
            <>
              <HeaderLink href="/bookings">Bookings</HeaderLink>
              <HeaderLink href="/account">Account</HeaderLink>
            </>
          ) : (
            <HeaderLink href="/sign-in">Sign in</HeaderLink>
          )}
          {session?.roles.includes("super_administrator") ? (
            <HeaderLink href="/admin/rules">Business rules</HeaderLink>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

function HeaderLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-foreground"
    >
      {children}
    </Link>
  );
}

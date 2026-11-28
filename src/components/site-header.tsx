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
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
        <Link href="/" className="min-h-11 inline-flex items-center pr-2">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="flex flex-1 flex-wrap items-center gap-1">
          <HeaderLink href="/markets">Markets</HeaderLink>
          {session ? (
            <HeaderLink href="/account">Account</HeaderLink>
          ) : (
            <HeaderLink href="/sign-in">Sign in</HeaderLink>
          )}
          {session?.roles.includes("super_administrator") ? (
            <HeaderLink href="/admin/rules">Business rules</HeaderLink>
          ) : null}
        </nav>
        <ThemeToggle initialDark={theme === "dark"} />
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

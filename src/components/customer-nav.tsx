import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/bookings", label: "Bookings" },
  { href: "/messages", label: "Messages" },
  { href: "/account", label: "Account" },
];

export function CustomerNav({ current }: { current: string }) {
  return (
    <nav aria-label="Customer" className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link.href === current ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium ${
            link.href === current ? "bg-primary text-white" : "bg-surface text-foreground"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

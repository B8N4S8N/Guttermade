"use client";

export function ThemeToggle({ initialDark }: { initialDark: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={initialDark}
      onClick={(event) => {
        const next = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", next);
        document.cookie = `gm_theme=${next ? "dark" : "light"}; path=/; max-age=31536000; samesite=lax`;
        event.currentTarget.setAttribute("aria-pressed", String(next));
      }}
      className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground"
    >
      Light or dark
    </button>
  );
}

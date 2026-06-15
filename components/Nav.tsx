import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

/** Sticky top nav. Anchor links jump to landing sections; sub-pages are routes. */
export default function Nav() {
  const links = [
    { label: "Demo", href: "/#demo" },
    { label: "How it works", href: "/#how" },
    { label: "Eval", href: "/eval" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight">
          kaushik<span className="text-accent">.</span>pranay
        </Link>
        <div className="flex items-center gap-1">
          <div className="hidden gap-1 sm:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

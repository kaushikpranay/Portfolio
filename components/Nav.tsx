import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const links = [
    { label: "Enterprise Fit", href: "/#enterprise-fit" },
    { label: "Work", href: "/#work" },
    { label: "Demo", href: "/#demo" },
    { label: "About", href: "/#about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight">
          kaushik<span className="text-accent">.</span>pranay
        </Link>

        <div className="flex items-center gap-1">
          <div className="hidden gap-1 sm:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <a
            href="#contact"
            className="ml-1 hidden rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-bg sm:block"
          >
            Connect
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

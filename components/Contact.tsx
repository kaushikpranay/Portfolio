import { profile } from "@/lib/content";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
    { label: "GitHub", value: profile.githubLabel, href: profile.github },
    { label: "Résumé", value: "resume.pdf", href: profile.resumePdf },
  ];
  return (
    <section id="contact">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Get in touch</h2>
        <p className="mt-3 max-w-prose text-muted">
          Open to Generative AI / LLM Engineer roles. The fastest way to reach me is email.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-faint"
            >
              <span className="font-mono text-xs uppercase tracking-wide text-faint">{l.label}</span>
              <span className="font-mono text-sm text-fg group-hover:text-accent">{l.value} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center md:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Next step</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Ready to build reliable, high-impact enterprise AI systems.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          If my background matches what your team is building, I would be glad to discuss an AI engineering opportunity.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg hover:opacity-90"
          >
            Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium hover:border-faint"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumePdf}
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium hover:border-faint"
          >
            Resume
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-faint">
          <span>{profile.email}</span>
          <span>{profile.linkedinLabel}</span>
          <span>{profile.githubLabel}</span>
        </div>
      </div>
    </section>
  );
}

import { about, profile, resume } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="border-b border-border bg-surface-2">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{about.title}</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{about.body}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {about.credentials.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted"
                >
                  {c}
                </span>
              ))}
            </div>

            {/* current role, from the résumé */}
            <div className="mt-8 rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">
                  {resume.experience.title} ·{" "}
                  <span className="text-muted">{resume.experience.company}</span>
                </h3>
                <span className="font-mono text-xs text-faint">{resume.experience.dates}</span>
              </div>
              <div className="mt-4 space-y-4">
                {resume.experience.sections.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-xs font-semibold text-fg">{section.title}</h4>
                    <ul className="mt-2 space-y-1.5">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* skills + education, from the résumé */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-faint">Stack</h3>
              <dl className="space-y-2.5">
                {Object.entries(resume.skills).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold text-fg">{k}</dt>
                    <dd className="font-mono text-xs leading-relaxed text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-2 font-mono text-xs uppercase tracking-wide text-faint">Education</h3>
              <p className="text-sm font-semibold">{resume.education.degree}</p>
              <p className="text-sm text-muted">{resume.education.school}</p>
              <p className="mt-1 font-mono text-xs text-faint">
                {resume.education.date} · {resume.education.cgpa}
              </p>
            </div>
            <a
              href={profile.resumePdf}
              className="block rounded-xl border border-accent/40 bg-accent/10 p-4 text-center text-sm font-medium text-accent transition-colors hover:bg-accent/20"
            >
              ↓ Download résumé (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

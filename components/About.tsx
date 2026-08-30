import { about, profile, resume } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="border-b border-border bg-surface-2">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">About</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              AI engineering with measurable outcomes.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{about.body}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {about.credentials.map((credential) => (
                <span key={credential} className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
                  {credential}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">
                  {resume.experience.title} · <span className="text-muted">{resume.experience.company}</span>
                </h3>
                <span className="font-mono text-xs text-faint">{resume.experience.dates}</span>
              </div>

              <div className="mt-5 space-y-5">
                {resume.experience.sections.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-fg">{section.title}</h4>
                    <ul className="mt-2 space-y-2">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-faint">Core stack</h3>
              <dl className="space-y-3">
                {Object.entries(resume.skills).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs font-semibold">{key}</dt>
                    <dd className="mt-1 font-mono text-xs leading-relaxed text-muted">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-2 font-mono text-xs uppercase tracking-wide text-faint">Education</h3>
              <p className="text-sm font-semibold">{resume.education.degree}</p>
              <p className="text-sm text-muted">{resume.education.school}</p>
              <p className="mt-1 font-mono text-xs text-faint">{resume.education.date} · {resume.education.cgpa}</p>
            </div>

            <a
              href={profile.resumePdf}
              className="block rounded-xl border border-accent/40 bg-accent/10 p-4 text-center text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              Download resume ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

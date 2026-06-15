import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-2">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row">
        <p className="font-mono text-xs text-faint">© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-4 font-mono text-xs text-faint">
          <a href={`mailto:${profile.email}`} className="hover:text-fg">email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">linkedin</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">github</a>
          <a href={profile.resumePdf} className="hover:text-fg">résumé</a>
        </div>
      </div>
    </footer>
  );
}

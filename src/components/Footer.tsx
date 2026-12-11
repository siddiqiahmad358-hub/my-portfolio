import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '@/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-ink-900/50">
      <div className="section-shell flex flex-col items-center gap-6 py-10 text-center">
        <p className="font-display text-base font-semibold text-white">{profile.name}</p>
        <p className="max-w-md text-sm text-slate-400">{profile.title} — crafting the web, one project at a time.</p>

        <div className="flex items-center gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/50 hover:text-white"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-white"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet2-400/50 hover:text-white"
          >
            <Mail size={17} />
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs text-slate-500 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-slate-600">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

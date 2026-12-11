import { FolderGit2, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profile } from '@/content';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* Animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 animate-float-slow rounded-full bg-brand-600/25 blur-[130px]" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 animate-float-slower rounded-full bg-accent-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-float-slow rounded-full bg-violet2-500/15 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)',
          }}
        />
      </div>

      <div className="section-shell relative z-10 grid items-center gap-14 py-20 md:grid-cols-[1.15fr_0.85fr]">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
            <Sparkles size={13} className="text-accent-400" />
            {profile.resumeHeadline}
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{profile.name}</span>
            <span className="mt-3 block text-2xl font-semibold text-slate-300 sm:text-3xl lg:text-4xl">
              {profile.title}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              <FolderGit2 size={18} />
              View My Projects
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/50 hover:text-white hover:shadow-glow"
            >
              <Github size={19} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-white hover:shadow-glow-cyan"
            >
              <Linkedin size={19} />
            </a>
            <span className="ml-2 hidden text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:block">
              {profile.location}
            </span>
          </div>
        </div>

        {/* Profile picture placeholder */}
        <div className="mx-auto w-full max-w-xs md:max-w-sm">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-brand-600/40 via-violet2-500/30 to-accent-500/40 blur-2xl animate-pulse-soft"
            />
            <div
              aria-hidden
              className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-brand-500 via-violet2-400 to-accent-400 animate-spin-slow"
            />
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-full border border-white/10 bg-ink-800 shadow-card">
              {/* Replace the src with your own photo. Keep the label for accessibility. */}
              <img
                src="/profile.png"
                alt={`Profile picture placeholder for ${profile.name}`}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-9 w-5 rounded-full border border-white/20 p-1">
          <div className="mx-auto h-1.5 w-1 animate-bounce rounded-full bg-brand-400" />
        </div>
      </div>
    </section>
  );
}

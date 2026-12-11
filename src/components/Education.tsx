import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { timeline, type TimelineEntry } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from './SectionHeading';

const kindMeta: Record<TimelineEntry['kind'], { icon: typeof Briefcase; label: string }> = {
  experience: { icon: Briefcase, label: 'Experience' },
  education: { icon: GraduationCap, label: 'Education' },
  certification: { icon: Award, label: 'Certification' },
};

export default function Education() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="education" ref={ref} className="relative py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-accent-500/10 blur-[120px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Journey"
          title="Education & Certifications"
          subtitle="My educational background and certifications reflect my learning journey and continuous growth in technology and software development."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div
            aria-hidden
            className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-brand-500/60 via-violet2-500/40 to-transparent sm:left-1/2"
          />

          <ol className="space-y-8">
            {timeline.map((entry, i) => {
              const meta = kindMeta[entry.kind];
              const Icon = meta.icon;
              const left = i % 2 === 0;

              return (
                <li
                  key={entry.id}
                  className={`reveal relative flex ${left ? 'sm:justify-start' : 'sm:justify-end'}`}
                  style={{ '--reveal-delay': `${i * 120}ms` } as React.CSSProperties}
                >
                  {/* Node */}
                  <span className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-ink-800 text-brand-300 shadow-card sm:left-1/2 sm:-translate-x-1/2">
                    <Icon size={17} />
                  </span>

                  <div
                    className={`glass-card glass-card-hover ml-14 w-full p-5 sm:ml-0 sm:w-[calc(50%-3rem)] ${
                      left ? '' : ''
                    }`}
                  >
                    <span className="chip !text-[10px] !uppercase !tracking-[0.18em] !text-accent-300">
                      {meta.label}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-white">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-400">{entry.subtitle}</p>
                    <p className="mt-1.5 font-mono text-[11px] tracking-wide text-brand-300">
                      {entry.period}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {entry.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                        >
                          <span
                            aria-hidden
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-brand-400 to-accent-400"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

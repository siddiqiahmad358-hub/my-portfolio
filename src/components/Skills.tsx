import { skillCategories } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from './SectionHeading';

// Simple wordmark tiles for technologies (official brand SVGs vary in
// availability; these monogram tiles keep the design consistent).
function SkillBadge({ name }: { name: string }) {
  const initials = name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <div
      className="group/skill flex items-center gap-3 rounded-xl border border-white/[0.07] bg-ink-800/60 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-ink-700/70 hover:shadow-glow"
      title={name}
    >
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600/50 to-accent-500/40 font-mono text-[11px] font-semibold text-white transition-transform duration-300 group-hover/skill:scale-110"
      >
        {initials}
      </span>
      <span className="text-sm font-medium text-slate-300 transition-colors group-hover/skill:text-white">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="relative py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[130px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="The technologies, tools, and platforms I use to build modern web applications, mobile apps, and AI-powered projects."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, ci) => (
            <div
              key={category.id}
              className="reveal glass-card glass-card-hover flex flex-col p-6 sm:p-7"
              style={{ '--reveal-delay': `${ci * 100}ms` } as React.CSSProperties}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/50 to-accent-500/35 text-white">
                  <category.icon size={21} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">{category.blurb}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

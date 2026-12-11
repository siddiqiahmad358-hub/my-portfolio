import { ExternalLink, Github } from 'lucide-react';
import { projects } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Featured work"
          subtitle="A selection of projects I've built to explore new technologies, solve problems, and showcase my development skills."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="reveal glass-card glass-card-hover group flex flex-col overflow-hidden"
              style={{ '--reveal-delay': `${i * 120}ms` } as React.CSSProperties}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot placeholder`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip hover:border-brand-400/40 hover:text-white">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-brand-400 to-accent-400"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-3 pt-6">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 !px-4 !py-2.5 !text-xs"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  ) : (
                    <span
                      className="flex-1 cursor-not-allowed rounded-xl border border-dashed border-white/15 px-4 py-2.5 text-center font-display text-xs font-semibold text-slate-500"
                      title="Add your demo URL in the content file to enable this button"
                    >
                      Add demo link
                    </span>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="btn-secondary !px-4 !py-2.5"
                    >
                      <Github size={16} />
                    </a>
                  ) : (
                    <span
                      className="inline-flex cursor-not-allowed items-center justify-center rounded-xl border border-dashed border-white/15 px-4 py-2.5 text-slate-500"
                      title="Add your repository URL in the content file to enable this button"
                      aria-label="GitHub repository link not set yet"
                    >
                      <Github size={16} />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Compass, Lightbulb, MapPin } from 'lucide-react';
import { profile } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from './SectionHeading';

const interests = [
  {
    icon: Lightbulb,
    title: 'Development interests',
    text: 'I enjoy building modern web applications and exploring new technologies. My interests include full-stack development, AI-powered applications, mobile app development, and creating interactive user experiences.',
  },
  {
    icon: Compass,
    title: 'Expertise & approach',
    text: profile.aboutApproach,
  },
];

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About Me"
          title="A little about who I am"
          subtitle="An introduction to my background, interests, and how I like to work."
        />

        <div className="mt-14 grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Illustration / image placeholder */}
          <div className="reveal relative mx-auto w-full max-w-sm">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-600/30 to-accent-500/25 blur-2xl"
            />
            <div className="glass-card relative overflow-hidden rounded-3xl">
              <img
                src="./projects/about-me.png"
                alt="Developer workspace illustration placeholder"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="reveal text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.aboutIntro}
            </p>

            <div className="reveal grid gap-4" style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
              {interests.map((item) => (
                <div
                  key={item.title}
                  className="glass-card glass-card-hover flex gap-4 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/40 to-accent-500/30 text-brand-300">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal flex items-center gap-2 text-sm text-slate-400" style={{ '--reveal-delay': '200ms' } as React.CSSProperties}>
              <MapPin size={16} className="text-accent-400" />
              {profile.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

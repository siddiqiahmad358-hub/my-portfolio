import { useReveal } from '@/hooks/useReveal';

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="reveal mx-auto max-w-2xl text-center">
      <span className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent-400">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">{subtitle}</p>
    </div>
  );
}

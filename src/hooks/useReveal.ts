import { useEffect, useRef } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = [el, ...Array.from(el.querySelectorAll<HTMLElement>('.reveal'))].filter((t) =>
      t.classList.contains('reveal') ? true : t === el,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    if (el.classList.contains('reveal')) observer.observe(el);
    for (const t of targets) if (t !== el) observer.observe(t);

    return () => observer.disconnect();
  }, []);

  return ref;
}

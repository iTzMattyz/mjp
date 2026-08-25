import { useEffect } from 'react';

/**
 * One IntersectionObserver for the whole page: any element with a
 * `data-reveal` attribute fades up once it enters the viewport.
 * Components opt in with the attribute alone — no per-component wiring.
 */
export function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      // threshold MUST stay 0: an element taller than the (shrunk) root can
      // never reach a ratio like 0.1, and would stay invisible forever.
      // The negative bottom margin alone delays the trigger until the element
      // is genuinely in view.
      { rootMargin: '0px 0px -12% 0px', threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Inline style helper for staggering siblings inside a grid or list. */
export const revealDelay = (index: number, step = 70) =>
  ({ '--reveal-delay': `${index * step}ms` }) as React.CSSProperties;

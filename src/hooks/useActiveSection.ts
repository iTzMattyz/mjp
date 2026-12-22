import { useEffect, useState } from 'react';

/**
 * Scrollspy: returns the id of the section under the navbar, so it can be
 * highlighted, or '' when the visitor is in none of them (hero, contact).
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    // The observer only reports sections whose state changed, so remember the rest.
    const inBand = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) inBand.add(target.id);
          else inBand.delete(target.id);
        });

        // Two sections share the band at a boundary: the lower one is arriving.
        setActive(ids.filter((id) => inBand.has(id)).pop() ?? '');
      },
      // Band across the upper-middle of the viewport: a section counts as
      // "active" once its content sits under the navbar, not when it merely peeks in.
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

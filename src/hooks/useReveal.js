import { useEffect } from 'react';

/**
 * Scroll-reveal for static `.reveal` elements (IntersectionObserver adds `activeClass`).
 * `options` matches each page's original observer settings.
 */
export default function useReveal(activeClass, options, { skipWhenReducedMotion = false } = {}) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || (skipWhenReducedMotion && reduce)) {
      if (!skipWhenReducedMotion) els.forEach((el) => el.classList.add(activeClass));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(activeClass);
          obs.unobserve(entry.target);
        }
      });
    }, options);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeClass, options, skipWhenReducedMotion]);
}

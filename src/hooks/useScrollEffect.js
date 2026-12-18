import { useEffect } from 'react';

/** Runs `update` on scroll + resize (and once immediately). */
export default function useScrollEffect(update, { reduceMotion = false } = {}) {
  useEffect(() => {
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    const mq = reduceMotion ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (mq) mq.addEventListener('change', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (mq) mq.removeEventListener('change', update);
    };
  }, [update, reduceMotion]);
}

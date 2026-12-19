import { useEffect, useState } from 'react';

const TOP_THRESHOLD = 50;

/**
 * Sticky navbar (shared by all four pages). The nav is always visible.
 *  - heroSelector: element whose bottom edge toggles `nav--over-light` (omit for none)
 *  - scrolledAt: scrollY past which the `scrolled` class is set
 *  - hideOnceOverHero / blocked: accepted for backwards compatibility, no longer used
 * Also writes scroll progress (0..1) to --scroll-progress on <html>.
 * Returns the nav className.
 */
export default function useNavScroll({
  heroSelector,
  scrolledAt = 30,
  initialScrolled = true,
}) {
  const [scrolled, setScrolled] = useState(initialScrolled);
  const [overLight, setOverLight] = useState(false);

  useEffect(() => {
    let ticking = false;
    const root = document.documentElement;

    function update() {
      const y = Math.max(0, window.pageYOffset || root.scrollTop);
      if (heroSelector) {
        const heroEl = document.querySelector(heroSelector);
        setOverLight(heroEl ? y >= heroEl.offsetHeight - 80 : y > TOP_THRESHOLD);
      }
      setScrolled(y > scrolledAt);

      const max = (root.scrollHeight || document.body.scrollHeight) - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      root.style.setProperty('--scroll-progress', ratio.toFixed(4));
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [heroSelector, scrolledAt]);

  const className = ['nav', scrolled && 'scrolled', overLight && 'nav--over-light']
    .filter(Boolean).join(' ');

  return { className };
}

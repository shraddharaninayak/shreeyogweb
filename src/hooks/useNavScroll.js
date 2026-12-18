import { useEffect, useRef, useState } from 'react';

const SCROLL_DELTA = 6;
const TOP_THRESHOLD = 50;

/**
 * Smart hide/show navbar (shared by all four pages).
 *  - heroSelector: element whose bottom edge toggles `nav--over-light` (omit for none)
 *  - hideOnceOverHero: homepage behaviour – nav lives only over the hero
 *  - scrolledAt: scrollY past which the `scrolled` class is set near the top
 *  - blocked: true while the menu (or lightbox) is open, which pins the nav
 * Returns the nav className.
 */
export default function useNavScroll({
  heroSelector,
  hideOnceOverHero = false,
  scrolledAt = 30,
  initialScrolled = true,
  blocked = false,
}) {
  const [scrolled, setScrolled] = useState(initialScrolled);
  const [hidden, setHidden] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  useEffect(() => {
    let lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
    let ticking = false;

    function update() {
      const y = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
      const heroEl = heroSelector ? document.querySelector(heroSelector) : null;
      if (heroSelector) {
        setOverLight(heroEl ? y >= heroEl.offsetHeight - 80 : y > TOP_THRESHOLD);
      }

      if (hideOnceOverHero && heroEl) {
        setHidden(y > heroEl.offsetHeight * 0.55 && !blockedRef.current);
        setScrolled(y > scrolledAt);
        lastScrollY = y;
        ticking = false;
        return;
      }

      if (y <= TOP_THRESHOLD) {
        setHidden(false);
        setScrolled(y > scrolledAt);
        lastScrollY = y;
        ticking = false;
        return;
      }

      setScrolled(true);
      const diff = y - lastScrollY;
      if (Math.abs(diff) >= SCROLL_DELTA) {
        if (!blockedRef.current) {
          const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
          const isNearBottom = maxScroll > 0 && y >= maxScroll - 10;
          if (diff > 0 && y > TOP_THRESHOLD && !isNearBottom) setHidden(true);
          else if (diff < 0) setHidden(false);
        }
        lastScrollY = y;
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [heroSelector, hideOnceOverHero, scrolledAt]);

  // Closing the menu / a dialog brings the navbar back (as the original pages did).
  useEffect(() => {
    if (!blocked && !hideOnceOverHero) setHidden(false);
  }, [blocked, hideOnceOverHero]);

  const className = ['nav', scrolled && 'scrolled', hidden && 'nav--hidden', overLight && 'nav--over-light']
    .filter(Boolean).join(' ');

  return { className };
}

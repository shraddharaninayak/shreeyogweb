import { useEffect, useRef } from 'react';

const ENQUIRY_TRIGGERS = '[data-open-enquiry], .footer__nav a[href$="#contact"], .menu-overlay__link[href$="#contact"]';

/**
 * Document-level link behaviours that every original page script wired up:
 *  - in-page `#anchor` links scroll smoothly (honouring prefers-reduced-motion)
 *  - contact triggers close the menu and open the consultation popup
 * Runs in the capture phase so it wins over React Router's <Link> handling.
 */
export default function useSiteLinks({ onEnquire, closeMenu, extraTriggers = '', smoothBlock = 'start' }) {
  const ref = useRef({ onEnquire, closeMenu });
  ref.current = { onEnquire, closeMenu };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const selector = extraTriggers ? `${ENQUIRY_TRIGGERS}, ${extraTriggers}` : ENQUIRY_TRIGGERS;

    function onClick(e) {
      const el = e.target.closest('a, button');
      if (!el) return;

      if (el.matches(selector)) {
        e.preventDefault();
        e.stopPropagation();
        ref.current.closeMenu?.();
        ref.current.onEnquire('enquiry');
        return;
      }

      if (el.tagName === 'A') {
        const href = el.getAttribute('href');
        if (href && href.startsWith('#') && href !== '#') {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: smoothBlock });
          }
        }
      }
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [extraTriggers, smoothBlock]);
}

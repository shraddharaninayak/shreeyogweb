import { useEffect } from 'react';

let locks = 0;

/**
 * Mirrors the original `document.body.style.overflow = 'hidden'` while an overlay
 * (menu, enquiry modal, video modal, lightbox) is open. Reference-counted so
 * overlapping overlays cannot unlock each other.
 */
export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    locks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      locks -= 1;
      if (locks === 0) document.body.style.overflow = '';
    };
  }, [locked]);
}

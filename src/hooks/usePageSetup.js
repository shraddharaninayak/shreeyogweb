import { useLayoutEffect, useState } from 'react';

/**
 * Per-page document setup. The original site was four separate HTML pages with
 * their own <title>, meta description, <body> class and page stylesheet, so those
 * parts are applied on mount and fully reverted on unmount (keeps page CSS from
 * leaking across client-side routes).
 *
 * Returns `ready` – false until the page stylesheets have loaded, so the page is
 * never painted unstyled.
 */
export default function usePageSetup({ title, description, bodyClass, stylesheets = [] }) {
  const [ready, setReady] = useState(stylesheets.length === 0);

  useLayoutEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    const added = [];
    if (description) {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
      added.push(meta);
    }

    // Google Fonts use display=swap and must never block first paint.
    const blocking = stylesheets.filter((h) => !h.startsWith('https://fonts.googleapis.com'));
    let pending = blocking.length;
    if (pending === 0) setReady(true);
    let cancelled = false;
    const done = () => { pending -= 1; if (pending <= 0 && !cancelled) setReady(true); };
    stylesheets.forEach((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      if (blocking.includes(href)) { link.onload = done; link.onerror = done; }
      document.head.appendChild(link);
      added.push(link);
    });

    document.body.className = bodyClass || '';

    return () => {
      cancelled = true;
      document.title = prevTitle;
      added.forEach((el) => el.remove());
      document.body.className = '';
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ready;
}

import { useEffect } from 'react';

const SAFETY_MS = 8000;
const REDUCE = '(prefers-reduced-motion: reduce)';

/**
 * Controls the static #preloader markup in index.html (so it paints before JS).
 * - First Home visit per session: waits for the hero video (fetched by the inline script in
 *   index.html, progress shown in the bar), hands the blob to <video id="heroVideo">, then fades out.
 * - Any other route / repeat visit: fades the preloader out as soon as the app has mounted.
 */
export default function Preloader() {
  useEffect(() => {
    const pre = document.getElementById('preloader');
    const P = window.__pre;
    if (!pre || !P) return undefined;
    const reduce = window.matchMedia(REDUCE).matches;
    let finished = false;
    const timers = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      document.documentElement.classList.remove('is-preloading');
      const remove = () => pre.remove();
      if (reduce) { remove(); return; }
      pre.classList.add('is-hidden');
      pre.addEventListener('transitionend', remove, { once: true });
      setTimeout(remove, 1000);
    };

    if (!P.run) {
      if (!reduce) pre.classList.add('is-quick');
      requestAnimationFrame(() => requestAnimationFrame(finish));
      return () => timers.forEach(clearTimeout);
    }

    try { sessionStorage.setItem('sy_pre', '1'); } catch (_) { /* private mode */ }

    let poll;
    const safety = setTimeout(() => {
      if (P.ctl && !P.done) P.ctl.abort(); // slow network: let the <video> stream normally
      P.set(100);
      finish();
    }, SAFETY_MS);
    timers.push(safety);

    const attach = (video) => {
      const reveal = () => { P.set(100); setTimeout(finish, 150); };
      if (P.url && !P.failed) {
        video.src = P.url;
        video.load();
        if (video.readyState >= 3) reveal();
        else {
          video.addEventListener('canplay', reveal, { once: true });
          video.addEventListener('error', reveal, { once: true });
        }
      } else reveal();
    };

    poll = setInterval(() => {
      const video = document.getElementById('heroVideo');
      if (!video && !P.failed) return;
      if (!P.done) return;
      clearInterval(poll);
      if (!video) { finish(); return; }
      attach(video);
    }, 50);

    return () => { clearInterval(poll); timers.forEach(clearTimeout); };
  }, []);

  return null;
}

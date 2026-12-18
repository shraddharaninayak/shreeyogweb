import { useEffect } from 'react';

const qs = (sel, ctx) => (ctx || document).querySelector(sel);
const REDUCE = '(prefers-reduced-motion: reduce)';

/**
 * Homepage scroll/video choreography, ported 1:1 from the original script.js.
 * Per-frame transforms are written straight to element styles (as before):
 * driving them through React state would re-render on every scroll event.
 */

function heroVideoEffect() {
  const heroSection = qs('.hero');
  const heroVideo = qs('#heroVideo');
  if (!heroSection) return undefined;
  if (!heroVideo) { heroSection.classList.add('loaded'); return undefined; }

  const START_TIME = 18;
  let hasSeekedToStart = false;
  let isLooping = false;
  const timers = [];
  const cleanups = [];
  const on = (target, evt, fn, opts) => {
    target.addEventListener(evt, fn, opts);
    cleanups.push(() => target.removeEventListener(evt, fn, opts));
  };

  heroVideo.muted = true;
  heroVideo.playsInline = true;

  const seekToStart = () => {
    try { if (heroVideo.currentTime < START_TIME) heroVideo.currentTime = START_TIME; } catch (_) { /* not seekable yet */ }
  };
  const markReady = () => {
    hasSeekedToStart = true;
    heroVideo.classList.add('is-ready');
    heroSection.classList.add('loaded');
  };
  const playVideo = () => {
    if (heroVideo.paused) {
      const p = heroVideo.play();
      if (p !== undefined) p.catch(() => {});
    }
  };

  if (heroVideo.readyState >= 1) seekToStart();
  else on(heroVideo, 'loadedmetadata', seekToStart, { once: true });

  on(heroVideo, 'seeked', () => {
    isLooping = false;
    if (heroVideo.currentTime >= START_TIME - 0.5) markReady();
    playVideo();
  });
  on(heroVideo, 'playing', () => {
    if (heroVideo.currentTime >= START_TIME - 0.5) markReady();
  });

  // Safety fallback: reveal even on slow seek/network
  timers.push(setTimeout(() => {
    heroVideo.classList.add('is-ready');
    heroSection.classList.add('loaded');
  }, 1500));

  on(heroVideo, 'canplay', playVideo);
  on(heroVideo, 'canplaythrough', playVideo);
  on(heroVideo, 'pause', () => {
    if (!document.hidden && !isLooping) timers.push(setTimeout(playVideo, 150));
  });
  on(document, 'visibilitychange', () => { if (!document.hidden) playVideo(); });
  on(window, 'focus', playVideo);

  on(heroVideo, 'timeupdate', () => {
    if (!hasSeekedToStart) {
      if (heroVideo.currentTime >= START_TIME - 0.5) markReady();
      else seekToStart();
    } else if (heroVideo.currentTime < START_TIME - 0.5 && !isLooping) {
      isLooping = true;
      heroVideo.currentTime = START_TIME;
      playVideo();
    }
    if (heroVideo.duration && heroVideo.currentTime >= heroVideo.duration - 0.5 && !isLooping) {
      isLooping = true;
      heroVideo.currentTime = START_TIME;
      playVideo();
    }
  });
  on(heroVideo, 'ended', () => {
    isLooping = true;
    heroVideo.currentTime = START_TIME;
    playVideo();
  });
  on(heroVideo, 'error', () => {
    const resumeTime = heroVideo.currentTime && heroVideo.currentTime >= START_TIME ? heroVideo.currentTime : START_TIME;
    timers.push(setTimeout(() => {
      heroVideo.load();
      heroVideo.currentTime = resumeTime;
      playVideo();
    }, 500));
  });

  playVideo();
  return () => { cleanups.forEach((fn) => fn()); timers.forEach(clearTimeout); };
}

function introParallaxEffect() {
  const reduceMotion = window.matchMedia(REDUCE);
  const introSection = qs('.intro');
  if (!introSection) return undefined;

  function update() {
    const backdropImg = qs('.intro__backdrop-img');
    if (reduceMotion.matches) {
      if (backdropImg) backdropImg.style.transform = '';
      return;
    }
    const rect = introSection.getBoundingClientRect();
    const wh = window.innerHeight;
    const progress = Math.max(0, Math.min(1, (wh - rect.top) / (wh + rect.height)));
    const isMobile = window.innerWidth <= 900;
    if (backdropImg && !isMobile) {
      const yShift = (progress - 0.5) * 16;
      backdropImg.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(1.012)`;
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  reduceMotion.addEventListener('change', update);
  update();
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    reduceMotion.removeEventListener('change', update);
  };
}

function statementEffect() {
  const reduceMotion = window.matchMedia(REDUCE);
  const section = qs('.statement');
  if (!section) return undefined;

  const img = qs('.statement__img', section);
  const overlay = qs('.statement__overlay', section);
  const decor = qs('.statement__decor', section);
  const line1 = qs('.statement__heading-line--1', section);
  const line2 = qs('.statement__heading-line--2', section);
  const inset = qs('.statement__inset', section);

  if (reduceMotion.matches) {
    if (img) { img.style.opacity = '1'; img.style.transform = 'scale(1)'; }
    if (overlay) overlay.style.background = 'rgba(88,71,56,0.58)';
    if (decor) decor.style.opacity = '1';
    [line1, line2, inset].forEach((el) => { if (el) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; } });
    return undefined;
  }

  const eOut = (t) => 1 - Math.pow(1 - t, 3);
  const sub = (p, start, len) => Math.max(0, Math.min(1, (p - start) / len));
  let rafId = null;

  function update() {
    rafId = null;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));

    if (img) {
      const ei = eOut(p);
      img.style.opacity = ei.toFixed(4);
      img.style.transform = `scale(${(1.08 - 0.08 * ei).toFixed(5)})`;
    }
    if (overlay) overlay.style.background = `rgba(88,71,56,${(0.78 - 0.20 * eOut(p)).toFixed(3)})`;
    if (decor) decor.style.opacity = eOut(sub(p, 0.10, 0.60)).toFixed(4);
    if (line1) {
      const e1 = eOut(sub(p, 0.18, 0.55));
      line1.style.opacity = e1.toFixed(4);
      line1.style.transform = `translateY(${(28 - 28 * e1).toFixed(2)}px)`;
    }
    if (line2) {
      const e2 = eOut(sub(p, 0.28, 0.55));
      line2.style.opacity = e2.toFixed(4);
      line2.style.transform = `translateY(${(28 - 28 * e2).toFixed(2)}px)`;
    }
    if (inset) {
      const e3 = eOut(sub(p, 0.32, 0.55));
      inset.style.opacity = e3.toFixed(4);
      inset.style.transform = `translateY(${(20 - 20 * e3).toFixed(2)}px)`;
    }
  }
  const onScroll = () => { if (!rafId) rafId = requestAnimationFrame(update); };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', update);
    if (rafId) cancelAnimationFrame(rafId);
  };
}

export default function useHomeEffects() {
  useEffect(() => {
    const cleanups = [heroVideoEffect(), introParallaxEffect(), statementEffect()];
    return () => cleanups.forEach((fn) => fn && fn());
  }, []);
}

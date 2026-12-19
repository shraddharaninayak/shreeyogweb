import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const SKIP = '.reveal, [class*="hero__"], #preloader, [data-no-motion]';
const skipped = (el) => !el || !!el.closest(SKIP) || !!el.closest('#preloader');

const q = (sel, root = document) => {
  try { return Array.from(root.querySelectorAll(sel)).filter((el) => !skipped(el)); } catch { return []; }
};

const HEADINGS = 'main h1, main h2, section h1, section h2, .brochure-main-area h2, .section-title';
const TEXT = [
  '.section-eyebrow', '.section-tag', '.section-label', '.brochure-label', '.section-lead', '.section-desc',
  '.section-subtitle', '.brochure-section p', '.about-story__body', '.about-journey__item', '.about-journey__title',
  '.gallery__subtext', '.projects-carousel__description', 'main li',
].join(',');
const CARDS = [
  '.project-card', '.gallery-item', '[class$="-card"]', '[class*="__card"]', '.about-journey__item',
  '.brochure-section table', '.brochure-section figure', '.hero-stat', '[data-count]',
].join(',');
const IMAGES = '.brochure-section img, figure img, .gallery-item__img, .about-story img, .intro__mobile-img';
const PARALLAX = '.statement__img, .about-hero img, .gallery-hero img, [class*="hero"] [class*="bg"] img, .about-final-cta__mountain-layer';

function waitForContent(cb) {
  let done = false;
  const finish = () => { if (done) return; done = true; mo.disconnect(); clearTimeout(t); cb(); };
  const mo = new MutationObserver(() => {
    if (document.querySelector('main, section')) { clearTimeout(settle); settle = setTimeout(finish, 120); }
  });
  let settle;
  const t = setTimeout(finish, 2000);
  mo.observe(document.body, { childList: true, subtree: true });
  if (document.querySelector('main section, section')) settle = setTimeout(finish, 120);
  return () => { done = true; mo.disconnect(); clearTimeout(t); clearTimeout(settle); };
}

function countUp(el) {
  const raw = el.getAttribute('data-count') ?? el.textContent.trim();
  const m = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/.exec(raw);
  if (!m) return;
  const [, pre, num, suf] = m;
  const target = parseFloat(num.replace(/,/g, ''));
  if (!isFinite(target)) return;
  // years (e.g. 1992) are not comma-formatted
  const plain = target >= 1900 && target <= 2100 && !suf;
  const dec = (num.split('.')[1] || '').length;
  const final = `${pre}${plain ? String(target) : target.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec })}${suf}`;
  const proxy = { v: 0 };
  el.setAttribute('aria-label', final);
  gsap.to(proxy, {
    v: target, duration: 1.8, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onUpdate() {
      const v = dec ? proxy.v : Math.round(proxy.v);
      el.textContent = `${pre}${plain ? String(v) : v.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec })}${suf}`;
    },
    onComplete() { el.textContent = final; },
  });
}

function setup() {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const splits = [];
    const touched = new Set();
    const once = (el) => (touched.has(el) ? false : (touched.add(el), true));

    // Page enter
    const main = document.querySelector('main') || document.querySelector('#root > :not(#preloader)');
    if (main && !skipped(main)) gsap.from(main, { opacity: 0, y: 14, duration: 0.5, ease: 'power2.out', clearProps: 'opacity,transform' });

    // Headings
    q(HEADINGS).forEach((h) => {
      if (!once(h) || h.closest('.statement__content') && false) return;
      const words = (h.textContent || '').trim().split(/\s+/).length;
      if (words > 12 || words < 1) return;
      try {
        const split = SplitText.create(h, {
          type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'split-line',
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 100, duration: 1.1, ease: 'expo.out', stagger: 0.08,
              scrollTrigger: { trigger: h, start: 'top 88%', once: true },
            });
          },
        });
        splits.push(split);
      } catch { /* leave heading visible */ }
    });

    // Count-up
    const counters = new Set(q('[data-count], .hero-stat__value').filter((el) => /^\D*\d[\d,.]*\D*$/.test((el.getAttribute('data-count') ?? el.textContent).trim())));
    counters.forEach((el) => { touched.add(el); countUp(el); });

    // Images: clip reveal
    q(IMAGES).forEach((img) => {
      if (!once(img) || counters.has(img)) return;
      const r = img.getBoundingClientRect();
      if (r.width < 200 && r.height < 200) return;
      gsap.fromTo(img,
        { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.12 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.3, ease: 'expo.out', clearProps: 'clipPath,transform',
          scrollTrigger: { trigger: img, start: 'top 90%', once: true } });
    });

    // Batch reveals
    const batch = (nodes) => {
      const els = nodes.filter(once);
      if (!els.length) return;
      gsap.set(els, { willChange: 'transform, opacity' });
      ScrollTrigger.batch(els, {
        start: 'top 88%', once: true,
        onEnter: (b) => gsap.fromTo(b, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', overwrite: true,
          clearProps: 'opacity,transform,willChange',
        }),
      });
      // batch onEnter only; hide state applied lazily to avoid FOUC if JS stops: set only after trigger creation
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.88) gsap.set(el, { opacity: 0, y: 40 });
      });
    };
    batch(q(CARDS));
    batch(q(TEXT).filter((el) => !el.closest(CARDS) && !el.matches('h1,h2,h3')));

    // Parallax (desktop only)
    const mm2 = gsap.matchMedia();
    mm2.add('(min-width: 768px)', () => {
      q(PARALLAX).forEach((img) => {
        gsap.fromTo(img, { yPercent: -8, scale: 1.12 }, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.parentElement || img, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });

    // Refresh after images load
    const imgs = Array.from(document.images).filter((i) => !i.complete);
    const onLoad = () => ScrollTrigger.refresh();
    imgs.forEach((i) => i.addEventListener('load', onLoad, { once: true }));
    const rt = setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      clearTimeout(rt);
      imgs.forEach((i) => i.removeEventListener('load', onLoad));
      mm2.revert();
      splits.forEach((s) => { try { s.revert(); } catch { /* noop */ } });
    };
  });
  return () => mm.revert();
}

export function useGsapMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    let teardown = null;
    const cancelWait = waitForContent(() => { teardown = setup(); });
    return () => {
      cancelWait();
      if (teardown) teardown();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [pathname]);
}

export default function MotionRoot() {
  useGsapMotion();
  return null;
}

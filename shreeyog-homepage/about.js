'use strict';

/* ==========================================================
   SHREEYOG BUILDERS — ABOUT PAGE JAVASCRIPT
   Clean interactions, scroll observer, and navigation handling
   ========================================================== */

(function () {
  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ----------------------------------------------------------
  // SMART HIDE & SHOW NAVBAR ON SCROLL
  // ----------------------------------------------------------
  const nav = qs('#mainNav');
  const menuOverlay = qs('#menuOverlay');

  let lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
  let ticking = false;
  const SCROLL_DELTA = 6;      // Ignore micro-jitter
  const TOP_THRESHOLD = 50;    // Always visible near top

  function updateNav() {
    if (!nav) return;

    const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);

    // Near the top: always visible and toggle scrolled class
    if (currentScrollY <= TOP_THRESHOLD) {
      nav.classList.remove('nav--hidden');
      nav.classList.toggle('scrolled', currentScrollY > 25);
      lastScrollY = currentScrollY;
      ticking = false;
      return;
    }

    // Past the top threshold, ensure scrolled appearance
    nav.classList.add('scrolled');

    const diff = currentScrollY - lastScrollY;
    if (Math.abs(diff) >= SCROLL_DELTA) {
      const isMenuOpen = menuOverlay && menuOverlay.classList.contains('open');

      if (!isMenuOpen) {
        const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
        const isNearBottom = maxScroll > 0 && currentScrollY >= maxScroll - 10;
        if (diff > 0 && currentScrollY > TOP_THRESHOLD && !isNearBottom) {
          // Scrolling down: smoothly slide navbar out of view
          nav.classList.add('nav--hidden');
        } else if (diff < 0) {
          // Scrolling up: immediately slide navbar back into view smoothly
          nav.classList.remove('nav--hidden');
        }
      }
      lastScrollY = currentScrollY;
    }

    ticking = false;
  }

  function handleNavScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateNav);
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  updateNav();

  // ----------------------------------------------------------
  // MOBILE MENU OVERLAY
  // ----------------------------------------------------------
  const menuOpenBtn  = qs('#menuOpen');
  
  const menuCloseBtn = qs('#menuClose');
  const menuLinks    = qsa('.menu-overlay__link');

  function openMenu() {
    if (!menuOverlay) return;
    menuOverlay.classList.add('open');
    menuOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!menuOverlay) return;
    menuOverlay.classList.remove('open');
    menuOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (nav) nav.classList.remove('nav--hidden');
  }

  if (menuOpenBtn)  menuOpenBtn.addEventListener('click', openMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // ----------------------------------------------------------
  // SCROLL-TRIGGERED REVEAL ANIMATIONS (Progressive Enhancement)
  // ----------------------------------------------------------
  document.body.classList.add('js-reveal');

  const revealEls = qsa('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12
      }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ----------------------------------------------------------
  // SMOOTH ANCHOR NAVIGATION (within page)
  // ----------------------------------------------------------
  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = qs(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    });
  });
})();

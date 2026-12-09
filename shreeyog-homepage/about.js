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
    const heroEl = qs('.about-hero');
    const isPastHero = heroEl ? (currentScrollY >= (heroEl.offsetHeight - 80)) : (currentScrollY > TOP_THRESHOLD);
    nav.classList.toggle('nav--over-light', isPastHero);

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
      if (this.hasAttribute('data-open-enquiry')) return;
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = qs(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    });
  });

  // ----------------------------------------------------------
  // CONSULTATION & ENQUIRY MODAL CONTROLLER
  // ----------------------------------------------------------
  const enquiryModal     = qs('#enquiryModal');
  const modalBackdrop    = qs('#modalBackdrop');
  const modalCloseBtn    = qs('#modalClose');
  const modalHeading     = qs('#modalHeading');
  const tabEnquiry       = qs('#tabEnquiry');
  const tabSiteVisit     = qs('#tabSiteVisit');
  const enquiryTypeInput = qs('#enquiryTypeInput');
  const visitDateGroup   = qs('#visitDateGroup');
  const leadVisitDate    = qs('#leadVisitDate');
  const enquiryForm      = qs('#enquiryForm');
  const enquirySuccess   = qs('#enquirySuccess');
  const submitBtn        = qs('#submitEnquiryBtn');
  const leadName         = qs('#leadName');
  const leadPhone        = qs('#leadPhone');
  const nameError        = qs('#nameError');
  const phoneError       = qs('#phoneError');
  const dateError        = qs('#dateError');

  let currentMode = 'enquiry';

  function switchModalTab(mode) {
    currentMode = mode;
    const isVisit = mode === 'visit';

    if (tabEnquiry && tabSiteVisit) {
      tabEnquiry.classList.toggle('enquiry-modal__tab--active', !isVisit);
      tabEnquiry.setAttribute('aria-selected', String(!isVisit));
      tabSiteVisit.classList.toggle('enquiry-modal__tab--active', isVisit);
      tabSiteVisit.setAttribute('aria-selected', String(isVisit));
    }

    if (enquiryTypeInput) {
      enquiryTypeInput.value = isVisit ? 'Book a Site Visit' : 'General Enquiry';
    }
    if (visitDateGroup) {
      visitDateGroup.style.display = isVisit ? 'block' : 'none';
    }
    if (leadVisitDate) {
      leadVisitDate.required = isVisit;
    }
    if (modalHeading) {
      modalHeading.textContent = isVisit ? 'Book a Private Site Visit' : 'Schedule Your Consultation';
    }
  }

  function openEnquiryModal(mode = 'enquiry') {
    if (!enquiryModal) return;
    switchModalTab(mode);
    if (enquiryForm) enquiryForm.reset();
    if (enquiryTypeInput) enquiryTypeInput.value = mode === 'visit' ? 'Book a Site Visit' : 'General Enquiry';
    if (enquirySuccess) enquirySuccess.style.display = 'none';
    if (submitBtn) submitBtn.style.display = 'inline-flex';
    qsa('.form-error', enquiryModal).forEach(el => { el.textContent = ''; });

    enquiryModal.classList.add('open');
    enquiryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (leadName) {
      setTimeout(() => leadName.focus(), 100);
    }
  }

  function closeEnquiryModal() {
    if (!enquiryModal) return;
    enquiryModal.classList.remove('open');
    enquiryModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (nav) nav.classList.remove('nav--hidden');
  }

  if (tabEnquiry)   tabEnquiry.addEventListener('click', () => switchModalTab('enquiry'));
  if (tabSiteVisit) tabSiteVisit.addEventListener('click', () => switchModalTab('visit'));
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEnquiryModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeEnquiryModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeEnquiryModal();
  });

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;
      if (nameError) nameError.textContent = '';
      if (phoneError) phoneError.textContent = '';
      if (dateError) dateError.textContent = '';

      if (!leadName || !leadName.value.trim()) {
        if (nameError) nameError.textContent = 'Please enter your full name.';
        isValid = false;
      }

      const phoneVal = leadPhone ? leadPhone.value.trim() : '';
      const phoneDigits = phoneVal.replace(/\D/g, '');
      if (!phoneVal || phoneDigits.length < 10) {
        if (phoneError) phoneError.textContent = 'Please enter a valid 10-digit phone number.';
        isValid = false;
      }

      if (currentMode === 'visit' && (!leadVisitDate || !leadVisitDate.value)) {
        if (dateError) dateError.textContent = 'Please select a preferred date & time.';
        isValid = false;
      }

      if (!isValid) return;

      if (submitBtn) submitBtn.style.display = 'none';
      if (enquirySuccess) enquirySuccess.style.display = 'block';

      setTimeout(() => {
        if (enquiryForm) enquiryForm.reset();
      }, 600);
    });
  }

  // Contact Links & CTA Triggers -> Consultation Popup
  qsa('[data-open-enquiry], .footer__nav a[href$="#contact"], .menu-overlay__link[href$="#contact"]').forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
      openEnquiryModal('enquiry');
    });
  });
})();

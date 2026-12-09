'use strict';

/* ==========================================================
   SHREEYOG BUILDERS — DEDICATED PROJECTS PAGE SCRIPT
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
    const heroEl = qs('.projects-hero');
    const isPastHero = heroEl ? (currentScrollY >= (heroEl.offsetHeight - 80)) : (currentScrollY > TOP_THRESHOLD);
    nav.classList.toggle('nav--over-light', isPastHero);

    if (currentScrollY <= TOP_THRESHOLD) {
      nav.classList.remove('nav--hidden');
      nav.classList.toggle('scrolled', currentScrollY > 25);
      lastScrollY = currentScrollY;
      ticking = false;
      return;
    }

    nav.classList.add('scrolled');

    const diff = currentScrollY - lastScrollY;
    if (Math.abs(diff) >= SCROLL_DELTA) {
      const isMenuOpen = menuOverlay && menuOverlay.classList.contains('open');

      if (!isMenuOpen) {
        if (diff > 0 && currentScrollY > TOP_THRESHOLD) {
          // Scrolling down: slide up out of view
          nav.classList.add('nav--hidden');
        } else if (diff < 0) {
          // Scrolling up: slide down into view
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
  const menuCloseX   = qs('#menuCloseBtn');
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
  }

  if (menuOpenBtn)  menuOpenBtn.addEventListener('click', openMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
  if (menuCloseX)   menuCloseX.addEventListener('click', closeMenu);
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu();
      closeEnquiryModal();
    }
  });

  // Mobile menu "Enquire Now" button
  const mobileEnquireBtn = qs('#mobileEnquireBtn');
  if (mobileEnquireBtn) {
    mobileEnquireBtn.addEventListener('click', () => {
      closeMenu();
      openEnquiryModal('enquiry');
    });
  }

  // ----------------------------------------------------------
  // ENQUIRY & SITE VISIT MODAL CONTROLLER
  // ----------------------------------------------------------
  const enquiryModal     = qs('#enquiryModal');
  const modalCloseBtn    = qs('#modalClose');
  const modalBackdrop    = qs('#modalBackdrop');
  const tabEnquiry       = qs('#tabEnquiry');
  const tabSiteVisit     = qs('#tabSiteVisit');
  const modalHeading     = qs('#modalHeading');
  const visitDateGroup   = qs('#visitDateGroup');
  const enquiryTypeInput = qs('#enquiryTypeInput');
  const enquiryForm      = qs('#enquiryForm');
  const enquirySuccess   = qs('#enquirySuccess');
  const submitEnquiryBtn = qs('#submitEnquiryBtn');
  const navSearchBtn     = qs('#navSearchBtn');
  const leadProjectSelect= qs('#leadProject');

  function openEnquiryModal(type, projectName) {
    if (!enquiryModal) return;
    enquiryModal.classList.add('open');
    enquiryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setEnquiryTab(type || 'enquiry');

    if (projectName && leadProjectSelect) {
      const cleanTarget = projectName.toLowerCase().replace(/[^a-z0-9]/g, '');
      let found = false;
      for (let i = 0; i < leadProjectSelect.options.length; i++) {
        const optText = leadProjectSelect.options[i].text.toLowerCase().replace(/[^a-z0-9]/g, '');
        const optVal  = leadProjectSelect.options[i].value.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (optText.includes(cleanTarget) || optVal.includes(cleanTarget) || (cleanTarget.length > 5 && (optText.includes(cleanTarget.slice(0, 8)) || optVal.includes(cleanTarget.slice(0, 8))))) {
          leadProjectSelect.selectedIndex = i;
          found = true;
          break;
        }
      }
      if (!found) {
        const opt = document.createElement('option');
        opt.value = projectName;
        opt.text = projectName;
        leadProjectSelect.add(opt);
        leadProjectSelect.value = projectName;
      }
    }

    const firstInput = qs('input[name="name"]', enquiryModal);
    if (firstInput) setTimeout(() => firstInput.focus(), 150);
  }

  function closeEnquiryModal() {
    if (!enquiryModal) return;
    enquiryModal.classList.remove('open');
    enquiryModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (enquirySuccess) enquirySuccess.style.display = 'none';
    if (submitEnquiryBtn) {
      submitEnquiryBtn.style.display = 'inline-flex';
      submitEnquiryBtn.disabled = false;
      const span = submitEnquiryBtn.querySelector('span');
      if (span) span.textContent = 'SUBMIT REQUEST';
    }
  }

  function setEnquiryTab(type) {
    const isVisit = type === 'visit';
    if (tabEnquiry) {
      tabEnquiry.classList.toggle('enquiry-modal__tab--active', !isVisit);
      tabEnquiry.setAttribute('aria-selected', String(!isVisit));
    }
    if (tabSiteVisit) {
      tabSiteVisit.classList.toggle('enquiry-modal__tab--active', isVisit);
      tabSiteVisit.setAttribute('aria-selected', String(isVisit));
    }
    if (visitDateGroup) {
      visitDateGroup.style.display = isVisit ? 'block' : 'none';
      const visitInput = qs('#leadVisitDate');
      if (visitInput) visitInput.required = isVisit;
    }
    if (enquiryTypeInput) {
      enquiryTypeInput.value = isVisit ? 'Book a Site Visit' : 'General Enquiry';
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEnquiryModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeEnquiryModal);
  if (tabEnquiry)    tabEnquiry.addEventListener('click', () => setEnquiryTab('enquiry'));
  if (tabSiteVisit)  tabSiteVisit.addEventListener('click', () => setEnquiryTab('visit'));

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && enquiryModal && enquiryModal.classList.contains('open')) {
      closeEnquiryModal();
    }
  });

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameInput  = qs('#leadName');
      const phoneInput = qs('#leadPhone');
      const dateInput  = qs('#leadVisitDate');
      const nameErr    = qs('#nameError');
      const phoneErr   = qs('#phoneError');
      const dateErr    = qs('#dateError');

      if (nameErr) nameErr.textContent = '';
      if (phoneErr) phoneErr.textContent = '';
      if (dateErr) dateErr.textContent = '';

      let hasError = false;
      if (!nameInput || !nameInput.value.trim()) {
        if (nameErr) nameErr.textContent = 'Please enter your full name';
        hasError = true;
      }
      if (!phoneInput || !phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
        if (phoneErr) phoneErr.textContent = 'Please enter a valid phone number';
        hasError = true;
      }
      const isVisit = enquiryTypeInput && enquiryTypeInput.value === 'Book a Site Visit';
      if (isVisit && (!dateInput || !dateInput.value)) {
        if (dateErr) dateErr.textContent = 'Please select your preferred visit date and time';
        hasError = true;
      }

      if (hasError) return;

      if (submitEnquiryBtn) {
        submitEnquiryBtn.disabled = true;
        const span = submitEnquiryBtn.querySelector('span');
        if (span) span.textContent = 'Sending...';
      }

      setTimeout(() => {
        if (enquirySuccess) enquirySuccess.style.display = 'block';
        if (submitEnquiryBtn) submitEnquiryBtn.style.display = 'none';
        enquiryForm.reset();
        setTimeout(() => {
          closeEnquiryModal();
          if (submitEnquiryBtn) {
            submitEnquiryBtn.disabled = false;
            submitEnquiryBtn.style.display = 'inline-flex';
            const span = submitEnquiryBtn.querySelector('span');
            if (span) span.textContent = 'SUBMIT REQUEST';
          }
        }, 3200);
      }, 600);
    });
  }

  // ----------------------------------------------------------
  // CATEGORY SWITCHER (Highlighted, Completed, Ongoing)
  // ----------------------------------------------------------
  const highlightedProjectsCatalog = qs('#highlightedProjectsCatalog');
  const projectsCatalog            = qs('#projectsCatalog');
  const ongoingProjectsCatalog     = qs('#ongoingProjectsCatalog');
  const categoryTabs               = qsa('.projects-filter-tab, .projects__tab');

  let currentCategory = 'highlighted'; // Default: highlighted

    function switchCategory(category) {
    if (!category) return;
    currentCategory = category;

    categoryTabs.forEach(t => {
      const isActive = t.getAttribute('data-category') === category;
      t.classList.toggle('projects-filter-tab--active', isActive);
      t.classList.toggle('projects__tab--active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });

    const catalogMap = {
      'highlighted': highlightedProjectsCatalog,
      'ongoing': ongoingProjectsCatalog,
      'completed': projectsCatalog
    };

    Object.entries(catalogMap).forEach(([catKey, el]) => {
      if (!el) return;
      if (catKey === category) {
        el.style.display = 'block';
        el.style.opacity = '1';
      } else {
        el.style.display = 'none';
        el.style.opacity = '0';
      }
    });
  }

  if (categoryTabs.length > 0) {
    categoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const selectedCat = tab.getAttribute('data-category');
        if (selectedCat === currentCategory) return;
        switchCategory(selectedCat);
      });
    });
  }

  // Initialize category based on URL parameters or hash
  const urlParams = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (urlParams.get('tab') === 'ongoing' || urlParams.get('filter') === 'ongoing' || hash === '#ongoing' || path.includes('/ongoing')) {
    switchCategory('ongoing');
  } else if (urlParams.get('tab') === 'completed' || urlParams.get('filter') === 'completed' || hash === '#completed' || path.includes('/completed')) {
    switchCategory('completed');
  } else {
    switchCategory('highlighted');
  }

  // Contact Links & Triggers -> Consultation Popup
  qsa('[data-open-enquiry], .footer__nav a[href$="#contact"], .menu-overlay__link[href$="#contact"]').forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
      openEnquiryModal('enquiry');
    });
  });

  // Card Enquire Buttons in Grid
  qsa('.project-card__btn-enquire, .project-card__enquire-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const projName = this.getAttribute('data-project-name');
      openEnquiryModal('enquiry', projName);
    });
  });

  // Card Media and Title Clickable to Project Brochure
  qsa('.project-card').forEach(card => {
    const exploreBtn = card.querySelector('.project-card__btn-explore');
    if (exploreBtn) {
      const href = exploreBtn.getAttribute('href');
      const visual = card.querySelector('.project-card__visual');
      if (visual && href && href !== 'javascript:void(0)') {
        visual.style.cursor = 'pointer';
        visual.addEventListener('click', (e) => {
          if (!e.target.closest('button') && !e.target.closest('a')) {
            window.location.href = href;
          }
        });
      }
    }
  });
})();

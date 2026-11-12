'use strict';

/* ==========================================================
   SHREEYOG BUILDERS — HOMEPAGE JAVASCRIPT
   New Brand Direction & Interactive Experience
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------------------------
  // UTILITIES
  // ----------------------------------------------------------
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ----------------------------------------------------------
  // 1. SMART HIDE & SHOW NAVBAR ON SCROLL
  // ----------------------------------------------------------
  const mainNav = qs('#mainNav') || qs('.nav');
  let lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
  let navTicking = false;
  const SCROLL_DELTA = 6;      // Ignore micro-jitter
  const TOP_THRESHOLD = 50;    // Always keep visible at the very top

  function updateNavbar() {
    if (!mainNav) return;
    const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);

    // Keep visible at the very top and toggle scrolled appearance
    if (currentScrollY <= TOP_THRESHOLD) {
      mainNav.classList.remove('nav--hidden');
      mainNav.classList.toggle('scrolled', currentScrollY > 30);
      lastScrollY = currentScrollY;
      navTicking = false;
      return;
    }

    // Past top threshold, ensure scrolled appearance
    mainNav.classList.add('scrolled');

    const diff = currentScrollY - lastScrollY;
    if (Math.abs(diff) >= SCROLL_DELTA) {
      const menuEl = qs('#menuOverlay');
      const modalEl = qs('#enquiryModal');
      const isOverlayOpen = (menuEl && menuEl.classList.contains('open')) ||
                            (modalEl && modalEl.classList.contains('open'));

      if (!isOverlayOpen) {
        // Prevent hiding during elastic bounce at page bottom
        const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
        const isNearBottom = maxScroll > 0 && currentScrollY >= maxScroll - 10;

        if (diff > 0 && currentScrollY > TOP_THRESHOLD && !isNearBottom) {
          // Scrolling down: smoothly slide navbar upwards out of view
          mainNav.classList.add('nav--hidden');
        } else if (diff < 0) {
          // Scrolling up: smoothly bring navbar back into view
          mainNav.classList.remove('nav--hidden');
        }
      }
      lastScrollY = currentScrollY;
    }

    navTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!navTicking) {
      window.requestAnimationFrame(updateNavbar);
      navTicking = true;
    }
  }, { passive: true });

  updateNavbar();

  // ----------------------------------------------------------
  // 2. HERO VIDEO PLAYBACK & ENTRANCE
  // ----------------------------------------------------------
  const heroVideo = qs('#heroVideo');
  const heroSection = qs('.hero');

  if (heroVideo && heroSection) {
    heroVideo.muted = true;
    const advanceToVisual = () => {
      try {
        if (heroVideo.currentTime < 2) heroVideo.currentTime = 3.5;
      } catch (_) {}
    };

    if (heroVideo.readyState >= 1) {
      advanceToVisual();
    } else {
      heroVideo.addEventListener('loadedmetadata', advanceToVisual, { once: true });
    }

    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => heroSection.classList.add('loaded'))
        .catch(() => heroSection.classList.add('loaded'));
    } else {
      heroSection.classList.add('loaded');
    }
  } else if (heroSection) {
    heroSection.classList.add('loaded');
  }

  // ----------------------------------------------------------
  // 3. OUR PROJECTS: INTERACTIVE CATEGORY FILTERING
  // ----------------------------------------------------------
  const projectTabs = qsa('.projects-tab');
  const projectCards = qsa('.project-card');

  if (projectTabs.length > 0 && projectCards.length > 0) {
    projectTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        // Update active tab styling
        projectTabs.forEach(t => {
          const isActive = t === tab;
          t.classList.toggle('projects-tab--active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });

        // Filter cards with smooth animation
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const isMatch = filter === 'all' || category === filter;

          if (isMatch) {
            card.style.display = 'flex';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px) scale(0.96)';
            setTimeout(() => {
              if (tab.getAttribute('data-filter') !== 'all' && card.getAttribute('data-category') !== tab.getAttribute('data-filter')) {
                card.style.display = 'none';
              }
            }, 300);
          }
        });
      });
    });
  }

  // ----------------------------------------------------------
  // 4. TESTIMONIALS SLIDER (Touch, Dots, Auto-Advance)
  // ----------------------------------------------------------
  const testimonialsTrack = qs('#testimonialsTrack');
  const testimonialSlides = qsa('.testimonial-slide', testimonialsTrack);
  const testimonialDots = qs('#testimonialDots');
  const prevBtn = qs('#testimonialPrev');
  const nextBtn = qs('#testimonialNext');
  const sliderWrap = qs('.testimonials-slider-wrap');

  let currentSlide = 0;
  let autoSlideTimer = null;
  const slideCount = testimonialSlides.length;

  function buildDots() {
    if (!testimonialDots || slideCount === 0) return;
    testimonialDots.innerHTML = '';
    testimonialSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'testimonials-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonial slide ${idx + 1}`);
      dot.setAttribute('aria-selected', String(idx === 0));
      dot.addEventListener('click', () => goToSlide(idx));
      testimonialDots.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (slideCount === 0) return;
    currentSlide = (index + slideCount) % slideCount;

    if (testimonialsTrack) {
      testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    testimonialSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlide);
    });

    const dots = qsa('.testimonials-dot', testimonialDots);
    dots.forEach((dot, idx) => {
      const isActive = idx === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoAdvance() {
    stopAutoAdvance();
    if (slideCount > 1) {
      autoSlideTimer = setInterval(nextSlide, 5500);
    }
  }

  function stopAutoAdvance() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoAdvance(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoAdvance(); });

  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', stopAutoAdvance);
    sliderWrap.addEventListener('mouseleave', startAutoAdvance);

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    sliderWrap.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoAdvance();
    }, { passive: true });

    sliderWrap.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchEndX - touchStartX;
      if (Math.abs(swipeDistance) > 40) {
        if (swipeDistance > 0) prevSlide();
        else nextSlide();
      }
      startAutoAdvance();
    }, { passive: true });
  }

  buildDots();
  startAutoAdvance();

  // ----------------------------------------------------------
  // 5. ENQUIRY & SITE VISIT MODAL CONTROLLER
  // ----------------------------------------------------------
  const enquiryModal = qs('#enquiryModal');
  const modalCloseBtn = qs('#modalClose');
  const modalBackdrop = qs('#modalBackdrop');
  const tabEnquiry = qs('#tabEnquiry');
  const tabSiteVisit = qs('#tabSiteVisit');
  const modalHeading = qs('#modalHeading');
  const visitDateGroup = qs('#visitDateGroup');
  const enquiryTypeInput = qs('#enquiryTypeInput');
  const enquiryForm = qs('#enquiryForm');
  const enquirySuccess = qs('#enquirySuccess');
  const submitEnquiryBtn = qs('#submitEnquiryBtn');
  const projectSelect = qs('#leadProject');

  function setModalMode(mode = 'enquiry', projectName = '') {
    const isVisit = mode === 'site-visit';

    if (tabEnquiry && tabSiteVisit) {
      tabEnquiry.classList.toggle('enquiry-modal__tab--active', !isVisit);
      tabEnquiry.setAttribute('aria-selected', !isVisit);
      tabSiteVisit.classList.toggle('enquiry-modal__tab--active', isVisit);
      tabSiteVisit.setAttribute('aria-selected', isVisit);
    }

    if (modalHeading) {
      modalHeading.textContent = isVisit ? 'Book a Private Site Visit' : 'Schedule Your Consultation';
    }

    if (visitDateGroup) {
      visitDateGroup.style.display = isVisit ? 'block' : 'none';
      const dateInput = qs('#leadVisitDate');
      if (dateInput) dateInput.required = isVisit;
    }

    if (enquiryTypeInput) {
      enquiryTypeInput.value = isVisit ? 'Book a Site Visit' : 'General Enquiry';
    }

    if (submitEnquiryBtn) {
      const label = submitEnquiryBtn.querySelector('span');
      if (label) label.textContent = isVisit ? 'Confirm Site Visit Request' : 'Submit Request';
    }

    if (projectName && projectSelect) {
      // Find closest matching option or select it
      for (let i = 0; i < projectSelect.options.length; i++) {
        if (projectSelect.options[i].text.toLowerCase().includes(projectName.toLowerCase()) ||
            projectName.toLowerCase().includes(projectSelect.options[i].value.toLowerCase())) {
          projectSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  function openEnquiryModal(mode = 'enquiry', projectName = '') {
    if (!enquiryModal) return;
    setModalMode(mode, projectName);

    if (enquirySuccess) enquirySuccess.style.display = 'none';
    if (enquiryForm) {
      const inputs = enquiryForm.querySelectorAll('input, select, textarea');
      inputs.forEach(el => el.disabled = false);
      if (submitEnquiryBtn) submitEnquiryBtn.style.display = 'inline-flex';
    }

    enquiryModal.classList.add('open');
    enquiryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const nameInput = qs('#leadName');
    if (nameInput) setTimeout(() => nameInput.focus(), 150);
  }

  function closeEnquiryModal() {
    if (!enquiryModal) return;
    enquiryModal.classList.remove('open');
    enquiryModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (mainNav) mainNav.classList.remove('nav--hidden');
  }

  // Hook all CTA buttons to open the modal
  const navSearchBtn = qs('#navSearchBtn');
  const navBookVisitBtn = qs('#navBookVisitBtn');
  const heroBookVisitBtn = qs('#heroBookVisitBtn');
  const servicesEnquireBtn = qs('#servicesEnquireBtn');
  const ctaBookVisitBtn = qs('#ctaBookVisitBtn');
  const ctaEnquireBtn = qs('#ctaEnquireBtn');

  if (navSearchBtn) navSearchBtn.addEventListener('click', () => openEnquiryModal('enquiry'));
  if (navBookVisitBtn) navBookVisitBtn.addEventListener('click', () => openEnquiryModal('site-visit'));
  if (heroBookVisitBtn) heroBookVisitBtn.addEventListener('click', () => openEnquiryModal('site-visit'));
  if (servicesEnquireBtn) servicesEnquireBtn.addEventListener('click', () => openEnquiryModal('enquiry'));
  if (ctaBookVisitBtn) ctaBookVisitBtn.addEventListener('click', () => openEnquiryModal('site-visit'));
  if (ctaEnquireBtn) ctaEnquireBtn.addEventListener('click', () => openEnquiryModal('enquiry'));

  // Project cards "Book Visit / Enquire" buttons
  qsa('.project-card__btn-enquire').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const proj = btn.getAttribute('data-project') || '';
      openEnquiryModal('site-visit', proj);
    });
  });

  if (tabEnquiry) tabEnquiry.addEventListener('click', () => setModalMode('enquiry'));
  if (tabSiteVisit) tabSiteVisit.addEventListener('click', () => setModalMode('site-visit'));
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEnquiryModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeEnquiryModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && enquiryModal && enquiryModal.classList.contains('open')) {
      closeEnquiryModal();
    }
  });

  // Modal Form Submission
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = qs('#leadName');
      const phoneInput = qs('#leadPhone');
      const dateInput = qs('#leadVisitDate');
      const nameErr = qs('#nameError');
      const phoneErr = qs('#phoneError');
      const dateErr = qs('#dateError');

      let isValid = true;
      if (nameErr) nameErr.textContent = '';
      if (phoneErr) phoneErr.textContent = '';
      if (dateErr) dateErr.textContent = '';

      if (!nameInput || !nameInput.value.trim()) {
        if (nameErr) nameErr.textContent = 'Please enter your full name.';
        isValid = false;
      }

      if (!phoneInput || !phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
        if (phoneErr) phoneErr.textContent = 'Please enter a valid phone number.';
        isValid = false;
      }

      const isVisit = enquiryTypeInput && enquiryTypeInput.value === 'Book a Site Visit';
      if (isVisit && dateInput && !dateInput.value) {
        if (dateErr) dateErr.textContent = 'Please select a preferred date and time.';
        isValid = false;
      }

      if (!isValid) return;

      if (submitEnquiryBtn) {
        submitEnquiryBtn.disabled = true;
        const span = submitEnquiryBtn.querySelector('span');
        if (span) span.textContent = 'Sending Request...';
      }

      // Simulate instantaneous recording and prompt feedback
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
            if (span) span.textContent = 'Submit Request';
          }
        }, 3200);
      }, 500);
    });
  }

  // ----------------------------------------------------------
  // 6. MOBILE MENU OVERLAY
  // ----------------------------------------------------------
  const menuOverlay = qs('#menuOverlay');
  const menuOpenBtn = qs('#menuOpen');
  const menuCloseBtn = qs('#menuClose');
  const menuLinks = qsa('.menu-overlay__link');
  const mobileEnquireBtn = qs('#mobileEnquireBtn');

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
    if (mainNav) mainNav.classList.remove('nav--hidden');
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', openMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  if (mobileEnquireBtn) {
    mobileEnquireBtn.addEventListener('click', () => {
      closeMenu();
      openEnquiryModal('site-visit');
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuOverlay && menuOverlay.classList.contains('open')) {
      closeMenu();
    }
  });

  // ----------------------------------------------------------
  // 7. SCROLL REVEAL (IntersectionObserver)
  // ----------------------------------------------------------
  const revealEls = qsa('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '60px 0px 60px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // If page loaded with an anchor hash, reveal target section elements immediately
  if (window.location.hash) {
    try {
      const hashTarget = qs(window.location.hash);
      if (hashTarget) {
        qsa('.reveal', hashTarget).forEach(el => el.classList.add('visible'));
      }
    } catch (_) {}
  }

  // ----------------------------------------------------------
  // 8. SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
  // ----------------------------------------------------------
  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = qs(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = mainNav ? mainNav.offsetHeight : 80;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight + 10;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

});

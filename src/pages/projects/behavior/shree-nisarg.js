/* eslint-disable */
/* Page script carried over unchanged from shree-nisarg.js; useBrochureBehavior tracks and removes its listeners. */
export default function legacyInit() {
/* ==========================================================
   SHREEYOG BUILDERS — SHREE SAMARTH
   Left-Side Navigation & Interactive Presentation Controller
   ========================================================== */

(function () {
  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  // ----------------------------------------------------------
  // MOBILE SIDEBAR DRAWER TOGGLE
  // ----------------------------------------------------------
  const sidebar = qs('#brochureSidebar');
  const sidebarToggle = qs('#sidebarToggle');
  const sidebarClose = qs('#sidebarClose');
  const sidebarBackdrop = qs('#sidebarBackdrop');

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (sidebarToggle) sidebarToggle.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeSidebar);

  // ----------------------------------------------------------
  // SIDEBAR SCROLLSPY & SMOOTH SCROLLING
  // ----------------------------------------------------------
  const navLinks = qsa('.sidebar-nav__link');
  const observedSections = [];

  navLinks.forEach(link => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      const section = qs(targetId);
      if (section) {
        observedSections.push({ link, section });
      }
    }
  });

  function updateActiveNavLink() {
    // If scrolled near or to the bottom, activate the last section (10. Professional Team)
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= scrollMax - 80 && observedSections.length > 0) {
      navLinks.forEach(l => l.classList.remove('active'));
      observedSections[observedSections.length - 1].link.classList.add('active');
      return;
    }

    const scrollPos = window.scrollY + 200;
    let current = observedSections[0];

    for (let i = 0; i < observedSections.length; i++) {
      const item = observedSections[i];
      if (item.section.offsetTop <= scrollPos) {
        current = item;
      }
    }

    if (current) {
      navLinks.forEach(l => l.classList.remove('active'));
      current.link.classList.add('active');
    }
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const target = qs(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, null, targetId);
          }
          navLinks.forEach(l => l.classList.remove('active'));
          this.classList.add('active');
          if (window.innerWidth < 1024) {
            closeSidebar();
          }
        }
      }
    });
  });

  // ----------------------------------------------------------
  // DESKTOP HEADER SCROLL EFFECT
  // ----------------------------------------------------------
  const header = qs('#brochureHeader');
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ----------------------------------------------------------
  // ENQUIRY & SITE VISIT INTERACTION
  // ----------------------------------------------------------
  const enquirySection = qs('#enquiry');
  const modalForm = qs('#brochureEnquiryForm');
  const tabButtons = qsa('.enquiry-tab');
  const visitDateRow = qs('#visitDateRow');
  const dateInput = qs('#enqDate');
  const timeInput = qs('#enqTime');
  const enquiryTypeInput = qs('#enquiryTypeInput');
  const formSuccessNote = qs('#formSuccessNote');
  const openEnquiryButtons = qsa('[data-open-enquiry]');

  function setModalTab(type) {
    tabButtons.forEach(btn => {
      const isMatch = btn.getAttribute('data-tab') === type;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    if (type === 'visit') {
      if (visitDateRow) visitDateRow.style.display = 'grid';
      if (dateInput) dateInput.required = true;
      if (timeInput) timeInput.required = true;
      if (enquiryTypeInput) enquiryTypeInput.value = 'visit';
    } else {
      if (visitDateRow) visitDateRow.style.display = 'none';
      if (dateInput) { dateInput.required = false; dateInput.value = ''; }
      if (timeInput) { timeInput.required = false; timeInput.value = ''; }
      if (enquiryTypeInput) enquiryTypeInput.value = 'inquiry';
    }
  }

  function scrollToEnquiry(type) {
    setModalTab(type || 'inquiry');
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const input = qs('#enqName');
      if (input) setTimeout(() => input.focus(), 650);
    }
    if (window.innerWidth < 1024) closeSidebar();
  }

  openEnquiryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-enquiry-type') || 'inquiry';
      scrollToEnquiry(type);
    });
  });

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab') || 'inquiry';
      setModalTab(tab);
    });
  });

  if (modalForm) {
    modalForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      if (formSuccessNote) formSuccessNote.style.display = 'block';

      setTimeout(() => {
        modalForm.reset();
        if (submitBtn) submitBtn.disabled = false;
        if (formSuccessNote) formSuccessNote.style.display = 'none';
        setModalTab('inquiry');
      }, 4500);
    });
  }

  // ----------------------------------------------------------
  // LIGHTBOX MODAL FOR FLOOR PLANS & DIAGRAMS
  // ----------------------------------------------------------
  const lightbox = qs('#lightboxModal');
  const lightboxImg = qs('#lightboxImg');
  const lightboxCaption = qs('#lightboxCaption');
  const lightboxClose = qs('#lightboxClose');
  const lightboxBackdrop = qs('#lightboxBackdrop');
  const zoomTriggers = qsa('[data-zoom-img]');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Shree Nisarg Architectural Drawing';
    if (lightboxCaption) {
      lightboxCaption.textContent = alt || 'Shree Nisarg Printed Brochure Spread';
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  zoomTriggers.forEach(el => {
    el.addEventListener('click', function () {
      const src = this.getAttribute('data-zoom-img') || (this.querySelector('img') && this.querySelector('img').src);
      const alt = this.getAttribute('data-zoom-alt') || (this.querySelector('img') && this.querySelector('img').alt);
      if (src) openLightbox(src, alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target === lightboxBackdrop || e.target === lightboxClose) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeSidebar();
    }
  });

})();

}

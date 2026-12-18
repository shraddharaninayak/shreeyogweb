import { useEffect, useRef } from 'react';

/**
 * Interactive behaviour shared by every project brochure page: mobile sidebar drawer,
 * scroll-spy + smooth scroll, header scroll state, enquiry / site-visit modal and the
 * floor-plan lightbox. This is the former per-page <project>.js, unchanged in behaviour,
 * with every listener and timer removed on unmount.
 *
 * Pages whose script differs from this default (e.g. an inline enquiry form instead of a modal)
 * pass their own `legacyInit` from pages/projects/behavior/; it runs as-is, and the window /
 * document listeners it registers are tracked and removed on unmount.
 *
 * Attach the returned ref to the page's root element.
 */
function runTracked(init) {
  const rec = [];
  const { addEventListener: winAdd } = window;
  const { addEventListener: docAdd } = document;
  window.addEventListener = function track(t, f, o) { rec.push([window, t, f, o]); return winAdd.call(this, t, f, o); };
  document.addEventListener = function track(t, f, o) { rec.push([document, t, f, o]); return docAdd.call(this, t, f, o); };
  try { init(); } finally { window.addEventListener = winAdd; document.addEventListener = docAdd; }
  return () => {
    rec.forEach(([target, t, f, o]) => target.removeEventListener(t, f, o));
    document.body.style.overflow = '';
  };
}

export default function useBrochureBehavior(legacyInit) {
  const ref = useRef(null);

  useEffect(() => {
    if (legacyInit) return runTracked(legacyInit);
    const root = document;
    const qs = (sel) => root.querySelector(sel);
    const qsa = (sel) => Array.from(root.querySelectorAll(sel));
    const off = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      off.push(() => target.removeEventListener(type, fn, opts));
    };
    let timer = null;

    // ---- Mobile sidebar drawer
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
    if (sidebarToggle) on(sidebarToggle, 'click', openSidebar);
    if (sidebarClose) on(sidebarClose, 'click', closeSidebar);
    if (sidebarBackdrop) on(sidebarBackdrop, 'click', closeSidebar);

    // ---- Scroll-spy & smooth scrolling
    const navLinks = qsa('.sidebar-nav__link');
    const observedSections = [];
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const section = qs(targetId);
        if (section) observedSections.push({ link, section });
      }
    });

    function updateActiveNavLink() {
      const scrollPos = window.scrollY + 180;
      let current = observedSections[0];
      for (let i = 0; i < observedSections.length; i++) {
        if (observedSections[i].section.offsetTop <= scrollPos) current = observedSections[i];
      }
      if (current) {
        navLinks.forEach((l) => l.classList.remove('active'));
        current.link.classList.add('active');
      }
    }
    on(window, 'scroll', updateActiveNavLink, { passive: true });
    updateActiveNavLink();

    navLinks.forEach((link) => {
      on(link, 'click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const target = qs(targetId);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (window.innerWidth < 1024) closeSidebar();
          }
        }
      });
    });

    // ---- Desktop header scroll effect
    const header = qs('#brochureHeader');
    function handleHeaderScroll() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
    on(window, 'scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // ---- Enquiry & site-visit modal
    const modal = qs('#enquiryModal');
    const modalClose = qs('#modalClose');
    const modalForm = qs('#modalForm');
    const tabEnquiry = qs('#tabEnquiry');
    const tabVisit = qs('#tabVisit');
    const dateFieldGroup = qs('#dateFieldGroup');
    const enquiryTypeInput = qs('#enquiryTypeInput');
    const modalSuccess = qs('#modalSuccess');

    function setModalTab(type) {
      if (type === 'visit') {
        if (tabVisit) tabVisit.classList.add('active');
        if (tabEnquiry) tabEnquiry.classList.remove('active');
        if (dateFieldGroup) dateFieldGroup.style.display = 'flex';
        if (enquiryTypeInput) enquiryTypeInput.value = 'Site Visit';
      } else {
        if (tabEnquiry) tabEnquiry.classList.add('active');
        if (tabVisit) tabVisit.classList.remove('active');
        if (dateFieldGroup) dateFieldGroup.style.display = 'none';
        if (enquiryTypeInput) enquiryTypeInput.value = 'General Enquiry';
      }
    }
    function openModal(type) {
      if (!modal) return;
      setModalTab(type || 'enquiry');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      if (!modal) return;
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    qsa('[data-open-enquiry]').forEach((btn) => {
      on(btn, 'click', () => openModal(btn.getAttribute('data-enquiry-type') || 'enquiry'));
    });
    if (modalClose) on(modalClose, 'click', closeModal);
    if (modal) on(modal, 'click', (e) => { if (e.target === modal) closeModal(); });
    if (tabEnquiry) on(tabEnquiry, 'click', () => setModalTab('enquiry'));
    if (tabVisit) on(tabVisit, 'click', () => setModalTab('visit'));

    if (modalForm) {
      on(modalForm, 'submit', (e) => {
        e.preventDefault();
        modalForm.style.display = 'none';
        if (modalSuccess) modalSuccess.style.display = 'block';
        timer = setTimeout(() => {
          closeModal();
          modalForm.reset();
          modalForm.style.display = 'flex';
          if (modalSuccess) modalSuccess.style.display = 'none';
        }, 3500);
      });
    }

    // ---- Lightbox for floor plans & diagrams
    const lightbox = qs('#lightboxModal');
    const lightboxImg = qs('#lightboxImg');
    const lightboxClose = qs('#lightboxClose');

    function openLightbox(src, alt) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt || 'Enlarged Architectural Drawing';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    qsa('[data-zoom-img]').forEach((el) => {
      on(el, 'click', () => {
        const img = el.querySelector('img');
        const src = el.getAttribute('data-zoom-img') || (img && img.src);
        const alt = el.getAttribute('data-zoom-alt') || (img && img.alt);
        if (src) openLightbox(src, alt);
      });
    });
    if (lightboxClose) on(lightboxClose, 'click', closeLightbox);
    if (lightbox) on(lightbox, 'click', (e) => { if (e.target === lightbox || e.target === lightboxClose) closeLightbox(); });

    on(document, 'keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); closeLightbox(); closeSidebar(); }
    });

    return () => {
      off.forEach((fn) => fn());
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

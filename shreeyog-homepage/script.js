'use strict';

/* ==========================================================
   SHREEYOG BUILDERS — HOMEPAGE SCRIPT
   ========================================================== */

// ----------------------------------------------------------
// DATA (Projects data loaded globally from projects-data.js)
// ----------------------------------------------------------
// Client Video Testimonials Configuration
// Videos sourced directly from "Testimonial video/" in exact order (1 to 4).
// Optional fields: project, quote, thumbnail, duration, bgPosition, avatarPosition
const TESTIMONIALS = [
  {
    videoSrc: 'Testimonial video/Tes vdo 1.mp4',
    thumbnail: 'images/testimonial-1-thumb.jpg',
    name: 'Dinesh Rushi Pathak',
    project: 'Shreeyog Builders • Nashik',
    quote: '"It is the uniqueness of Shreeyog Developers & B.M. Kale Builders that their after-sales service and constant guidance from Kale Sir and the entire team are truly exemplary."',
    duration: '0:57',
    bgPosition: 'center 44%',
    avatarPosition: 'center 26%'
  },
  {
    videoSrc: 'Testimonial video/Tes vdo 2.mp4',
    thumbnail: 'images/testimonial-2-thumb.jpg',
    name: 'Shreeyog Homeowner',
    project: 'Shreeyog Builders • B.M. Kale',
    quote: '"Every practical convenience is thoughtfully planned inside the flat, with complete transparency in dealings and registration completed within 7 to 8 days."',
    duration: '1:39',
    bgPosition: 'center 25%',
    avatarPosition: 'center 22%'
  },
  {
    videoSrc: 'Testimonial video/TES vdo 3.mp4',
    thumbnail: 'images/testimonial-3-thumb.jpg',
    name: 'Shree Nandan Residents',
    project: 'Shree Nandan • Nashik',
    quote: '"Built with solid red-brick quality, thoughtful amenities from modular kitchen trolleys to a landscaped terrace garden, and prompt maintenance support — we are truly happy."',
    duration: '0:57',
    bgPosition: 'center 47%',
    avatarPosition: 'center 36%'
  },
  {
    videoSrc: 'Testimonial video/Tes vdo 4.mp4',
    thumbnail: 'images/testimonial-4-thumb.jpg',
    name: 'Poonam Dhadge',
    project: 'Shree Nandan • Kathe Galli, Nashik',
    quote: '"Move-in was effortless thanks to the complete household amenities, terrace play zone, open gym, solar systems, and seamless documentation support from the Shreeyog team."',
    duration: '1:01',
    bgPosition: 'center 48%',
    avatarPosition: 'center 36%'
  }
];

// ----------------------------------------------------------
// UTILITY: safe querySelector
// ----------------------------------------------------------
function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

// ----------------------------------------------------------
// SMART HIDE & SHOW NAVBAR ON SCROLL
// ----------------------------------------------------------
  const nav = qs('#mainNav') || qs('.nav');
  const menuOverlay = qs('#menuOverlay');

  let lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
  let ticking = false;
  const SCROLL_DELTA = 6;
  const TOP_THRESHOLD = 50;

  function updateNav() {
    if (!nav) return;

    const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
    const heroEl = qs('.hero');
    const isPastHero = heroEl ? (currentScrollY >= (heroEl.offsetHeight - 80)) : (currentScrollY > TOP_THRESHOLD);
    nav.classList.toggle('nav--over-light', isPastHero);

    if (currentScrollY <= TOP_THRESHOLD) {
      nav.classList.remove('nav--hidden');
      nav.classList.toggle('scrolled', currentScrollY > 30);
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
          nav.classList.add('nav--hidden');
        } else if (diff < 0) {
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
// HERO: video background & entrance initialization
// ----------------------------------------------------------
const heroSection = qs('.hero');
const heroVideo   = qs('#heroVideo');

if (heroVideo && heroSection) {
  heroVideo.muted = true;
  heroVideo.playsInline = true;
  const START_TIME = 18;
  let hasSeekedToStart = false;
  let isLooping = false;

  const seekToStart = () => {
    try {
      if (heroVideo.currentTime < START_TIME) {
        heroVideo.currentTime = START_TIME;
      }
    } catch (_) {}
  };

  const markReady = () => {
    hasSeekedToStart = true;
    heroVideo.classList.add('is-ready');
    heroSection.classList.add('loaded');
  };

  const playVideo = () => {
    if (heroVideo.paused) {
      const p = heroVideo.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
    }
  };

  // Immediate seek attempt if metadata is already loaded
  if (heroVideo.readyState >= 1) {
    seekToStart();
  } else {
    heroVideo.addEventListener('loadedmetadata', seekToStart, { once: true });
  }

  // Once seeking completes, reveal video and ensure playback continues
  heroVideo.addEventListener('seeked', () => {
    isLooping = false;
    if (heroVideo.currentTime >= START_TIME - 0.5) {
      markReady();
    }
    playVideo();
  });

  heroVideo.addEventListener('playing', () => {
    if (heroVideo.currentTime >= START_TIME - 0.5) {
      markReady();
    }
  });

  // Safety fallback: ensure hero is revealed even on slow seek/network
  setTimeout(() => {
    heroVideo.classList.add('is-ready');
    heroSection.classList.add('loaded');
  }, 1500);

  // Buffer recovery: ensure playback resumes when media buffer fills
  heroVideo.addEventListener('canplay', playVideo);
  heroVideo.addEventListener('canplaythrough', playVideo);

  // Auto-recovery: if browser pauses unexpectedly due to buffer stall or connection reset, resume immediately
  heroVideo.addEventListener('pause', () => {
    if (!document.hidden && !isLooping) {
      setTimeout(playVideo, 150);
    }
  });

  // Tab switch & window focus recovery: resume playback when user returns to tab
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      playVideo();
    }
  });
  window.addEventListener('focus', playVideo);

  // Loop back to 18 seconds before end, and prevent frames < 18s
  heroVideo.addEventListener('timeupdate', () => {
    if (!hasSeekedToStart) {
      if (heroVideo.currentTime >= START_TIME - 0.5) {
        markReady();
      } else {
        seekToStart();
      }
    } else {
      if (heroVideo.currentTime < START_TIME - 0.5 && !isLooping) {
        isLooping = true;
        heroVideo.currentTime = START_TIME;
        playVideo();
      }
    }

    // Seamless loop before reaching the final end of the video
    if (heroVideo.duration && heroVideo.currentTime >= heroVideo.duration - 0.5 && !isLooping) {
      isLooping = true;
      heroVideo.currentTime = START_TIME;
      playVideo();
    }
  });

  // Native loop fallback: if ended fires, loop back to 18s
  heroVideo.addEventListener('ended', () => {
    isLooping = true;
    heroVideo.currentTime = START_TIME;
    playVideo();
  });

  // Network error recovery: reload and resume on connection drop
  heroVideo.addEventListener('error', () => {
    const resumeTime = (heroVideo.currentTime && heroVideo.currentTime >= START_TIME) ? heroVideo.currentTime : START_TIME;
    setTimeout(() => {
      heroVideo.load();
      heroVideo.currentTime = resumeTime;
      playVideo();
    }, 500);
  });

  playVideo();
} else if (heroSection) {
  heroSection.classList.add('loaded');
}

// ----------------------------------------------------------
// INTRO: scroll-driven architectural backdrop subtle parallax
// ----------------------------------------------------------
const introBgText  = qs('.intro__bg-text');
const introSection = qs('.intro');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateIntroBgText() {
  if (!introSection) return;

  if (reduceMotion.matches) {
    if (introBgText) introBgText.style.transform = '';
    const backdropImg = qs('.intro__backdrop-img');
    if (backdropImg) backdropImg.style.transform = '';
    return;
  }

  const rect = introSection.getBoundingClientRect();
  const wh   = window.innerHeight;

  const totalTravel = wh + rect.height;
  const currentTravel = wh - rect.top;
  const raw = currentTravel / totalTravel;
  const progress = Math.max(0, Math.min(1, raw));

  const isMobile = window.innerWidth <= 900;

  if (introBgText) {
    const maxShift = isMobile ? window.innerWidth * 0.35 : window.innerWidth * 0.25;
    const x = (progress - 0.5) * maxShift;
    introBgText.style.transform = 'translate3d(' + x.toFixed(1) + 'px, 0, 0)';
  }

  // Subtle golden-hour backdrop parallax
  const backdropImg = qs('.intro__backdrop-img');
  if (backdropImg && !isMobile) {
    const yShift = (progress - 0.5) * 16;
    backdropImg.style.transform = 'translate3d(0, ' + yShift.toFixed(1) + 'px, 0) scale(1.012)';
  }
}

window.addEventListener('scroll', updateIntroBgText, { passive: true });
window.addEventListener('resize', updateIntroBgText, { passive: true });
reduceMotion.addEventListener('change', updateIntroBgText);
updateIntroBgText(); // set correct position on first paint

// ----------------------------------------------------------
// PROJECTS: scroll-driven background text (left → right)
// ----------------------------------------------------------
const projectsBgText    = qs('.projects__bg-text');
const projectsSectionEl = qs('.projects');

function updateProjectsBgText() {
  if (!projectsBgText || !projectsSectionEl) return;

  if (reduceMotion.matches) {
    projectsBgText.style.transform = '';
    return;
  }

  const rect = projectsSectionEl.getBoundingClientRect();
  const wh   = window.innerHeight;

  // Identical formula to the About section
  const raw   = (wh - rect.top) / (wh * 0.75);
  const t     = Math.max(0, Math.min(1, raw));
  const eased = 1 - Math.pow(1 - t, 3);

  // Translate from –80 vw (off-screen left) to 0 (natural right-anchored position)
  const x = (eased - 1) * 80 * (window.innerWidth / 100);
  projectsBgText.style.transform = `translateX(${x}px)`;
}

window.addEventListener('scroll', updateProjectsBgText, { passive: true });
window.addEventListener('resize', updateProjectsBgText, { passive: true });
reduceMotion.addEventListener('change', updateProjectsBgText);
updateProjectsBgText(); // set correct position on first paint

// ----------------------------------------------------------
// SERVICES: scroll-driven background text (left → right)
// ----------------------------------------------------------
const servicesBgText    = qs('.services__bg-text');
const servicesSectionEl = qs('.services');

function updateServicesBgText() {
  if (!servicesBgText || !servicesSectionEl) return;

  if (reduceMotion.matches) {
    servicesBgText.style.transform = '';
    return;
  }

  const rect = servicesSectionEl.getBoundingClientRect();
  const wh   = window.innerHeight;

  // Identical formula to the About and Projects sections
  const raw   = (wh - rect.top) / (wh * 0.75);
  const t     = Math.max(0, Math.min(1, raw));
  const eased = 1 - Math.pow(1 - t, 3);

  // Translate from –80 vw (off-screen left) to 0 (natural right-anchored position)
  const x = (eased - 1) * 80 * (window.innerWidth / 100);
  servicesBgText.style.transform = `translateX(${x}px)`;
}

window.addEventListener('scroll', updateServicesBgText, { passive: true });
window.addEventListener('resize', updateServicesBgText, { passive: true });
reduceMotion.addEventListener('change', updateServicesBgText);
updateServicesBgText(); // set correct position on first paint

// ----------------------------------------------------------
// AWARDS: scroll-driven background text (left → right)
// ----------------------------------------------------------
const awardsBgText    = qs('.awards__bg-text');
const awardsSectionEl = qs('.awards');

function updateAwardsBgText() {
  if (!awardsBgText || !awardsSectionEl) return;

  if (reduceMotion.matches) {
    awardsBgText.style.transform = '';
    return;
  }

  const rect = awardsSectionEl.getBoundingClientRect();
  const wh   = window.innerHeight;

  const raw   = (wh - rect.top) / (wh * 0.75);
  const t     = Math.max(0, Math.min(1, raw));
  const eased = 1 - Math.pow(1 - t, 3);

  const x = (eased - 1) * 80 * (window.innerWidth / 100);
  awardsBgText.style.transform = `translateX(${x}px)`;
}

window.addEventListener('scroll', updateAwardsBgText, { passive: true });
window.addEventListener('resize', updateAwardsBgText, { passive: true });
reduceMotion.addEventListener('change', updateAwardsBgText);
updateAwardsBgText();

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
}

if (menuOpenBtn)  menuOpenBtn.addEventListener('click', openMenu);
if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
menuLinks.forEach(link => {
  if (!link.classList.contains('menu-overlay__dropdown-toggle')) {
    link.addEventListener('click', closeMenu);
  }
});
qsa('.menu-overlay__sub-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Mobile menu dropdown toggle
const dropdownToggle = qs('.menu-overlay__dropdown-toggle');
const subMenu = qs('.menu-overlay__sub-menu');
if (dropdownToggle && subMenu) {
  dropdownToggle.addEventListener('click', function (e) {
    e.preventDefault();
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', !expanded);
    subMenu.style.display = expanded ? 'none' : 'flex';
    const chevron = this.querySelector('.chevron-icon');
    if (chevron) chevron.style.transform = expanded ? 'rotate(0deg)' : 'rotate(180deg)';
  });
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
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
const navEnquireBtn    = qs('#navEnquireBtn');
const bookVisitBtn     = qs('#bookVisitBtn');

function setModalMode(mode) {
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
}

function openEnquiryModal(mode = 'enquiry') {
  if (!enquiryModal) return;
  setModalMode(mode);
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
  if (nameInput) setTimeout(() => nameInput.focus(), 120);
}

function closeEnquiryModal() {
  if (!enquiryModal) return;
  enquiryModal.classList.remove('open');
  enquiryModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (navEnquireBtn) navEnquireBtn.addEventListener('click', () => openEnquiryModal('enquiry'));
if (bookVisitBtn)  bookVisitBtn.addEventListener('click', () => openEnquiryModal('site-visit'));
if (tabEnquiry)    tabEnquiry.addEventListener('click', () => setModalMode('enquiry'));
if (tabSiteVisit)  tabSiteVisit.addEventListener('click', () => setModalMode('site-visit'));
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEnquiryModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeEnquiryModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && enquiryModal && enquiryModal.classList.contains('open')) {
    closeEnquiryModal();
  }
});

// Form submission validation & feedback
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput  = qs('#leadName');
    const phoneInput = qs('#leadPhone');
    const nameErr    = qs('#nameError');
    const phoneErr   = qs('#phoneError');

    let isValid = true;
    if (nameErr) nameErr.textContent = '';
    if (phoneErr) phoneErr.textContent = '';

    if (!nameInput || !nameInput.value.trim()) {
      if (nameErr) nameErr.textContent = 'Please enter your full name.';
      isValid = false;
    }

    if (!phoneInput || !phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
      if (phoneErr) phoneErr.textContent = 'Please provide a valid phone number.';
      isValid = false;
    }

    if (!isValid) return;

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
          if (span) span.textContent = 'Submit Request';
        }
      }, 3500);
    }, 600);
  });
}

// ----------------------------------------------------------
// PROJECTS SECTION & CATEGORY SWITCHER
// ----------------------------------------------------------
const projectsTrack       = qs('#projectsTrack');
const projectsShowcase    = qs('#projectsShowcase');
const projectsMeta        = qs('#projectsMeta');
const projectsPlaceholder = qs('#projectsPlaceholder');
const projectNameEl       = qs('#projectName');
const projectCurrentEl    = qs('#projectCurrent');
const projectTotalEl      = qs('#projectTotal');
const projectPrevBtn      = qs('#projectPrev');
const projectNextBtn      = qs('#projectNext');
const projectDescEl       = qs('#projectDesc');
const projectDescBadgeEl  = qs('#projectDescBadge');
const projectDescLabelEl  = qs('#projectDescLabel');
const projectDescTextEl   = qs('#projectDescText');
const projectDescLinkEl   = qs('#projectDescLink');
const ongoingEnquireBtn   = qs('#ongoingEnquireBtn');
const categoryTabs        = qsa('.projects__tab');

let currentCategory       = 'completed'; // Default to Completed Projects (9 delivered landmarks)
let currentProjects       = [];
let currentProject        = 0;
let projectSlides         = [];
let projectsInitialized   = false;
let nameTimer;
let descTimer;

function getProjectsForCurrentCategory() {
  if (typeof ALL_PROJECTS !== 'undefined' && Array.isArray(ALL_PROJECTS)) {
    return ALL_PROJECTS.filter(p => p.category === currentCategory);
  }
  return [];
}

function buildProjectSlides() {
  if (!projectsTrack) return;

  currentProjects = getProjectsForCurrentCategory();
  projectsTrack.innerHTML = '';
  projectSlides = [];
  currentProject = 0;

  if (currentProjects.length === 0) {
    if (projectsShowcase) projectsShowcase.style.display = 'none';
    if (projectsMeta) projectsMeta.style.display = 'none';
    if (projectsPlaceholder) projectsPlaceholder.style.display = 'flex';
    return;
  }

  if (projectsShowcase) projectsShowcase.style.display = 'flex';
  if (projectsMeta) projectsMeta.style.display = 'block';
  if (projectsPlaceholder) projectsPlaceholder.style.display = 'none';

  if (projectTotalEl) projectTotalEl.textContent = String(currentProjects.length);

  currentProjects.forEach((project, i) => {
    const slide = document.createElement('div');
    slide.className = 'project-slide';
    slide.setAttribute('data-id', project.id);
    slide.setAttribute('role', 'button');
    slide.setAttribute('tabindex', '0');
    slide.setAttribute('aria-label', project.name);

    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.name + ' — ' + (project.category === 'completed' ? 'Completed Landmark' : 'Ongoing Development') + ' by Shreeyog Builders';
    img.className = 'project-slide__img';
    img.loading = 'lazy';

    slide.appendChild(img);

    slide.addEventListener('click', () => {
      if (i !== currentProject) {
        currentProject = i;
        updateCarousel(true);
      } else if (project.projectDetailsUrl) {
        window.location.href = project.projectDetailsUrl;
      }
    });

    slide.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (i !== currentProject) {
          currentProject = i;
          updateCarousel(true);
        } else if (project.projectDetailsUrl) {
          window.location.href = project.projectDetailsUrl;
        }
      }
    });

    projectsTrack.appendChild(slide);
    projectSlides.push(slide);
  });

  updateCarousel();
  projectsInitialized = true;
}

function updateCarousel(isNavigation) {
  if (!projectsTrack || projectSlides.length === 0 || currentProjects.length === 0) return;

  // Apply state classes
  projectSlides.forEach((slide, i) => {
    slide.className = 'project-slide';
    const diff = Math.abs(i - currentProject);
    if      (diff === 0) slide.classList.add('active');
    else if (diff === 1) slide.classList.add('adjacent');
    else                 slide.classList.add('hidden');
  });

  void projectsTrack.offsetWidth;

  const stage  = projectsTrack.parentElement;
  const stageW = stage ? stage.offsetWidth : window.innerWidth * 0.8;
  const gap    = 32;

  let offsetBefore = 0;
  for (let i = 0; i < currentProject; i++) {
    offsetBefore += projectSlides[i].offsetWidth + gap;
  }
  const activeW   = projectSlides[currentProject].offsetWidth;
  const translate = offsetBefore - (stageW / 2 - activeW / 2);

  projectsTrack.style.transform = `translateX(${-Math.max(0, translate)}px)`;

  if (projectCurrentEl) projectCurrentEl.textContent = String(currentProject + 1);

  const activeData = currentProjects[currentProject];
  if (!activeData) return;

  // Update name
  if (projectNameEl) {
    const newName = activeData.name;
    if (!projectsInitialized || projectNameEl.textContent === newName) {
      projectNameEl.textContent = newName;
      projectNameEl.style.opacity = '1';
    } else {
      clearTimeout(nameTimer);
      projectNameEl.style.opacity = '0';
      nameTimer = setTimeout(() => {
        projectNameEl.textContent = newName;
        projectNameEl.style.opacity = '1';
      }, 240);
    }
  }

  // Update description badge, label & text
  if (projectDescEl) {
    if (projectDescBadgeEl) {
      projectDescBadgeEl.textContent = activeData.category === 'completed' ? 'COMPLETED' : 'ONGOING';
    }
    if (projectDescLabelEl) {
      projectDescLabelEl.textContent = activeData.category === 'completed' ? 'DELIVERED LANDMARK' : 'ONGOING DEVELOPMENT';
    }

    const newDesc = activeData.shortDescription || (activeData.name + ' by Shreeyog Builders & Land Developers in ' + (activeData.location || 'Nashik, Maharashtra') + '.');

    if (projectDescTextEl) {
      if (!projectsInitialized) {
        projectDescTextEl.textContent = newDesc;
      } else if (isNavigation && !projectDescEl.classList.contains('visible')) {
        projectDescTextEl.textContent = newDesc;
        requestAnimationFrame(() => projectDescEl.classList.add('visible'));
      } else if (projectDescEl.classList.contains('visible') && projectDescTextEl.textContent !== newDesc) {
        clearTimeout(descTimer);
        projectDescTextEl.classList.add('fading');
        descTimer = setTimeout(() => {
          projectDescTextEl.textContent = newDesc;
          projectDescTextEl.classList.remove('fading');
        }, 300);
      }
    }

    if (projectDescLinkEl) {
      if (activeData.projectDetailsUrl) {
        projectDescLinkEl.style.display = 'inline-block';
        projectDescLinkEl.href = activeData.projectDetailsUrl;
        projectDescLinkEl.textContent = 'VIEW PROJECT';
      } else {
        projectDescLinkEl.style.display = 'none';
      }
    }
  }
}

// Category Tabs Interaction
if (categoryTabs.length > 0) {
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedCat = tab.getAttribute('data-category');
      if (selectedCat === currentCategory) return;
      currentCategory = selectedCat;

      categoryTabs.forEach(t => {
        const isActive = t === tab;
        t.classList.toggle('projects__tab--active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });

      buildProjectSlides();
    });
  });
}

// Placeholder Enquire Button (for Ongoing Launches)
if (ongoingEnquireBtn) {
  ongoingEnquireBtn.addEventListener('click', () => {
    const navBtn = qs('#navEnquireBtn');
    if (navBtn) navBtn.click();
  });
}

if (projectPrevBtn) {
  projectPrevBtn.addEventListener('click', () => {
    if (currentProjects.length <= 1) return;
    currentProject = (currentProject - 1 + currentProjects.length) % currentProjects.length;
    updateCarousel(true);
  });
}
if (projectNextBtn) {
  projectNextBtn.addEventListener('click', () => {
    if (currentProjects.length <= 1) return;
    currentProject = (currentProject + 1) % currentProjects.length;
    updateCarousel(true);
  });
}

// Keyboard navigation while projects section is in view
document.addEventListener('keydown', e => {
  const section = qs('.projects');
  if (!section || currentProjects.length <= 1) return;
  const rect = section.getBoundingClientRect();
  if (rect.top > window.innerHeight || rect.bottom < 0) return;
  if (e.key === 'ArrowLeft') {
    currentProject = (currentProject - 1 + currentProjects.length) % currentProjects.length;
    updateCarousel(true);
  }
  if (e.key === 'ArrowRight') {
    currentProject = (currentProject + 1) % currentProjects.length;
    updateCarousel(true);
  }
});

// Re-centre on resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(updateCarousel, 120);
});

buildProjectSlides();

// ----------------------------------------------------------
// TESTIMONIALS VIDEO SLIDER & MODAL PLAYER
// ----------------------------------------------------------
const testimonialsTrack     = qs('#testimonialsTrack');
const testimonialDots       = qs('#testimonialDots');
const testimonialPrevBtn    = qs('#testimonialPrev');
const testimonialNextBtn    = qs('#testimonialNext');
const testimonialVideoModal = qs('#testimonialVideoModal');
const videoModalBackdrop    = qs('#videoModalBackdrop');
const videoModalClose       = qs('#videoModalClose');
const testimonialModalVideo = qs('#testimonialModalVideo');
const videoModalClientName  = qs('#videoModalClientName');
const videoModalProjectName = qs('#videoModalProjectName');

let currentTestimonial = 0;
let testimonialTimer   = null;

function buildTestimonials() {
  if (!testimonialsTrack || !Array.isArray(TESTIMONIALS) || TESTIMONIALS.length === 0) return;

  testimonialsTrack.innerHTML = '';
  if (testimonialDots) testimonialDots.innerHTML = '';

  TESTIMONIALS.forEach((t, i) => {
    const slide = document.createElement('div');
    slide.className = 'testimonial-slide';

    const avatarPos = t.avatarPosition || 'center 24%';
    const thumbPos  = t.bgPosition || 'center 42%';
    const avatarContent = t.thumbnail
      ? `<img src="${t.thumbnail}" alt="${t.name}" style="object-position: ${avatarPos};" />`
      : `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--color-sand)" stroke-width="1.2">
           <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
           <circle cx="12" cy="7" r="4"/>
         </svg>`;

    const cleanQuote = t.quote ? t.quote.replace(/^"+|"+$/g, '').trim() : '';
    const quoteMarkup = cleanQuote
      ? `<div class="testimonial-slide__quote-wrap">
           <blockquote class="testimonial-slide__quote">
             <span class="testimonial-quote-mark testimonial-quote-mark--open" aria-hidden="true">&ldquo;</span>${cleanQuote}<span class="testimonial-quote-mark testimonial-quote-mark--close" aria-hidden="true">&rdquo;</span>
           </blockquote>
         </div>`
      : '';

    const projectMarkup = t.project
      ? `<p class="testimonial-slide__project">${t.project}</p>`
      : '';

    slide.innerHTML = `
      <div class="testimonial-slide__grid">
        <div class="testimonial-slide__media-wrap">
          <button
            type="button"
            class="testimonial-video-card"
            data-play-index="${i}"
            aria-label="Play video testimonial by ${t.name}"
          >
            <img
              src="${t.thumbnail}"
              alt="${t.name} Video Testimonial Preview"
              class="testimonial-video-card__thumb"
              style="object-position: ${thumbPos};"
            />
            <span class="testimonial-video-card__scrim" aria-hidden="true"></span>
            <span class="testimonial-play-btn" aria-hidden="true">
              <svg class="testimonial-play-btn__icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4"></polygon>
              </svg>
            </span>
          </button>
        </div>

        <div class="testimonial-slide__content">
          <div class="testimonial-eyebrow-row">
            <span class="testimonial-eyebrow">HAPPY CLIENTS</span>
            <span class="testimonial-eyebrow-line" aria-hidden="true"></span>
          </div>
          <h2 class="testimonial-heading">Client Experiences</h2>
          <p class="testimonial-subheading">Real Stories from Our Homeowners</p>
          ${quoteMarkup}
          <div class="testimonial-slide__profile">
            <div class="testimonial-slide__avatar" aria-hidden="true">
              ${avatarContent}
            </div>
            <span class="testimonial-slide__divider" aria-hidden="true"></span>
            <div class="testimonial-slide__client-info">
              <p class="testimonial-slide__name">${t.name}</p>
              ${projectMarkup}
            </div>
          </div>
        </div>
      </div>
    `;

    const playTrigger = slide.querySelector('.testimonial-video-card');
    if (playTrigger) {
      playTrigger.addEventListener('click', () => openTestimonialVideo(i));
    }

    testimonialsTrack.appendChild(slide);

    if (testimonialDots) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => {
        goToTestimonial(i);
        startTestimonialAuto();
      });
      testimonialDots.appendChild(dot);
    }
  });
}

function goToTestimonial(index) {
  const total = TESTIMONIALS.length;
  if (total === 0) return;

  if (testimonialModalVideo && !testimonialModalVideo.paused) {
    testimonialModalVideo.pause();
  }

  const targetIndex = ((index % total) + total) % total;
  currentTestimonial = targetIndex;

  if (testimonialsTrack) {
    testimonialsTrack.style.transform = `translateX(${-targetIndex * 100}%)`;
  }
  qsa('.testimonials__dot').forEach((d, i) => {
    d.classList.toggle('active', i === targetIndex);
  });
}

function startTestimonialAuto() {
  clearInterval(testimonialTimer);
  if (TESTIMONIALS.length <= 1) return;
  if (testimonialVideoModal && testimonialVideoModal.classList.contains('open')) return;

  testimonialTimer = setInterval(() => {
    goToTestimonial(currentTestimonial + 1);
  }, 6000);
}

function openTestimonialVideo(index) {
  const item = TESTIMONIALS[index];
  if (!item || !testimonialVideoModal || !testimonialModalVideo) return;

  clearInterval(testimonialTimer);
  testimonialModalVideo.pause();

  const encodedSrc = encodeURI(item.videoSrc);
  if (testimonialModalVideo.getAttribute('src') !== encodedSrc) {
    testimonialModalVideo.setAttribute('src', encodedSrc);
    testimonialModalVideo.load();
  }
  if (item.thumbnail) {
    testimonialModalVideo.setAttribute('poster', item.thumbnail);
  } else {
    testimonialModalVideo.removeAttribute('poster');
  }

  testimonialModalVideo.muted = false;
  testimonialModalVideo.currentTime = 0;

  if (videoModalClientName) {
    videoModalClientName.textContent = item.name || '';
  }
  if (videoModalProjectName) {
    videoModalProjectName.textContent = item.project || '';
    videoModalProjectName.style.display = item.project ? 'block' : 'none';
  }

  testimonialVideoModal.classList.add('open');
  testimonialVideoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const playPromise = testimonialModalVideo.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Controls remain visible so user can tap play if browser blocks playback
    });
  }
}

function closeTestimonialVideo() {
  if (!testimonialVideoModal || !testimonialVideoModal.classList.contains('open')) return;

  if (testimonialModalVideo) {
    testimonialModalVideo.pause();
  }
  testimonialVideoModal.classList.remove('open');
  testimonialVideoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  startTestimonialAuto();
}

if (testimonialPrevBtn) {
  testimonialPrevBtn.addEventListener('click', () => {
    goToTestimonial(currentTestimonial - 1);
    startTestimonialAuto();
  });
}

if (testimonialNextBtn) {
  testimonialNextBtn.addEventListener('click', () => {
    goToTestimonial(currentTestimonial + 1);
    startTestimonialAuto();
  });
}

if (videoModalClose)    videoModalClose.addEventListener('click', closeTestimonialVideo);
if (videoModalBackdrop) videoModalBackdrop.addEventListener('click', closeTestimonialVideo);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && testimonialVideoModal && testimonialVideoModal.classList.contains('open')) {
    closeTestimonialVideo();
  }
});

// Pause auto-advance while user hovers
const testimonialsSection = qs('.testimonials');
if (testimonialsSection) {
  testimonialsSection.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
  testimonialsSection.addEventListener('mouseleave', startTestimonialAuto);
}

buildTestimonials();
startTestimonialAuto();

// ----------------------------------------------------------
// SCROLL REVEAL (IntersectionObserver)
// ----------------------------------------------------------
const revealEls = qsa('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // Fallback: show everything immediately
  revealEls.forEach(el => el.classList.add('visible'));
}

// ----------------------------------------------------------
// STATEMENT: scroll-driven cinematic reveal
// ----------------------------------------------------------
(function () {
  var section  = qs('.statement');
  if (!section) return;

  var img     = qs('.statement__img',            section);
  var overlay = qs('.statement__overlay',         section);
  var decor   = qs('.statement__decor',           section);
  var line1   = qs('.statement__heading-line--1', section);
  var line2   = qs('.statement__heading-line--2', section);
  var inset   = qs('.statement__inset',           section);

  // Respect reduced-motion: reveal everything at once and bail out
  if (reduceMotion.matches) {
    if (img)     { img.style.opacity = '1';  img.style.transform = 'scale(1)'; }
    if (overlay)   overlay.style.background = 'rgba(88,71,56,0.58)';
    if (decor)     decor.style.opacity = '1';
    if (line1)   { line1.style.opacity = '1'; line1.style.transform = 'translateY(0)'; }
    if (line2)   { line2.style.opacity = '1'; line2.style.transform = 'translateY(0)'; }
    if (inset)   { inset.style.opacity = '1'; inset.style.transform = 'translateY(0)'; }
    return;
  }

  // Ease-out cubic
  function eOut(t) { return 1 - Math.pow(1 - t, 3); }

  // Sub-progress: window starting at 'start', spanning 'len', within [0,1]
  function sub(p, start, len) {
    return Math.max(0, Math.min(1, (p - start) / len));
  }

  var rafId = null;

  function update() {
    rafId = null;
    var rect = section.getBoundingClientRect();
    var vh   = window.innerHeight;

    // p = 0: section top at viewport bottom (just entering)
    // p = 1: section has scrolled (vh * 0.65) pixels into view
    var p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));

    // Background image — scale 1.08 → 1.0, opacity 0 → 1
    if (img) {
      var ei = eOut(p);
      img.style.opacity   = ei.toFixed(4);
      img.style.transform = 'scale(' + (1.08 - 0.08 * ei).toFixed(5) + ')';
    }

    // Overlay — eases from 0.78 to 0.58 as section enters
    if (overlay) {
      overlay.style.background =
        'rgba(88,71,56,' + (0.78 - 0.20 * eOut(p)).toFixed(3) + ')';
    }

    // Decorative grid — opacity only, starts at p=0.10
    if (decor) {
      decor.style.opacity = eOut(sub(p, 0.10, 0.60)).toFixed(4);
    }

    // Heading line 1 — up 28px, starts at p=0.18
    if (line1) {
      var e1 = eOut(sub(p, 0.18, 0.55));
      line1.style.opacity   = e1.toFixed(4);
      line1.style.transform = 'translateY(' + (28 - 28 * e1).toFixed(2) + 'px)';
    }

    // Heading line 2 — staggered, starts at p=0.28
    if (line2) {
      var e2 = eOut(sub(p, 0.28, 0.55));
      line2.style.opacity   = e2.toFixed(4);
      line2.style.transform = 'translateY(' + (28 - 28 * e2).toFixed(2) + 'px)';
    }

    // Inset image — up 20px, starts at p=0.32
    if (inset) {
      var ei2 = eOut(sub(p, 0.32, 0.55));
      inset.style.opacity   = ei2.toFixed(4);
      inset.style.transform = 'translateY(' + (20 - 20 * ei2).toFixed(2) + 'px)';
    }
  }

  function onScroll() {
    if (!rafId) rafId = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update,   { passive: true });
  update(); // set correct state immediately on first paint
}());

// ----------------------------------------------------------
// SMOOTH SCROLL for anchor links
// ----------------------------------------------------------
qsa('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.hasAttribute('data-open-enquiry')) return;
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = qs(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Contact Links & CTA Triggers -> Consultation Popup
qsa('[data-open-enquiry], .footer__nav a[href$="#contact"], .menu-overlay__link[href$="#contact"], .cta__btn').forEach(trigger => {
  trigger.addEventListener('click', function (e) {
    e.preventDefault();
    if (typeof closeMenu === 'function') closeMenu();
    openEnquiryModal('enquiry');
  });
});

import os

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shree Nath Enclave — Premium Commercial &amp; Office Spaces | Shreeyog Builders</title>
  <meta name="description" content="Explore Shree Nath Enclave by Shreeyog Builders — Premium Commercial &amp; Office Spaces at Shrihari Kute Marg, Behind Archit Centre, Mumbai Naka, Nashik. Interactive Digital Brochure, Floor Plans, Specifications &amp; Elevation." />
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  
  <!-- Stylesheets -->
  <link rel="stylesheet" href="../../style.css" />
  <link rel="stylesheet" href="shree-nath-enclave.css" />
</head>
<body class="brochure-page-body">

  <!-- Mobile Backdrop -->
  <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

  <!-- ========================================================
       LEFT VERTICAL NAVIGATION SIDEBAR (Fixed 290px Desktop)
       ======================================================== -->
  <aside class="brochure-sidebar" id="brochureSidebar" aria-label="Project Brochure Navigation">
    <button type="button" class="sidebar-close-btn" id="sidebarClose" aria-label="Close Navigation Menu">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <!-- Sidebar Top Branding -->
    <div class="sidebar-branding">
      <a href="#overview" class="sidebar-logo-card" title="Shree Nath Enclave — Return to Overview">
        <img src="assets/logo.png" alt="Shree Nath Enclave Office Spaces" class="sidebar-logo-img" />
      </a>
      <div class="sidebar-location">Behind Archit Centre, Mumbai Naka, Nashik</div>
      <div class="sidebar-developer">Shreeyog Builders &amp; Developers</div>
    </div>

    <!-- Navigation Links (Scrollspy Controlled) -->
    <nav class="sidebar-nav">
      <ul class="sidebar-nav__list">
        <li class="sidebar-nav__item">
          <a href="#overview" class="sidebar-nav__link active">
            <span class="sidebar-nav__num">01</span>
            <span class="sidebar-nav__text">Overview</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#vision" class="sidebar-nav__link">
            <span class="sidebar-nav__num">02</span>
            <span class="sidebar-nav__text">Vision &amp; Concept</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#architecture" class="sidebar-nav__link">
            <span class="sidebar-nav__num">03</span>
            <span class="sidebar-nav__text">Architecture &amp; Facade</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#ground-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">04</span>
            <span class="sidebar-nav__text">Ground &amp; Basement Parking</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#first-second-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">05</span>
            <span class="sidebar-nav__text">1st &amp; 2nd Floor Plans</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#third-fourth-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">06</span>
            <span class="sidebar-nav__text">3rd &amp; 4th Floor Plans</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#specifications" class="sidebar-nav__link">
            <span class="sidebar-nav__num">07</span>
            <span class="sidebar-nav__text">Specifications</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#location" class="sidebar-nav__link">
            <span class="sidebar-nav__num">08</span>
            <span class="sidebar-nav__text">Strategic Location</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#team" class="sidebar-nav__link">
            <span class="sidebar-nav__num">09</span>
            <span class="sidebar-nav__text">Team &amp; Credentials</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Sidebar Bottom Actions -->
    <div class="sidebar-footer">
      <a href="../../projects.html" class="sidebar-btn-return" title="Return to Projects Catalog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>&larr; Return to Website</span>
      </a>
      <div class="sidebar-actions">
        <a href="brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" class="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download PDF</span>
        </a>
        <button type="button" class="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>Book Site Visit</span>
        </button>
      </div>
    </div>
  </aside>

  <!-- ========================================================
       MAIN CONTENT AREA
       ======================================================== -->
  <main class="brochure-main-area">

    <!-- Mobile Floating Header (< 1024px) -->
    <header class="brochure-mobile-header" id="mobileHeader">
      <button type="button" class="mobile-menu-btn" id="sidebarToggle" aria-label="Open Navigation Menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <div class="mobile-header-brand">Shree Nath Enclave</div>
      <div class="mobile-header-actions">
        <a href="brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" class="mobile-header-btn" title="Download Brochure">
          <span>PDF</span>
        </a>
        <button type="button" class="mobile-header-btn" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
          <span>Visit</span>
        </button>
      </div>
    </header>

    <!-- Desktop Sticky Top Header -->
    <header class="brochure-header" id="brochureHeader">
      <div class="header-meta-left">
        <a href="../../projects.html" class="header-back-link">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>All Projects</span>
        </a>
        <div class="header-project-title">Shree Nath Enclave — Premium Commercial &amp; Office Spaces</div>
      </div>
      <div class="header-meta-right">
        <div class="header-rera-badge">
          Status: <strong>Delivered Landmark</strong>
        </div>
        <a href="brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" class="header-btn header-btn--outline">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>PDF Brochure</span>
        </a>
        <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
          <span>Book Visit</span>
        </button>
      </div>
    </header>

    <!-- SECTION 01: OVERVIEW -->
    <section class="brochure-section section-hero" id="overview">
      <div class="section-container">
        <div class="hero-grid">
          <div class="hero-visual-card">
            <span class="hero-badge-float">Delivered Commercial Landmark</span>
            <img src="assets/images/elevation.jpg" alt="Shree Nath Enclave Commercial Elevation" class="hero-visual-img" />
          </div>
          <div class="hero-content">
            <span class="hero-tagline">Spaces For Your Future</span>
            <h1 class="hero-title">Shree Nath Enclave</h1>
            <div class="hero-subtitle">Premium Commercial &amp; Office Spaces</div>
            <p class="hero-description">
              Welcomes you in the new way of your commercial world! Shree Nath Enclave is a premier, contemporary office spaces complex conceived and executed by Shreeyog Builders &amp; Developers. Located behind Archit Centre on Shrihari Kute Marg, off Mumbai Naka in Nashik, it delivers commanding corporate visibility, executive infrastructure, and lasting architectural value.
            </p>
            <div class="hero-specs-row">
              <div class="hero-spec-item">
                <span class="hero-spec-label">Structure</span>
                <span class="hero-spec-value">B + G + 4 Floors</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Usage</span>
                <span class="hero-spec-value">Corporate Offices</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Location</span>
                <span class="hero-spec-value">Mumbai Naka, Nashik</span>
              </div>
            </div>
            <div class="hero-cta-group">
              <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Nath Enclave" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
                <span>Book Site Visit</span>
              </button>
              <a href="brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" class="header-btn header-btn--outline" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 02: VISION & CONCEPT -->
    <section class="brochure-section" id="vision">
      <div class="section-container">
        <div class="legacy-grid">
          <div class="legacy-text">
            <div class="section-header">
              <span class="section-eyebrow">Commercial Excellence</span>
              <h2 class="section-title">Built on Trust, <strong>Shaped for Business</strong></h2>
            </div>
            <p>
              "Shreeyog", a construction company was formed with a vision destined to change the face of property development in Nashik. We have continually grown into one of the finest real estate developers across Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar, Rajiv Nagar, and Mumbai Naka.
            </p>
            <p>
              Understanding customer needs is what has driven us to create specialized landmarks equipped with all the essential amenities modern businesses require. In effect, real amenities that add real value to business operations and executive lifestyles. <strong>Shreenath Enclave</strong> is a complete office space complex designed for growth, connectivity, and status.
            </p>
            <div class="legacy-pillars">
              <div class="pillar-card">
                <div class="pillar-num">01</div>
                <div class="pillar-title">Prime Commercial Hub</div>
                <div class="pillar-desc">Behind Archit Centre near Mumbai Naka, adjacent to leading banks, courts, and corporate offices.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">02</div>
                <div class="pillar-title">Corporate Elevation</div>
                <div class="pillar-desc">Sleek glass facade with architectural geometric framing that enhances corporate prestige.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">03</div>
                <div class="pillar-title">Self-Contained Units</div>
                <div class="pillar-desc">Every office suite includes private attached toilets, generous natural light, and optional private terraces.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">04</div>
                <div class="pillar-title">Dual-Level Parking</div>
                <div class="pillar-desc">Both dedicated ground-level and basement ramp parking decks for client convenience and security.</div>
              </div>
            </div>
          </div>
          <div class="legacy-image-wrap" data-zoom-img="assets/images/page-3-vision.jpg" data-zoom-alt="Shree Nath Enclave Commercial Vision Brochure Page">
            <img src="assets/images/page-3-vision.jpg" alt="Shree Nath Enclave Commercial Vision" />
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 03: ARCHITECTURE & FACADE -->
    <section class="brochure-section" id="architecture">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Elevation &amp; Design</span>
          <h2 class="section-title">Contemporary Glass Facade, <strong>Functional Symmetry</strong></h2>
          <p class="section-lead">
            Shreenath Enclave commands an impressive corporate presence combining crisp architectural framing, full-height tinted glass exterior walls, and shaded stilt parking.
          </p>
        </div>
        <div class="architecture-showcase" data-zoom-img="assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Nath Enclave">
          <img src="assets/images/elevation.jpg" alt="Shree Nath Enclave Building Elevation" class="architecture-img" />
        </div>
        <div class="architecture-features">
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div class="arch-feat-title">Earthquake Resistant Frame</div>
            <div class="arch-feat-desc">Constructed with high-grade RCC framed engineering compliant with national seismic safety codes.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            </div>
            <div class="arch-feat-title">Maximum Daylight Glazing</div>
            <div class="arch-feat-desc">Continuous glass facade minimizes artificial lighting needs during daytime, keeping working environments bright and energetic.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>
            </div>
            <div class="arch-feat-title">Flexible Office Floor Plates</div>
            <div class="arch-feat-desc">Modular structural grid allows flexible combination of adjacent office suites to suit varying enterprise sizes.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 04: GROUND & BASEMENT PLAN -->
    <section class="brochure-section" id="ground-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Parking &amp; Access</span>
          <h2 class="section-title">Ground &amp; Basement <strong>Circulation Plan</strong></h2>
          <p class="section-lead">
            Dual-level vehicular convenience with ground-level visitor bays, ramp descent to basement parking deck, security booth, and central elevator lobby.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/ground-basement-plan.jpg" data-zoom-alt="Shree Nath Enclave Ground and Basement Floor Plans">
            <img src="assets/images/ground-basement-plan.jpg" alt="Ground and Basement Floor Plans" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Vehicular Access</div>
              <div class="plan-detail-val">Convenient two-way ramp to basement</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Vertical Transport</div>
              <div class="plan-detail-val">1.80m x 1.80m High-Speed Passenger Elevator</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Security &amp; Entry</div>
              <div class="plan-detail-val">Dedicated security cabin and entrance lobby</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 05: 1ST & 2ND FLOOR PLANS -->
    <section class="brochure-section" id="first-second-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Floor Architecture</span>
          <h2 class="section-title">First &amp; Second <strong>Floor Plans (Offices 101–108 &amp; 201–208)</strong></h2>
          <p class="section-lead">
            Optimized commercial layouts with 8 distinct office units per floor, wide corridors, and private attach washrooms for every office suite.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/first-second-floor-plan.jpg" data-zoom-alt="Shree Nath Enclave First and Second Floor Plans">
            <img src="assets/images/first-second-floor-plan.jpg" alt="First and Second Floor Layout Plans" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Offices Per Floor</div>
              <div class="plan-detail-val">8 Well-Defined Commercial Suites</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Private Washrooms</div>
              <div class="plan-detail-val">Each Office has Attach 5'0" x 7'0" Toilet</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Corridor &amp; Lobby</div>
              <div class="plan-detail-val">Spacious 5'4" to 6'0" Central Lobby</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 06: 3RD & 4TH FLOOR PLANS -->
    <section class="brochure-section" id="third-fourth-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Executive Suites</span>
          <h2 class="section-title">Third &amp; Fourth <strong>Floor Plans with Private Terraces</strong></h2>
          <p class="section-lead">
            Upper-level executive offices featuring open-air private terraces (up to 27'0" x 6'0") offering prestige, personal breakout spaces, and scenic city perspectives.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/third-fourth-floor-plan.jpg" data-zoom-alt="Shree Nath Enclave Third and Fourth Floor Plans">
            <img src="assets/images/third-fourth-floor-plan.jpg" alt="Third and Fourth Floor Plans with Terraces" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Attached Terraces</div>
              <div class="plan-detail-val">Expansive private terraces up to 27' x 6'</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Executive Ambience</div>
              <div class="plan-detail-val">Ideal for corporate HQs, clinics &amp; consultancies</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Panoramic Vistas</div>
              <div class="plan-detail-val">Double-road frontage with open views</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 07: SPECIFICATIONS -->
    <section class="brochure-section" id="specifications">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Quality &amp; Infrastructure</span>
          <h2 class="section-title">Commercial <strong>Specifications</strong></h2>
          <p class="section-lead">
            Engineered for durable high-traffic operation, corporate prestige, and low long-term maintenance costs.
          </p>
        </div>
        <div class="specs-category-grid">
          <!-- Card 1 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <h3 class="specs-card-title">Structure &amp; Masonry</h3>
            </div>
            <ul class="specs-list">
              <li>R.C.C. earthquake-resistant framed structure designed as per IS seismic codes.</li>
              <li>High-durability external masonry walls with weather-proof exterior texture paint.</li>
              <li>Smooth internal gypsum plaster finish ready for premium corporate painting.</li>
              <li>Reinforced concrete basement retaining walls with professional waterproofing.</li>
            </ul>
          </div>

          <!-- Card 2 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h3 class="specs-card-title">Flooring &amp; Common Areas</h3>
            </div>
            <ul class="specs-list">
              <li>Premium vitrified tile flooring across all individual office floorplates.</li>
              <li>Polished natural granite / vitrified flooring in central lobbies and staircases.</li>
              <li>Heavy-duty anti-skid ceramic tile flooring for washrooms and open terraces.</li>
              <li>Stainless steel / designer MS railings along the central staircase.</li>
            </ul>
          </div>

          <!-- Card 3 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
              </div>
              <h3 class="specs-card-title">Glass Facade &amp; Windows</h3>
            </div>
            <ul class="specs-list">
              <li>Modern architectural structural glazing and powder-coated aluminum window sections.</li>
              <li>Tinted acoustic-performance float glass for thermal insulation and glare reduction.</li>
              <li>Polished granite window sills around all internal and external window frames.</li>
              <li>Heavy-duty decorative main entry door for each individual office suite.</li>
            </ul>
          </div>

          <!-- Card 4 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3 class="specs-card-title">Electrical &amp; Telecom</h3>
            </div>
            <ul class="specs-list">
              <li>Concealed copper wiring with branded modular switches and circuit breakers (MCBs).</li>
              <li>Three-phase electrical power provision to support heavy office IT &amp; server equipment.</li>
              <li>Dedicated conduit provisions for high-speed fiber broadband and intercoms.</li>
              <li>Air conditioner (split AC) electrical and drainage sleeve provisions in every office.</li>
            </ul>
          </div>

          <!-- Card 5 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <h3 class="specs-card-title">Plumbing &amp; Sanitary</h3>
            </div>
            <ul class="specs-list">
              <li>Concealed CPVC/UPVC corrosion-proof internal plumbing pipelines.</li>
              <li>Branded chrome-plated (CP) fittings and quality white vitreous sanitaryware.</li>
              <li>Full-height designer ceramic tile dado on all private washroom walls.</li>
              <li>Underground water tank and overhead storage tanks with automated water transfer pumps.</li>
            </ul>
          </div>

          <!-- Card 6 -->
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 class="specs-card-title">Vertical Lift &amp; Security</h3>
            </div>
            <ul class="specs-list">
              <li>Automatic high-speed passenger elevator (1.80m x 1.80m) serving all floors.</li>
              <li>Battery descent backup system ensuring elevator passengers never get trapped.</li>
              <li>Dedicated on-site security cabin at the entrance for controlled visitor logs.</li>
              <li>Concreted and paved driveways for smooth vehicular entry and exit.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 08: LOCATION -->
    <section class="brochure-section" id="location">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Strategic Neighborhood</span>
          <h2 class="section-title">Behind Archit Centre, <strong>Mumbai Naka, Nashik</strong></h2>
          <p class="section-lead">
            Positioned in Nashik's prime corporate belt on Shrihari Kute Marg, linking Mumbai-Agra Highway (NH-3), Trimbak Road, and Old Agra Road for seamless commercial accessibility.
          </p>
        </div>
        <div class="location-grid">
          <div class="location-map-wrap" data-zoom-img="assets/images/location-map.jpg" data-zoom-alt="Shree Nath Enclave Location Plan">
            <img src="assets/images/location-map.jpg" alt="Shree Nath Enclave Location Plan Mumbai Naka Nashik" />
          </div>
          <div class="landmarks-card">
            <h3 class="landmarks-title">Key Commercial Proximities</h3>
            <div class="landmarks-list">
              <div class="landmark-item">
                <span class="landmark-name">Mumbai Naka Junction &amp; Trimbak Road</span>
                <span class="landmark-time">1 Min</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Pinnacle Mall &amp; City Center</span>
                <span class="landmark-time">3 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Income Tax Office &amp; L.I.C. Divisional Office</span>
                <span class="landmark-time">2 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Mahamarg Central Bus Stand</span>
                <span class="landmark-time">3 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Mumbai-Agra National Highway (NH-3)</span>
                <span class="landmark-time">2 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Central Bus Station (C.B.S.)</span>
                <span class="landmark-time">5 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Nashik Road Railway Station</span>
                <span class="landmark-time">15 Mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 09: CREDENTIALS & TEAM -->
    <section class="brochure-section" id="team">
      <div class="section-container">
        <div class="compliance-banner">
          <div class="compliance-grid">
            <div>
              <span class="section-eyebrow" style="color: var(--nk-saffron);">Delivered Landmark</span>
              <h2 class="compliance-title">Shreeyog Builders &amp; Developers</h2>
              <p class="compliance-text">
                Shree Nath Enclave is a successfully completed commercial milestone by Shreeyog Builders. Fully compliant with all municipal approvals, structural safety certificates, and legal clearances.
              </p>
            </div>
            <div class="rera-box">
              <div class="rera-box-label">Corporate Office</div>
              <div class="rera-box-num" style="font-size: 1.15rem; font-family: var(--sans); font-weight: 500; line-height: 1.4;">
                204, Padma Vishwa Centre,<br />Old Pandit Colony, Nashik - 422005
              </div>
              <div style="font-size: 0.85rem; color: rgba(255, 255, 255, 0.7); margin-top: 0.6rem;">
                Ph: 0253 2310351 | 94222 49751
              </div>
            </div>
          </div>
        </div>

        <div class="team-grid">
          <div class="team-card">
            <div class="team-role">Architect</div>
            <div class="team-name">Ar. Umesh Bagul</div>
            <div class="team-contact">Phone: 0253 - 2579667</div>
          </div>
          <div class="team-card">
            <div class="team-role">R.C.C. Designer</div>
            <div class="team-name">Prasanna Bhore</div>
            <div class="team-contact">Phone: 0253 - 2313180</div>
          </div>
          <div class="team-card">
            <div class="team-role">Legal Advisor</div>
            <div class="team-name">Adv. Subodh M. Shah</div>
            <div class="team-contact">Phone: 0253 - 2312638</div>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- ========================================================
       MODAL: ENQUIRY & SITE VISIT
       ======================================================== -->
  <div class="modal-overlay" id="enquiryModal">
    <div class="modal-box">
      <button type="button" class="modal-close-btn" id="modalClose" aria-label="Close modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div class="modal-header">
        <h3 class="modal-title">Enquire About Shree Nath Enclave</h3>
        <p class="modal-subtitle">Connect directly with Shreeyog Builders' commercial sales team</p>
      </div>
      <div class="modal-tabs">
        <button type="button" class="modal-tab-btn active" id="tabEnquiry">Direct Enquiry</button>
        <button type="button" class="modal-tab-btn" id="tabVisit">Book Site Visit</button>
      </div>
      <form class="modal-form" id="modalForm">
        <input type="hidden" id="enquiryTypeInput" value="General Enquiry" />
        <div class="form-group">
          <label for="leadName">Full Name *</label>
          <input type="text" id="leadName" required placeholder="Enter your full name" />
        </div>
        <div class="form-group">
          <label for="leadPhone">Phone Number *</label>
          <input type="tel" id="leadPhone" required placeholder="+91 98765 43210" pattern="[0-9+\\s-]{10,15}" />
        </div>
        <div class="form-group">
          <label for="leadEmail">Email Address</label>
          <input type="email" id="leadEmail" placeholder="yourname@domain.com" />
        </div>
        <div class="form-group" id="dateFieldGroup" style="display: none;">
          <label for="visitDate">Preferred Visit Date &amp; Time</label>
          <input type="datetime-local" id="visitDate" />
        </div>
        <div class="form-group">
          <label for="leadMessage">Message / Specific Requirements</label>
          <textarea id="leadMessage" rows="3" placeholder="Tell us about your requirement (e.g. Office Area, Floor, Business Type)..."></textarea>
        </div>
        <button type="submit" class="form-submit-btn">Submit Request</button>
      </form>
      <div class="modal-success-state" id="modalSuccess">
        <div class="modal-success-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 style="font-family: var(--serif); font-size: 1.6rem; color: var(--nk-charcoal); margin-bottom: 0.5rem;">Thank You for Reaching Out</h4>
        <p style="font-size: 0.9rem; color: var(--nk-muted);">Your enquiry has been received. Our commercial advisory team will contact you shortly.</p>
      </div>
    </div>
  </div>

  <!-- ========================================================
       MODAL: LIGHTBOX
       ======================================================== -->
  <div class="lightbox-modal" id="lightboxModal">
    <button type="button" class="lightbox-close-btn" id="lightboxClose" aria-label="Close zoomed view">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    <img src="" alt="" class="lightbox-img" id="lightboxImg" />
  </div>

  <script src="shree-nath-enclave.js"></script>
</body>
</html>
"""

target_html = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-nath-enclave\shree-nath-enclave.html"
with open(target_html, "w", encoding="utf-8") as f:
    f.write(html_content)

print("Created shree-nath-enclave.html successfully, length:", len(html_content))

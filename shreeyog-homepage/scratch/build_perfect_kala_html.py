import os

html_code = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shree Kala Apartment — 2 BHK Luxurious Flats | Shreeyog Builders</title>
  <meta name="description" content="Explore Shree Kala Apartment by Shreeyog Builders — 2 BHK Luxurious Residences at Shree Ram Chowk, Ekta Colony, Rane Nagar, Off Mumbai-Agra Highway, Nashik. Interactive Digital Brochure, Floor Plans, Specifications, Amenities & Authentic Brochure PDF." />
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  
  <!-- Stylesheets -->
  <link rel="stylesheet" href="../../style.css" />
  <link rel="stylesheet" href="shree-kala.css" />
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
      <a href="#overview" class="sidebar-logo-card" title="Shree Kala Apartment — Return to Overview">
        <img src="assets/logo.png" alt="Shree Kala Apartment 2 BHK Luxurious Flats" class="sidebar-logo-img" />
      </a>
      <div class="sidebar-location">Rane Nagar, Nashik</div>
      <div class="sidebar-developer">Shreeyog Builders &amp; Land Developers</div>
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
          <a href="#legacy" class="sidebar-nav__link">
            <span class="sidebar-nav__num">02</span>
            <span class="sidebar-nav__text">Legacy &amp; Vision</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#architecture" class="sidebar-nav__link">
            <span class="sidebar-nav__num">03</span>
            <span class="sidebar-nav__text">Architecture</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#parking-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">04</span>
            <span class="sidebar-nav__text">Stilt Parking Plan</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#typical-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">05</span>
            <span class="sidebar-nav__text">Typical Floor Plans</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#amenities" class="sidebar-nav__link">
            <span class="sidebar-nav__num">06</span>
            <span class="sidebar-nav__text">Amenities</span>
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
            <span class="sidebar-nav__text">Location &amp; Connectivity</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#gallery" class="sidebar-nav__link">
            <span class="sidebar-nav__num">09</span>
            <span class="sidebar-nav__text">Brochure Gallery</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#compliance" class="sidebar-nav__link">
            <span class="sidebar-nav__num">10</span>
            <span class="sidebar-nav__text">Professional Team</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Sidebar Bottom Actions -->
    <div class="sidebar-footer">
      <a href="../../projects.html?tab=completed" class="sidebar-btn-return" title="Return to Projects Catalog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Return to Website</span>
      </a>
      <div class="sidebar-actions">
        <a href="brochure.pdf" target="_blank" rel="noopener" class="sidebar-action-btn sidebar-action-btn--outline" title="Open Original PDF Brochure">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download PDF</span>
        </a>
        <button type="button" class="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Kala">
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
      <div class="mobile-header-brand">Shree Kala</div>
      <div class="mobile-header-actions">
        <a href="brochure.pdf" target="_blank" rel="noopener" class="mobile-header-btn" title="Open Brochure PDF">
          <span>PDF</span>
        </a>
        <button type="button" class="mobile-header-btn" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Kala">
          <span>Visit</span>
        </button>
      </div>
    </header>

    <!-- Desktop Sticky Top Header -->
    <header class="brochure-header" id="brochureHeader">
      <div class="header-meta-left">
        <a href="../../projects.html?tab=completed" class="header-back-link">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>All Projects</span>
        </a>
        <div class="header-project-title">Shree Kala — 2 BHK Luxurious Flats</div>
      </div>
      <div class="header-meta-right">
        <div class="header-rera-badge">
          Completed Residential Landmark
        </div>
        <a href="brochure.pdf" target="_blank" rel="noopener" class="header-btn header-btn--outline">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>PDF Brochure</span>
        </a>
        <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Kala">
          <span>Book Visit</span>
        </button>
      </div>
    </header>

    <!-- SECTION 01: OVERVIEW -->
    <section class="brochure-section section-hero" id="overview">
      <div class="section-container">
        <div class="hero-grid">
          <div class="hero-visual-card">
            <span class="hero-badge-float">Delivered Landmark</span>
            <img src="assets/images/elevation.jpg" alt="Shree Kala Architectural Elevation" class="hero-visual-img" />
          </div>
          <div class="hero-content">
            <span class="hero-tagline">स्वागत आहे... समृद्ध घरकुलात !</span>
            <h1 class="hero-title">Shree Kala</h1>
            <div class="hero-subtitle">2 BHK Luxurious Residences</div>
            <p class="hero-description">
              Located in the cool, serene atmosphere of Nashik, just 0.8 kms away from Mumbai-Agra Highway at Shree Ram Chowk, Ekta Colony, Rane Nagar. Shree Kala Apartment reflects over 17 years of Shreeyog Builders' rock-solid reputation in meticulous planning, superior design, and lasting reliability.
            </p>
            <div class="hero-specs-row">
              <div class="hero-spec-item">
                <span class="hero-spec-label">Configuration</span>
                <span class="hero-spec-value">2 BHK Flats</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Structure</span>
                <span class="hero-spec-value">Stilt + 3 Floors</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Location</span>
                <span class="hero-spec-value">Rane Nagar, Nashik</span>
              </div>
            </div>
            <div class="hero-cta-group">
              <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Kala" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
                <span>Book Site Visit</span>
              </button>
              <a href="brochure.pdf" target="_blank" rel="noopener" class="header-btn header-btn--outline" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 02: LEGACY & VISION -->
    <section class="brochure-section" id="legacy">
      <div class="section-container">
        <div class="legacy-grid">
          <div class="legacy-text">
            <div class="section-header">
              <span class="section-eyebrow">Shreeyog Heritage</span>
              <h2 class="section-title">Built on Trust, <strong>Shaped by Quality</strong></h2>
            </div>
            <p>
              "The SHREEYOG BUILDERS &amp; DEVELOPERS have built a solid reputation with rock solid experience of 17 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik."
            </p>
            <p>
              Our constant adherence to meticulous planning, superior design, amenities, excellence in quality, and timely completion have made Shreeyog synonymous with quality construction &amp; reliability. Just think your basic daily needs, it is within your reach. This is a self-contained and complete place to live in, thoughtfully planned to suit your gracious lifestyle.
            </p>
            <div class="legacy-pillars">
              <div class="pillar-card">
                <div class="pillar-num">01</div>
                <div class="pillar-title">17+ Years Legacy</div>
                <div class="pillar-desc">Rock-solid track record of delivered residential landmarks across Nashik's prime neighborhoods.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">02</div>
                <div class="pillar-title">Prime Connectivity</div>
                <div class="pillar-desc">Strategically positioned just 0.8 km off Mumbai-Agra Highway with immediate access to daily essentials.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">03</div>
                <div class="pillar-title">Vastu-Aligned Living</div>
                <div class="pillar-desc">Carefully oriented layouts maximizing positive energy, spatial harmony, natural airflow, and illumination.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">04</div>
                <div class="pillar-title">Complete Living</div>
                <div class="pillar-desc">Equipped with internal gas pipelines, allotted stilt parking, automatic elevator, and 24-hr dual water supply.</div>
              </div>
            </div>
          </div>
          <div class="legacy-image-wrap" data-zoom-img="assets/images/page-2.jpg" data-zoom-alt="Shree Kala Heritage Brochure Page">
            <img src="assets/images/page-2.jpg" alt="Shree Kala Heritage &amp; Vision" />
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 03: ARCHITECTURAL ELEVATION -->
    <section class="brochure-section" id="architecture">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Elevation &amp; Design</span>
          <h2 class="section-title">Contemporary Facade, <strong>Enduring Design</strong></h2>
          <p class="section-lead">
            Shree Kala presents a balanced low-rise contemporary facade with earthy ochre and graphite accents, private sit-out balconies, and an open stilt entrance.
          </p>
        </div>
        <div class="architecture-showcase" data-zoom-img="assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Kala">
          <img src="assets/images/elevation.jpg" alt="Shree Kala Building Elevation" class="architecture-img" />
        </div>
        <div class="architecture-features">
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div class="arch-feat-title">Earthquake Resistant R.C.C.</div>
            <div class="arch-feat-desc">Engineered R.C.C. frame structure designed to withstand seismic forces and provide permanent longevity.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            </div>
            <div class="arch-feat-title">Natural Light &amp; Breezes</div>
            <div class="arch-feat-desc">Multiple-side open orientations allowing fresh cross breezes and sunlight into every living room and bedroom.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>
            </div>
            <div class="arch-feat-title">Private Sit-Out Balconies</div>
            <div class="arch-feat-desc">Every apartment includes a private covered sit-out balcony (10'2" x 6'3") for quiet morning relaxation.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 04: STILT PARKING FLOOR PLAN -->
    <section class="brochure-section" id="parking-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Ground Layout</span>
          <h2 class="section-title">Stilt Floor <strong>Parking &amp; Approach Layout</strong></h2>
          <p class="section-lead">
            Generous wide approach road, clear turning radius, separate entry and exit gates, 16 allotted private car parking bays, and 2-wheeler parking.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/parking-floor-plan.jpg" data-zoom-alt="Shree Kala Parking Floor Plan">
            <img src="assets/images/parking-floor-plan.jpg" alt="Parking Floor Plan Layout" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Allocated Parking</div>
              <div class="plan-detail-val">16 Individually Numbered Covered Car Parking Slots</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Circulation &amp; Lift</div>
              <div class="plan-detail-val">Automatic Passenger Elevator Connecting Directly to All Floors</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Public Access</div>
              <div class="plan-detail-val">Wide Public Road Access with Dedicated Two-Wheeler Bays</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 05: TYPICAL FLOOR PLANS -->
    <section class="brochure-section" id="typical-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Floor Architecture</span>
          <h2 class="section-title">Stilt to Third <strong>Typical Floor Plans &amp; Area Statement</strong></h2>
          <p class="section-lead">
            Intelligently engineered 2 BHK unit layouts featuring spacious living rooms with sit-out balconies, master bedrooms, utility kitchens, and independent entry privacy.
          </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
          <div class="plan-showcase-card" style="margin-bottom: 0;">
            <div style="padding: 1.2rem 1.5rem 0.5rem;">
              <h4 style="font-family: var(--serif); font-size: 1.4rem; color: var(--sk-charcoal);">Wing A — Floor Plan</h4>
              <p style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Flats 1, 4, 5, 8, 12, 13, 16</p>
            </div>
            <div class="plan-media-wrap" data-zoom-img="assets/images/typical-floor-plan-wing1.jpg" data-zoom-alt="Shree Kala Wing A Typical Floor Plan">
              <img src="assets/images/typical-floor-plan-wing1.jpg" alt="Typical Floor Plan Wing A" />
              <div class="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>Click to Enlarge Wing A</span>
              </div>
            </div>
          </div>

          <div class="plan-showcase-card" style="margin-bottom: 0;">
            <div style="padding: 1.2rem 1.5rem 0.5rem;">
              <h4 style="font-family: var(--serif); font-size: 1.4rem; color: var(--sk-charcoal);">Wing B — Floor Plan</h4>
              <p style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Flats 2, 3, 6, 7, 10, 11, 14, 15</p>
            </div>
            <div class="plan-media-wrap" data-zoom-img="assets/images/typical-floor-plan-wing2.jpg" data-zoom-alt="Shree Kala Wing B Typical Floor Plan">
              <img src="assets/images/typical-floor-plan-wing2.jpg" alt="Typical Floor Plan Wing B" />
              <div class="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>Click to Enlarge Wing B</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Official Area Statement Table -->
        <div style="background: var(--sk-white); border: 1px solid var(--sk-charcoal-border-light); border-radius: 12px; padding: 1.8rem; box-shadow: 0 4px 20px rgba(0,0,0,0.04); overflow-x: auto;">
          <h4 style="font-family: var(--serif); font-size: 1.35rem; color: var(--sk-charcoal); margin-bottom: 1rem;">Official Area Statement (Stilt to Third Floor)</h4>
          <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem; text-align: left;">
            <thead>
              <tr style="border-bottom: 2px solid var(--sk-terracotta); background: var(--sk-charcoal-mist);">
                <th style="padding: 0.75rem 1rem; color: var(--sk-charcoal-primary);">Flat Number(s)</th>
                <th style="padding: 0.75rem 1rem; color: var(--sk-charcoal-primary);">Built-Up Area</th>
                <th style="padding: 0.75rem 1rem; color: var(--sk-charcoal-primary);">Parking Allocation (25%)</th>
                <th style="padding: 0.75rem 1rem; color: var(--sk-charcoal-primary);">Total Built-Up Area</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 1, 9</td>
                <td style="padding: 0.7rem 1rem;">880.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">180.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">925.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface); background: rgba(0,0,0,0.015);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 2, 10</td>
                <td style="padding: 0.7rem 1rem;">895.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">180.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">940.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 3, 11</td>
                <td style="padding: 0.7rem 1rem;">825.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">180.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">870.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface); background: rgba(0,0,0,0.015);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 4, 16</td>
                <td style="padding: 0.7rem 1rem;">877.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">172.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">920.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 5</td>
                <td style="padding: 0.7rem 1rem;">880.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">140.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">915.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface); background: rgba(0,0,0,0.015);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 6, 14</td>
                <td style="padding: 0.7rem 1rem;">895.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">160.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">935.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 7</td>
                <td style="padding: 0.7rem 1rem;">825.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">160.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">865.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface); background: rgba(0,0,0,0.015);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 8, 12</td>
                <td style="padding: 0.7rem 1rem;">877.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">132.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">910.00 sq.ft</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--sk-charcoal-surface);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 13</td>
                <td style="padding: 0.7rem 1rem;">880.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">160.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">920.00 sq.ft</td>
              </tr>
              <tr style="background: rgba(0,0,0,0.015);">
                <td style="padding: 0.7rem 1rem; font-weight: 600;">Flat 15</td>
                <td style="padding: 0.7rem 1rem;">825.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem;">120.00 sq.ft</td>
                <td style="padding: 0.7rem 1rem; font-weight: 700; color: var(--sk-terracotta);">855.00 sq.ft</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- SECTION 06: AMENITIES -->
    <section class="brochure-section" id="amenities">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Lifestyle &amp; Comforts</span>
          <h2 class="section-title">Thoughtful <strong>Modern Amenities</strong></h2>
          <p class="section-lead">
            Shree Kala is designed to satisfy every basic daily need within arm's reach — providing convenience, peace, and security.
          </p>
        </div>
        <div class="specs-category-grid">
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              </div>
              <h3 class="specs-card-title">Allotted Stilt Parking</h3>
            </div>
            <ul class="specs-list">
              <li>Demarcated, covered parking space allotted for each residence.</li>
              <li>Wide driveways with easy vehicular maneuverability.</li>
              <li>Separate designated two-wheeler parking spaces.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg>
              </div>
              <h3 class="specs-card-title">Automatic Passenger Elevator</h3>
            </div>
            <ul class="specs-list">
              <li>High-speed automatic lift connecting ground to all upper floors.</li>
              <li>Equipped with battery descent safety system.</li>
              <li>Well-ventilated lift lobby with polished marble/granite surrounds.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
              </div>
              <h3 class="specs-card-title">24 Hours Water Supply</h3>
            </div>
            <ul class="specs-list">
              <li>Continuous 24-hour dual water availability.</li>
              <li>Municipal potable water pipeline connection.</li>
              <li>Deep borewell supply with overhead &amp; underground storage tanks.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3 class="specs-card-title">Internal Gas Pipeline</h3>
            </div>
            <ul class="specs-list">
              <li>Pre-installed internal gas pipeline from the kitchen.</li>
              <li>Direct pipeline connectivity to every bathroom &amp; toilet.</li>
              <li>Enhanced convenience eliminating cylinder handling in bathrooms.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
              </div>
              <h3 class="specs-card-title">Cable &amp; Telephone Points</h3>
            </div>
            <ul class="specs-list">
              <li>Pre-wired telephone connection point in living room.</li>
              <li>Dedicated cable TV entertainment socket in living hall.</li>
              <li>Concealed conduit wiring for aesthetic home appearance.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
              </div>
              <h3 class="specs-card-title">100% Vastu Compliance</h3>
            </div>
            <ul class="specs-list">
              <li>Architecturally planned according to classical Vastu Shastra principles.</li>
              <li>Positive spatial orientation for peace, health, and family prosperity.</li>
              <li>Private sit-out balconies attached to every flat.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 07: SPECIFICATIONS -->
    <section class="brochure-section" id="specifications">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Craftsmanship &amp; Finishes</span>
          <h2 class="section-title">Authentic <strong>Technical Specifications</strong></h2>
          <p class="section-lead">
            Every material is selected for durability, aesthetic elegance, and long-term peace of mind as documented in the official brochure.
          </p>
        </div>
        <div class="specs-category-grid">
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <h3 class="specs-card-title">R.C.C. &amp; Brick Work</h3>
            </div>
            <ul class="specs-list">
              <li><strong>R.C.C.:</strong> Earth quake Resistance R.C.C. Frame Structure.</li>
              <li><strong>Brick Work:</strong> External wall 6" thick and Internal wall 4.5" thick brick work.</li>
              <li>Robust structural design ensuring lifelong family security.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <h3 class="specs-card-title">Paint &amp; Plaster</h3>
            </div>
            <ul class="specs-list">
              <li><strong>External:</strong> Double coat external plaster with semi-acrylic weather shield paint.</li>
              <li><strong>Internal:</strong> Neeru finish internal plaster with premium ASIAN Oil Bound Distemper paint.</li>
              <li>Smooth, elegant wall finishes designed for easy maintenance.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h3 class="specs-card-title">Flooring</h3>
            </div>
            <ul class="specs-list">
              <li><strong>Flooring:</strong> Good quality 2' x 2' Porcelino (Johnson) vitrified flooring for entire flat.</li>
              <li>Anti-skid flooring in bathrooms, toilets, and sit-out balconies.</li>
              <li>Durable mirror polish and elegant joint finish throughout.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
              </div>
              <h3 class="specs-card-title">Kitchen</h3>
            </div>
            <ul class="specs-list">
              <li><strong>Platform:</strong> Heavy G20 Granite kitchen platform.</li>
              <li><strong>Sink:</strong> Premium stainless steel sink.</li>
              <li><strong>Dado:</strong> 4' high glazed ceramic tile dado above platform.</li>
              <li><strong>Gas Pipeline:</strong> Internal gas pipeline from kitchen to bathrooms.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <h3 class="specs-card-title">Windows &amp; Doors</h3>
            </div>
            <ul class="specs-list">
              <li><strong>Windows:</strong> 3 track powder coated aluminium sliding windows with Mosquito Net, M. S. grill &amp; marble seal.</li>
              <li><strong>Main Door:</strong> Laminated main door with brass fittings and Night latch.</li>
              <li><strong>Internal Doors:</strong> Water proof flush doors with durable R.C.C. frame.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 class="specs-card-title">Bath, Toilet &amp; Electrical</h3>
            </div>
            <ul class="specs-list">
              <li><strong>Bath / Toilet:</strong> 7' Height Glazed tiles in Bathroom &amp; Toilet with R.C.C. door frame.</li>
              <li><strong>Plumbing:</strong> Concealed plumbing with good quality fittings &amp; hot/cold wall mixer.</li>
              <li><strong>Electrification:</strong> Concealed copper electrification for entire flat.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 08: LOCATION & CONNECTIVITY -->
    <section class="brochure-section" id="location">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Prime Strategic Location</span>
          <h2 class="section-title">Connected Living at <strong>Rane Nagar, Nashik</strong></h2>
          <p class="section-lead">
            Strategically located at Shree Ram Chowk, Ekta Colony, just 0.8 km from Mumbai-Agra Highway (NH3) with direct road connectivity to schools, hospitals, and markets.
          </p>
        </div>
        <div class="location-grid">
          <div class="location-map-card" data-zoom-img="assets/images/location-map.jpg" data-zoom-alt="Shree Kala Location Map">
            <img src="assets/images/location-map.jpg" alt="Shree Kala Neighborhood Location Map" class="location-map-img" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Location Map</span>
            </div>
          </div>
          <div class="location-landmarks-card">
            <h3 class="landmarks-title">Neighborhood &amp; Transit Landmarks</h3>
            <div class="landmarks-list">
              <div class="landmark-item">
                <span class="landmark-time">0.8 km</span>
                <div class="landmark-info">
                  <div class="landmark-name">Mumbai-Agra Highway (NH3)</div>
                  <div class="landmark-desc">Direct 2-minute highway access connecting to Mumbai, Pune, and Central Nashik.</div>
                </div>
              </div>
              <div class="landmark-item">
                <span class="landmark-time">2 mins</span>
                <div class="landmark-info">
                  <div class="landmark-name">Lekha Nagar &amp; Rane Nagar Market</div>
                  <div class="landmark-desc">Daily fresh markets, grocery hubs, pharmacies, and essential retail stores.</div>
                </div>
              </div>
              <div class="landmark-item">
                <span class="landmark-time">3 mins</span>
                <div class="landmark-info">
                  <div class="landmark-name">Jankalyan Bank &amp; Bhagwati Gas</div>
                  <div class="landmark-desc">Key utility and banking services located directly on the approach corridor.</div>
                </div>
              </div>
              <div class="landmark-item">
                <span class="landmark-time">5 mins</span>
                <div class="landmark-info">
                  <div class="landmark-name">Gajanan Classes &amp; Educational Hubs</div>
                  <div class="landmark-desc">Reputed coaching institutes, English medium primary and high schools nearby.</div>
                </div>
              </div>
              <div class="landmark-item">
                <span class="landmark-time">Direct</span>
                <div class="landmark-info">
                  <div class="landmark-name">30.00 M, 18.00 M &amp; 12.00 M Wide Roads</div>
                  <div class="landmark-desc">Excellent wide arterial road network ensuring congestion-free transit.</div>
                </div>
              </div>
              <div class="landmark-item">
                <span class="landmark-time">Nearby</span>
                <div class="landmark-info">
                  <div class="landmark-name">To Rathachakra &amp; Pathardi</div>
                  <div class="landmark-desc">Seamless connectivity toward Pathardi Phata, Indira Nagar, and Govind Nagar.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 09: BROCHURE GALLERY -->
    <section class="brochure-section" id="gallery">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Brochure Gallery</span>
          <h2 class="section-title">Explore the <strong>Complete Digital Brochure</strong></h2>
          <p class="section-lead">
            High-resolution spreads extracted directly from the official printed documentation. Click any page to inspect in full detail.
          </p>
        </div>
        <div class="gallery-grid">
          <div class="gallery-card" data-zoom-img="assets/images/page-1.jpg" data-zoom-alt="Shree Kala Brochure Cover and Location Map">
            <img src="assets/images/page-1.jpg" alt="Brochure Spread 1 — Cover and Location Plan" class="gallery-thumb-img" />
            <div class="gallery-caption">
              <span class="gallery-caption-title">Spread 01: Cover &amp; Location Map</span>
              <span class="gallery-caption-sub">Shree Ram Chowk, Ekta Colony, Rane Nagar</span>
            </div>
          </div>
          <div class="gallery-card" data-zoom-img="assets/images/page-2.jpg" data-zoom-alt="Shree Kala Brochure Spread 2">
            <img src="assets/images/page-2.jpg" alt="Brochure Spread 2 — Legacy & Wing A Layout" class="gallery-thumb-img" />
            <div class="gallery-caption">
              <span class="gallery-caption-title">Spread 02: Legacy &amp; Wing A Layout</span>
              <span class="gallery-caption-sub">Shreeyog 17-Year Heritage &amp; Flats 1, 4, 5, 8, 12, 13, 16</span>
            </div>
          </div>
          <div class="gallery-card" data-zoom-img="assets/images/page-3.jpg" data-zoom-alt="Shree Kala Brochure Spread 3">
            <img src="assets/images/page-3.jpg" alt="Brochure Spread 3 — 3D Elevation & Wing B Layout" class="gallery-thumb-img" />
            <div class="gallery-caption">
              <span class="gallery-caption-title">Spread 03: 3D Elevation &amp; Wing B Layout</span>
              <span class="gallery-caption-sub">Flats 2, 3, 6, 7, 10, 11, 14, 15 &amp; Architectural View</span>
            </div>
          </div>
          <div class="gallery-card" data-zoom-img="assets/images/page-4.jpg" data-zoom-alt="Shree Kala Brochure Spread 4">
            <img src="assets/images/page-4.jpg" alt="Brochure Spread 4 — Amenities & Parking Plan" class="gallery-thumb-img" />
            <div class="gallery-caption">
              <span class="gallery-caption-title">Spread 04: Specifications &amp; Parking Plan</span>
              <span class="gallery-caption-sub">Technical Benchmarks &amp; 16-Bay Stilt Parking Layout</span>
            </div>
          </div>
        </div>
        <div style="text-align: center; margin-top: 2rem;">
          <a href="brochure.pdf" target="_blank" rel="noopener" class="header-btn header-btn--primary" style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.85rem 2rem; font-size: 0.9rem;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Open Original PDF Brochure in Browser</span>
          </a>
        </div>
      </div>
    </section>

    <!-- SECTION 10: PROFESSIONAL TEAM & DEVELOPER -->
    <section class="brochure-section" id="compliance">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Project Leadership</span>
          <h2 class="section-title">Professional <strong>Project Team</strong></h2>
          <p class="section-lead">
            Backed by experienced architects, structural designers, legal counsels, and the dedicated leadership of Shreeyog Builders.
          </p>
        </div>
        <div class="compliance-card">
          <div class="compliance-row">
            <div class="compliance-item">
              <span class="compliance-label">Developers</span>
              <span class="compliance-val">KALE B. M.</span>
              <span style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Shreeyog Builders &amp; Land Developers</span>
            </div>
            <div class="compliance-item">
              <span class="compliance-label">Architect</span>
              <span class="compliance-val">Ar. Umesh Bagul</span>
              <span style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Architectural Planning &amp; Design</span>
            </div>
            <div class="compliance-item">
              <span class="compliance-label">R.C.C. Designer</span>
              <span class="compliance-val">Er. Nitin Tekale</span>
              <span style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Structural Engineering &amp; Seismic Design</span>
            </div>
            <div class="compliance-item">
              <span class="compliance-label">Legal Advisor</span>
              <span class="compliance-val">Adv. S. M. Shah</span>
              <span style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Title Verification &amp; Legal Documentation</span>
            </div>
          </div>
          <div style="margin-top: 1.8rem; padding-top: 1.5rem; border-top: 1px solid var(--sk-charcoal-border-light); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem;">
            <div>
              <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--sk-muted);">Corporate Office</div>
              <div style="font-weight: 500; color: var(--sk-charcoal); font-size: 0.95rem; margin-top: 0.2rem;">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</div>
              <div style="font-size: 0.85rem; color: var(--sk-muted); margin-top: 0.2rem;">Ph: 0253 (O) 2310351 | Mob: 94222 49751, 98230 28752 | Email: shreeyog51@gmail.com</div>
            </div>
            <a href="brochure.pdf" target="_blank" rel="noopener" class="header-btn header-btn--outline" style="font-size: 0.85rem; padding: 0.65rem 1.4rem;">
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="brochure-footer">
      <div class="section-container">
        <div class="footer-content">
          <div class="footer-brand-wrap">
            <img src="assets/logo.png" alt="Shree Kala Apartment" class="footer-logo-img" />
            <p class="footer-brand-desc">
              Completed 2 BHK Luxurious Residences by Shreeyog Builders &amp; Land Developers at Shree Ram Chowk, Ekta Colony, Rane Nagar, Nashik.
            </p>
          </div>
          <div class="footer-nav-col">
            <h4 class="footer-col-title">Navigation</h4>
            <ul class="footer-links-list">
              <li><a href="#overview">Overview</a></li>
              <li><a href="#legacy">Legacy &amp; Vision</a></li>
              <li><a href="#architecture">Architecture</a></li>
              <li><a href="#parking-plan">Stilt Parking Plan</a></li>
              <li><a href="#typical-plan">Floor Plans</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#specifications">Specifications</a></li>
              <li><a href="#location">Location</a></li>
            </ul>
          </div>
          <div class="footer-contact-col">
            <h4 class="footer-col-title">Contact Developers</h4>
            <p class="footer-contact-item">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
            <p class="footer-contact-item">Phone: 0253 2310351 / 94222 49751</p>
            <p class="footer-contact-item">Email: shreeyog51@gmail.com</p>
            <div style="margin-top: 1rem;">
              <a href="brochure.pdf" target="_blank" rel="noopener" class="header-btn header-btn--outline" style="display: inline-block; font-size: 0.8rem; padding: 0.5rem 1.2rem;">
                Download Official Brochure (PDF)
              </a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Shreeyog Builders &amp; Land Developers. All rights reserved.</p>
          <p class="footer-disclaimer">
            Disclaimer: Whilst every care has been taken in the preparation of this brochure, the promoters reserve every right to make additions, alterations, amendments that may be necessitated from time to time.
          </p>
        </div>
      </div>
    </footer>

  </main>

  <!-- ========================================================
       MODAL: ENQUIRY & SITE VISIT
       ======================================================== -->
  <div class="enquiry-modal" id="enquiryModal" aria-hidden="true" role="dialog" aria-labelledby="modalHeading">
    <div class="enquiry-modal-content">
      <button type="button" class="modal-close-btn" id="modalClose" aria-label="Close dialog">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div class="modal-tab-row">
        <button type="button" class="modal-tab-btn active" id="tabEnquiry">Project Enquiry</button>
        <button type="button" class="modal-tab-btn" id="tabVisit">Schedule Site Visit</button>
      </div>

      <h3 class="modal-title" id="modalHeading">Connect with Shreeyog Builders</h3>
      <p class="modal-subtitle">Inquire about Shree Kala Apartment or schedule an appointment with our sales representative.</p>

      <form class="modal-form" id="modalForm">
        <input type="hidden" name="project_name" value="Shree Kala Apartment" />
        <input type="hidden" name="enquiry_type" id="enquiryTypeInput" value="General Enquiry" />

        <div class="form-group">
          <label for="userName">Full Name <span class="req">*</span></label>
          <input type="text" id="userName" name="name" required placeholder="Enter your full name" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="userPhone">Phone Number <span class="req">*</span></label>
            <input type="tel" id="userPhone" name="phone" required placeholder="10-digit mobile number" pattern="[0-9]{10}" />
          </div>
          <div class="form-group">
            <label for="userEmail">Email Address</label>
            <input type="email" id="userEmail" name="email" placeholder="name@example.com" />
          </div>
        </div>

        <div class="form-group" id="dateFieldGroup" style="display: none;">
          <label for="visitDate">Preferred Visit Date &amp; Time</label>
          <input type="datetime-local" id="visitDate" name="visit_date" />
        </div>

        <div class="form-group">
          <label for="userMessage">Message / Specific Requirements</label>
          <textarea id="userMessage" name="message" rows="3" placeholder="Tell us about your requirements..."></textarea>
        </div>

        <button type="submit" class="form-submit-btn">Submit Request</button>
      </form>
      <div class="modal-success-state" id="modalSuccess">
        <div class="modal-success-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 style="font-family: var(--serif); font-size: 1.6rem; color: var(--sk-charcoal); margin-bottom: 0.5rem;">Thank You for Reaching Out</h4>
        <p style="font-size: 0.9rem; color: var(--sk-muted);">Your request has been received. Our sales representative will get in touch with you shortly.</p>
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

  <script src="shree-kala.js"></script>
</body>
</html>
"""

target_file = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-kala\shree-kala.html"
with open(target_file, "w", encoding="utf-8") as f:
    f.write(html_code)

print("Saved perfect shree-kala.html, size:", len(html_code))

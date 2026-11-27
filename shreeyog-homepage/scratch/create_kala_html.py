import os

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shree Kala Apartment — 2 BHK Luxurious Flats | Shreeyog Builders</title>
  <meta name="description" content="Explore Shree Kala Apartment by Shreeyog Builders — 2 BHK Luxurious Residences at Shree Ram Chowk, Ekta Colony, Rane Nagar, Off Mumbai-Agra Highway, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & Amenities." />
  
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
          <a href="#team" class="sidebar-nav__link">
            <span class="sidebar-nav__num">10</span>
            <span class="sidebar-nav__text">Professional Team</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Sidebar Bottom Actions -->
    <div class="sidebar-actions">
      <a href="../../projects.html?tab=completed" class="sidebar-back-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Return to Website</span>
      </a>
      <a href="brochure.pdf" target="_blank" rel="noopener" class="sidebar-pdf-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
        <span>DOWNLOAD PDF</span>
      </a>
      <button type="button" class="sidebar-enquire-btn" data-open-enquiry data-enquiry-type="visit">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        <span>BOOK SITE VISIT</span>
      </button>
    </div>
  </aside>

  <!-- ========================================================
       MAIN SCROLLABLE CONTENT WRAPPER
       ======================================================== -->
  <div class="brochure-main-wrapper">

    <!-- Mobile Header -->
    <header class="brochure-mobile-header">
      <button type="button" class="mobile-sidebar-toggle" id="sidebarToggle" aria-label="Open Navigation Menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <div class="mobile-header-title">Shree Kala Apartment</div>
      <a href="brochure.pdf" target="_blank" rel="noopener" class="mobile-pdf-link" title="Open Brochure PDF">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        <span>PDF</span>
      </a>
    </header>

    <!-- Desktop Sticky Sub-Bar -->
    <div class="brochure-topbar" id="brochureHeader">
      <div class="topbar-left">
        <a href="../../projects.html?tab=completed" class="topbar-back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>All Projects</span>
        </a>
        <span class="topbar-divider">|</span>
        <span class="topbar-project-name">Shree Kala — 2 BHK Luxurious Flats</span>
      </div>
      <div class="topbar-right">
        <span class="topbar-rera-tag">Completed Residential Landmark</span>
        <a href="brochure.pdf" target="_blank" rel="noopener" class="topbar-brochure-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          <span>PDF BROCHURE</span>
        </a>
        <button type="button" class="topbar-visit-btn" data-open-enquiry data-enquiry-type="visit">
          <span>BOOK VISIT</span>
        </button>
      </div>
    </div>

    <!-- ========================================================
         SECTION 01: OVERVIEW & HERO
         ======================================================== -->
    <section class="brochure-section section-overview" id="overview">
      <div class="overview-grid">
        <div class="overview-media">
          <div class="hero-image-frame">
            <img src="assets/images/elevation.jpg" alt="Shree Kala Apartment — 2 BHK Luxurious Flats by Shreeyog Builders" class="hero-elevation-img" />
            <div class="hero-badge">DELIVERED LANDMARK</div>
          </div>
        </div>
        <div class="overview-content">
          <div class="eyebrow-accent">स्वागत आहे... समृद्ध घरकुलात !</div>
          <h1 class="project-hero-title">Shree Kala</h1>
          <h2 class="project-hero-subtitle">2 BHK Luxurious Residences</h2>
          <p class="project-hero-desc">
            Located in the serene atmosphere of Nashik, just 0.8 kms from Mumbai-Agra Highway at Shree Ram Chowk, Ekta Colony, Rane Nagar. Shree Kala Apartment reflects over 17 years of Shreeyog Builders' uncompromising dedication to superior design, Vastu compliance, and enduring construction quality.
          </p>

          <div class="key-metrics-grid">
            <div class="metric-card">
              <span class="metric-label">CONFIGURATION</span>
              <span class="metric-val">2 BHK</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">STRUCTURE</span>
              <span class="metric-val">Stilt + 3 Floors</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">LOCATION</span>
              <span class="metric-val">Rane Nagar, Nashik</span>
            </div>
          </div>

          <div class="overview-cta-row">
            <button type="button" class="btn-primary-accent" data-open-enquiry data-enquiry-type="visit">
              <span>BOOK SITE VISIT</span>
            </button>
            <a href="brochure.pdf" target="_blank" rel="noopener" class="btn-outline-gold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              <span>DOWNLOAD BROCHURE</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 02: LEGACY & VISION
         ======================================================== -->
    <section class="brochure-section section-legacy" id="legacy">
      <div class="section-header">
        <span class="section-tag">SHREEYOG HERITAGE</span>
        <h2 class="section-heading">Built on Trust, Shaped by Quality</h2>
      </div>

      <div class="legacy-card">
        <blockquote class="legacy-quote">
          "The SHREEYOG BUILDERS &amp; DEVELOPERS have built a solid reputation with rock solid experience of 17 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik."
        </blockquote>
        <p class="legacy-desc">
          The SHREEYOG Builders &amp; Developers' constant dedication to meticulous planning, superior design, amenities, excellence in quality and timely completion have made them synonymous with quality construction &amp; reliability. Just think your basic daily needs, it is within your reach. This is a self-contained and complete place to live in, thoughtfully planned to suit your gracious lifestyle.
        </p>
        <div class="legacy-highlights-row">
          <div class="legacy-stat">
            <span class="legacy-num">17+</span>
            <span class="legacy-txt">Years of Rock-Solid Reputation</span>
          </div>
          <div class="legacy-stat">
            <span class="legacy-num">100%</span>
            <span class="legacy-txt">Vastu-Compliant Architecture</span>
          </div>
          <div class="legacy-stat">
            <span class="legacy-num">0.8 km</span>
            <span class="legacy-txt">From Mumbai-Agra Highway</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 03: ARCHITECTURE & ELEVATION
         ======================================================== -->
    <section class="brochure-section section-architecture" id="architecture">
      <div class="section-header">
        <span class="section-tag">ELEVATION &amp; DESIGN</span>
        <h2 class="section-heading">Architectural Harmony &amp; Contemporary Form</h2>
      </div>

      <div class="architecture-showcase">
        <div class="arch-image-wrap zoomable-trigger" data-zoom-src="assets/images/elevation.jpg">
          <img src="assets/images/elevation.jpg" alt="Shree Kala Full Elevation 3D Rendering" class="arch-full-img" />
          <div class="zoom-hover-hint">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            <span>Click to View Full High-Res Elevation</span>
          </div>
        </div>

        <div class="arch-pillars-grid">
          <div class="pillar-card">
            <div class="pillar-num">01</div>
            <h3 class="pillar-title">Stilt + 3 Storey Form</h3>
            <p class="pillar-text">A boutique low-rise structure featuring dedicated ground-level stilt vehicle parking and 3 elevated residential storeys offering enhanced privacy, natural ventilation, and daylight.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">02</div>
            <h3 class="pillar-title">Vastu-Aligned Planning</h3>
            <p class="pillar-text">Carefully positioned kitchens, master bedrooms, living halls, and sit-outs aligned to classical Vastu principles to invite harmony, positive energy, and peace of mind.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">03</div>
            <h3 class="pillar-title">Private Sit-Out Balconies</h3>
            <p class="pillar-text">Every 2 BHK flat features a dedicated covered sit-out (10'2" x 6'3") providing seamless indoor-outdoor connection and serene open-air views of the green neighborhood.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">04</div>
            <h3 class="pillar-title">Earthquake Resistance</h3>
            <p class="pillar-text">Engineered by leading structural designers with robust R.C.C. frame design conforming to national seismic safety standards for complete peace of mind.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 04: STILT PARKING FLOOR PLAN
         ======================================================== -->
    <section class="brochure-section section-floor-plan" id="parking-plan">
      <div class="section-header">
        <span class="section-tag">STILT FLOOR LAYOUT</span>
        <h2 class="section-heading">Dedicated Parking &amp; Access Layout</h2>
      </div>

      <div class="plan-showcase-box">
        <div class="plan-viewer zoomable-trigger" data-zoom-src="assets/images/parking-floor-plan.jpg">
          <img src="assets/images/parking-floor-plan.jpg" alt="Shree Kala Parking Floor Plan" class="plan-display-img" />
          <div class="zoom-hover-hint">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            <span>Click to Enlarge Stilt Parking Layout</span>
          </div>
        </div>

        <div class="plan-features-list">
          <div class="plan-feat-item">
            <div class="plan-feat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            </div>
            <div class="plan-feat-body">
              <h4>16 Dedicated Car Parking Spaces</h4>
              <p>Individually numbered parking slots allotted to every resident with seamless turning radiuses and wide driveways.</p>
            </div>
          </div>

          <div class="plan-feat-item">
            <div class="plan-feat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div class="plan-feat-body">
              <h4>Direct Elevator &amp; Stair Access</h4>
              <p>Centrally positioned automatic passenger elevator and wide stairwell linking the stilt lobby directly to all residential floors.</p>
            </div>
          </div>

          <div class="plan-feat-item">
            <div class="plan-feat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <div class="plan-feat-body">
              <h4>Dual Gate Gated Entry</h4>
              <p>Convenient entry and exit gates fronting the public road with dedicated two-wheeler parking zones and security control.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 05: TYPICAL FLOOR PLANS & AREA STATEMENT
         ======================================================== -->
    <section class="brochure-section section-floor-plan" id="typical-plan">
      <div class="section-header">
        <span class="section-tag">ARCHITECTURAL LAYOUTS</span>
        <h2 class="section-heading">Typical Floor Plans — Stilt to Third Floor</h2>
      </div>

      <div class="floor-plans-split-grid">
        <!-- Wing 1 -->
        <div class="wing-plan-card">
          <div class="wing-plan-header">
            <h3>Floor Plan — Wing A</h3>
            <span class="wing-tag">Flats 1, 4, 5, 8, 12, 13, 16</span>
          </div>
          <div class="plan-viewer zoomable-trigger" data-zoom-src="assets/images/typical-floor-plan-wing1.jpg">
            <img src="assets/images/typical-floor-plan-wing1.jpg" alt="Typical Floor Plan Wing A" class="plan-display-img" />
            <div class="zoom-hover-hint">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Wing A Layout</span>
            </div>
          </div>
        </div>

        <!-- Wing 2 -->
        <div class="wing-plan-card">
          <div class="wing-plan-header">
            <h3>Floor Plan — Wing B</h3>
            <span class="wing-tag">Flats 2, 3, 6, 7, 10, 11, 14, 15</span>
          </div>
          <div class="plan-viewer zoomable-trigger" data-zoom-src="assets/images/typical-floor-plan-wing2.jpg">
            <img src="assets/images/typical-floor-plan-wing2.jpg" alt="Typical Floor Plan Wing B" class="plan-display-img" />
            <div class="zoom-hover-hint">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Wing B Layout</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Area Statement Table directly from brochure -->
      <div class="area-table-wrap">
        <h3 class="table-title">Official Area Statement (Stilt to Third Floor)</h3>
        <div class="table-responsive">
          <table class="brochure-data-table">
            <thead>
              <tr>
                <th>Flat Numbers</th>
                <th>Configuration</th>
                <th>Built-Up Area (sq.ft)</th>
                <th>Parking Allocation (25%)</th>
                <th>Total Built-Up Area (sq.ft)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Flat 1, 9</strong></td>
                <td>2 BHK Luxurious</td>
                <td>880.00 sq.ft</td>
                <td>180.00 sq.ft</td>
                <td><strong>925.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 2, 10</strong></td>
                <td>2 BHK Luxurious</td>
                <td>895.00 sq.ft</td>
                <td>180.00 sq.ft</td>
                <td><strong>940.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 3, 11</strong></td>
                <td>2 BHK Luxurious</td>
                <td>825.00 sq.ft</td>
                <td>180.00 sq.ft</td>
                <td><strong>870.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 4, 16</strong></td>
                <td>2 BHK Luxurious</td>
                <td>877.00 sq.ft</td>
                <td>172.00 sq.ft</td>
                <td><strong>920.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 5</strong></td>
                <td>2 BHK Luxurious</td>
                <td>880.00 sq.ft</td>
                <td>140.00 sq.ft</td>
                <td><strong>915.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 6, 14</strong></td>
                <td>2 BHK Luxurious</td>
                <td>895.00 sq.ft</td>
                <td>160.00 sq.ft</td>
                <td><strong>935.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 7</strong></td>
                <td>2 BHK Luxurious</td>
                <td>825.00 sq.ft</td>
                <td>160.00 sq.ft</td>
                <td><strong>865.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 8, 12</strong></td>
                <td>2 BHK Luxurious</td>
                <td>877.00 sq.ft</td>
                <td>132.00 sq.ft</td>
                <td><strong>910.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 13</strong></td>
                <td>2 BHK Luxurious</td>
                <td>880.00 sq.ft</td>
                <td>160.00 sq.ft</td>
                <td><strong>920.00 sq.ft</strong></td>
              </tr>
              <tr>
                <td><strong>Flat 15</strong></td>
                <td>2 BHK Luxurious</td>
                <td>825.00 sq.ft</td>
                <td>120.00 sq.ft</td>
                <td><strong>855.00 sq.ft</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 06: AMENITIES
         ======================================================== -->
    <section class="brochure-section section-amenities" id="amenities">
      <div class="section-header">
        <span class="section-tag">LIFESTYLE &amp; COMFORTS</span>
        <h2 class="section-heading">Thoughtful Amenities for Modern Family Living</h2>
      </div>

      <div class="amenities-grid">
        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          </div>
          <h3 class="amenity-title">Allotted Stilt Parking</h3>
          <p class="amenity-text">Dedicated covered vehicle parking space allocated for each flat at the ground stilt level.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg>
          </div>
          <h3 class="amenity-title">Automatic Elevator</h3>
          <p class="amenity-text">Smooth automatic passenger lift connecting all residential floors with battery power backup.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
          </div>
          <h3 class="amenity-title">24-Hour Dual Water Supply</h3>
          <p class="amenity-text">Uninterrupted 24 hours water availability supported by both Municipal pipeline and deep borewell supply.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <h3 class="amenity-title">Internal Gas Pipeline</h3>
          <p class="amenity-text">Pre-installed internal gas pipeline connection from the kitchen directly to every bathroom and toilet.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
          </div>
          <h3 class="amenity-title">Cable &amp; Telephone Points</h3>
          <p class="amenity-text">Pre-wired telephone and television cable connection points in the living room for effortless entertainment.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          </div>
          <h3 class="amenity-title">100% Vastu Compliance</h3>
          <p class="amenity-text">Architecturally designed with holistic Vastu Shastra principles to ensure harmony, good health, and family prosperity.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
          </div>
          <h3 class="amenity-title">Private Sit-Out Balconies</h3>
          <p class="amenity-text">Spacious 10'2" x 6'3" sit-out attached to each flat for morning tea, fresh cross-breezes, and outdoor relaxation.</p>
        </div>

        <div class="amenity-card">
          <div class="amenity-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 class="amenity-title">Robust Gated Security</h3>
          <p class="amenity-text">Secure compound walling, branded sliding windows with safety grills, and high-security night latch entrance door.</p>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 07: SPECIFICATIONS
         ======================================================== -->
    <section class="brochure-section section-specifications" id="specifications">
      <div class="section-header">
        <span class="section-tag">CONSTRUCTION BENCHMARKS</span>
        <h2 class="section-heading">Detailed Materials &amp; Technical Specifications</h2>
      </div>

      <div class="specs-accordion-grid">
        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">CIVIL STRUCTURE</span>
            <h3 class="spec-title">R.C.C. &amp; Masonry</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Structure:</strong> Earthquake Resistance R.C.C. Frame Structure engineered to seismic codes.</li>
            <li><strong>Brick Work:</strong> External walls 6" thick and Internal walls 4.5" thick quality brick work.</li>
            <li><strong>Plaster:</strong> Double coat external sand-faced plaster with waterproof seal; Neeru finish smooth internal plaster.</li>
          </ul>
        </div>

        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">FINISHES &amp; FLOORING</span>
            <h3 class="spec-title">Flooring &amp; Wall Paint</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Flooring:</strong> Good quality 2' x 2' Porcelino (Johnson) vitrified tile flooring for entire flat.</li>
            <li><strong>External Paint:</strong> Double coat external weather-shield semi-acrylic paint for long-lasting facade appearance.</li>
            <li><strong>Internal Paint:</strong> Neeru finish internal plaster with premium ASIAN Oil Bound Distemper paint.</li>
          </ul>
        </div>

        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">KITCHEN</span>
            <h3 class="spec-title">Granite Platform &amp; Fixtures</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Kitchen Platform:</strong> Heavy mirror-polished G20 Granite kitchen platform.</li>
            <li><strong>Sink:</strong> Premium stainless steel sink with swivel water tap.</li>
            <li><strong>Dado Tiles:</strong> 4' high glazed ceramic tile dado above the kitchen platform.</li>
            <li><strong>Gas Connectivity:</strong> Internal Gas Pipeline from kitchen to every bathroom &amp; toilet.</li>
          </ul>
        </div>

        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">DOORS &amp; WINDOWS</span>
            <h3 class="spec-title">Joinery, Doors &amp; Windows</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Main Door:</strong> Attractive laminated main door with premium brass fittings and safety Night Latch.</li>
            <li><strong>Internal Doors:</strong> Waterproof flush doors with durable R.C.C. door frames.</li>
            <li><strong>Windows:</strong> 3-track powder-coated aluminium sliding windows with Mosquito Net, M.S. safety grill &amp; marble seal.</li>
          </ul>
        </div>

        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">BATHROOM &amp; SANITARY</span>
            <h3 class="spec-title">Bath &amp; Toilet Fittings</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Glazed Dado:</strong> Full 7' height designer glazed ceramic tiles in Bathroom &amp; Toilet.</li>
            <li><strong>Door Frames:</strong> Waterproof R.C.C. door frames for bathroom and toilet.</li>
            <li><strong>Plumbing:</strong> Concealed CPVC plumbing with good quality CP fittings &amp; hot-and-cold wall mixers.</li>
          </ul>
        </div>

        <div class="spec-card">
          <div class="spec-card-header">
            <span class="spec-category-tag">ELECTRICAL &amp; UTILITIES</span>
            <h3 class="spec-title">Electrification &amp; Services</h3>
          </div>
          <ul class="spec-list">
            <li><strong>Electrification:</strong> Concealed copper electrification with adequate light, fan, and appliance points.</li>
            <li><strong>Entertainment:</strong> Telephone &amp; TV cable connection points in living room.</li>
            <li><strong>Water Supply:</strong> 24 hours continuous water supply with municipal and borewell storage tanks.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 08: LOCATION & CONNECTIVITY
         ======================================================== -->
    <section class="brochure-section section-location" id="location">
      <div class="section-header">
        <span class="section-tag">PRIME STRATEGIC CONNECTIVITY</span>
        <h2 class="section-heading">Connected Living at Rane Nagar, Nashik</h2>
      </div>

      <div class="location-showcase-box">
        <div class="location-map-wrap zoomable-trigger" data-zoom-src="assets/images/location-map.jpg">
          <img src="assets/images/location-map.jpg" alt="Shree Kala Location Map" class="location-map-img" />
          <div class="zoom-hover-hint">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            <span>Click to Enlarge Location Plan</span>
          </div>
        </div>

        <div class="location-info-panel">
          <h3 class="loc-panel-title">Address &amp; Landmark Access</h3>
          <p class="loc-address-text">
            <strong>Shree Kala Apartment</strong><br />
            Shree Ram Chowk, Ekta Colony, Rane Nagar, Off Mumbai-Agra Highway, Nashik – 422 009.
          </p>

          <div class="transit-distances-list">
            <div class="transit-item">
              <span class="transit-time">0.8 km</span>
              <span class="transit-name">Mumbai-Agra Highway (NH3)</span>
            </div>
            <div class="transit-item">
              <span class="transit-time">2 mins</span>
              <span class="transit-name">Lekha Nagar &amp; Rane Nagar Market</span>
            </div>
            <div class="transit-item">
              <span class="transit-time">3 mins</span>
              <span class="transit-name">Jankalyan Bank &amp; Bhagwati Gas</span>
            </div>
            <div class="transit-item">
              <span class="transit-time">5 mins</span>
              <span class="transit-name">Gajanan Classes &amp; Reputed Schools</span>
            </div>
            <div class="transit-item">
              <span class="transit-time">Direct</span>
              <span class="transit-name">Arterial Roads: 30m, 18m &amp; 12m Wide Roads</span>
            </div>
            <div class="transit-item">
              <span class="transit-time">Easy</span>
              <span class="transit-name">Quick connectivity to Rathachakra &amp; Pathardi</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================
         SECTION 09: BROCHURE GALLERY
         ======================================================== -->
    <section class="brochure-section section-gallery" id="gallery">
      <div class="section-header">
        <span class="section-tag">ORIGINAL BROCHURE DOCUMENTATION</span>
        <h2 class="section-heading">High-Resolution Digital Brochure Spreads</h2>
      </div>

      <div class="brochure-gallery-grid">
        <div class="gallery-sheet-card zoomable-trigger" data-zoom-src="assets/images/page-1.jpg">
          <img src="assets/images/page-1.jpg" alt="Brochure Cover & Location Plan Spread" class="gallery-sheet-img" />
          <div class="sheet-title-overlay">
            <span>Spread 01: Cover &amp; Location Map</span>
          </div>
        </div>

        <div class="gallery-sheet-card zoomable-trigger" data-zoom-src="assets/images/page-2.jpg">
          <img src="assets/images/page-2.jpg" alt="Brochure Spread 2: Overview & Wing A Floor Plan" class="gallery-sheet-img" />
          <div class="sheet-title-overlay">
            <span>Spread 02: Legacy &amp; Wing A Layout</span>
          </div>
        </div>

        <div class="gallery-sheet-card zoomable-trigger" data-zoom-src="assets/images/page-3.jpg">
          <img src="assets/images/page-3.jpg" alt="Brochure Spread 3: Elevation & Wing B Floor Plan" class="gallery-sheet-img" />
          <div class="sheet-title-overlay">
            <span>Spread 03: 3D Elevation &amp; Wing B Layout</span>
          </div>
        </div>

        <div class="gallery-sheet-card zoomable-trigger" data-zoom-src="assets/images/page-4.jpg">
          <img src="assets/images/page-4.jpg" alt="Brochure Spread 4: Amenities & Parking Plan" class="gallery-sheet-img" />
          <div class="sheet-title-overlay">
            <span>Spread 04: Specifications &amp; Parking Plan</span>
          </div>
        </div>
      </div>

      <div class="gallery-cta-box">
        <a href="brochure.pdf" target="_blank" rel="noopener" class="btn-primary-accent">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          <span>OPEN OFFICIAL BROCHURE (PDF)</span>
        </a>
      </div>
    </section>

    <!-- ========================================================
         SECTION 10: PROFESSIONAL TEAM & DEVELOPER
         ======================================================== -->
    <section class="brochure-section section-team" id="team">
      <div class="section-header">
        <span class="section-tag">LEADERSHIP &amp; EXPERTISE</span>
        <h2 class="section-heading">Professional Project Team</h2>
      </div>

      <div class="team-grid">
        <div class="team-card">
          <span class="team-role">DEVELOPER &amp; BUILDER</span>
          <h3 class="team-name">Kale B. M.</h3>
          <p class="team-affiliation">Shreeyog Builders &amp; Land Developers</p>
          <p class="team-address">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
          <div class="team-contacts">
            <span>Ph: 0253 2310351</span>
            <span>Mob: 94222 49751, 98230 28752</span>
            <span>mail: shreeyog51@gmail.com</span>
          </div>
        </div>

        <div class="team-card">
          <span class="team-role">ARCHITECT</span>
          <h3 class="team-name">Ar. Umesh Bagul</h3>
          <p class="team-affiliation">Architectural Planner &amp; Designer</p>
          <p class="team-desc">Renowned for thoughtful residential space planning, natural daylight optimization, and contemporary elevations in Nashik.</p>
        </div>

        <div class="team-card">
          <span class="team-role">R.C.C. DESIGNER</span>
          <h3 class="team-name">Er. Nitin Tekale</h3>
          <p class="team-affiliation">Structural Engineering Consultant</p>
          <p class="team-desc">Ensuring seismic compliance, structural resilience, and long-term durability for all Shreeyog landmarks.</p>
        </div>

        <div class="team-card">
          <span class="team-role">LEGAL ADVISOR</span>
          <h3 class="team-name">Adv. S. M. Shah</h3>
          <p class="team-affiliation">Legal Counsel &amp; Title Verification</p>
          <p class="team-desc">Guaranteeing clear marketable title, transparent documentation, and statutory approvals.</p>
        </div>
      </div>
    </section>

    <!-- ========================================================
         PAGE FOOTER
         ======================================================== -->
    <footer class="brochure-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <img src="assets/logo.png" alt="Shree Kala Apartment" class="footer-logo-img" />
          <p class="footer-brand-text">A landmark completed residential community by Shreeyog Builders &amp; Land Developers at Shree Ram Chowk, Ekta Colony, Rane Nagar, Nashik.</p>
        </div>
        <div class="footer-links-col">
          <h4>Brochure Sections</h4>
          <ul>
            <li><a href="#overview">Overview</a></li>
            <li><a href="#legacy">Legacy &amp; Vision</a></li>
            <li><a href="#architecture">Architecture</a></li>
            <li><a href="#parking-plan">Parking Plan</a></li>
            <li><a href="#typical-plan">Floor Plans</a></li>
            <li><a href="#amenities">Amenities</a></li>
            <li><a href="#specifications">Specifications</a></li>
            <li><a href="#location">Location</a></li>
          </ul>
        </div>
        <div class="footer-contact-col">
          <h4>Corporate Office</h4>
          <p>204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
          <p>Phone: 0253 2310351 | 94222 49751</p>
          <p>Email: shreeyog51@gmail.com</p>
          <div class="footer-pdf-action">
            <a href="brochure.pdf" target="_blank" rel="noopener" class="footer-pdf-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              <span>Download Official PDF Brochure</span>
            </a>
          </div>
        </div>
      </div>
      <div class="footer-bottom-bar">
        <p>© 2026 Shreeyog Builders &amp; Land Developers. All rights reserved.</p>
        <p class="disclaimer-note">Disclaimer: The contents, dimensions, and specifications presented herein are derived from the official Shree Kala brochure. The developer reserves the right to make additions and alterations as necessitated from time to time.</p>
      </div>
    </footer>

  </div>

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
      <p class="modal-subtitle">Inquire about Shree Kala Apartment or book an appointment with our sales representative.</p>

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
    f.write(html_content)

print("Saved shree-kala.html, length:", len(html_content))

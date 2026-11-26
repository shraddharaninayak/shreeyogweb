import os

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shree Navashakti — 2 &amp; 3 BHK Luxurious Flats | Shreeyog Builders</title>
  <meta name="description" content="Explore Shree Navashakti by Shreeyog Builders — 2 &amp; 3 BHK Luxurious Residences at Navshakti Chowk, Opposite Dr. Homi Bhabha Garden, Bhabha Nagar, Nashik. Interactive Digital Brochure, Floor Plans, Specifications &amp; MahaRERA P51600022623." />
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  
  <!-- Stylesheets -->
  <link rel="stylesheet" href="../../style.css" />
  <link rel="stylesheet" href="shree-navashakti.css" />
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
      <a href="#overview" class="sidebar-logo-card" title="Shree Navashakti — Return to Overview">
        <img src="assets/logo.png" alt="Shree Navashakti 2 &amp; 3 BHK Luxurious Flats" class="sidebar-logo-img" />
      </a>
      <div class="sidebar-location">Bhabha Nagar, Nashik</div>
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
          <a href="#ground-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">04</span>
            <span class="sidebar-nav__text">Ground Floor Plan</span>
          </a>
        </li>
        <li class="sidebar-nav__item">
          <a href="#typical-plan" class="sidebar-nav__link">
            <span class="sidebar-nav__num">05</span>
            <span class="sidebar-nav__text">Typical Floor Plan</span>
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
          <a href="#credentials" class="sidebar-nav__link">
            <span class="sidebar-nav__num">09</span>
            <span class="sidebar-nav__text">Regulatory Compliance</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Sidebar Bottom Actions -->
    <div class="sidebar-footer">
      <a href="../../projects.html" class="sidebar-btn-return" title="Return to Projects Catalog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Return to Website</span>
      </a>
      <div class="sidebar-actions">
        <a href="brochure.pdf" download="Shree-Navashakti-Brochure.pdf" class="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download PDF</span>
        </a>
        <button type="button" class="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
      <div class="mobile-header-brand">Shree Navashakti</div>
      <div class="mobile-header-actions">
        <a href="brochure.pdf" download="Shree-Navashakti-Brochure.pdf" class="mobile-header-btn" title="Download Brochure">
          <span>PDF</span>
        </a>
        <button type="button" class="mobile-header-btn" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
        <div class="header-project-title">Shree Navashakti — 2 &amp; 3 BHK Luxurious Flats</div>
      </div>
      <div class="header-meta-right">
        <div class="header-rera-badge">
          MahaRERA: <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">P51600022623</a>
        </div>
        <a href="brochure.pdf" download="Shree-Navashakti-Brochure.pdf" class="header-btn header-btn--outline">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>PDF Brochure</span>
        </a>
        <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
            <img src="assets/images/elevation.jpg" alt="Shree Navashakti Architectural Elevation" class="hero-visual-img" />
          </div>
          <div class="hero-content">
            <span class="hero-tagline">Peaceful Living for Infinity Recognition of Your Divine Soul</span>
            <h1 class="hero-title">Shree Navashakti</h1>
            <div class="hero-subtitle">2 &amp; 3 BHK Luxurious Residences</div>
            <p class="hero-description">
              Carefully conceptualized and executed by Shreeyog Builders &amp; Developers, Shree Navashakti reflects over 27 years of uncompromising construction quality. Located opposite Dr. Homi Bhabha Garden at Navshakti Chowk, Bhabha Nagar in Nashik, it offers an elevated standard of comfort, natural light, and architectural grace.
            </p>
            <div class="hero-specs-row">
              <div class="hero-spec-item">
                <span class="hero-spec-label">Configuration</span>
                <span class="hero-spec-value">2 &amp; 3 BHK</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Structure</span>
                <span class="hero-spec-value">G + 4 Floors</span>
              </div>
              <div class="hero-spec-item">
                <span class="hero-spec-label">Location</span>
                <span class="hero-spec-value">Bhabha Nagar, Nashik</span>
              </div>
            </div>
            <div class="hero-cta-group">
              <button type="button" class="header-btn header-btn--primary" data-open-enquiry data-enquiry-type="visit" data-project-name="Shree Navashakti" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
                <span>Book Site Visit</span>
              </button>
              <a href="brochure.pdf" download="Shree-Navashakti-Brochure.pdf" class="header-btn header-btn--outline" style="padding: 0.8rem 1.6rem; font-size: 0.85rem;">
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
              "Shreeyog Builders &amp; Developers", a construction company was formed with a vision to change the face of property development in Nashik. The firm has built a solid reputation with rock-solid experience in building luxurious residential &amp; commercial projects at Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar &amp; Rajiv Nagar in Nashik.
            </p>
            <p>
              Our constant adherence to meticulous planning, superior design, modern amenities, excellence in quality, and timely completion has made Shreeyog synonymous with quality construction &amp; reliability.
            </p>
            <div class="legacy-pillars">
              <div class="pillar-card">
                <div class="pillar-num">01</div>
                <div class="pillar-title">Quality Construction</div>
                <div class="pillar-desc">M20 grade RCC framed structure engineered as per IS standards with natural red soil bricks / eco blocks.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">02</div>
                <div class="pillar-title">Transparent Deal</div>
                <div class="pillar-desc">Crystal clear legal titles, approved building sanctions, and MahaRERA registered peace of mind.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">03</div>
                <div class="pillar-title">Customer Satisfaction</div>
                <div class="pillar-desc">Equipped with complete ready-to-move provisions: modular kitchen trolley, solar water heating, and water purifier.</div>
              </div>
              <div class="pillar-card">
                <div class="pillar-num">04</div>
                <div class="pillar-title">Social Awareness</div>
                <div class="pillar-desc">Rooftop solar lighting system ensuring zero common electricity bills and eco-friendly sustainable living.</div>
              </div>
            </div>
          </div>
          <div class="legacy-image-wrap" data-zoom-img="assets/images/page-2.jpg" data-zoom-alt="Shree Navashakti Heritage Brochure Page">
            <img src="assets/images/page-2.jpg" alt="Shree Navashakti Heritage &amp; Vision" />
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
            Shree Navashakti presents a clean, contemporary facade combining crisp geometric lines, vertical privacy louvers, deep sit-out balconies, and textured exterior finishes.
          </p>
        </div>
        <div class="architecture-showcase" data-zoom-img="assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Navashakti">
          <img src="assets/images/elevation.jpg" alt="Shree Navashakti Building Elevation" class="architecture-img" />
        </div>
        <div class="architecture-features">
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div class="arch-feat-title">M20 Grade RCC Frame</div>
            <div class="arch-feat-desc">Designed according to IS Seismic Code standards with certified RCC structure by expert structural engineers.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            </div>
            <div class="arch-feat-title">Maximum Natural Light</div>
            <div class="arch-feat-desc">Strategically planned 3-side open exposures allowing generous daylight and cross ventilation into every residence.</div>
          </div>
          <div class="arch-feat-card">
            <div class="arch-feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>
            </div>
            <div class="arch-feat-title">Vastu Compliant Layout</div>
            <div class="arch-feat-desc">Meticulously planned living spaces harmonizing positive energy flow, spatial privacy, and functional ergonomics.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 04: GROUND FLOOR PLAN -->
    <section class="brochure-section" id="ground-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Ground Layout</span>
          <h2 class="section-title">Ground Floor <strong>Master Layout &amp; Parking</strong></h2>
          <p class="section-lead">
            Generous 9.00 M wide approach road, dedicated watchman cabin with private toilet (11'4" x 10'0"), landscaped perimeter, and demarcated parking slots for every flat.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/ground-floor-plan.jpg" data-zoom-alt="Shree Navashakti Ground Floor Plan">
            <img src="assets/images/ground-floor-plan.jpg" alt="Ground Floor Parking and Lobby Layout" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Access Road</div>
              <div class="plan-detail-val">Proposed 9.00 Meter Wide Road</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Security &amp; Watchman</div>
              <div class="plan-detail-val">Dedicated Watchman's Room (11'4" x 10'0") with Toilet</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Circulation &amp; Lift</div>
              <div class="plan-detail-val">Automatic 4-Person Elevator (5'3" x 5'3") with Battery Backup</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 05: TYPICAL FLOOR PLAN -->
    <section class="brochure-section" id="typical-plan">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Floor Architecture</span>
          <h2 class="section-title">1st to 4th <strong>Typical Floor Plan</strong></h2>
          <p class="section-lead">
            Carefully engineered unit layouts featuring zero wasted space, well-appointed living rooms with sit-out balconies, master bedrooms with attached baths, utility-equipped kitchens, and independent entry privacy.
          </p>
        </div>
        <div class="plan-showcase-card">
          <div class="plan-media-wrap" data-zoom-img="assets/images/typical-floor-plan.jpg" data-zoom-alt="Shree Navashakti Typical Floor Plan">
            <img src="assets/images/typical-floor-plan.jpg" alt="Typical Floor Plan (1st to 4th Floor)" />
            <div class="plan-zoom-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              <span>Click to Enlarge Plan</span>
            </div>
          </div>
          <div class="plan-details-grid">
            <div class="plan-detail-item">
              <div class="plan-detail-label">Residences Per Floor</div>
              <div class="plan-detail-val">4 Carefully Spaced Units (101–104 to 401–404)</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Balcony &amp; Sit-out</div>
              <div class="plan-detail-val">Attached Living Room Sit-out Balconies (up to 10'6" x 6'0")</div>
            </div>
            <div class="plan-detail-item">
              <div class="plan-detail-label">Privacy &amp; Ventilation</div>
              <div class="plan-detail-val">3-Side Open Ventilation &amp; Separate Kitchen Utility (9'0" x 4'6")</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 06: AMENITIES -->
    <section class="brochure-section" id="amenities">
      <div class="section-container">
        <div class="section-header section-header--center">
          <span class="section-eyebrow">Lifestyle &amp; Inclusions</span>
          <h2 class="section-title">Complete <strong>Ready-to-Move Amenities</strong></h2>
          <p class="section-lead">
            Shree Navashakti delivers complete everyday conveniences built right in — from solar systems to kitchen trolleys and party terrace provisions.
          </p>
        </div>
        <div class="specs-category-grid">
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              </div>
              <h3 class="specs-card-title">Solar Energy Systems</h3>
            </div>
            <ul class="specs-list">
              <li>Solar water heating connection for each flat's bathroom.</li>
              <li>Rooftop solar lighting system ensuring zero common electricity bill.</li>
              <li>Clean, sustainable energy for eco-friendly modern living.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h3 class="specs-card-title">Kitchen Inclusions</h3>
            </div>
            <ul class="specs-list">
              <li>Modern stainless steel modular kitchen trolley.</li>
              <li>L-shape or parallel polished granite platform with full-height wall tiles dado.</li>
              <li>Pre-installed Aqua guard water purifier.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 class="specs-card-title">Security &amp; Surveillance</h3>
            </div>
            <ul class="specs-list">
              <li>CCTV surveillance camera coverage in entire parking and ground zone.</li>
              <li>Dedicated watchman room with toilet on the ground floor.</li>
              <li>Good quality M.S. security safety gate for main door and CD gate for entrance lobby.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
              </div>
              <h3 class="specs-card-title">Ready-To-Live Essentials</h3>
            </div>
            <ul class="specs-list">
              <li>Complete tube light sets, bulbs, ceiling fans, and curtain rods with curtains.</li>
              <li>Cloth dryer stand, door mats, bucket, broom, dustbin, and bath accessories.</li>
              <li>Separate individual letter box and designer nameplate for each flat.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <h3 class="specs-card-title">Recreation &amp; Terrace</h3>
            </div>
            <ul class="specs-list">
              <li>Top party terrace equipped with wash basin and water arrangement for family functions.</li>
              <li>Basketball practice ring for kids and youth.</li>
              <li>Good quality Victoria sitting benches in the landscaped garden area.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3 class="specs-card-title">Vertical Transit &amp; Media</h3>
            </div>
            <ul class="specs-list">
              <li>Automatic 4-person passenger elevator with battery descent backup.</li>
              <li>Common TATA Sky central dish connectivity.</li>
              <li>Covered and paved car parking space demarcated for each residence.</li>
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
          <h2 class="section-title">Comprehensive <strong>Specifications</strong></h2>
          <p class="section-lead">
            Every material is selected for durability, aesthetic elegance, and long-term peace of mind.
          </p>
        </div>
        <div class="specs-category-grid">
          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <h3 class="specs-card-title">Structure &amp; Masonry</h3>
            </div>
            <ul class="specs-list">
              <li>M20 Grade R.C.C. earthquake-resistant framed structure with superior finish.</li>
              <li>Brickwork in natural red soil bricks or eco-light blocks for thermal insulation.</li>
              <li>External weather-proof exterior plastic paint; internal smooth tractor emulsion plastic finish.</li>
              <li>Staircase, landing &amp; lift lobby areas carefully planned with premium common finishes.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h3 class="specs-card-title">Flooring &amp; Tiling</h3>
            </div>
            <ul class="specs-list">
              <li>Premium vitrified flooring and wall tiles of Johnson or RAK brand.</li>
              <li>Anti-skid designer ceramic tile flooring for sit-out terraces and bathrooms.</li>
              <li>Polished granite door and window frames on all four sides.</li>
              <li>Full-height designer glazed ceramic tiles dado in all bathrooms and toilets.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
              </div>
              <h3 class="specs-card-title">Doors &amp; Windows</h3>
            </div>
            <ul class="specs-list">
              <li>Box-type plywood door frames with both-side high-pressure decorative laminate.</li>
              <li>Both-side laminated flush door shutters for all bedrooms and main entrance door.</li>
              <li>Powder-coated aluminum sliding windows with granite framing on all four sides.</li>
              <li>M.S. safety door and security grill for complete family peace of mind.</li>
            </ul>
          </div>

          <div class="specs-card">
            <div class="specs-card-header">
              <div class="specs-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3 class="specs-card-title">Plumbing &amp; Sanitary</h3>
            </div>
            <ul class="specs-list">
              <li>ISI mark PVC plumbing materials with premium chrome-plated (CP) fittings.</li>
              <li>Each toilet equipped with branded wash basin, mirror, and complete bath accessories.</li>
              <li>Granite framing around all toilet door and window openings.</li>
              <li>Concealed hot &amp; cold water piping connected to the central solar water heating system.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 08: LOCATION & CONNECTIVITY -->
    <section class="brochure-section" id="location">
      <div class="section-container">
        <div class="section-header">
          <span class="section-eyebrow">Strategic Neighborhood</span>
          <h2 class="section-title">Navshakti Chowk, <strong>Bhabha Nagar, Nashik</strong></h2>
          <p class="section-lead">
            Ideally placed opposite Dr. Homi Bhabha Garden at Navshakti Chowk, Shree Navashakti puts prime highways, elite schools, top healthcare, and shopping within quick reach.
          </p>
        </div>
        <div class="location-grid">
          <div class="location-map-wrap" data-zoom-img="assets/images/location-map.jpg" data-zoom-alt="Shree Navashakti Location Map">
            <img src="assets/images/location-map.jpg" alt="Shree Navashakti Location Map Bhabha Nagar Nashik" />
          </div>
          <div class="landmarks-card">
            <h3 class="landmarks-title">Key Connectivity Distances</h3>
            <div class="landmarks-list">
              <div class="landmark-item">
                <span class="landmark-name">Navshakti Chowk &amp; Bhabha Nagar Garden</span>
                <span class="landmark-time">Opposite / 0 Min</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Mumbai Naka Junction &amp; Trimbak Road</span>
                <span class="landmark-time">2 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Mumbai-Agra National Highway (NH-3)</span>
                <span class="landmark-time">2 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Mahamarg Central Bus Stand</span>
                <span class="landmark-time">3 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">Sahyadri Superspeciality Hospital</span>
                <span class="landmark-time">3 Mins</span>
              </div>
              <div class="landmark-item">
                <span class="landmark-name">City Center Mall &amp; Govind Nagar</span>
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

    <!-- SECTION 09: REGULATORY COMPLIANCE -->
    <section class="brochure-section" id="credentials">
      <div class="section-container">
        <div class="compliance-banner">
          <div class="compliance-grid">
            <div>
              <span class="section-eyebrow" style="color: var(--nk-saffron);">Official Verification</span>
              <h2 class="compliance-title">MahaRERA Registered Landmark</h2>
              <p class="compliance-text">
                Shree Navashakti is registered under the Maharashtra Real Estate Regulatory Authority. All project approvals, building sanctions, layout plans, and legal clearances are verified and fully compliant with statutory norms.
              </p>
            </div>
            <div class="rera-box">
              <div class="rera-box-label">MahaRERA Registration No.</div>
              <div class="rera-box-num">P51600022623</div>
              <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" class="rera-box-link">
                <span>Verify on Official Portal</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
              </a>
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
            <div class="team-name">Er. Bhavesh Patel</div>
            <div class="team-contact">Phone: 0253 - 2311756</div>
          </div>
          <div class="team-card">
            <div class="team-role">Legal Advisor</div>
            <div class="team-name">Adv. Subodh Shah</div>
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
        <h3 class="modal-title">Experience Shree Navashakti</h3>
        <p class="modal-subtitle">Connect directly with the Shreeyog Builders team</p>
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
          <textarea id="leadMessage" rows="3" placeholder="Tell us about your requirement (e.g. 2 BHK, 3 BHK)..."></textarea>
        </div>
        <button type="submit" class="form-submit-btn">Submit Request</button>
      </form>
      <div class="modal-success-state" id="modalSuccess">
        <div class="modal-success-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 style="font-family: var(--serif); font-size: 1.6rem; color: var(--nk-charcoal); margin-bottom: 0.5rem;">Thank You for Reaching Out</h4>
        <p style="font-size: 0.9rem; color: var(--nk-muted);">Your request has been received. Our sales representative will get in touch with you shortly.</p>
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

  <script src="shree-navashakti.js"></script>
</body>
</html>
"""

target_file = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\ShreeyogBuilders\shreeyog-homepage\projects\shree-navashakti\shree-navashakti.html"
with open(target_file, "w", encoding="utf-8") as f:
    f.write(html_content)

print("Saved shree-navashakti.html, length:", len(html_content))

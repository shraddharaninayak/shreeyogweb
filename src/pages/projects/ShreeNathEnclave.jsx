import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-nath-enclave.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNathEnclaveContent() {
  const ref = useBrochureBehavior();
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar" aria-label="Project Brochure Navigation">
        <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close Navigation Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="sidebar-branding">
          <a href="#overview" className="sidebar-logo-card" title="Shree Nath Enclave — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/shree-nath-enclave/assets/logo.webp" alt="Shree Nath Enclave Office Spaces" className="sidebar-logo-img" width={180} height={128} />
          </a>
          <div className="sidebar-location">Behind Archit Centre, Mumbai Naka, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Developers"}</div>
        </div>
        <nav className="sidebar-nav">
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__item">
              <a href="#overview" className="sidebar-nav__link active">
                <span className="sidebar-nav__num">01</span>
                {' '}
                <span className="sidebar-nav__text">Overview</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#vision" className="sidebar-nav__link">
                <span className="sidebar-nav__num">02</span>
                {' '}
                <span className="sidebar-nav__text">{"Vision & Concept"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#architecture" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">{"Architecture & Facade"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#ground-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">{"Ground & Basement Parking"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#first-second-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">{"1st & 2nd Floor Plans"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#third-fourth-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">{"3rd & 4th Floor Plans"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">Strategic Location</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#team" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">{"Team & Credentials"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-btn-return">
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return" title="All Projects Catalog">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>All Projects</span>
          </Link>
          <div className="sidebar-actions">
            <a href="/projects/shree-nath-enclave/brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {' '}
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>
      </aside>
      <main className="brochure-main-area">
        <header className="brochure-mobile-header" id="mobileHeader">
          <button type="button" className="mobile-menu-btn" id="sidebarToggle" aria-label="Open Navigation Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="mobile-header-brand">Shree Nath Enclave</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-nath-enclave/brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" className="mobile-header-btn" title="Download Brochure">
              <span>PDF</span>
            </a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
              <span>Visit</span>
            </button>
          </div>
        </header>
        <header className="brochure-header" id="brochureHeader">
          <div className="header-meta-left">
            <Link to="/projects" className="header-back-link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            <ProjectTopLinks />
            <div className="header-project-title">{"Shree Nath Enclave — Premium Commercial & Office Spaces"}</div>
          </div>
          <div className="header-meta-right">
            <div className="header-rera-badge">
              {' '}Status:{' '}
              <strong>Delivered Landmark</strong>
            </div>
            <a href="/projects/shree-nath-enclave/brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" className="header-btn header-btn--outline">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nath Enclave">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card">
                <span className="hero-badge-float">Delivered Commercial Landmark</span>
                {' '}
                <img src="/projects/shree-nath-enclave/assets/images/elevation.jpg" alt="Shree Nath Enclave Commercial Elevation" className="hero-visual-img" width={787} height={656} fetchPriority="high" />
              </div>
              <div className="hero-content">
                <span className="hero-tagline">Spaces For Your Future</span>
                <h1 className="hero-title">Shree Nath Enclave</h1>
                <div className="hero-subtitle">{"Premium Commercial & Office Spaces"}</div>
                <p className="hero-description">{' '}{"Welcomes you in the new way of your commercial world! Shree Nath Enclave is a premier, contemporary office spaces complex conceived and executed by Shreeyog Builders & Developers. Located behind Archit Centre on Shrihari Kute Marg, off Mumbai Naka in Nashik, it delivers commanding corporate visibility, executive infrastructure, and lasting architectural value."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Structure</span>
                    {' '}
                    <span className="hero-spec-value">B + G + 4 Floors</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Usage</span>
                    {' '}
                    <span className="hero-spec-value">Corporate Offices</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Location</span>
                    {' '}
                    <span className="hero-spec-value">Mumbai Naka, Nashik</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nath Enclave" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Book Site Visit</span>
                  </button>
                  <a href="/projects/shree-nath-enclave/brochure.pdf" download="Shree-Nath-Enclave-Brochure.pdf" className="header-btn header-btn--outline" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Download Brochure</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="vision">
          <div className="section-container">
            <div className="legacy-grid">
              <div className="legacy-text">
                <div className="section-header">
                  <span className="section-eyebrow">Commercial Excellence</span>
                  <h2 className="section-title">
                    Built on Trust,{' '}
                    <strong>Shaped for Business</strong>
                  </h2>
                </div>
                <p>{' '}"Shreeyog", a construction company was formed with a vision destined to change the face of property development in Nashik. We have continually grown into one of the finest real estate developers across Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar, Rajiv Nagar, and Mumbai Naka.{' '}</p>
                <p>
                  {' '}Understanding customer needs is what has driven us to create specialized landmarks equipped with all the essential amenities modern businesses require. In effect, real amenities that add real value to business operations and executive lifestyles.{' '}
                  <strong>Shreenath Enclave</strong>
                  {' '}is a complete office space complex designed for growth, connectivity, and status.{' '}
                </p>
                <div className="legacy-pillars">
                  <div className="pillar-card">
                    <div className="pillar-num">01</div>
                    <div className="pillar-title">Prime Commercial Hub</div>
                    <div className="pillar-desc">Behind Archit Centre near Mumbai Naka, adjacent to leading banks, courts, and corporate offices.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">02</div>
                    <div className="pillar-title">Corporate Elevation</div>
                    <div className="pillar-desc">Sleek glass facade with architectural geometric framing that enhances corporate prestige.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">03</div>
                    <div className="pillar-title">Self-Contained Units</div>
                    <div className="pillar-desc">Every office suite includes private attached toilets, generous natural light, and optional private terraces.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">04</div>
                    <div className="pillar-title">Dual-Level Parking</div>
                    <div className="pillar-desc">Both dedicated ground-level and basement ramp parking decks for client convenience and security.</div>
                  </div>
                </div>
              </div>
              <div className="legacy-image-wrap" data-zoom-img="/projects/shree-nath-enclave/assets/images/page-3-vision.webp" data-zoom-alt="Shree Nath Enclave Commercial Vision Brochure Page">
                <img src="/projects/shree-nath-enclave/assets/images/page-3-vision.webp" alt="Shree Nath Enclave Commercial Vision" width={2880} height={1376} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Elevation & Design"}</span>
              <h2 className="section-title">
                Contemporary Glass Facade,{' '}
                <strong>Functional Symmetry</strong>
              </h2>
              <p className="section-lead">{' '}Shreenath Enclave commands an impressive corporate presence combining crisp architectural framing, full-height tinted glass exterior walls, and shaded stilt parking.{' '}</p>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/shree-nath-enclave/assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Nath Enclave">
              <img src="/projects/shree-nath-enclave/assets/images/elevation.jpg" alt="Shree Nath Enclave Building Elevation" className="architecture-img" width={787} height={656} loading="lazy" decoding="async" />
            </div>
            <div className="architecture-features">
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="arch-feat-title">Earthquake Resistant Frame</div>
                <div className="arch-feat-desc">Constructed with high-grade RCC framed engineering compliant with national seismic safety codes.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </div>
                <div className="arch-feat-title">Maximum Daylight Glazing</div>
                <div className="arch-feat-desc">Continuous glass facade minimizes artificial lighting needs during daytime, keeping working environments bright and energetic.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                </div>
                <div className="arch-feat-title">Flexible Office Floor Plates</div>
                <div className="arch-feat-desc">Modular structural grid allows flexible combination of adjacent office suites to suit varying enterprise sizes.</div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="ground-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Parking & Access"}</span>
              <h2 className="section-title">
                {"Ground & Basement"}{' '}
                <strong>Circulation Plan</strong>
              </h2>
              <p className="section-lead">{' '}Dual-level vehicular convenience with ground-level visitor bays, ramp descent to basement parking deck, security booth, and central elevator lobby.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nath-enclave/assets/images/ground-basement-plan.webp" data-zoom-alt="Shree Nath Enclave Ground and Basement Floor Plans">
                <img src="/projects/shree-nath-enclave/assets/images/ground-basement-plan.webp" alt="Ground and Basement Floor Plans" width={2880} height={1376} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Vehicular Access</div>
                  <div className="plan-detail-val">Convenient two-way ramp to basement</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Vertical Transport</div>
                  <div className="plan-detail-val">1.80m x 1.80m High-Speed Passenger Elevator</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Security & Entry"}</div>
                  <div className="plan-detail-val">Dedicated security cabin and entrance lobby</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="first-second-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Floor Architecture</span>
              <h2 className="section-title">
                {"First & Second"}{' '}
                <strong>{"Floor Plans (Offices 101–108 & 201–208)"}</strong>
              </h2>
              <p className="section-lead">{' '}Optimized commercial layouts with 8 distinct office units per floor, wide corridors, and private attach washrooms for every office suite.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nath-enclave/assets/images/first-second-floor-plan.webp" data-zoom-alt="Shree Nath Enclave First and Second Floor Plans">
                <img src="/projects/shree-nath-enclave/assets/images/first-second-floor-plan.webp" alt="First and Second Floor Layout Plans" width={2880} height={1376} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Offices Per Floor</div>
                  <div className="plan-detail-val">8 Well-Defined Commercial Suites</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Private Washrooms</div>
                  <div className="plan-detail-val">Each Office has Attach 5'0" x 7'0" Toilet</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Corridor & Lobby"}</div>
                  <div className="plan-detail-val">Spacious 5'4" to 6'0" Central Lobby</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="third-fourth-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Executive Suites</span>
              <h2 className="section-title">
                {"Third & Fourth"}{' '}
                <strong>Floor Plans with Private Terraces</strong>
              </h2>
              <p className="section-lead">{' '}Upper-level executive offices featuring open-air private terraces (up to 27'0" x 6'0") offering prestige, personal breakout spaces, and scenic city perspectives.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nath-enclave/assets/images/third-fourth-floor-plan.webp" data-zoom-alt="Shree Nath Enclave Third and Fourth Floor Plans">
                <img src="/projects/shree-nath-enclave/assets/images/third-fourth-floor-plan.webp" alt="Third and Fourth Floor Plans with Terraces" width={2880} height={1376} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Attached Terraces</div>
                  <div className="plan-detail-val">Expansive private terraces up to 27' x 6'</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Executive Ambience</div>
                  <div className="plan-detail-val">{"Ideal for corporate HQs, clinics & consultancies"}</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Panoramic Vistas</div>
                  <div className="plan-detail-val">Double-road frontage with open views</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Quality & Infrastructure"}</span>
              <h2 className="section-title">
                Commercial{' '}
                <strong>Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Engineered for durable high-traffic operation, corporate prestige, and low long-term maintenance costs.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Structure & Masonry"}</h3>
                </div>
                <ul className="specs-list">
                  <li>R.C.C. earthquake-resistant framed structure designed as per IS seismic codes.</li>
                  <li>High-durability external masonry walls with weather-proof exterior texture paint.</li>
                  <li>Smooth internal gypsum plaster finish ready for premium corporate painting.</li>
                  <li>Reinforced concrete basement retaining walls with professional waterproofing.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Flooring & Common Areas"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Premium vitrified tile flooring across all individual office floorplates.</li>
                  <li>Polished natural granite / vitrified flooring in central lobbies and staircases.</li>
                  <li>Heavy-duty anti-skid ceramic tile flooring for washrooms and open terraces.</li>
                  <li>Stainless steel / designer MS railings along the central staircase.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                      <line x1="15" y1="3" x2="15" y2="21" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="3" y1="15" x2="21" y2="15" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Glass Facade & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Modern architectural structural glazing and powder-coated aluminum window sections.</li>
                  <li>Tinted acoustic-performance float glass for thermal insulation and glare reduction.</li>
                  <li>Polished granite window sills around all internal and external window frames.</li>
                  <li>Heavy-duty decorative main entry door for each individual office suite.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Electrical & Telecom"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Concealed copper wiring with branded modular switches and circuit breakers (MCBs).</li>
                  <li>{"Three-phase electrical power provision to support heavy office IT & server equipment."}</li>
                  <li>Dedicated conduit provisions for high-speed fiber broadband and intercoms.</li>
                  <li>Air conditioner (split AC) electrical and drainage sleeve provisions in every office.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Plumbing & Sanitary"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Concealed CPVC/UPVC corrosion-proof internal plumbing pipelines.</li>
                  <li>Branded chrome-plated (CP) fittings and quality white vitreous sanitaryware.</li>
                  <li>Full-height designer ceramic tile dado on all private washroom walls.</li>
                  <li>Underground water tank and overhead storage tanks with automated water transfer pumps.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Vertical Lift & Security"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Automatic high-speed passenger elevator (1.80m x 1.80m) serving all floors.</li>
                  <li>Battery descent backup system ensuring elevator passengers never get trapped.</li>
                  <li>Dedicated on-site security cabin at the entrance for controlled visitor logs.</li>
                  <li>Concreted and paved driveways for smooth vehicular entry and exit.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Strategic Neighborhood</span>
              <h2 className="section-title">
                Behind Archit Centre,{' '}
                <strong>Mumbai Naka, Nashik</strong>
              </h2>
              <p className="section-lead">{' '}Positioned in Nashik's prime corporate belt on Shrihari Kute Marg, linking Mumbai-Agra Highway (NH-3), Trimbak Road, and Old Agra Road for seamless commercial accessibility.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/shree-nath-enclave/assets/images/location-map.webp" data-zoom-alt="Shree Nath Enclave Location Plan">
                <img src="/projects/shree-nath-enclave/assets/images/location-map.webp" alt="Shree Nath Enclave Location Plan Mumbai Naka Nashik" width={2880} height={1376} loading="lazy" decoding="async" />
              </div>
              <div className="landmarks-card">
                <h3 className="landmarks-title">Key Commercial Proximities</h3>
                <div className="landmarks-list">
                  <div className="landmark-item">
                    <span className="landmark-name">{"Mumbai Naka Junction & Trimbak Road"}</span>
                    {' '}
                    <span className="landmark-time">1 Min</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Pinnacle Mall & City Center"}</span>
                    {' '}
                    <span className="landmark-time">3 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Income Tax Office & L.I.C. Divisional Office"}</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mahamarg Central Bus Stand</span>
                    {' '}
                    <span className="landmark-time">3 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai-Agra National Highway (NH-3)</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Central Bus Station (C.B.S.)</span>
                    {' '}
                    <span className="landmark-time">5 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Nashik Road Railway Station</span>
                    {' '}
                    <span className="landmark-time">15 Mins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="team">
          <div className="section-container">
            <div className="compliance-banner">
              <div className="compliance-grid">
                <div>
                  <span className="section-eyebrow" style={{ color: "var(--nk-saffron)" }}>Delivered Landmark</span>
                  <h2 className="compliance-title">{"Shreeyog Builders & Developers"}</h2>
                  <p className="compliance-text">{' '}Shree Nath Enclave is a successfully completed commercial milestone by Shreeyog Builders. Fully compliant with all municipal approvals, structural safety certificates, and legal clearances.{' '}</p>
                </div>
                <div className="rera-box">
                  <div className="rera-box-label">Corporate Office</div>
                  <div className="rera-box-num" style={{ fontSize: "1.15rem", fontFamily: "var(--sans)", fontWeight: "500", lineHeight: "1.4" }}>
                    {' '}204, Padma Vishwa Centre,
                    <br />
                    Old Pandit Colony, Nashik - 422005{' '}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "rgba(255, 255, 255, 0.7)", marginTop: "0.6rem" }}>{' '}Ph: 0253 2310351 | 94222 49751{' '}</div>
                </div>
              </div>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-role">Architect</div>
                <div className="team-name">Ar. Umesh Bagul</div>
                <div className="team-contact">Phone: 0253 - 2579667</div>
              </div>
              <div className="team-card">
                <div className="team-role">R.C.C. Designer</div>
                <div className="team-name">Prasanna Bhore</div>
                <div className="team-contact">Phone: 0253 - 2313180</div>
              </div>
              <div className="team-card">
                <div className="team-role">Legal Advisor</div>
                <div className="team-name">Adv. Subodh M. Shah</div>
                <div className="team-contact">Phone: 0253 - 2312638</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="modal-overlay" id="enquiryModal">
        <div className="modal-box">
          <button type="button" className="modal-close-btn" id="modalClose" aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="modal-header">
            <h3 className="modal-title">Enquire About Shree Nath Enclave</h3>
            <p className="modal-subtitle">Connect directly with Shreeyog Builders' commercial sales team</p>
          </div>
          <div className="modal-tabs">
            <button type="button" className="modal-tab-btn active" id="tabEnquiry">Direct Enquiry</button>
            <button type="button" className="modal-tab-btn" id="tabVisit">Book Site Visit</button>
          </div>
          <form className="modal-form" id="modalForm">
            <input type="hidden" id="enquiryTypeInput" defaultValue="General Enquiry" />
            <div className="form-group">
              <label htmlFor="leadName">Full Name *</label>
              <input type="text" id="leadName" required placeholder="Enter your full name" />
            </div>
            <div className="form-group">
              <label htmlFor="leadPhone">Phone Number *</label>
              <input type="tel" id="leadPhone" required placeholder="+91 98765 43210" pattern={"[0-9+\\s-]{10,15}"} />
            </div>
            <div className="form-group">
              <label htmlFor="leadEmail">Email Address</label>
              <input type="email" id="leadEmail" placeholder="yourname@domain.com" />
            </div>
            <div className="form-group" id="dateFieldGroup" style={{ display: "none" }}>
              <label htmlFor="visitDate">{"Preferred Visit Date & Time"}</label>
              <input type="datetime-local" id="visitDate" />
            </div>
            <div className="form-group">
              <label htmlFor="leadMessage">Message / Specific Requirements</label>
              <textarea id="leadMessage" rows="3" placeholder="Tell us about your requirement (e.g. Office Area, Floor, Business Type)..."></textarea>
            </div>
            <button type="submit" className="form-submit-btn">Submit Request</button>
          </form>
          <div className="modal-success-state" id="modalSuccess">
            <div className="modal-success-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--nk-charcoal)", marginBottom: "0.5rem" }}>Thank You for Reaching Out</h4>
            <p style={{ fontSize: "0.9rem", color: "var(--nk-muted)" }}>Your enquiry has been received. Our commercial advisory team will contact you shortly.</p>
          </div>
        </div>
      </div>
      <div className="lightbox-modal" id="lightboxModal">
        <button type="button" className="lightbox-close-btn" id="lightboxClose" aria-label="Close zoomed view">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <img src="" alt="" className="lightbox-img" id="lightboxImg" />
      </div>
    </div>
  );
}

export default function ShreeNathEnclave() {
  const ready = usePageSetup({
    title: "Shree Nath Enclave — Premium Commercial & Office Spaces | Shreeyog Builders",
    description: "Explore Shree Nath Enclave by Shreeyog Builders — Premium Commercial & Office Spaces at Shrihari Kute Marg, Behind Archit Centre, Mumbai Naka, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & Elevation.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNathEnclaveContent /> : null;
}

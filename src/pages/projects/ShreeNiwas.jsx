import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-niwas.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNiwasContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Niwas — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/niwas-brochure/assets/logo.webp" alt={"Shree Niwas 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={831} height={383} />
          </a>
          <div className="sidebar-location">Indira Nagar, Nashik</div>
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
              <a href="#legacy" className="sidebar-nav__link">
                <span className="sidebar-nav__num">02</span>
                {' '}
                <span className="sidebar-nav__text">Classic Living</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#architecture" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Architecture</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#ground-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Ground Floor Plan</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#typical-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Typical Floor Plan</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#amenities" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">{"Campus Amenities & Specs"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">{"Location & Connectivity"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">Regulatory Compliance</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-btn-return">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" />
            </svg>
            {' '}
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return" title="Return to Projects Catalog">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>All Projects</span>
          </Link>
          <div className="sidebar-actions">
            <a href="/projects/niwas-brochure/brochure.pdf" download="Shree-Niwas-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niwas">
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
          <div className="mobile-header-brand">Shree Niwas</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/niwas-brochure/brochure.pdf" download="Shree-Niwas-Brochure.pdf" className="mobile-header-btn" title="Download Brochure">
              <span>PDF</span>
            </a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niwas">
              <span>Visit</span>
            </button>
          </div>
        </header>
        <header className="brochure-header" id="brochureHeader">
          <div className="header-meta-left">
            <ProjectTopLinks />
            <Link to="/projects" className="header-back-link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            <div className="header-project-title">{"Shree Niwas — 2 & 3 BHK Luxurious Flats"}</div>
          </div>
          <div className="header-meta-right">
            <div className="header-rera-badge">
              {' '}MahaRERA:{' '}
              <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">P51600022902</a>
            </div>
            <a href="/projects/niwas-brochure/brochure.pdf" download="Shree-Niwas-Brochure.pdf" className="header-btn header-btn--outline">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niwas">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card">
                <span className="hero-badge-float">Delivered Landmark</span>
                {' '}
                <img src="/projects/niwas-brochure/assets/images/elevation.jpg" alt="Shree Niwas Architectural Elevation" className="hero-visual-img" width={1057} height={920} fetchPriority="high" />
              </div>
              <div className="hero-content">
                <span className="hero-tagline">A Classic Style of Life</span>
                <h1 className="hero-title">Shree Niwas</h1>
                <div className="hero-subtitle">{"2 & 3 BHK Luxurious Residences"}</div>
                <p className="hero-description">{' '}Welcome to Shree Niwas, where timeless residential architecture meets contemporary community amenities. Situated near Guru Govind Sing College and opposite LIC Colony in Indira Nagar, Shree Niwas provides an ideal blend of peaceful neighborhood ambiance and fast city connectivity.{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Configuration</span>
                    {' '}
                    <span className="hero-spec-value">{"2 & 3 BHK"}</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Campus</span>
                    {' '}
                    <span className="hero-spec-value">G + 4 Residential</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Location</span>
                    {' '}
                    <span className="hero-spec-value">Indira Nagar</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niwas" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Book Site Visit</span>
                  </button>
                  <a href="/projects/niwas-brochure/brochure.pdf" download="Shree-Niwas-Brochure.pdf" className="header-btn header-btn--outline" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
        <section className="brochure-section" id="legacy">
          <div className="section-container">
            <div className="legacy-grid">
              <div className="legacy-text">
                <div className="section-header">
                  <span className="section-eyebrow">Lifestyle Concept</span>
                  <h2 className="section-title">
                    Designed for Generations,{' '}
                    <strong>Crafted for Life</strong>
                  </h2>
                </div>
                <p>{' '}{"Shreeyog Builders & Developers conceptualized Shree Niwas around the idea that home should be a sanctuary of health, community, and tranquility. Every residence is positioned to optimize privacy while offering family-friendly campus features right within the gates."}{' '}</p>
                <p>{' '}From the dedicated outdoor green gym and senior citizens' sit-out enclave to the vibrant children's play area, Shree Niwas nurtures healthy family living for every generation.{' '}</p>
                <div className="legacy-pillars">
                  <div className="pillar-card">
                    <div className="pillar-num">01</div>
                    <div className="pillar-title">Outdoor Green Gym</div>
                    <div className="pillar-desc">Open-air fitness stations promoting active and energized morning routines.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">02</div>
                    <div className="pillar-title">Senior Citizen Enclave</div>
                    <div className="pillar-desc">Quiet, shaded outdoor seating pavilions tailored for peaceful gatherings.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">03</div>
                    <div className="pillar-title">Children's Play Park</div>
                    <div className="pillar-desc">Safe, cushioned recreational zone for young ones to play and thrive.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">04</div>
                    <div className="pillar-title">{"Green & Solar Living"}</div>
                    <div className="pillar-desc">Integrated solar water heating, energy-efficient fixtures, and rainwater harvesting.</div>
                  </div>
                </div>
              </div>
              <div className="legacy-image-wrap" data-zoom-img="/projects/niwas-brochure/assets/images/page2_full.webp" data-zoom-alt="Shree Niwas Architecture Showcase">
                <img src="/projects/niwas-brochure/assets/images/elevation.jpg" alt="Shree Niwas Building Elevation" width={1057} height={920} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Elevation & Design"}</span>
              <h2 className="section-title">
                Refined Proportions,{' '}
                <strong>Enduring Quality</strong>
              </h2>
              <p className="section-lead">{' '}A striking multi-story elevation featuring modern horizontal louvers, recessed balconies, and high-performance weather-resistant exterior finishes.{' '}</p>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/niwas-brochure/assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Niwas">
              <img src="/projects/niwas-brochure/assets/images/elevation.jpg" alt="Shree Niwas Building Elevation" className="architecture-img" width={1057} height={920} loading="lazy" decoding="async" />
            </div>
            <div className="architecture-features">
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="arch-feat-title">Seismic-Proof RCC Structure</div>
                <div className="arch-feat-desc">Engineered to IS code specifications ensuring complete safety, structural stability, and longevity.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </div>
                <div className="arch-feat-title">Cross-Ventilated Design</div>
                <div className="arch-feat-desc">Spacious corner orientations and dual-window designs allowing refreshing breeze throughout the year.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                </div>
                <div className="arch-feat-title">Privacy Focused Living</div>
                <div className="arch-feat-desc">Intelligently planned entryways and layouts preventing visual intrusion between neighboring units.</div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="ground-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Layout</span>
              <h2 className="section-title">
                Ground Floor{' '}
                <strong>{"Campus & Parking Plan"}</strong>
              </h2>
              <p className="section-lead">{' '}Includes landscaped gardens, dedicated children's play area, senior citizen sit-out, outdoor green gym, covered parking, and an elegant arrival lobby.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/niwas-brochure/assets/images/ground-floor-plan.webp" data-zoom-alt="Shree Niwas Ground Floor Campus Plan">
                <img src="/projects/niwas-brochure/assets/images/ground-floor-plan.webp" alt="Ground Floor Parking and Campus Layout" width={2880} height={1503} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-label">Recreation Zone</div>
                  <div className="plan-detail-val">{"Children's Play & Senior Sit-Out"}</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Fitness Area</div>
                  <div className="plan-detail-val">Green Outdoor Health Gym</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Circulation</div>
                  <div className="plan-detail-val">{"Automatic Lift & Paved Parking"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="typical-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Floor Architecture</span>
              <h2 className="section-title">
                1st to 4th{' '}
                <strong>Typical Floor Plan</strong>
              </h2>
              <p className="section-lead">{' '}Thoughtful 2 and 3 BHK unit planning designed for superior acoustic privacy, generous living rooms, extended sun balconies, and well-lit modular kitchens.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/niwas-brochure/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Niwas Typical Floor Plan">
                <img src="/projects/niwas-brochure/assets/images/typical-floor-plan.webp" alt="Typical Floor Plan (1st to 4th Floor)" width={2880} height={1503} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-label">Configuration</div>
                  <div className="plan-detail-val">{"2 & 3 BHK Luxurious Residences"}</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Terraces</div>
                  <div className="plan-detail-val">Attached Balconies with Railings</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Ventilation</div>
                  <div className="plan-detail-val">3-Sided Natural Cross Ventilation</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Amenities & Craftsmanship"}</span>
              <h2 className="section-title">
                {"Campus Features &"}{' '}
                <strong>Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Curated materials, trusted fittings, and lifestyle amenities engineered for enduring everyday comfort.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">Campus Lifestyle Amenities</h3>
                </div>
                <ul className="specs-list">
                  <li>Children's play area with safe outdoor recreational equipment.</li>
                  <li>Dedicated senior citizens' sit-out enclave with pergola shading.</li>
                  <li>Open-air green gym stations for healthy fitness routines.</li>
                  <li>Grand entrance gate with security cabin and CCTV surveillance.</li>
                  <li>Automatic passenger lift with battery backup emergency landing.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Structure & Walls"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Earthquake-resistant R.C.C. framed structure engineered to IS seismic norms.</li>
                  <li>6" external brickwork with double-coat sand-faced plaster.</li>
                  <li>Internal smooth gypsum/neeru finish plaster with acrylic washable paint.</li>
                  <li>Waterproof treatment on all terraces and toilet slabs.</li>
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
                  <h3 className="specs-card-title">{"Flooring & Kitchen"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Premium 32" x 32" vitrified tiles in all rooms.</li>
                  <li>Anti-skid designer tiles in bathrooms and attached terraces.</li>
                  <li>Polished black granite kitchen counter with stainless steel sink.</li>
                  <li>Glazed tiles dado up to lintel level in kitchen and bathrooms.</li>
                  <li>Provisions for water purifier, exhaust fan, and washing machine.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Electrical & Plumbing"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Concealed copper wiring with modular switches (Anchor / Legrand).</li>
                  <li>Adequate light, fan, TV, telephone, and inverter points.</li>
                  <li>AC points provided in bedrooms.</li>
                  <li>Concealed CPVC/UPVC plumbing with branded Jaguar / equivalent CP fittings.</li>
                  <li>{"Designer branded sanitaryware with hot & cold water mixer."}</li>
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
                  <h3 className="specs-card-title">{"Doors & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Decorative main door with attractive laminate, night latch, and quality handles.</li>
                  <li>Waterproof flush doors for toilets with cylindrical locks.</li>
                  <li>Powder coated aluminum sliding windows with mosquito mesh.</li>
                  <li>Granite stone window sills on all four sides with safety grills.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Eco & Safety Systems"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Solar water heating system with hot water point to bathroom.</li>
                  <li>Rainwater harvesting recharge pits for sustainable conservation.</li>
                  <li>Video door phone installed in every flat for verified visitor access.</li>
                  <li>Firefighting protection system as per fire safety norms.</li>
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
                Indira Nagar,{' '}
                <strong>Nashik</strong>
              </h2>
              <p className="section-lead">{' '}Positioned opposite LIC Colony and near Guru Govind Sing College, Shree Niwas enjoys superior tranquility alongside effortless proximity to city arteries.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/niwas-brochure/assets/images/location-map.jpg" data-zoom-alt="Shree Niwas Location Map">
                <img src="/projects/niwas-brochure/assets/images/location-map.jpg" alt="Shree Niwas Location Map Indira Nagar Nashik" width={2880} height={1503} loading="lazy" decoding="async" />
              </div>
              <div className="landmarks-card">
                <h3 className="landmarks-title">Key Connectivity Distances</h3>
                <div className="landmarks-list">
                  <div className="landmark-item">
                    <span className="landmark-name">Guru Govind Singh College</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Opp. LIC Colony & Jogging Track"}</span>
                    {' '}
                    <span className="landmark-time">1 Min</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai-Agra Highway (NH-3)</span>
                    {' '}
                    <span className="landmark-time">3 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Pathardi Phata & IT Hub"}</span>
                    {' '}
                    <span className="landmark-time">5 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"City Centre Mall & Law College"}</span>
                    {' '}
                    <span className="landmark-time">8 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai Naka Central Junction</span>
                    {' '}
                    <span className="landmark-time">8 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Nashik Road Railway Station</span>
                    {' '}
                    <span className="landmark-time">18 Mins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="credentials">
          <div className="section-container">
            <div className="compliance-banner">
              <div className="compliance-grid">
                <div>
                  <span className="section-eyebrow" style={{ color: "var(--nk-gold)" }}>Official Verification</span>
                  <h2 className="compliance-title">MahaRERA Registered Landmark</h2>
                  <p className="compliance-text">{' '}Shree Niwas is registered under the Maharashtra Real Estate Regulatory Authority. All project approvals, building sanctions, layout plans, and legal clearances are verified and compliant with statutory norms.{' '}</p>
                </div>
                <div className="rera-box">
                  <div className="rera-box-label">MahaRERA Registration No.</div>
                  <div className="rera-box-num">P51600022902</div>
                  <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="rera-box-link">
                    <span>Verify on Official Portal</span>
                    {' '}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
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
                <div className="team-name">Er. Bhavesh Patel</div>
                <div className="team-contact">Phone: 0253 - 2311756</div>
              </div>
              <div className="team-card">
                <div className="team-role">Legal Advisor</div>
                <div className="team-name">Adv. Subodh Shah</div>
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
            <h3 className="modal-title">Experience Shree Niwas</h3>
            <p className="modal-subtitle">Connect directly with the Shreeyog Builders team</p>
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
              <textarea id="leadMessage" rows="3" placeholder="Tell us about your requirement (e.g. 2 BHK, 3 BHK)..."></textarea>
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
            <p style={{ fontSize: "0.9rem", color: "var(--nk-muted)" }}>Your request has been received. Our sales representative will get in touch with you shortly.</p>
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

export default function ShreeNiwas() {
  const ready = usePageSetup({
    title: "Shree Niwas — 2 & 3 BHK Luxurious Flats | Shreeyog Builders",
    description: "Explore Shree Niwas by Shreeyog Builders — 2 & 3 BHK Luxurious Residences in Indira Nagar, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & MahaRERA P51600022902.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNiwasContent /> : null;
}

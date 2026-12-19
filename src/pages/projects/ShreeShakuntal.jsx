import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-shakuntal.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-shakuntal.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeShakuntalContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-shakuntal/assets/logo-light.webp" alt="Shree Shakuntal Logo" className="sidebar-logo-img" width={985} height={655} />
          </div>
          <div className="sidebar-location-sub">Near Saraf Lawn, Indira Nagar, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Land Developers"}</div>
          <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close navigation menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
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
                <span className="sidebar-nav__text">{"Legacy & Vision"}</span>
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
              <a href="#parking-plan" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Stilt Parking Plan</span>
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
                <span className="sidebar-nav__text">Amenities</span>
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
                <span className="sidebar-nav__text">{"Location & Connectivity"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#gallery" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">Brochure Gallery</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#enquiry" className="sidebar-nav__link">
                <span className="sidebar-nav__num">10</span>
                {' '}
                <span className="sidebar-nav__text">{"Project Enquiries & Bookings"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <Link to="/" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" />
            </svg>
            {' '}
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>All Projects</span>
          </Link>
          {' '}
          <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Shakuntal">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {' '}
            <span>Enquire Now</span>
          </button>
        </div>
      </aside>
      <main className="brochure-main-area">
        <header className="brochure-mobile-header">
          <button type="button" className="mobile-menu-btn" id="sidebarToggle" aria-label="Open navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="mobile-header-brand">Shree Shakuntal</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Shakuntal">Enquire</button>
          </div>
        </header>
        <header className="brochure-header" id="brochureHeader">
          <div className="header-meta-left">
            <ProjectTopLinks />
            <Link to="/projects" className="header-back-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            {' '}
            <span className="header-project-title">{"Shree Shakuntal — 1 & 2 BHK Premium Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Completed Residential Landmark</span>
            {' '}
            <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Shakuntal">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-shakuntal/assets/images/elevation.webp" data-zoom-alt="Shree Shakuntal Architectural Perspective">
                <img src="/projects/shree-shakuntal/assets/images/elevation.webp" alt="Shree Shakuntal 3D Elevation Perspective" className="hero-visual-img" width={868} height={647} fetchPriority="high" />
                <div className="hero-badge-float">Delivered Residence</div>
                <div className="plan-zoom-hint" style={{ position: "absolute", bottom: "1rem", right: "1rem", background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)", color: "#FFF", padding: "0.35rem 0.8rem", borderRadius: "20px", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", pointerEvents: "none" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge</span>
                </div>
              </div>
              <div className="hero-content">
                <span className="section-eyebrow">A Blissful Lifestyle Awaits You Here</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Shakuntal</strong>
                </h1>
                <p className="hero-tagline">{"1 & 2 BHK Premium Flats at Indira Nagar, Near Saraf Lawn, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Welcome to Shree Shakuntal, a prestigious completed residential address crafted by Shreeyog Builders & Land Developers. Set in the cool, tranquil atmosphere of Indira Nagar just 3 km from the Mumbai-Agra Highway (NH3), Shree Shakuntal is thoughtfully engineered with modern amenities, vastu-compliant floor designs, dedicated stilt parking, and seamless connectivity to daily necessities."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"1 & 2 BHK Flats"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Near Saraf Lawn</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Connectivity</span>
                    {' '}
                    <strong className="spec-value">3 km to NH3 Highway</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Status</span>
                    {' '}
                    <strong className="spec-value">Delivered Landmark</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Shakuntal" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {' '}
                    <span>Schedule Site Visit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Developer Heritage</span>
              <h2 className="section-title">
                Built on Trust,{' '}
                <strong>Shaped by Experience</strong>
              </h2>
              <p className="section-lead">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 21 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik.”"}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-headline">{"Quality Construction & Reliability"}</h3>
                <p className="legacy-text">{' '}The Shreeyog constant in meticulous planning, superior design, amenities, excellence in quality and timely completion have made them synonymous with quality construction and reliability across Nashik.{' '}</p>
                <p className="legacy-text">{' '}Shree Shakuntal is located in the cool atmosphere of Nashik, just 3 kms away from the Mumbai-Agra Highway. In the immediate vicinity are hospitals, markets, schools, colleges, temples, and other important necessities reachable in just few minutes.{' '}</p>
                <p className="legacy-text">{' '}Just think your basic daily needs, it is within your reach. This is one of the self-contained and complete places to live in. The project is well-planned with modern luxurious amenities to suit your gracious lifestyle. Enjoy the elegance of vastu, luxury, and neighbourhood.{' '}</p>
                <div className="legacy-pillars">
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">21+</div>
                    <div className="pillar-label">{"Years of Developer Heritage & Excellence"}</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">100%</div>
                    <div className="pillar-label">Vastu-Compliant Space Planning</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">3 km</div>
                    <div className="pillar-label">Direct Distance to Mumbai-Agra Highway</div>
                  </div>
                </div>
              </div>
              <div className="legacy-quote-card">
                <div className="quote-mark">“</div>
                <p className="quote-body">{' '}This is one of the self contained and complete place to live in. The project is well planned with modern luxurious amenities to suit your gracious lifestyle. So enjoy the elegance of vastu, luxury and neighbourhood.{' '}</p>
                <div className="quote-author">
                  <strong>{"Shreeyog Builders & Land Developers"}</strong>
                  {' '}
                  <span>KALE B. M. • Credai Nashik Member</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Design • Structure</span>
              <h2 className="section-title">
                {"Architectural Elegance &"}{' '}
                <strong>Structural Integrity</strong>
              </h2>
              <p className="section-lead">{' '}Ground-level covered stilt parking topped with 4 residential storeys, presenting a striking contemporary facade with expansive private sit-out balconies, earthquake-resistant RCC frame, and maximum natural light.{' '}</p>
            </div>
            <div className="architecture-features">
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M5 21V7l8-4v18M13 3l6 3v15M9 9h1M9 13h1M9 17h1M17 9h1M17 13h1M17 17h1" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">Earthquake Resistant RCC</h3>
                <p className="arch-feature-desc">Robust seismic-engineered reinforced cement concrete frame structure designed for enduring strength and lasting safety.</p>
              </div>
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">{"Vastu & Natural Cross-Ventilation"}</h3>
                <p className="arch-feature-desc">Thoughtfully planned layouts ensuring abundant natural sunlight, refreshing cross-ventilation, and positive spatial balance in every home.</p>
              </div>
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">{"Gated Privacy & Stilt Parking"}</h3>
                <p className="arch-feature-desc">Complete perimeter compound wall, stylish entrance gate, wide 7.50-meter road frontage, and dedicated covered car parking for each flat.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Stilt Layout</span>
              <h2 className="section-title">
                Thoughtfully Planned{' '}
                <strong>Stilt Parking Layout</strong>
              </h2>
              <p className="section-lead">{' '}{"Demarcated covered car parking spaces allocated for every apartment flat, with clear vehicular turning radius, a 4'0\" wide pedestrian pathway, 7.50-meter wide road access, and direct elevator & staircase core access."}{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">Parking Floor Plan</h3>
                <p className="plan-card-sub">Numbered, demarcated car bays • 7.50 M Wide Road Frontage • High-Speed Lift Core</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-shakuntal/assets/images/parking-plan.webp" data-zoom-alt="Shree Shakuntal Stilt Parking Floor Plan">
                <img src="/projects/shree-shakuntal/assets/images/parking-plan.webp" alt="Shree Shakuntal Stilt Parking Floor Plan" className="plan-showcase-img" width={1520} height={1190} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Architectural Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-card">
                  <span className="detail-label">Designated Parking</span>
                  {' '}
                  <strong className="detail-value">Demarcated Car Bay per Flat</strong>
                  {' '}
                  <span className="detail-note">{"Numbered bays (1 to 12) with smooth entry & exit driveway"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Road Frontage</span>
                  {' '}
                  <strong className="detail-value">7.50 M. Wide Road</strong>
                  {' '}
                  <span className="detail-note">Wide frontage ensuring effortless vehicular maneuvering</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Vertical Transit</span>
                  {' '}
                  <strong className="detail-value">Dedicated 5'0" x 4'0" Lift</strong>
                  {' '}
                  <span className="detail-note">Smooth elevator and open staircase from ground stilt level</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Circulation</span>
                  {' '}
                  <strong className="detail-value">4'0" Wide Internal Pathway</strong>
                  {' '}
                  <span className="detail-note">Safe pedestrian corridors and decorative planters</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="typical-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Residential Floor Layouts</span>
              <h2 className="section-title">
                {"Optimised Space & Vastu"}{' '}
                <strong>Typical Floor Plan</strong>
              </h2>
              <p className="section-lead">{' '}{"Spacious 1 & 2 BHK configurations with expansive living rooms, granite platform kitchens, elegant sit-out balconies, and functional bedroom suites designed for modern family comfort."}{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Typical 1st to 4th Floors</div>
                <h3 className="plan-card-title">{"Typical Floor Plan (1 & 2 BHK Residences)"}</h3>
                <p className="plan-card-sub">Flats 1, 4, 7, 10 • Flats 2, 5, 8, 11 • Flats 3, 6, 9, 12 • Central Elevator Core</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-shakuntal/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Shakuntal Typical Floor Plan">
                <img src="/projects/shree-shakuntal/assets/images/typical-floor-plan.webp" alt="Shree Shakuntal Typical Floor Plan" className="plan-showcase-img" width={1640} height={1190} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Architectural Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 1, 4, 7, 10 (2 BHK)</span>
                  {' '}
                  <strong className="detail-value">Living 16'0" x 10'0"</strong>
                  {' '}
                  <span className="detail-note">Kitchen 8'3"x12'4" • Bed 11'0"x10'0" • Bed 10'4"x11'0" • Sit-out 8'8"x5'0" • Dual Toilets</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 2, 5, 8, 11 (1 BHK)</span>
                  {' '}
                  <strong className="detail-value">Living 10'0" x 15'0"</strong>
                  {' '}
                  <span className="detail-note">Kitchen 8'3"x12'0" • Bed 10'0"x11'4" • Sit-out 10'2"x5'0" • Bath 4'0"x6'0" • WC 4'0"x3'4"</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 3, 6, 9, 12 (Wings)</span>
                  {' '}
                  <strong className="detail-value">Private Entrance Lobby</strong>
                  {' '}
                  <span className="detail-note">{"Lobby 4'9\"x4'0\" • Spacious Living & Dining • Private Balconies • Natural Ventilation"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Common Core</span>
                  {' '}
                  <strong className="detail-value">5'0" x 4'0" Passenger Lift</strong>
                  {' '}
                  <span className="detail-note">Direct floor-level elevator access with airy staircase circulation</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Comfort • Convenience</span>
              <h2 className="section-title">
                Thoughtfully Planned{' '}
                <strong>Project Amenities</strong>
              </h2>
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Shakuntal to provide a complete, comfortable, and self-contained living experience.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Dedicated Stilt Parking</h3>
                  <p className="amenity-desc">Covered, demarcated parking space allocated to each apartment flat on the ground stilt floor level.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="2" width="18" height="20" rx="2" />
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <polyline points="7 10 9 8 11 10" />
                    <polyline points="13 14 15 16 17 14" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Branded Passenger Lift</h3>
                  <p className="amenity-desc">Dedicated 5'0" x 4'0" passenger elevator serving ground stilt level to all upper residential floors.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">24-Hour Dual Water Supply</h3>
                  <p className="amenity-desc">Reliable 24 hours water supply supported by municipal water connection and on-site borewell storage.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">L-Shaped Granite Platform</h3>
                  <p className="amenity-desc">Granite L-shape kitchen platform (G20) with stainless steel sink and full-height designer glazed ceramic tile dado.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 12h18M12 3v18" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">3-Track Aluminium Windows</h3>
                  <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and durable marble frames.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Laminated Security Entrance</h3>
                  <p className="amenity-desc">Laminated main entrance door equipped with premium brass fittings, night latch, and robust security locking.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="3" />
                    <path d="M2 12h20M12 2v20" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Johnson Vitrified Flooring</h3>
                  <p className="amenity-desc">Good quality 2' x 2' vitrified (Johnson) tiles across all living, dining, kitchen, and bedroom spaces.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Full Height Glazed Tiles</h3>
                  <p className="amenity-desc">{"Full-height glazed designer ceramic tiles in bathroom & toilet with PVC doors and solid marble frames."}</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">{"Concealed Plumbing & Mixer"}</h3>
                  <p className="amenity-desc">Concealed plumbing throughout with branded sanitary fittings, brass bib cocks, and hot/cold wall mixer units.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Concealed Electrification</h3>
                  <p className="amenity-desc">Concealed copper electrification throughout the entire flat with telephone and cable TV points in the living room.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="specifications">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Materials • Craftsmanship</span>
              <h2 className="section-title">
                Authentic Project{' '}
                <strong>Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Built strictly in accordance with approved architectural specifications and certified structural standards, ensuring enduring durability and peace of mind.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <h3 className="specs-card-title">{"R.C.C. & Masonry"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>R.C.C. Structure:</strong>
                    {' '}Earthquake Resistance R.C.C. Frame Structure engineered to withstand seismic forces.
                  </li>
                  <li>
                    <strong>Brick Work:</strong>
                    {' '}External walls 6" thick and Internal walls 4.5" thick quality brick masonry.
                  </li>
                  <li>
                    <strong>Plaster:</strong>
                    {' '}Double coat external sand-faced plaster and Neeru finish internal plaster.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Painting & Flooring"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>External Paint:</strong>
                    {' '}Double coat external plaster finished with durable semi-acrylic paint.
                  </li>
                  <li>
                    <strong>Internal Paint:</strong>
                    {' '}Neeru finish internal plaster with premium ASIAN Oil Bound Distemper paint.
                  </li>
                  <li>
                    <strong>Flooring:</strong>
                    {' '}Good quality 2' x 2' Vitrified (Johnson) tile flooring across entire flat.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Kitchen & Windows"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Kitchen Platform:</strong>
                    {' '}{"Granite L-shape platform (G20) with stainless steel sink & full glazed tile dado."}
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}{"3-track powder coated aluminium sliding windows with mosquito net, M.S. safety grills & marble frame."}
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Doors, Plumbing & Electrical"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Main Door:</strong>
                    {' '}Laminated main door equipped with brass fittings and night latch.
                  </li>
                  <li>
                    <strong>Internal Doors:</strong>
                    {' '}Waterproof flush doors for rooms; PVC doors with marble frames for toilets.
                  </li>
                  <li>
                    <strong>{"Bath & Toilet:"}</strong>
                    {' '}Full height glazed tiles, concealed plumbing, and quality fittings with wall mixer.
                  </li>
                  <li>
                    <strong>Electrification:</strong>
                    {' '}{"Concealed wiring throughout with telephone & cable TV points in living room."}
                  </li>
                  <li>
                    <strong>{"Water & Parking:"}</strong>
                    {' '}{"24-hour municipal/boring water supply & designated parking space for each flat."}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Neighborhood • Connectivity</span>
              <h2 className="section-title">
                Prime Indira Nagar{' '}
                <strong>Location Map</strong>
              </h2>
              <p className="section-lead">{' '}Located near Saraf Lawn in peaceful Indira Nagar, just 3 km from the Mumbai-Agra Highway (NH3), surrounded by wide development roads and key conveniences.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-shakuntal/assets/images/location-map.webp" data-zoom-alt="Shree Shakuntal Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-shakuntal/assets/images/location-map.webp" alt="Shree Shakuntal Location Plan Map" className="location-map-img" width={1600} height={1190} loading="lazy" decoding="async" />
                  <div className="plan-zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge Location Map</span>
                  </div>
                </div>
              </div>
              <div className="location-landmarks-card">
                <div className="landmarks-card-header">
                  <span className="landmarks-eyebrow">Strategic Access</span>
                  <h3 className="location-subhead">Key Vicinity Landmarks</h3>
                </div>
                <ul className="location-points-list">
                  <li>
                    <div className="loc-bullet">Site</div>
                    <div className="loc-info">
                      <strong>Near Saraf Lawn, Indira Nagar</strong>
                      {' '}
                      <span>Quiet, established residential neighbourhood with peaceful surroundings.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">3.0 km</div>
                    <div className="loc-info">
                      <strong>Mumbai-Agra Highway (NH3)</strong>
                      {' '}
                      <span>Direct arterial connection to Mumbai and Agra via Lekha Nagar Chowk.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">500 m</div>
                    <div className="loc-info">
                      <strong>{"Indira Nagar-Pathardi Road & Pethe Nagar Rd"}</strong>
                      {' '}
                      <span>Main connecting roads with commercial hubs and daily shopping.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">1.0 km</div>
                    <div className="loc-info">
                      <strong>{"Guru Govindsingh School & Polytechnic"}</strong>
                      {' '}
                      <span>Renowned educational institution within walking distance.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">1.5 km</div>
                    <div className="loc-info">
                      <strong>{"Cambridge School & Symbiosis Campus"}</strong>
                      {' '}
                      <span>Premier schools, colleges, and IT Park jogging track nearby.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">5 min</div>
                    <div className="loc-info">
                      <strong>{"Temples, Hospitals & Markets"}</strong>
                      {' '}
                      <span>{"Sai Mandir, Shani Mandir, Gajanan Maharaj Temple & medical clinics."}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="gallery">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Visual Documentation</span>
              <h2 className="section-title">
                Official Brochure{' '}
                <strong>Gallery</strong>
              </h2>
              <p className="section-lead">{' '}Browse high-resolution scans of the original Shree Shakuntal printed brochure, architectural renderings, floor layouts, and location drawings.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/page-1.webp" data-zoom-alt="Shree Shakuntal Brochure Spread 01 - Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/page-1.webp" alt="Shree Shakuntal Official Front Cover Spread" loading="lazy" width={2880} height={1217} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Brochure Spread 01</span>
                  <h4 className="gallery-item-title">{"Cover & Welcome Page"}</h4>
                  <p className="gallery-item-desc">{"Jasmine flower motif, golden title calligraphy & “A Blissful Lifestyle Awaits You Here”."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/page-2.webp" data-zoom-alt={"Shree Shakuntal Brochure Spread 02 - Elevation & Overview"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/page-2.webp" alt="Shree Shakuntal Architectural Elevation Spread" loading="lazy" width={2880} height={1217} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Brochure Spread 02</span>
                  <h4 className="gallery-item-title">{"Elevation & Philosophy"}</h4>
                  <p className="gallery-item-desc">Architectural 3D perspective with developer legacy overview and project introduction.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/page-3.webp" data-zoom-alt={"Shree Shakuntal Brochure Spread 03 - Parking & Floor Plans"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/page-3.webp" alt="Shree Shakuntal Parking and Floor Plans Spread" loading="lazy" width={2880} height={1217} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Brochure Spread 03</span>
                  <h4 className="gallery-item-title">{"Parking & Floor Plans"}</h4>
                  <p className="gallery-item-desc">{"Complete dimensional layout of ground stilt car bays and typical 1 & 2 BHK apartment floor plans."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/page-4.webp" data-zoom-alt={"Shree Shakuntal Brochure Spread 04 - Amenities & Location"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/page-4.webp" alt="Shree Shakuntal Amenities, Specs and Location Spread" loading="lazy" width={2880} height={1217} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Brochure Spread 04</span>
                  <h4 className="gallery-item-title">{"Amenities & Location Map"}</h4>
                  <p className="gallery-item-desc">Official material specifications, interior rendering, and strategic Indira Nagar connectivity map.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/elevation.webp" data-zoom-alt="Shree Shakuntal Architectural Elevation">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/elevation.webp" alt="Shree Shakuntal Architectural Elevation" loading="lazy" width={868} height={647} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Architecture</span>
                  <h4 className="gallery-item-title">Building Elevation 3D</h4>
                  <p className="gallery-item-desc">Modern facade, private balconies, gated security perimeter, and covered stilt parking.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-shakuntal/assets/images/front-cover.webp" data-zoom-alt="Shree Shakuntal Official Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-shakuntal/assets/images/front-cover.webp" alt="Shree Shakuntal Official Front Cover" loading="lazy" width={1746} height={1476} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution scan">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge</span>
                  </div>
                </div>
                <div className="gallery-item-caption">
                  <span className="gallery-item-tag">Identity</span>
                  <h4 className="gallery-item-title">{"Title Calligraphy & Emblem"}</h4>
                  <p className="gallery-item-desc">High-resolution emblem and calligraphy symbolizing peace, comfort, and refined residential living.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete Original Printed Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders official archives</span>
              </div>
              <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {' '}
                <span>Open Original PDF Brochure</span>
              </a>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="compliance">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Professional Team • Credentials</span>
              <h2 className="section-title">
                The Project{' '}
                <strong>Team</strong>
              </h2>
              <p className="section-lead">{' '}Collaborating with leading architects, structural engineers, and legal advisors to deliver uncompromising excellence and secure title documentation.{' '}</p>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-role-eyebrow">Architect</div>
                <h3 className="team-name">Ar. Umesh Bagul</h3>
                <p className="team-phone">Ph: 0253 2579667</p>
                <p className="team-desc">Architectural planning, building elevations, and vastu-compliant residential space design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">R.C.C. Designer</div>
                <h3 className="team-name">Prasanna Bhore</h3>
                <p className="team-phone">Ph: 0253 2313180</p>
                <p className="team-desc">Earthquake-resistant structural framework, foundation analysis, and certified stability design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">Legal Advisor</div>
                <h3 className="team-name">Adv. Subodh M. Shah</h3>
                <p className="team-phone">Ph: 0253 2312638</p>
                <p className="team-desc">Clear legal title scrutiny, documentation, compliance, and transparent customer conveyancing.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">{"Advertising & Media"}</div>
                <h3 className="team-name">MAA Advtg.</h3>
                <p className="team-phone">Mob: 9225101311</p>
                <p className="team-desc">Creative identity development, brochure publication, and official media communication.</p>
              </div>
            </div>
            <div className="team-office-card" style={{ marginTop: "2.5rem" }}>
              <div className="office-brand-col">
                <div className="office-developer-badge">{"Builders & Land Developers"}</div>
                <h3 className="office-firm-name">KALE B. M.</h3>
                <div className="office-company-tag">{"Shreeyog Builders & Land Developers"}</div>
                <div className="office-credai-badge" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", background: "rgba(0,0,0,0.04)", padding: "0.35rem 0.8rem", borderRadius: "4px", border: "1px solid rgba(0,0,0,0.08)" }}>
                  <span style={{ fontWeight: "700", color: "#1B8B36", fontSize: "0.85rem" }}>CREDAI NASHIK</span>
                  {' '}
                  <span style={{ fontSize: "0.75rem", color: "#666" }}>Member Developer</span>
                </div>
              </div>
              <div className="office-details-col">
                <div className="office-detail-row">
                  <span className="office-detail-label">Registered Office</span>
                  <p className="office-detail-value">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">{"Telephone & Mobile"}</span>
                  <p className="office-detail-value">Ph: 0253 2310351 • Mob: 94222 49751, 98230 28752</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">Official Correspondence</span>
                  <p className="office-detail-value">Email: shreeyog51@gmail.com • Web: www.shreeyogbuilders.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-enquiry-inpage" id="enquiry">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Direct Developer Sales • Site Visits</span>
              <h2 className="section-title">
                {"Project Enquiries &"}{' '}
                <strong>Bookings</strong>
              </h2>
              <p className="section-lead">{' '}{"Inquire directly about Shree Shakuntal 1 & 2 BHK premium residences near Saraf Lawn, Indira Nagar, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                <h2 className="enquiry-title enquiry-info-title">
                  Enquire About{' '}
                  <strong>Shree Shakuntal</strong>
                </h2>
                <p className="enquiry-subtitle enquiry-info-desc">{' '}Speak directly with our senior representative for complete documentation, floor plan walkthroughs, and site visit appointments.{' '}</p>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Association of Consulting Civil Engineers • CREDAI Nashik</span>
                </div>
                <div className="enquiry-contact-list">
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="contact-lbl enquiry-contact-label">Direct Telephone Line</span>
                      <div className="contact-links-row">
                        <a href="tel:02532310351" className="enquiry-tel-link">0253 2310351</a>
                        {' '}
                        <span className="contact-sep">•</span>
                        {' '}
                        <a href="tel:+919422249751" className="enquiry-tel-link">+91 94222 49751</a>
                      </div>
                    </div>
                  </div>
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="contact-lbl enquiry-contact-label">Official Email</span>
                      {' '}
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Shakuntal" className="enquiry-mail-link">shreeyog51@gmail.com</a>
                    </div>
                  </div>
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="contact-lbl enquiry-contact-label">{"Site & Office Location"}</span>
                      {' '}
                      <a href="https://maps.google.com/?q=Saraf+Lawn,+Indira+Nagar,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Near Saraf Lawn, Indira Nagar, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Head Office: 204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-quick-actions">
                  <button type="button" className="enquiry-action-btn enquiry-action-btn--primary" id="btnEnquiryNow" data-open-enquiry="" data-enquiry-type="inquiry">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    {' '}
                    <span>Enquiry Now</span>
                  </button>
                  <button type="button" className="enquiry-action-btn enquiry-action-btn--secondary" id="btnBookVisit" data-open-enquiry="" data-enquiry-type="visit">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {' '}
                    <span>Book a Visit</span>
                  </button>
                </div>
                <div className="enquiry-sidebar-footer enquiry-badge-note">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  {' '}
                  <span>Direct developer assistance • No brokerage • Clear title documents</span>
                </div>
              </div>
              <div className="enquiry-card-form enquiry-form-panel">
                <div className="enquiry-tabs modal-tab-row" role="tablist">
                  <button type="button" className="enquiry-tab modal-tab-btn active" data-tab="inquiry" role="tab" aria-selected="true">Project Enquiry</button>
                  <button type="button" className="enquiry-tab modal-tab-btn" data-tab="visit" role="tab" aria-selected="false">Schedule Site Visit</button>
                </div>
                <form className="enquiry-form modal-form" id="brochureEnquiryForm">
                  <input type="hidden" name="project" defaultValue="Shree Shakuntal" />
                  <input type="hidden" name="type" id="enquiryTypeInput" defaultValue="inquiry" />
                  <div className="form-group">
                    <label htmlFor="enqName">
                      Full Name{' '}
                      <span className="req">*</span>
                    </label>
                    <input type="text" id="enqName" name="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="form-row form-row-2">
                    <div className="form-group">
                      <label htmlFor="enqPhone">
                        Phone Number{' '}
                        <span className="req">*</span>
                      </label>
                      <input type="tel" id="enqPhone" name="phone" placeholder="10-digit mobile number" pattern={"[0-9]{10}"} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="enqEmail">Email Address</label>
                      <input type="email" id="enqEmail" name="email" placeholder="name@example.com" />
                    </div>
                  </div>
                  <div className="form-row form-row-2" id="visitDateRow" style={{ display: "none" }}>
                    <div className="form-group">
                      <label htmlFor="enqDate">
                        Preferred Date{' '}
                        <span className="req">*</span>
                      </label>
                      <input type="date" id="enqDate" name="visit_date" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="enqTime">
                        Preferred Time Slot{' '}
                        <span className="req">*</span>
                      </label>
                      <select id="enqTime" name="visit_time">
                        <option defaultValue="">Select suitable time slot</option>
                        <option defaultValue="10:00 AM - 12:00 PM">Morning (10:00 AM - 12:00 PM)</option>
                        <option defaultValue="12:00 PM - 03:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                        <option defaultValue="03:00 PM - 06:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="enqMessage">Message / Specific Requirements</label>
                    <textarea id="enqMessage" name="message" rows="3" placeholder="Tell us about your requirements (e.g. 1 BHK, 2 BHK, budget, preferred floor)..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn enquiry-submit-btn" id="submitEnquiryBtn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {' '}
                    <span>Submit Request</span>
                  </button>
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Shakuntal has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-shakuntal/assets/logo-light.webp" alt="Shree Shakuntal Logo" className="footer-logo-img" width={985} height={655} />
                <p className="footer-brand-desc">{' '}{"Completed 1 & 2 BHK Premium Residences by Shreeyog Builders & Land Developers at Near Saraf Lawn, Indira Nagar, Nashik."}{' '}</p>
              </div>
              <div className="footer-nav-col">
                <h4 className="footer-col-title">Navigation</h4>
                <ul className="footer-links-list">
                  <li>
                    <a href="#overview">Overview</a>
                  </li>
                  <li>
                    <a href="#legacy">{"Legacy & Vision"}</a>
                  </li>
                  <li>
                    <a href="#architecture">Architecture</a>
                  </li>
                  <li>
                    <a href="#parking-plan">Stilt Parking Plan</a>
                  </li>
                  <li>
                    <a href="#typical-plan">Floor Plans</a>
                  </li>
                  <li>
                    <a href="#amenities">Amenities</a>
                  </li>
                  <li>
                    <a href="#specifications">Specifications</a>
                  </li>
                  <li>
                    <a href="#location">{"Location & Connectivity"}</a>
                  </li>
                  <li>
                    <a href="#gallery">Brochure Gallery</a>
                  </li>
                  <li>
                    <a href="#enquiry">{"Project Enquiries & Bookings"}</a>
                  </li>
                </ul>
              </div>
              <div className="footer-contact-col">
                <h4 className="footer-col-title">Contact Developers</h4>
                <p className="footer-contact-item">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
                <p className="footer-contact-item">Phone: 0253 2310351 / 94222 49751</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.2rem" }}>
                  <a href="/projects/shree-shakuntal/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: "0.45rem" }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Download Official Brochure (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>{"© 2026 Shreeyog Builders & Land Developers. All rights reserved."}</p>
              <p className="footer-disclaimer">Disclaimer: Whilst every care has been taken in the preparation of this brochure, the promoters reserve every right to make additions, alterations, amendments that may be necessitated from time to time.</p>
            </div>
          </div>
        </footer>
      </main>
      <div className="lightbox-modal" id="lightboxModal" role="dialog" aria-modal="true" aria-label="Enlarged Architectural Drawing">
        <button type="button" className="lightbox-close-btn" id="lightboxClose" aria-label="Close enlarged drawing">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="lightbox-content">
          <img src="" alt="" className="lightbox-img" id="lightboxImg" />
        </div>
      </div>
    </div>
  );
}

export default function ShreeShakuntal() {
  const ready = usePageSetup({
    title: "Shree Shakuntal — 1 & 2 BHK Premium Flats, Indira Nagar, Nashik | Shreeyog Builders",
    description: "Explore Shree Shakuntal by Shreeyog Builders & Land Developers. Completed 1 & 2 BHK premium residences near Saraf Lawn, Indira Nagar, Nashik. View floor plans, amenities, specifications and digital brochure.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeShakuntalContent /> : null;
}

import { Link } from 'react-router-dom';
import css from '../../styles/projects/shree-niketan.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-niketan.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap";

function ShreeNiketanContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-niketan/assets/logo-light.webp" alt="Shree Niketan Logo" className="sidebar-logo-img" width={770} height={321} />
          </div>
          <div className="sidebar-location-sub">Gulmohar Colony, DGP Nagar Rd, Kamatwada, Nashik</div>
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
              <a href="#compliance" className="sidebar-nav__link">
                <span className="sidebar-nav__num">10</span>
                {' '}
                <span className="sidebar-nav__text">Professional Team</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <Link to="/projects" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>Back to Projects</span>
          </Link>
          {' '}
          <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Niketan">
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
          <div className="mobile-header-brand">Shree Niketan</div>
          <div className="mobile-header-actions">
            <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Niketan">Enquire</button>
          </div>
        </header>
        <header className="brochure-header" id="brochureHeader">
          <div className="header-meta-left">
            <Link to="/projects" className="header-back-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            {' '}
            <span className="header-project-title">{"Shree Niketan — 2 BHK Luxury Homes & Shops"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Completed Residential Landmark</span>
            {' '}
            <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niketan">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-niketan/assets/images/elevation.webp" data-zoom-alt="Shree Niketan Architectural Perspective">
                <img src="/projects/shree-niketan/assets/images/elevation.webp" alt="Shree Niketan 3D Elevation Perspective" className="hero-visual-img" width={1024} height={611} fetchPriority="high" />
                <div className="hero-badge-float">Delivered Landmark • Kamatwada</div>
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
                <span className="section-eyebrow">A Peaceful Nest • Nestled Majestically</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Niketan</strong>
                </h1>
                <p className="hero-tagline">{"2 BHK Luxury Homes & Ground Floor Retail Spaces at Kamatwada, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Shree Niketan represents a thoughtfully planned residential sanctuary by Shreeyog Builders & Land Developers, situated at Gulmohar Colony, DGP Nagar Road, Kamatwada, Nashik. Designed with rock-solid architectural expertise, the landmark presents two magnificent wings (‘A’ & ‘B’) featuring 36 spacious 2 BHK flats, 6 commercial retail outlets facing a 24.00 M wide D.P. Road, dedicated elevators, and separate vehicle parking."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 BHK Flats & Shops"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Structure</span>
                    {' '}
                    <strong className="spec-value">2 Wings • G + 6 Storeys</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Flat Saleable Area</span>
                    {' '}
                    <strong className="spec-value">890.00 sq.ft</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Road Frontage</span>
                    {' '}
                    <strong className="spec-value">24.00 M D.P. Road</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Niketan" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
              <p className="section-lead">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 18 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik.”"}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-headline">{"Quality Construction & Reliability"}</h3>
                <p className="legacy-text">{' '}{"‘SHREEYOG’ Builders & Developers constant in meticulous planning, superior design, amenities, excellence in quality and timely completion have made them synonymous with quality construction and reliability."}{' '}</p>
                <p className="legacy-text">{' '}Now presenting ‘SHREE NIKETAN’, 2 BHK Luxurious Residency and Shops at Kamatwada, Nashik. This is one of the self contained and complete places to live in. The project is well planned with modern luxurious amenities to suit your gracious lifestyle.{' '}</p>
                <p className="legacy-text">{' '}Enjoy peaceful living surrounded by established educational institutions, religious landmarks, medical facilities, and effortless connectivity to Trimurti Chowk and Mumbai-Agra Highway.{' '}</p>
                <div className="legacy-pillars">
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">18+</div>
                    <div className="pillar-label">{"Years of Developer Heritage & Excellence"}</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">36</div>
                    <div className="pillar-label">Luxurious 2 BHK Apartments in 2 Wings</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">24 M</div>
                    <div className="pillar-label">Wide D.P. Road Frontage with 6 Shops</div>
                  </div>
                </div>
              </div>
              <div className="legacy-quote-card">
                <div className="quote-mark">“</div>
                <p className="quote-body">{' '}Now presenting ‘SHREE NIKETAN’, 2 BHK Luxurious Residency and Shops at Kamatwada, Nashik. This is one of the self contained and complete place to live in. The project is well planned with modern luxurious amenities to suit your gracious lifestyle.{' '}</p>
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
              <span className="section-eyebrow">Form • Space • Geometry</span>
              <h2 className="section-title">
                {"Architectural Elegance &"}{' '}
                <strong>Dual-Wing Composition</strong>
              </h2>
              <p className="section-lead">{' '}{"A striking contemporary facade combining rich royal purple and white architectural volumes, two independent residential wings (Wing ‘A’ & Wing ‘B’), ground stilt parking, and 6 street-facing retail shops."}{' '}</p>
            </div>
            <div className="architecture-features">
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M5 21V7l8-4v18M13 3l6 3v15M9 9h1M9 13h1M9 17h1M17 9h1M17 13h1M17 17h1" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">Earthquake Resistant RCC Frame</h3>
                <p className="arch-feature-desc">Engineered to modern IS seismic codes with robust reinforced concrete foundations and dual-wing structural integrity.</p>
              </div>
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">{"Dual Wing Planning (‘A’ & ‘B’)"}</h3>
                <p className="arch-feature-desc">Independent core design with separate high-speed lifts and staircases for Wing A (4 flats/floor) and Wing B (2 flats/floor).</p>
              </div>
              <div className="arch-feature-card">
                <div className="arch-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="arch-feature-title">{"24M Road Frontage & Retail"}</h3>
                <p className="arch-feature-desc">Fronting directly onto a 24.00 Metre wide D.P. Road with 6 ground-floor commercial shops providing immediate daily convenience.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Master Plan</span>
              <h2 className="section-title">
                {"Layout &"}{' '}
                <strong>Stilt Parking Plan</strong>
              </h2>
              <p className="section-lead">{' '}Comprehensive ground-floor site layout detailing demarcated four-wheeler bays, two-wheeler parking, commercial shops S-1 to S-6, security watchman cabin, and 24.00 M wide D.P. road frontage.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">{"Site Layout & Parking Plan"}</h3>
                <p className="plan-card-sub">Numbered, demarcated car bays • 24.00 M Wide D.P. Road Frontage • Retail Outlets S-1 to S-6</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-niketan/assets/images/layout-plan.webp" data-zoom-alt={"Shree Niketan Ground Layout & Parking Plan"}>
                <img src="/projects/shree-niketan/assets/images/layout-plan.webp" alt={"Shree Niketan Ground Layout & Parking Plan"} className="plan-showcase-img" width={2270} height={1470} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Layout Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-card">
                  <span className="detail-label">Wing ‘A’ Parking</span>
                  {' '}
                  <strong className="detail-value">Demarcated Bays A-1 to A-24</strong>
                  {' '}
                  <span className="detail-note">Dedicated numbered car spaces with direct corridor access</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Wing ‘B’ Parking</span>
                  {' '}
                  <strong className="detail-value">Demarcated Bays B-1 to B-12</strong>
                  {' '}
                  <span className="detail-note">Covered parking bays positioned beside Wing B lift core</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Commercial Retail</span>
                  {' '}
                  <strong className="detail-value">6 Retail Shops (S-1 to S-6)</strong>
                  {' '}
                  <span className="detail-note">Sizes: 235 sq.ft, 265 sq.ft, and 315 sq.ft built-up area</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Road Frontage</span>
                  {' '}
                  <strong className="detail-value">24.00 M Wide D.P. Road</strong>
                  {' '}
                  <span className="detail-note">Wide arterial access with watchman cabin at entry</span>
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
                {"Wing ‘A’ & Wing ‘B’"}{' '}
                <strong>Typical Floor Plans</strong>
              </h2>
              <p className="section-lead">{' '}Thoughtfully planned 2 BHK luxury residences, each offering 890.00 sq.ft saleable area with private sit-out balconies, master suites, and dedicated utility spaces.{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Wing ‘A’ • Typical 1st to 6th Floors</div>
                <h3 className="plan-card-title">Wing ‘A’ Typical Floor Plan (4 Flats per Floor)</h3>
                <p className="plan-card-sub">Flats A-1 to A-24 • 890.00 sq.ft Saleable Area • Dedicated 6’0” x 6’0” Passenger Lift</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-niketan/assets/images/typical-floor-plan-a.webp" data-zoom-alt="Shree Niketan Wing A Typical Floor Plan">
                <img src="/projects/shree-niketan/assets/images/typical-floor-plan-a.webp" alt="Shree Niketan Wing A Typical Floor Plan" className="plan-showcase-img" width={2300} height={1570} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Wing ‘A’ Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 1, 5, 9, 13, 17, 21</span>
                  {' '}
                  <strong className="detail-value">Living 10’0” x 15’5”</strong>
                  {' '}
                  <span className="detail-note">Sit-out 10’0”x6’0” • Bed 10’2”x12’4” • Bed 11’0”x10’0” • Dual Toilets</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 2, 6, 10, 14, 18, 22</span>
                  {' '}
                  <strong className="detail-value">Kitchen 9’0” x 14’0”</strong>
                  {' '}
                  <span className="detail-note">Granite platform • Bed 10’2”x12’4” • Bed 11’0”x10’0” • Sit-out balcony</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 3, 7, 11, 15, 19, 23</span>
                  {' '}
                  <strong className="detail-value">Vastu Balanced Layout</strong>
                  {' '}
                  <span className="detail-note">Optimal cross-ventilation, expansive bedrooms, and private washrooms</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 4, 8, 12, 16, 20, 24</span>
                  {' '}
                  <strong className="detail-value">Lift 6’0” x 6’0” Core</strong>
                  {' '}
                  <span className="detail-note">Spacious central landing staircase and direct elevator core access</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Wing ‘B’ • Typical 1st to 6th Floors</div>
                <h3 className="plan-card-title">Wing ‘B’ Typical Floor Plan (2 Flats per Floor)</h3>
                <p className="plan-card-sub">Flats B-1 to B-12 • 890.00 sq.ft Saleable Area • Dedicated Kitchen Utility (7’0” x 3’6”)</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-niketan/assets/images/typical-floor-plan-b.webp" data-zoom-alt="Shree Niketan Wing B Typical Floor Plan">
                <img src="/projects/shree-niketan/assets/images/typical-floor-plan-b.webp" alt="Shree Niketan Wing B Typical Floor Plan" className="plan-showcase-img" width={2300} height={1570} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Wing ‘B’ Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 1, 3, 5, 7, 9, 11</span>
                  {' '}
                  <strong className="detail-value">Living 10’0” x 15’5”</strong>
                  {' '}
                  <span className="detail-note">Sit-out 10’0”x6’0” • Kitchen 9’0”x13’6” • Utility 7’0”x3’6” • Dual Beds</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Flats 2, 4, 6, 8, 10, 12</span>
                  {' '}
                  <strong className="detail-value">Exclusive 2 Flats / Floor</strong>
                  {' '}
                  <span className="detail-note">Maximum privacy • Bed 10’2”x12’0” • Bed 10’0”x11’0” • Dual Toilets</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Utility Balcony</span>
                  {' '}
                  <strong className="detail-value">7’0” x 3’6” Dedicated Utility</strong>
                  {' '}
                  <span className="detail-note">Convenient washing machine and dry balcony attached to kitchen</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Vertical Transport</span>
                  {' '}
                  <strong className="detail-value">Dedicated 6’0” x 6’0” Lift</strong>
                  {' '}
                  <span className="detail-note">Independent passenger elevator serving all 6 residential levels</span>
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
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Niketan to provide a complete, comfortable, and self-contained living experience.{' '}</p>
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
                  <h3 className="amenity-title">Demarcated Vehicle Parking</h3>
                  <p className="amenity-desc">Separate allotted car parking space for each flat plus dedicated covered two-wheeler parking bays.</p>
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
                  <h3 className="amenity-title">High-Speed Passenger Lifts</h3>
                  <p className="amenity-desc">Dedicated 6’0” x 6’0” elevators serving both Wing ‘A’ and Wing ‘B’ for reliable vertical connectivity.</p>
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
                  <p className="amenity-desc">Uninterrupted 24-hour water supply supported by municipal connection and on-site boring water network.</p>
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
                  <h3 className="amenity-title">Granite Kitchen Platform</h3>
                  <p className="amenity-desc">Premium G20 polished granite platform with stainless steel sink and 4’ height glazed ceramic tile dado.</p>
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
                  <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and marble seal frames.</p>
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
                  <h3 className="amenity-title">Laminated Main Entrance</h3>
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
                  <p className="amenity-desc">Good quality 2’ x 2’ vitrified (Johnson) tiles across all living, dining, kitchen, and bedroom spaces.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Internal Gas Pipeline</h3>
                  <p className="amenity-desc">Pre-installed internal gas pipeline network from kitchen to every toilet for instant geyser supply.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">{"Gated Security & Retail"}</h3>
                  <p className="amenity-desc">Dedicated on-site watchman room at entrance gate and 6 ground-floor shops on 24M D.P. Road.</p>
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
              <p className="section-lead">{' '}Built strictly in accordance with approved architectural specifications and certified structural standards from the original Shree Niketan brochure.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <h3 className="specs-card-title">{"R.C.C. & Masonry"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>R.C.C. Structure:</strong>
                    {' '}Earth quake Resistance R.C.C. Frame Structure engineered as per seismic codes.
                  </li>
                  <li>
                    <strong>Brick work:</strong>
                    {' '}External wall 6" thick and Internal wall 4.5" thick quality brick work.
                  </li>
                  <li>
                    <strong>Plaster:</strong>
                    {' '}{"Double coat external plaster with semi-acrylic paint & Neeru finish internal plaster."}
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
                    {' '}Good quality 2’ x 2’ Vitrified (Johnson) flooring for entire flat.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Kitchen & Windows"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Kitchen:</strong>
                    {' '}{"Granite kitchen platform (G20) & stainless steel sink with 4’ glazed tile dado."}
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}{"3 track powder coated aluminium sliding windows with Mosquito Net, M. S. grill & marble seal."}
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Doors, Plumbing & Electrification"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Doors:</strong>
                    {' '}{"Main door with brass fittings and Night latch; laminated main door & waterproof flush doors."}
                  </li>
                  <li>
                    <strong>Bath / Toilet:</strong>
                    {' '}{"7’ Height Glazed tiles in Bath & Toilet; PVC Doors with Marble frame & wall mixer."}
                  </li>
                  <li>
                    <strong>Gas Pipeline:</strong>
                    {' '}Internal Gas Pipeline from Kitchen to every Toilet.
                  </li>
                  <li>
                    <strong>Electrification:</strong>
                    {' '}{"Concealed electrification throughout; Telephone & Cable connection in living room."}
                  </li>
                  <li>
                    <strong>{"Water & Parking:"}</strong>
                    {' '}{"24 hours water supply of Municipal & boring water; Separate parking space for each flat."}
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
                Prime Kamatwada{' '}
                <strong>Location Map</strong>
              </h2>
              <p className="section-lead">{' '}Located at Gulmohar Colony, DGP Nagar Road, Kamatwada, Nashik, facing a 24.00 M wide D.P. Road, with seamless connectivity to Trimurti Chowk, Symbiosis, and Mumbai-Agra Highway (NH3).{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-niketan/assets/images/location-map.webp" data-zoom-alt="Shree Niketan Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-niketan/assets/images/location-map.webp" alt="Shree Niketan Location Plan Map" className="location-map-img" width={2300} height={990} loading="lazy" decoding="async" />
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
                    <div className="loc-bullet">Front</div>
                    <div className="loc-info">
                      <strong>24.00 M. Wide D.P. Road</strong>
                      {' '}
                      <span>Direct arterial frontage with 6 commercial retail outlets at doorstep.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">Site</div>
                    <div className="loc-info">
                      <strong>Gulmohar Colony • DGP Nagar</strong>
                      {' '}
                      <span>Established residential colony beside DGP Nagar Water Tank.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">3 min</div>
                    <div className="loc-info">
                      <strong>Trimurti Chowk • Pavan Nagar</strong>
                      {' '}
                      <span>Major transit and commercial node connecting Kamatwada.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">5 min</div>
                    <div className="loc-info">
                      <strong>{"Symbiosis College & School"}</strong>
                      {' '}
                      <span>Premier educational institutions in immediate vicinity.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2 min</div>
                    <div className="loc-info">
                      <strong>Mauli Mangal Karyalaya</strong>
                      {' '}
                      <span>Key neighborhood landmark along the connecting road.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">7 min</div>
                    <div className="loc-info">
                      <strong>Mumbai-Agra Highway (NH3)</strong>
                      {' '}
                      <span>{"Direct link via Phatardi Phata, Shivaji Statue & Hotel Gateway."}</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">8 min</div>
                    <div className="loc-info">
                      <strong>City Centre Mall • Ambad MIDC</strong>
                      {' '}
                      <span>Quick reach to shopping, entertainment, and industrial workplace.</span>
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
              <span className="section-eyebrow">Document Archives</span>
              <h2 className="section-title">
                Official Brochure{' '}
                <strong>Gallery</strong>
              </h2>
              <p className="section-lead">{' '}High-resolution scans of the original 5-page Shree Niketan printed publication, architectural perspectives, and floor plan drawings. Click any spread to view in full resolution.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/page-1.webp" data-zoom-alt="Shree Niketan Brochure Spread 01 - Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/page-1.webp" alt="Shree Niketan Official Front Cover Spread" loading="lazy" width={2400} height={1700} />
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
                  <h4 className="gallery-item-title">{"Cover & Majestic Tagline"}</h4>
                  <p className="gallery-item-desc">{"Official title calligraphy & “a peaceful nest.. nestled majestically” cover page."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/page-2.webp" data-zoom-alt={"Shree Niketan Brochure Spread 02 - Elevation & Specifications"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/page-2.webp" alt="Shree Niketan Elevation and Specifications Spread" loading="lazy" width={2880} height={1020} />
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
                  <h4 className="gallery-item-title">{"Elevation & Specifications"}</h4>
                  <p className="gallery-item-desc">Full architectural rendering spread alongside verified civil and material specifications.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/page-3.webp" data-zoom-alt={"Shree Niketan Brochure Spread 03 - Layout & Wing A Plan"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/page-3.webp" alt="Shree Niketan Ground Layout and Wing A Floor Plan" loading="lazy" width={2880} height={1020} />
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
                  <h4 className="gallery-item-title">{"Ground Layout & Wing ‘A’"}</h4>
                  <p className="gallery-item-desc">{"Stilt car parking, 6 commercial shops, 24m road frontage & Wing A typical floor plan."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/page-4.webp" data-zoom-alt={"Shree Niketan Brochure Spread 04 - Wing B & Location Map"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/page-4.webp" alt="Shree Niketan Wing B Plan and Location Roadmap" loading="lazy" width={2880} height={1020} />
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
                  <h4 className="gallery-item-title">{"Wing ‘B’ & Location Map"}</h4>
                  <p className="gallery-item-desc">Typical floor plan of Wing B alongside the official Kamatwada connectivity roadmap.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/page-5.webp" data-zoom-alt={"Shree Niketan Brochure Spread 05 - Team & Credentials"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/page-5.webp" alt="Shree Niketan Professional Team and Developers" loading="lazy" width={2400} height={1700} />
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
                  <span className="gallery-item-tag">Brochure Spread 05</span>
                  <h4 className="gallery-item-title">{"Leadership & Credentials"}</h4>
                  <p className="gallery-item-desc">Architectural, structural, and legal consultant credentials and developer office contacts.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-niketan/assets/images/elevation.webp" data-zoom-alt="Shree Niketan Architectural 3D Elevation">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-niketan/assets/images/elevation.webp" alt="Shree Niketan Architectural 3D Elevation" loading="lazy" width={1024} height={611} />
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
                  <p className="gallery-item-desc">Full architectural rendering showing dual wings, modern purple-white facade, and shops.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete 5-Page Original Printed Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders official archives</span>
              </div>
              <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
                  <p className="office-detail-value">Ph: 0253 2310351 • Mob: 94222 49751, 9423175732</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">Official Correspondence</span>
                  <p className="office-detail-value">Email: shreeyog51@gmail.com • Web: www.shreeyogbuilders.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="enquiry">
          <div className="section-container">
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar">
                <span className="enquiry-eyebrow">Connect With Developer</span>
                <h2 className="enquiry-title">
                  Enquire About{' '}
                  <strong>Shree Niketan</strong>
                </h2>
                <p className="enquiry-subtitle">{' '}Speak directly with our senior representative for complete documentation, floor plan walkthroughs, and site visit appointments.{' '}</p>
                <div className="enquiry-contact-item">
                  <div className="enquiry-contact-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="enquiry-contact-text">
                    <span className="contact-lbl">Direct Telephone Line</span>
                    {' '}
                    <strong>0253 2310351 / 94222 49751</strong>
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
                    <span className="contact-lbl">Official Email</span>
                    {' '}
                    <strong>shreeyog51@gmail.com</strong>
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
                    <span className="contact-lbl">{"Site & Office Location"}</span>
                    {' '}
                    <strong>Gulmohar Colony, DGP Nagar Rd, Kamatwada, Nashik</strong>
                  </div>
                </div>
                <div className="enquiry-sidebar-footer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  {' '}
                  <span>Direct developer assistance • No brokerage • Clear title documents</span>
                </div>
              </div>
              <div className="enquiry-card-form">
                <div className="enquiry-tabs" role="tablist">
                  <button type="button" className="enquiry-tab active" data-tab="inquiry" role="tab" aria-selected="true">Project Enquiry</button>
                  <button type="button" className="enquiry-tab" data-tab="visit" role="tab" aria-selected="false">Schedule Site Visit</button>
                </div>
                <form className="enquiry-form" id="brochureEnquiryForm">
                  <input type="hidden" name="project" defaultValue="Shree Niketan" />
                  <input type="hidden" name="type" id="enquiryTypeInput" defaultValue="inquiry" />
                  <div className="form-group">
                    <label htmlFor="enqName">Full Name *</label>
                    <input type="text" id="enqName" name="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="enqPhone">Phone Number *</label>
                      <input type="tel" id="enqPhone" name="phone" placeholder="10-digit mobile number" pattern={"[0-9]{10}"} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="enqEmail">Email Address</label>
                      <input type="email" id="enqEmail" name="email" placeholder="name@example.com" />
                    </div>
                  </div>
                  <div className="form-row-2" id="visitDateRow" style={{ display: "none" }}>
                    <div className="form-group">
                      <label htmlFor="enqDate">Preferred Date</label>
                      <input type="date" id="enqDate" name="visit_date" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="enqTime">Preferred Time</label>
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
                    <textarea id="enqMessage" name="message" rows="3" placeholder="Tell us about your requirements..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn enquiry-submit-btn">
                    <span>Submit Request</span>
                  </button>
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your inquiry for Shree Niketan has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-niketan/assets/logo-light.webp" alt="Shree Niketan Logo" className="footer-logo-img" width={770} height={321} />
                <p className="footer-brand-desc">{' '}{"Completed 2 BHK Luxury Homes & Shops by Shreeyog Builders & Land Developers at Gulmohar Colony, DGP Nagar Rd, Kamatwada, Nashik."}{' '}</p>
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
                    <a href="#compliance">Professional Team</a>
                  </li>
                </ul>
              </div>
              <div className="footer-contact-col">
                <h4 className="footer-col-title">Contact Developers</h4>
                <p className="footer-contact-item">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
                <p className="footer-contact-item">Phone: 0253 2310351 / 94222 49751</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.2rem" }}>
                  <a href="/projects/shree-niketan/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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

export default function ShreeNiketan() {
  const ready = usePageSetup({
    title: "Shree Niketan — 2 BHK Luxury Homes & Shops | Shreeyog Builders",
    description: "Explore Shree Niketan by Shreeyog Builders — Completed 2 BHK Luxury Residences and Commercial Retail Shops at Gulmohar Colony, DGP Nagar Road, Kamatwada, Nashik.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNiketanContent /> : null;
}

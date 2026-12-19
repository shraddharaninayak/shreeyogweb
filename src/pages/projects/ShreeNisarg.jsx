import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-nisarg.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-nisarg.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNisargContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-nisarg/assets/logo-light.webp" alt="Shree Nisarg Logo" className="sidebar-logo-img" width={964} height={466} />
          </div>
          <div className="sidebar-location-sub">Gangapur Road, Nashik</div>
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
                <span className="sidebar-nav__text">Typical Floor Plans</span>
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
                <span className="sidebar-nav__text">Project Enquiries</span>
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
          <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Nisarg">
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
          <div className="mobile-header-brand">Shree Nisarg</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Nisarg">Enquire</button>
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
            <span className="header-project-title">{"Shree Nisarg — 2 & 3 BHK Luxurious Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Delivered Residential Landmark</span>
            {' '}
            <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nisarg">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-nisarg/assets/images/elevation.webp" data-zoom-alt="Shree Nisarg 3D Architectural Perspective">
                <img src="/projects/shree-nisarg/assets/images/elevation.webp" alt="Shree Nisarg 3D Elevation Perspective" className="hero-visual-img" width={2880} height={1615} fetchPriority="high" />
                <div className="hero-badge-float">Delivered Landmark</div>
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
                <span className="section-eyebrow">• RELAX IN THE SOOTHING LAP OF MOTHER NATURE •</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Nisarg</strong>
                </h1>
                <p className="hero-tagline">{"2 & 3 BHK Luxurious Flats Opp. Pramod Nagar, Near Nirmala Convent School, Gangapur Road, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Welcome to Shree Nisarg — an exquisite residential community set in the cool, elevated environment of Gangapur Road. Featuring two distinct architectural wings (Wing A & Wing B), earthquake-resistant G+4 RCC engineering, landscaped gardens for children and senior citizens, dedicated stilt vehicle parking, independent passenger elevators, and expansive 2 & 3 BHK residences with private sit-out terraces."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 & 3 BHK Flats"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Gangapur Road, Nashik</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Structure</span>
                    {' '}
                    <strong className="spec-value">Ground Stilt + 4 (G+4)</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Setting</span>
                    {' '}
                    <strong className="spec-value">Near Nirmala Convent</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nisarg" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
        <section className="brochure-section section-alt" id="legacy">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Builder's Heritage • Rock Solid Trust</span>
              <h2 className="section-title">
                Built on Trust,{' '}
                <strong>Grounded in Nature</strong>
              </h2>
              <p className="section-lead">{' '}{"Shreeyog Builders & Land Developers brings 17+ years of dedicated residential experience to create self-contained, serene homes along Nashik's most coveted green corridors."}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-subhead">A Proven Track Record of Residential Excellence</h3>
                <p>{' '}{"The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 17 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik."}{' '}</p>
                <p>{' '}Shreeyog's constant focus on meticulous planning, superior design, modern amenities, excellence in quality, and timely completion have made them synonymous with quality construction and reliability.{' '}</p>
                <p>{' '}At Shree Nisarg, everything you and your family require for daily convenience and happiness is right within reach — from a dedicated landscaped garden for children and senior citizens to tranquil riverfront breezes and premier school access.{' '}</p>
                <div className="legacy-badges-row">
                  <div className="legacy-badge">
                    <span className="badge-num">17+</span>
                    {' '}
                    <span className="badge-lbl">Years Experience</span>
                  </div>
                  <div className="legacy-badge">
                    <span className="badge-num">2 Wings</span>
                    {' '}
                    <span className="badge-lbl">{"Wing A & Wing B"}</span>
                  </div>
                  <div className="legacy-badge">
                    <span className="badge-num">100%</span>
                    {' '}
                    <span className="badge-lbl">Clear Title Guarantee</span>
                  </div>
                </div>
              </div>
              <div className="legacy-highlights-card">
                <h4 className="card-title">The Shree Nisarg Advantage</h4>
                <ul className="legacy-checklist">
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Nature-Surrounded Location:</strong>
                      {' '}Situated in a clean, elevated micro-climate near Godavari River and Nirmala Convent School.
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Two Independent Wings:</strong>
                      {' '}Dedicated entrance, elevator core, and staircase circulation for Wing A and Wing B.
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Landscaped Garden:</strong>
                      {' '}Ground-level green sanctuary designed specifically for children's play and senior citizens.
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Piped Gas Provision:</strong>
                      {' '}Internal gas pipeline extending from kitchen to bathrooms for modern utility.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Design Philosophy • Contemporary Architecture</span>
              <h2 className="section-title">
                Harmonious Living •{' '}
                <strong>Engineered Precision</strong>
              </h2>
              <p className="section-lead">{' '}Ground covered stilt parking topped with 4 residential storeys, dual-wing layout, earthquake-resistant RCC frame engineering, and spacious sit-out terraces.{' '}</p>
            </div>
            <div className="arch-stats-grid">
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">G+4</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <line x1="9" y1="22" x2="9" y2="2" />
                      <line x1="15" y1="22" x2="15" y2="2" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Floors Structure</h3>
                <p className="arch-stat-desc">Ground stilt covered car parking plus 4 upper residential levels offering expansive natural daylight and cross-ventilation.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">{"2 & 3 BHK"}</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Spacious Typology</h3>
                <p className="arch-stat-desc">Optimized layouts ranging from 1,070 to 1,334 sq.ft. total area, planned for complete privacy, separate dining spaces, and family comfort.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">2 Wings</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Dual Wing Design</h3>
                <p className="arch-stat-desc">Wing A dedicated to expansive 3 BHK homes (1319–1334 sq.ft.); Wing B dedicated to comfortable 2 BHK homes (1070–1094 sq.ft.).</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">Sit-Outs</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">{"Sit-Outs & Balconies"}</h3>
                <p className="arch-stat-desc">Every residence features a generous covered sit-out terrace (up to 11'6" × 6'6") and utility balcony opening to scenic surroundings.</p>
              </div>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/shree-nisarg/assets/images/elevation.webp" data-zoom-alt="Shree Nisarg Full Architectural Elevation">
              <img src="/projects/shree-nisarg/assets/images/elevation.webp" alt="Shree Nisarg Full Architectural Elevation" className="architecture-img" width={2880} height={1615} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural View</span>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Stilt • Lifestyle Layout</span>
              <h2 className="section-title">
                Thoughtfully Planned{' '}
                <strong>{"Stilt Parking & Garden Plan"}</strong>
              </h2>
              <p className="section-lead">{' '}Demarcated covered car parking spaces for Wing A (A-1 to A-8) and Wing B (B-1 to B-16), dedicated landscaped garden, paved driveways, and independent elevator cores.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">{"Stilt Floor Parking & Garden Layout"}</h3>
                <p className="plan-card-sub">Numbered bays (A-1 to A-8, B-1 to B-16) • Children's Garden • Dual Lift Cores • Wide Approach Road</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nisarg/assets/images/stilt-parking-plan.webp" data-zoom-alt={"Shree Nisarg Ground Floor Stilt Parking & Garden Plan"}>
                <img src="/projects/shree-nisarg/assets/images/stilt-parking-plan.webp" alt={"Shree Nisarg Ground Floor Stilt Parking & Garden Plan"} className="plan-showcase-img" width={2320} height={1580} loading="lazy" decoding="async" />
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
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Designated Parking</span>
                  {' '}
                  <strong className="plan-detail-val">Allotted Car Bay per Flat</strong>
                  {' '}
                  <span className="plan-detail-desc">Numbered covered parking bays (A-1..A-8 for Wing A, B-1..B-16 for Wing B) with clear vehicular maneuvering.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Landscaped Garden</span>
                  {' '}
                  <strong className="plan-detail-val">{"Children & Senior Citizen Zone"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Specially curated ground-floor green garden featuring lush lawn, paved walking track, and peaceful seating.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Dual Lift Cores</span>
                  {' '}
                  <strong className="plan-detail-val">Dedicated Lifts for Both Wings</strong>
                  {' '}
                  <span className="plan-detail-desc">Separate high-speed passenger elevator and wide staircase serving Wing A and Wing B directly from stilt level.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Road Frontage</span>
                  {' '}
                  <strong className="plan-detail-val">Wide Municipal Approach Road</strong>
                  {' '}
                  <span className="plan-detail-desc">Smooth vehicular ingress and egress connecting directly to the prominent Gangapur Road artery.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Internal Driveways</span>
                  {' '}
                  <strong className="plan-detail-val">Paved All-Weather Driveway</strong>
                  {' '}
                  <span className="plan-detail-desc">Heavy-duty chequered/paved internal circulation corridors lined with green planter pockets.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Security & Gating"}</span>
                  {' '}
                  <strong className="plan-detail-val">Secure Compound Perimeter</strong>
                  {' '}
                  <span className="plan-detail-desc">Decorative all-around compound wall, entrance gate, exterior illumination, and security checkpoint.</span>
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
                <strong>Typical Floor Plans</strong>
              </h2>
              <p className="section-lead">{' '}{"Spacious 2 & 3 BHK configurations across 1st to 4th residential storeys, featuring grand living rooms, separate dining areas, and private sit-out terraces."}{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Typical 1st to 4th Floor Level</div>
                <h3 className="plan-card-title">{"Master Typical Floor Plan (Wing A & Wing B)"}</h3>
                <p className="plan-card-sub">Complete Floor Layout • 3 BHK in Wing A • 2 BHK in Wing B • Area Statements • Independent Lifts</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nisarg/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Nisarg Master Typical Floor Plan">
                <img src="/projects/shree-nisarg/assets/images/typical-floor-plan.webp" alt="Shree Nisarg Master Typical Floor Plan" className="plan-showcase-img" width={2320} height={1580} loading="lazy" decoding="async" />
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
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Wing A (3 BHK Homes)</span>
                  {' '}
                  <strong className="plan-detail-val">1319 to 1334 Sq. Ft. Total</strong>
                  {' '}
                  <span className="plan-detail-desc">Built-up 1270 sq.ft. with allocated covered parking (195–254 sq.ft.). Grand 18'10" × 12'0" living room with 11'6" × 6'6" sit-out.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Wing B (2 BHK Homes)</span>
                  {' '}
                  <strong className="plan-detail-val">1070 to 1094 Sq. Ft. Total</strong>
                  {' '}
                  <span className="plan-detail-desc">Built-up 1025 sq.ft. with allocated parking (178–276 sq.ft.). Open 17'0" × 16'4" living/dining with 7'0" × 10'8" sit-out.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Circulation & Privacy"}</span>
                  {' '}
                  <strong className="plan-detail-val">{"Dual Lift & Stair Cores"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Centralized entrance vestibules ensuring no overlooking between wings and zero shared walls between living rooms.</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Wing A Residences • Flats A1 to A8</div>
                <h3 className="plan-card-title">Wing A — 3 BHK Luxurious Layout</h3>
                <p className="plan-card-sub">Expansive Living • Separate Kitchen/Dining 18'10" × 9'2" • 3 Private Bedrooms • 2 Bathrooms</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nisarg/assets/images/wing-a-floor-plan.webp" data-zoom-alt="Shree Nisarg Wing A 3 BHK Plan">
                <img src="/projects/shree-nisarg/assets/images/wing-a-floor-plan.webp" alt="Shree Nisarg Wing A 3 BHK Plan" className="plan-showcase-img" width={1122} height={1540} loading="lazy" decoding="async" />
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
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Living Room</span>
                  {' '}
                  <strong className="plan-detail-val">18'10" × 12'0" (Grand Salon)</strong>
                  {' '}
                  <span className="plan-detail-desc">Expansive formal living lounge opening onto an attached 11'6" × 6'6" covered sit-out terrace.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Dining"}</span>
                  {' '}
                  <strong className="plan-detail-val">18'10" × 9'2" • Utility 5'4" × 4'6"</strong>
                  {' '}
                  <span className="plan-detail-desc">Generous cooking platform with dedicated family dining zone and separate dry wash balcony.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Master Bedroom</span>
                  {' '}
                  <strong className="plan-detail-val">13'0" × 10'0" • Bath 4'6" × 6'9"</strong>
                  {' '}
                  <span className="plan-detail-desc">Quiet private master bedroom suite with attached full-height glazed tile bathroom.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Bedrooms 02 & 03"}</span>
                  {' '}
                  <strong className="plan-detail-val">11'4" × 10'0" • 11'3" × 12'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Two spacious family bedrooms with cross-ventilation and attached common toilet (6'9" × 5'2").</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Official Area Statement</span>
                  {' '}
                  <strong className="plan-detail-val">Wing A Area Breakdown</strong>
                  {' '}
                  <span className="plan-detail-desc">Flats A1, 2: 1328 sq.ft. • Flats A3, 4: 1326 sq.ft. • Flats A5, 6: 1334 sq.ft. • Flats A7, 8: 1319 sq.ft.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Balcony & Sit-Out"}</span>
                  {' '}
                  <strong className="plan-detail-val">11'6" × 6'6" Sit-Out</strong>
                  {' '}
                  <span className="plan-detail-desc">Covered outdoor terrace plus 5'1" × 5'1" balcony offering garden and skyline views.</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Wing B Residences • Flats B1 to B16</div>
                <h3 className="plan-card-title">Wing B — 2 BHK Premium Layout</h3>
                <p className="plan-card-sub">Optimized 2 BHK Living • 17'0" × 16'4" Living/Dining • Kitchen 9'2" × 10'6" • Sit-Out 7'0" × 10'8"</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nisarg/assets/images/wing-b-floor-plan.webp" data-zoom-alt="Shree Nisarg Wing B 2 BHK Plan">
                <img src="/projects/shree-nisarg/assets/images/wing-b-floor-plan.webp" alt="Shree Nisarg Wing B 2 BHK Plan" className="plan-showcase-img" width={1198} height={1540} loading="lazy" decoding="async" />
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
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Living & Dining"}</span>
                  {' '}
                  <strong className="plan-detail-val">17'0" × 16'4" (L-Shaped Lounge)</strong>
                  {' '}
                  <span className="plan-detail-desc">Large open-concept living and dining area opening directly to a 7'0" × 10'8" covered sit-out terrace.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Utility"}</span>
                  {' '}
                  <strong className="plan-detail-val">9'2" × 10'6" • Utility 3'0" Wide</strong>
                  {' '}
                  <span className="plan-detail-desc">Granite cooking platform with stainless sink, 4' glazed tile dado, and separate dry utility balcony.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Master Bedroom</span>
                  {' '}
                  <strong className="plan-detail-val">14'2" × 10'0" • Toilet 7'0" × 4'3"</strong>
                  {' '}
                  <span className="plan-detail-desc">Comfortable master bedroom with private attached bathroom and ample wardrobe niches.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Bedroom 02</span>
                  {' '}
                  <strong className="plan-detail-val">10'6" × 11'8" • Balcony 5'1" × 5'1"</strong>
                  {' '}
                  <span className="plan-detail-desc">Second bedroom with attached private balcony and common toilet (6'0" × 4'3").</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Official Area Statement</span>
                  {' '}
                  <strong className="plan-detail-val">Wing B Area Breakdown</strong>
                  {' '}
                  <span className="plan-detail-desc">Flats B1, 4: 1094 sq.ft. • Flats B2, 3, 5, 8: 1093 sq.ft. • Flats B6, 7, 9, 12: 1090 sq.ft. • Flats B10, 11: 1070 sq.ft. • Flats B13–16: 1071 sq.ft.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Vastu Alignment</span>
                  {' '}
                  <strong className="plan-detail-val">Cross-Ventilation</strong>
                  {' '}
                  <span className="plan-detail-desc">Intelligent window placement ensuring optimal natural breeze and sunlight across all seasons.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Comfort • Community</span>
              <h2 className="section-title">
                Curated Lifestyle{' '}
                <strong>Amenities</strong>
              </h2>
              <p className="section-lead">{' '}Every feature at Shree Nisarg is designed to elevate everyday living, foster community warmth, and provide lasting security.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"Landscaped Children & Senior Garden"}</h3>
                <p className="amenity-desc">Ground-level dedicated green park with winding walking track, manicured lawn, and peaceful seating for children and seniors.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h3 className="amenity-title">Allotted Stilt Car Parking</h3>
                <p className="amenity-desc">{"Covered, numbered parking slots (A-1..A-8 & B-1..B-16) allocated for each apartment with smooth turning radiuses."}</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                  </svg>
                </div>
                <h3 className="amenity-title">Dual Passenger Elevators</h3>
                <p className="amenity-desc">Dedicated automatic passenger lifts with battery backup serving Wing A and Wing B directly from ground stilt level.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                  </svg>
                </div>
                <h3 className="amenity-title">Private Sit-Out Terraces</h3>
                <p className="amenity-desc">Every apartment includes a private covered sit-out terrace (up to 11'6" × 6'6") and utility balcony opening to scenic nature.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                </div>
                <h3 className="amenity-title">Internal Gas Pipeline Provision</h3>
                <p className="amenity-desc">Internal gas pipeline infrastructure connecting directly from the kitchen to every toilet and bathroom for effortless hot water.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"24-Hour Dual Water & Cabling"}</h3>
                <p className="amenity-desc">Continuous water supply with dual municipal and borewell connection; concealed telephone and cable wiring in living room.</p>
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
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"01. R.C.C. & Masonry"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>R.C.C. Structure:</strong>
                    {' '}Earthquake-resistant R.C.C. frame structure engineered to high seismic safety standards.
                  </li>
                  <li>
                    <strong>Brick Work:</strong>
                    {' '}External 6" thick brick masonry and internal wall 4.5" thick brick work for optimal acoustic and thermal insulation.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"02. Plaster & Paint"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>External Plaster:</strong>
                    {' '}Double coat external plaster with weather-resistant Acrylic paint finish.
                  </li>
                  <li>
                    <strong>Internal Plaster:</strong>
                    {' '}Neeru finish internal plaster with ASIAN Oil Bound Distemper paint for smooth, elegant interiors.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"03. Flooring & Kitchen"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Vitrified Flooring:</strong>
                    {' '}Good quality 2' × 2' Vitrified flooring across the entire flat including bedrooms and living room.
                  </li>
                  <li>
                    <strong>Kitchen Platform:</strong>
                    {' '}Polished Granite kitchen platform (G20) with stainless steel sink and 4' glazed tile dado.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3h18v18H3z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"04. Doors & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Main Door:</strong>
                    {' '}Main door with premium brass fittings and Night latch; all internal doors finished with laminated sheets.
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}3-track powder coated aluminium sliding windows with built-in Mosquito Net, M.S. safety grill, and marble seal patti.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"05. Bath & Toilet"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Wall Dado:</strong>
                    {' '}{"7' Height glazed tiles in bathroom & toilet with elegant granite door frames."}
                  </li>
                  <li>
                    <strong>Plumbing:</strong>
                    {' '}Concealed plumbing with branded quality sanitary fittings and hot/cold wall mixer.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"06. Gas, Electrical & Parking"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Internal Gas Pipeline:</strong>
                    {' '}Internal gas pipeline from kitchen to every toilet and bathroom.
                  </li>
                  <li>
                    <strong>Electrification:</strong>
                    {' '}Concealed electrification wiring with telephone and cable TV points in living room.
                  </li>
                  <li>
                    <strong>Water Supply:</strong>
                    {' '}24 hours water supply with dual Municipal and borewell connection.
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
                Prime Gangapur Road{' '}
                <strong>Location Map</strong>
              </h2>
              <p className="section-lead">{' '}Conveniently situated opposite Pramod Nagar near Nirmala Convent School, Gangapur Road, surrounded by prestigious colleges, healthcare, and nature reserves.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-nisarg/assets/images/location-map.webp" data-zoom-alt="Shree Nisarg Strategic Location Plan">
                <div className="location-map-media">
                  <img src="/projects/shree-nisarg/assets/images/location-map.webp" alt="Shree Nisarg Strategic Location Plan" className="location-map-img" width={2150} height={1160} loading="lazy" decoding="async" />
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
                      <strong>Opp. Pramod Nagar, Gangapur Road</strong>
                      {' '}
                      <span>Prime residential address in cool, elevated surroundings near Nirmala Convent School.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">100 m</div>
                    <div className="loc-info">
                      <strong>Nirmala Convent High School</strong>
                      {' '}
                      <span>Walkable premier educational institution for quality schooling within minutes.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2 min</div>
                    <div className="loc-info">
                      <strong>Godavari Riverfront</strong>
                      {' '}
                      <span>Serene river promenade, fresh air, and lush tree-lined natural walking tracks.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2 min</div>
                    <div className="loc-info">
                      <strong>{"College Road & Architecture College"}</strong>
                      {' '}
                      <span>Vibrant lifestyle, shopping, cafes, and prestigious higher educational institutes.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">Adj.</div>
                    <div className="loc-info">
                      <strong>Gondwalekar Maharaj Mandir</strong>
                      {' '}
                      <span>Sacred spiritual temple precinct providing a peaceful, serene environment.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">3 min</div>
                    <div className="loc-info">
                      <strong>{"Canada Corner & Old Gangapur Naka"}</strong>
                      {' '}
                      <span>Direct seamless transit connecting to Nashik city centre and commercial hubs.</span>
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
              <p className="section-lead">{' '}Browse high-resolution scans of the original Shree Nisarg printed brochure, architectural renderings, floor layouts, and location drawings.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-nisarg/assets/images/page-1.webp" data-zoom-alt="Shree Nisarg Official Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nisarg/assets/images/page-1.webp" alt="Shree Nisarg Official Front Cover" loading="lazy" width={1800} height={1275} />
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
                  <h4 className="gallery-item-title">Official Front Cover</h4>
                  <p className="gallery-item-desc">Artistic natural tree motif with project tagline — "relax in the soothing lap of mother nature".</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nisarg/assets/images/page-2.webp" data-zoom-alt={"Shree Nisarg Legacy, 3D Elevation & Specifications"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nisarg/assets/images/page-2.webp" alt={"Legacy, 3D Elevation & Specifications"} loading="lazy" width={2880} height={1020} />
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
                  <h4 className="gallery-item-title">{"Legacy & 3D Elevation"}</h4>
                  <p className="gallery-item-desc">Original printed architectural elevation with developer vision, building profile, and location intro.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nisarg/assets/images/page-3.webp" data-zoom-alt={"Shree Nisarg Ground Floor & Typical Floor Plans"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nisarg/assets/images/page-3.webp" alt={"Ground Floor & Typical Floor Plans"} loading="lazy" width={2880} height={1020} />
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
                  <h4 className="gallery-item-title">{"Ground & Typical Plans"}</h4>
                  <p className="gallery-item-desc">Ground stilt parking bays, landscaped garden, walking path, and typical floor unit layouts with area statements.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nisarg/assets/images/page-4.webp" data-zoom-alt={"Shree Nisarg Amenities, Specifications & Location Map"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nisarg/assets/images/page-4.webp" alt={"Amenities, Specifications & Location Map"} loading="lazy" width={2880} height={1020} />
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
                  <p className="gallery-item-desc">Lifestyle amenities, construction specifications, and strategic Gangapur Road connectivity diagram.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nisarg/assets/images/page-5.webp" data-zoom-alt={"Shree Nisarg Back Cover & Professional Team"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nisarg/assets/images/page-5.webp" alt={"Back Cover & Professional Team"} loading="lazy" width={1800} height={1275} />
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
                  <h4 className="gallery-item-title">{"Professional Team & Contacts"}</h4>
                  <p className="gallery-item-desc">Official developer address, contact telephone numbers, architect, RCC designer, and legal advisor.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete Original Printed Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document preserved from Shreeyog Builders official archives</span>
              </div>
              <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
              <p className="section-lead">{' '}Collaborating with respected architects, structural designers, and legal advisors to deliver enduring structural excellence and clear title ownership.{' '}</p>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-role-eyebrow">Architect</div>
                <h3 className="team-name">Ar. Umesh Bagul</h3>
                <p className="team-phone">Ph: 0253 2579667</p>
                <p className="team-desc">Master architectural planning, dual-wing cross-ventilation, and modern residential facade design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">R.C.C. Designer</div>
                <h3 className="team-name">Er. Nitin Tekale</h3>
                <p className="team-phone">Call: 0253 2570068</p>
                <p className="team-desc">Earthquake-resistant structural engineering, robust foundation design, and certified stability.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">Legal Advisor</div>
                <h3 className="team-name">Adv. S. M. Shah</h3>
                <p className="team-phone">Call: 0253 2312638</p>
                <p className="team-desc">Complete title scrutiny, verified documentation, legal search reports, and conveyancing.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">{"Builders & Developers"}</div>
                <h3 className="team-name">KALE B. M.</h3>
                <p className="team-phone">Ph: 0253 2310351</p>
                <p className="team-desc">{"Shreeyog Builders & Land Developers • 27+ Years of trusted residential landmark delivery."}</p>
              </div>
            </div>
            <div className="team-office-card" style={{ marginTop: "2.5rem" }}>
              <div className="office-brand-col">
                <div className="office-developer-badge">{"Builders & Land Developers"}</div>
                <h3 className="office-firm-name">KALE B. M.</h3>
                <div className="office-company-tag">{"Shreeyog Builders & Land Developers"}</div>
                <div className="office-credai-badge" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", background: "rgba(0,0,0,0.04)", padding: "0.35rem 0.8rem", borderRadius: "4px", border: "1px solid rgba(0,0,0,0.08)" }}>
                  <span style={{ fontWeight: "700", color: "#1F7A3E", fontSize: "0.85rem" }}>DELIVERED RESIDENCE</span>
                  {' '}
                  <span style={{ fontSize: "0.75rem", color: "#666" }}>Gangapur Road Landmark • Clear Title</span>
                </div>
                <div style={{ marginTop: "0.6rem", fontSize: "0.75rem", color: "#888" }}>
                  {' '}Architect:{' '}
                  <strong>Ar. Umesh Bagul (2579667)</strong>
                  {' '}• R.C.C.:{' '}
                  <strong>Nitin Tekale (2570068)</strong>
                </div>
              </div>
              <div className="office-details-col">
                <div className="office-detail-row">
                  <span className="office-detail-label">Head Office Address</span>
                  <p className="office-detail-value">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">Direct Contact Lines</span>
                  <p className="office-detail-value">Ph: 0253 (O) 2310351 • Mob: 94222 49751, 98230 28752</p>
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
              <p className="section-lead">{' '}{"Inquire directly about Shree Nisarg 2 & 3 BHK luxurious residences on Gangapur Road, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <div className="enquiry-info-header">
                  <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                  <h2 className="enquiry-title enquiry-info-title">
                    Enquire About{' '}
                    <strong>Shree Nisarg</strong>
                  </h2>
                  <p className="enquiry-subtitle enquiry-info-desc">{' '}Speak directly with our senior representative for complete documentation, floor plan walkthroughs, and site visit appointments.{' '}</p>
                </div>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Association of Consulting Civil Engineers • Delivered Landmark</span>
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
                        {' '}
                        <span className="contact-sep">•</span>
                        {' '}
                        <a href="tel:+919823028752" className="enquiry-tel-link">+91 98230 28752</a>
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
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Nisarg" className="enquiry-mail-link">shreeyog51@gmail.com</a>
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
                      <a href="https://maps.google.com/?q=Nirmala+Convent+School,+Gangapur+Road,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Opp. Pramod Nagar, Near Nirmala Convent School, Gangapur Road, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Head Office: 204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-sidebar-footer enquiry-badge-note">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                  <input type="hidden" name="project" defaultValue="Shree Nisarg" />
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
                    <textarea id="enqMessage" name="message" rows="3" placeholder="Tell us about your requirements (e.g. 2 BHK, 3 BHK, budget, preferred floor)..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn enquiry-submit-btn" id="submitEnquiryBtn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {' '}
                    <span>Submit Request</span>
                  </button>
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Nisarg has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-nisarg/assets/logo-light.webp" alt="Shree Nisarg Logo" className="footer-logo-img" width={964} height={466} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers opposite Pramod Nagar, near Nirmala Convent School, Gangapur Road, Nashik."}{' '}</p>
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
                <p className="footer-contact-item">Phone: 0253 2310351 • 94222 49751 • 98230 28752</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.25rem" }}>
                  <a href="/projects/shree-nisarg/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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
              <p className="footer-disclaimer">Delivered residential landmark on Gangapur Road, Nashik. All archival documents are preserved for architectural reference.</p>
            </div>
          </div>
        </footer>
      </main>
      <div className="lightbox-modal" id="lightboxModal" aria-hidden="true" role="dialog" aria-label="Image view modal">
        <div className="lightbox-backdrop" id="lightboxBackdrop"></div>
        <div className="lightbox-dialog">
          <button type="button" className="lightbox-close" id="lightboxClose" aria-label="Close image preview">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="lightbox-content">
            <img src="" alt="" id="lightboxImg" className="lightbox-img" />
            <div className="lightbox-caption" id="lightboxCaption"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShreeNisarg() {
  const ready = usePageSetup({
    title: "Shree Nisarg — Completed 2 & 3 BHK Luxurious Flats on Gangapur Road, Nashik | Shreeyog Builders",
    description: "Explore Shree Nisarg by Shreeyog Builders & Land Developers. Completed 2 & 3 BHK luxurious apartments opposite Pramod Nagar, near Nirmala Convent School, Gangapur Road, Nashik. Download official brochure and view floor plans.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNisargContent /> : null;
}

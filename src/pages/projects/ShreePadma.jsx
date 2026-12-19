import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-padma.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-padma.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreePadmaContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-padma/assets/logo-light.webp" alt="Shree Padma Logo" className="sidebar-logo-img" width={1380} height={740} />
          </div>
          <div className="sidebar-location-sub">Indira Nagar, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Land Developers"}</div>
          <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close navigation menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Brochure sections">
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
          <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Padma">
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
          <div className="mobile-header-brand">Shree Padma</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Padma">Enquire</button>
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
            <span className="header-project-title">{"Shree Padma — 2 & 3 BHK Premium Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">MahaRERA: P51600019778 • Completed</span>
            {' '}
            <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Padma">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-padma/assets/images/elevation.webp" data-zoom-alt="Shree Padma Full 3-Wing Architectural Elevation">
                <img src="/projects/shree-padma/assets/images/elevation.webp" alt="Shree Padma 3D Architectural Elevation Perspective" className="hero-visual-img" width={2537} height={1257} fetchPriority="high" />
                <div className="hero-badge-float">Delivered Landmark</div>
                <div className="plan-zoom-hint" style={{ position: "absolute", bottom: "1rem", right: "1rem", background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", color: "#FFF", padding: "0.35rem 0.8rem", borderRadius: "20px", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", pointerEvents: "none" }}>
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
                <span className="section-eyebrow">• A PLACE WHERE CREATES THE FRAGRANCE OF HAPPINESS •</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Padma</strong>
                </h1>
                <p className="hero-tagline">{"2 & 3 BHK Premium Flats Opp. Cambridge School, Indira Nagar, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Created for families who desire a home rich in warmth, daylight, and genuine community connections. Set opposite Cambridge School in prestigious Indira Nagar, Shree Padma spans three architectural wings (Wing A, Wing B & Wing C) atop ground stilt parking, offering Vastu-planned 2 & 3 BHK residences alongside a dedicated landscaped garden, children's play area, green gym, and solar-powered common systems."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 & 3 BHK Premium Flats"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Opp. Cambridge School, Indira Nagar</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Configuration</span>
                    {' '}
                    <strong className="spec-value">{"Stilt + 4 Floors (Wings A, B & C)"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">MahaRERA Reg.</span>
                    {' '}
                    <strong className="spec-value">P51600019778</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.72rem 1.25rem", fontSize: "0.8rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Padma" style={{ padding: "0.72rem 1.25rem", fontSize: "0.8rem" }}>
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
              <span className="section-eyebrow">Builder's Heritage • Since 1992</span>
              <h2 className="section-title">
                Cherishing Human{' '}
                <strong>{"Connections & Trust"}</strong>
              </h2>
              <p className="section-lead">{' '}"Cherish your human connections: your relationship with friends and family." — Designed as a welcoming destination where neighbours come together to socialise, relax, and thrive.{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-subhead">Solid Reputation Across Nashik's Premier Neighborhoods</h3>
                <p>
                  <strong>{"SHREEYOG BUILDERS & DEVELOPERS"}</strong>
                  {' '}{"have built a solid reputation with rock solid experience of 27+ years in building Luxurious Residential Projects at Mumbai Naka, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar & Rajiv Nagar in Nashik."}{' '}
                </p>
                <p>{' '}Constant focus on meticulous planning, superior design, modern amenities, excellence in construction quality, and timely completion have made Shreeyog synonymous with trust and reliability — backed by CRISIL ratings and memberships across CREDAI Nashik, NAREDCO Nashik, BAI, and ACCE(I).{' '}</p>
                <p>{' '}Shree Padma brings that heritage directly to Indira Nagar, combining superlative space utilization, Vastu-aligned layouts, and move-in readiness with everyday conveniences steps away.{' '}</p>
                <div className="legacy-badges-row">
                  <div className="legacy-badge">
                    <span className="badge-num">1992</span>
                    {' '}
                    <span className="badge-lbl">Established Legacy</span>
                  </div>
                  <div className="legacy-badge">
                    <span className="badge-num">3 Wings</span>
                    {' '}
                    <span className="badge-lbl">{"Wings A, B & C"}</span>
                  </div>
                  <div className="legacy-badge">
                    <span className="badge-num">CRISIL</span>
                    {' '}
                    <span className="badge-lbl">Rated Company</span>
                  </div>
                </div>
              </div>
              <div className="legacy-highlights-card">
                <h4 className="card-title">The Shree Padma Distinction</h4>
                <ul className="legacy-checklist">
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Prestigious Indira Nagar Address:</strong>
                      {' '}Positioned directly opposite Cambridge High School on a 30.00 M wide road corridor.
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>{"Vastu & Natural Light:"}</strong>
                      {' '}{"Every 2 & 3 BHK apartment is planned according to Vastu principles for air, sunlight, and harmony."}
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>Dedicated Community Park:</strong>
                      {' '}Landscaped lawn, party garden, children's play area, Green Gym, and senior citizen seating space.
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="check-text">
                      <strong>{"Solar & Move-In Ready Finishes:"}</strong>
                      {' '}Solar water in every toilet, solar E-Metering for common utilities, and thoughtful household provisions.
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
              <span className="section-eyebrow">Design Philosophy • Tri-Wing Elevation</span>
              <h2 className="section-title">
                Contemporary Craft •{' '}
                <strong>Three-Wing Symmetry</strong>
              </h2>
              <p className="section-lead">{' '}{"M-20 grade R.C.C. engineering across three well-spaced residential wings (A, B & C), topped with four residential levels above covered ground stilt parking."}{' '}</p>
            </div>
            <div className="arch-stats-grid">
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">Stilt + 4</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <line x1="9" y1="22" x2="9" y2="2" />
                      <line x1="15" y1="22" x2="15" y2="2" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Structured Elevation</h3>
                <p className="arch-stat-desc">Ground floor covered stilt parking supporting four upper residential storeys with clean vertical massing and balanced textures.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">3 Wings</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">{"Wings A, B & C"}</h3>
                <p className="arch-stat-desc">Independent entrance cores, wide staircases, and dedicated 4-person automatic elevators (1.60 × 1.65) with battery backup for each wing.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">{"2 & 3 BHK"}</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Optimal Space Utilization</h3>
                <p className="arch-stat-desc">24 thoughtfully proportioned apartments (Flats 1–8 per wing) combining Vastu orientation, expansive living rooms, and utility balconies.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">M-20 RCC</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Durable Construction</h3>
                <p className="arch-stat-desc">M-20 grade R.C.C. framework paired with natural Red Soil Bricks or eco-light blocks and exterior weather-resistant plastic paint.</p>
              </div>
            </div>
            <div className="architecture-showcase" style={{ marginTop: "2.5rem" }} data-zoom-img="/projects/shree-padma/assets/images/elevation.webp" data-zoom-alt="Shree Padma Full Architectural Elevation">
              <img src="/projects/shree-padma/assets/images/elevation.webp" alt="Shree Padma Full Architectural Elevation" className="architecture-img" width={2537} height={1257} loading="lazy" decoding="async" />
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
        <section className="brochure-section section-alt" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Ground Floor Plan • Parking & Recreation"}</span>
              <h2 className="section-title">
                Integrated{' '}
                <strong>{"Stilt Parking & Garden Layout"}</strong>
              </h2>
              <p className="section-lead">{' '}{"Dedicated covered parking for every flat across Wings A, B & C seamlessly paired with a landscaped children's play park, Green Gym, seating area, and dual road access."}{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ maxWidth: "100%" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Floor Level • North Oriented</div>
                <h3 className="plan-card-title">{"Ground Floor Parking, Lobby & Recreational Garden Plan"}</h3>
                <p className="plan-card-sub">Bays A-1..A-8, B-1..B-8, C-1..C-8 • Children's Play Area • Green Gym • Seating Area • Watchman's Room (10'0"×8'0")</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-padma/assets/images/stilt-parking-plan.webp" data-zoom-alt={"Shree Padma Ground Floor Stilt Parking & Garden Plan"}>
                <img src="/projects/shree-padma/assets/images/stilt-parking-plan.webp" alt={"Shree Padma Ground Floor Stilt Parking & Garden Plan"} className="plan-showcase-img" width={2880} height={947} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Ground Floor Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Allotted Car Parking</span>
                  {' '}
                  <strong className="plan-detail-val">Separate Bay per Flat</strong>
                  {' '}
                  <span className="plan-detail-desc">Clearly numbered bays A-1 to A-8 (Wing A), B-1 to B-8 (Wing B), and C-1 to C-8 (Wing C) with generous maneuvering aisles.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Garden & Green Gym"}</span>
                  {' '}
                  <strong className="plan-detail-val">Dedicated West Recreation Zone</strong>
                  {' '}
                  <span className="plan-detail-desc">Shaded Seating Area, Children's Play Area with play items, manicured lawn, and outdoor Green Gym fitness station.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Security & Support"}</span>
                  {' '}
                  <strong className="plan-detail-val">{"Watchman's Room & CD Gates"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Dedicated Watchman's Room (10'0" × 8'0"), society W.Room (8'6" × 11'9"), ground Toilet (4'0" × 6'9"), and CD gates for lobbies.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="typical-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">First to Fourth Floor • Vastu Planned</span>
              <h2 className="section-title">
                Detailed{' '}
                <strong>Typical Floor Plans</strong>
              </h2>
              <p className="section-lead">{' '}Explore the complete First to Fourth Floor master plan alongside magnified wing-by-wing architectural drawings showing exact room, kitchen, balcony, and utility dimensions.{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Master Layout • First to Fourth Floor</div>
                <h3 className="plan-card-title">{"Complete Typical Floor Plan (Wing C, Wing B & Wing A)"}</h3>
                <p className="plan-card-sub">{"3 Independent Lift & Staircase Cores • 2 Flats per Floor per Wing • North Oriented • Cross-Ventilation"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-padma/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Padma Complete Typical Floor Plan (1st to 4th Floor)">
                <img src="/projects/shree-padma/assets/images/typical-floor-plan.webp" alt="Shree Padma Complete Typical Floor Plan" className="plan-showcase-img" width={2880} height={901} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Master Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Wing C (Flats 1–8)</span>
                  {' '}
                  <strong className="plan-detail-val">Dual 3 BHK Apartments</strong>
                  {' '}
                  <span className="plan-detail-desc">{"Spacious 3 BHK configurations (C-1,3,5,7 & C-2,4,6,8) with 10'0\"×15'0\" living rooms and 9'0\"×14'2\" kitchen-dining areas."}</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Wing B (Flats 1–8)</span>
                  {' '}
                  <strong className="plan-detail-val">Dual 2 BHK Apartments</strong>
                  {' '}
                  <span className="plan-detail-desc">{"Bright 2 BHK homes (B-1,3,5,7 & B-2,4,6,8) featuring 15'4\"×10'0\" living rooms and wide 15'8\"×4'0\" front balconies."}</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Wing A (Flats 1–8)</span>
                  {' '}
                  <strong className="plan-detail-val">{"2 BHK & 3 BHK Apartments"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Corner wing combining 2 BHK units (A-1,3,5,7) and three-side-open 3 BHK units (A-2,4,6,8) with lift 1.60×1.65 m.</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">{"Wing A • Flats A-1,3,5,7 (2 BHK) & A-2,4,6,8 (3 BHK)"}</div>
                <h3 className="plan-card-title">Wing A — Enlarged Typical Floor Plan</h3>
                <p className="plan-card-sub">{"Dedicated Lift (1.60×1.65) • Staircase Lobby • Dual Frontage Balconies & Utility Zones"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-padma/assets/images/wing-a-floor-plan.webp" data-zoom-alt="Shree Padma Wing A Floor Plan">
                <img src="/projects/shree-padma/assets/images/wing-a-floor-plan.webp" alt="Shree Padma Wing A Floor Plan" className="plan-showcase-img" width={2879} height={1634} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Wing A Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Flats A-1, 3, 5, 7 (2 BHK)</span>
                  {' '}
                  <strong className="plan-detail-val">Living 15'4" × 10'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">{"Front Balcony 15'8\"×4'0\", Kitchen 8'6\"×12'0\" + Utility 8'10\"×4'0\", Bedrooms 10'0\"×11'6\" & 10'0\"×12'0\" (+ Balcony 10'4\"×4'6\")."}</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Flats A-2, 4, 6, 8 (3 BHK)</span>
                  {' '}
                  <strong className="plan-detail-val">Living 15'0" × 10'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Front Balcony 15'0"×4'0", Kitchen 9'0"×14'0" + Utility 9'4"×4'0", Three Bedrooms: 10'0"×11'0", 10'0"×11'0", and 10'8"×12'0".</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Wing A Balconies & Baths"}</span>
                  {' '}
                  <strong className="plan-detail-val">Dual East/South Side Balconies</strong>
                  {' '}
                  <span className="plan-detail-desc">{"3 BHK includes additional side balconies (4'0\"×11'6\" & 4'0\"×12'4\") and full-tiled toilets (4'0\"×7'0\" & 4'3\"×7'6\")."}</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">{"Wing B • Flats B-1,3,5,7 & B-2,4,6,8 (2 BHK)"}</div>
                <h3 className="plan-card-title">Wing B — Enlarged Typical Floor Plan</h3>
                <p className="plan-card-sub">Symmetrical 2 BHK Homes • 15'8" Wide Front Balconies • Lift 1.60×1.65 • Staircase Core</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-padma/assets/images/wing-b-floor-plan.webp" data-zoom-alt="Shree Padma Wing B 2 BHK Floor Plan">
                <img src="/projects/shree-padma/assets/images/wing-b-floor-plan.webp" alt="Shree Padma Wing B 2 BHK Floor Plan" className="plan-showcase-img" width={2646} height={1634} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Wing B Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Living & Front Balcony"}</span>
                  {' '}
                  <strong className="plan-detail-val">Living 15'4" × 10'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Opens onto a generous 15'8"×4'0" front sit-out balcony designed for natural breeze and seating.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Dry Utility"}</span>
                  {' '}
                  <strong className="plan-detail-val">Kitchen 8'6" × 12'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Full-dado platform layout opening directly to a dedicated 8'10"×4'0" rear utility balcony.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Bedrooms & Baths"}</span>
                  {' '}
                  <strong className="plan-detail-val">Up to 11'0" × 12'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">{"B-1,3,5,7: 11'0\"×11'6\" & 11'0\"×12'0\" (+ 11'4\"×4'6\" balcony); B-2,4,6,8: 10'0\"×11'6\" & 10'0\"×12'0\" (+ 10'4\"×4'6\" balcony); Toilets 4'0\"×6'9\" & 4'3\"×7'6\"."}</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">{"Wing C • Flats C-1,3,5,7 & C-2,4,6,8 (3 BHK)"}</div>
                <h3 className="plan-card-title">Wing C — Enlarged Typical Floor Plan</h3>
                <p className="plan-card-sub">{"Expansive 3 BHK Residences • Dedicated Dining-Kitchen 9'0\"×14'2\" • Three Full Bedrooms & Multi-Side Balconies"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-padma/assets/images/wing-c-floor-plan.webp" data-zoom-alt="Shree Padma Wing C 3 BHK Floor Plan">
                <img src="/projects/shree-padma/assets/images/wing-c-floor-plan.webp" alt="Shree Padma Wing C 3 BHK Floor Plan" className="plan-showcase-img" width={2256} height={1634} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Wing C Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Living & Kitchen-Dining"}</span>
                  {' '}
                  <strong className="plan-detail-val">Living 10'0"×15'0" • Kit.Din 9'0"×14'2"</strong>
                  {' '}
                  <span className="plan-detail-desc">Paired with front balcony (10'0"×3'3") and front utility balcony (9'0"×4'1") for effortless entertaining.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Flat C-1,3,5,7 Bedrooms</span>
                  {' '}
                  <strong className="plan-detail-val">Three Spacious Bedrooms</strong>
                  {' '}
                  <span className="plan-detail-desc">{"10'0\"×11'6\", 10'6\"×11'6\" (with 4'0\"×12'4\" balcony), and 10'6\"×12'0\" (with 11'4\"×4'6\" balcony); Toilets 4'0\"×7'0\" & 4'3\"×7'6\"."}</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Flat C-2,4,6,8 Bedrooms</span>
                  {' '}
                  <strong className="plan-detail-val">10'2"×11'9" • 11'0"×11'6" • 11'0"×12'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">{"Includes attached 11'4\"×4'6\" balcony, toilets (4'0\"×7'0\" & 4'3\"×7'6\"), and dedicated lift (1.60×1.65 m)."}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="amenities">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Special Amenities • Everyday Comfort</span>
              <h2 className="section-title">
                Lifestyle{' '}
                <strong>{"Amenities & Conveniences"}</strong>
              </h2>
              <p className="section-lead">{' '}Every amenity at Shree Padma is thoughtfully provided for family recreation, senior comfort, energy efficiency, and complete peace of mind.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"Lawn & Children's Play Area"}</h3>
                <p className="amenity-desc">{"Dedicated garden area featuring play items for children, lush party lawn, and senior citizen Victoria & sleek garden benches."}</p>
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
                <h3 className="amenity-title">{"Green Gym & Sitting Space"}</h3>
                <p className="amenity-desc">Open-air Green Gym fitness zone alongside shaded garden sitting areas crafted for family wellness and social warmth.</p>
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
                <h3 className="amenity-title">Separate Flat Parking</h3>
                <p className="amenity-desc">Dedicated covered stilt parking allocated for each flat (A-1..8, B-1..8, C-1..8), plus Watchman's Room and lobby CD gates.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                  </svg>
                </div>
                <h3 className="amenity-title">Automatic Lifts with Backup</h3>
                <p className="amenity-desc">Automatic 4-person lifts with battery backup in every wing; staircase, landing, and lift area excluded from built-up.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                  </svg>
                </div>
                <h3 className="amenity-title">Dual Solar Energy Systems</h3>
                <p className="amenity-desc">{"Solar water supply for each toilet plus an electrical solar system (E-Metering) powering common lighting, pump & borewell pump."}</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"Top Terrace Party Zone & Provisions"}</h3>
                <p className="amenity-desc">{"Top terrace with basin and water arrangement for party functions, separate letter box & nameplate, cloth dryer stand, and curtain fittings."}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Official Materials & Standards"}</span>
              <h2 className="section-title">
                Detailed Project{' '}
                <strong>Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Every material and finish is specified directly in the Shree Padma brochure to deliver structural longevity and effortless day-one move-in comfort.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"01. Structure, Masonry & Area Policy"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>R.C.C. Structure:</strong>
                    {' '}M-20 grade R.C.C. work with superior finishing.
                  </li>
                  <li>
                    <strong>Brick Work:</strong>
                    {' '}Natural Red Soil Bricks or eco-light block masonry.
                  </li>
                  <li>
                    <strong>Transparent Built-Up Policy:</strong>
                    {' '}Staircase, landing, and lift area are not considered in built-up area.
                  </li>
                  <li>
                    <strong>{"Parking & Access:"}</strong>
                    {' '}Separate parking for each flat and CD gate for entrance lobby.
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
                  <h3 className="specs-card-title">{"02. Flooring & Kitchen"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>{"Flooring & Wall Tiles:"}</strong>
                    {' '}Branded flooring and wall tiles of Johnson or RAK make.
                  </li>
                  <li>
                    <strong>Kitchen Platform:</strong>
                    {' '}L-shape or parallel kitchen platform with full-height dado.
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}All windows finished with durable Granite frames.
                  </li>
                  <li>
                    <strong>Painting:</strong>
                    {' '}Internal tractor emulsion plastic paint and external exterior plastic paint finish.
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
                  <h3 className="specs-card-title">{"03. Doors, Safety & Lifts"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Door Frames:</strong>
                    {' '}Box-type door frames (in Plywood) finished with both-side laminate.
                  </li>
                  <li>
                    <strong>Door Shutters:</strong>
                    {' '}Main door and all bedroom shutters with laminate on both sides.
                  </li>
                  <li>
                    <strong>Main Door Security:</strong>
                    {' '}Good quality M.S. security gate provided for main door.
                  </li>
                  <li>
                    <strong>Vertical Transport:</strong>
                    {' '}Automatic 4-person lift with battery backup.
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
                  <h3 className="specs-card-title">{"04. Toilets, Solar & Move-In Fittings"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Toilets:</strong>
                    {' '}Full-height tiles in every toilet, Granite door frames, basin with mirror arrangement, and bath accessories.
                  </li>
                  <li>
                    <strong>{"Plumbing & Solar:"}</strong>
                    {' '}{"ISI-mark PVC plumbing, solar water for each toilet, plus electrical solar (E-Metering) for common lights, pump & borewell pump."}
                  </li>
                  <li>
                    <strong>Move-In Fittings:</strong>
                    {' '}{"Curtain rods with curtains across flat, cloth dryer stand, separate letter box & nameplate, tube light sets, bulbs, fans, Aquaguard & household utility items."}
                  </li>
                  <li>
                    <strong>{"Garden & Terrace:"}</strong>
                    {' '}{"Victoria & sleek benches, children's play items & Green Gym; top terrace with basin and water arrangement for party functions."}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="location">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Indira Nagar • Connectivity</span>
              <h2 className="section-title">
                Most Convenient Place for Your{' '}
                <strong>Future Lifestyle</strong>
              </h2>
              <p className="section-lead">{' '}Enriched by thoughtful architecture and convenience opposite Cambridge High School, Indira Nagar — moments from daily markets, temples, banks, colleges, and Mumbai–Agra Highway.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-padma/assets/images/location-map.webp" data-zoom-alt="Shree Padma Official Location Plan — Indira Nagar, Nashik">
                <div className="location-map-media">
                  <img src="/projects/shree-padma/assets/images/location-map.webp" alt="Shree Padma Official Location Plan" className="location-map-img" width={2064} height={2051} loading="lazy" decoding="async" />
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
                  <span className="landmarks-eyebrow">Verified Brochure Distances</span>
                  <h3 className="location-subhead">Distances from Shree Padma</h3>
                </div>
                <ul className="location-points-list">
                  <li>
                    <div className="loc-bullet">0.0 Km</div>
                    <div className="loc-info">
                      <strong>{"Church & 30.00 M Wide Road"}</strong>
                      {' '}
                      <span>Direct frontage adjacency on 30.00 M wide road in prime Indira Nagar, Nashik.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">0.4 Km</div>
                    <div className="loc-info">
                      <strong>{"Major Banks & ATMs"}</strong>
                      {' '}
                      <span>{"Bank of Maharashtra (BOM), SBI, HDFC, ICICI, Kotak Mahindra & Vishwas Bank nearby."}</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">500 Mtr</div>
                    <div className="loc-info">
                      <strong>Cambridge High School</strong>
                      {' '}
                      <span>Directly opposite Nashik's prestigious Cambridge School along the main road.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">1.3 Km</div>
                    <div className="loc-info">
                      <strong>{"Guru Gobind Singh School & College"}</strong>
                      {' '}
                      <span>Renowned educational campus along with New Era High School and Charwak Chowk.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2.5 Km</div>
                    <div className="loc-info">
                      <strong>Mumbai–Agra Highway</strong>
                      {' '}
                      <span>Swift access to Mumbai–Agra Road, Hotel Taj, and city commercial corridors.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">3.0 Km</div>
                    <div className="loc-info">
                      <strong>{"Pathardi Phata & Sacred Temples"}</strong>
                      {' '}
                      <span>{"Easy highway transit plus Gajanan Maharaj Temple, Sai Baba Temple & Shani Mandir close by."}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="gallery">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Visual Documentation</span>
              <h2 className="section-title">
                Official Brochure{' '}
                <strong>Gallery</strong>
              </h2>
              <p className="section-lead">{' '}Explore high-resolution spreads from the official Shree Padma brochure, including cover art, builder legacy, 3D elevation, ground stilt parking, typical floor plans, amenities, and location plan.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-1.jpg" data-zoom-alt={"Shree Padma Cover, MahaRERA & Project Team"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-1.jpg" alt="Shree Padma Official Cover and Team Credits" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <h4 className="gallery-item-title">{"Cover, Team & MahaRERA"}</h4>
                  <p className="gallery-item-desc">{"Official front & back cover featuring MahaRERA Reg. P51600019778, CRISIL rating, and Shreeyog memberships."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-2.webp" data-zoom-alt={"Shree Padma Legacy & Family Lifestyle"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-2.webp" alt="Shree Padma Builder Legacy and Garden Sitting" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <h4 className="gallery-item-title">{"Legacy & Sitting Area"}</h4>
                  <p className="gallery-item-desc">Shreeyog's 27+ year Nashik track record and "Cherish your human connections" lifestyle ethos.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-3.webp" data-zoom-alt="Shree Padma 3D Elevation Perspective">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-3.webp" alt="Shree Padma 3D Architectural Elevation Spread" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <h4 className="gallery-item-title">{"Community & 3D Elevation"}</h4>
                  <p className="gallery-item-desc">Architectural facade presentation highlighting modern conveniences and community design.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-4.webp" data-zoom-alt={"Shree Padma Ground Floor Parking & Garden Plan"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-4.webp" alt="Shree Padma Ground Floor Plan Spread" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <h4 className="gallery-item-title">{"Ground Floor Parking & Park"}</h4>
                  <p className="gallery-item-desc">Allotted stilt parking bays (A-1..8, B-1..8, C-1..8), Green Gym, Children's Play Area, and Seating Area.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-5.webp" data-zoom-alt="Shree Padma Typical Floor Plan (1st to 4th Floor)">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-5.webp" alt="Shree Padma Typical Floor Plan Spread" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <h4 className="gallery-item-title">{"Typical Floor Plans (A, B & C)"}</h4>
                  <p className="gallery-item-desc">{"Dimensioned 2 & 3 BHK apartment floor plans across First to Fourth floors for all three wings."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-padma/assets/images/page-6.webp" data-zoom-alt={"Shree Padma Amenities, Specifications & Location Map"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-padma/assets/images/page-6.webp" alt="Shree Padma Specifications and Location Plan Spread" loading="lazy" width={2880} height={1027} />
                  <div className="gallery-zoom-badge" title="Click to view high-resolution spread">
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
                  <span className="gallery-item-tag">Brochure Spread 06</span>
                  <h4 className="gallery-item-title">{"Amenities, Specs & Location"}</h4>
                  <p className="gallery-item-desc">Complete construction specifications, special amenities showcase, verified distances, and Indira Nagar map.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete Original Official Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document preserved from Shreeyog Builders official archives (MahaRERA: P51600019778)</span>
              </div>
              <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
        <section className="brochure-section section-alt" id="compliance">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Professional Team • Regulatory Credentials</span>
              <h2 className="section-title">
                Project{' '}
                <strong>{"Consultants & MahaRERA"}</strong>
              </h2>
              <p className="section-lead">{' '}Engineered and certified by experienced architectural, structural, and legal consultants with transparent MahaRERA registration.{' '}</p>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-role-eyebrow">Architect</div>
                <h3 className="team-name">Ar. Umesh Bagul</h3>
                <p className="team-phone">Ph.: 0253 - 2579667</p>
                <p className="team-desc">{"Master architectural planning, three-wing natural ventilation, and spacious 2 & 3 BHK apartment layouts."}</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">R.C.C. Designer</div>
                <h3 className="team-name">Er. Bhavesh Patel</h3>
                <p className="team-phone">Ph.: 0253 - 2311756</p>
                <p className="team-desc">M-20 grade structural engineering, covered stilt frame stability, and seismic-compliant design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">Legal Advisor</div>
                <h3 className="team-name">Adv. Subodh Shah</h3>
                <p className="team-phone">Ph.: 0253 - 2312638</p>
                <p className="team-desc">Title verification, legal search documentation, and transparent property conveyancing.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">{"Builders & Land Developers"}</div>
                <h3 className="team-name">KALE B. M.</h3>
                <p className="team-phone">Ph.: 0253 (O) 2310351</p>
                <p className="team-desc">{"Shreeyog Builders & Land Developers • Since 1992 • Member of CREDAI, NAREDCO, BAI & CRISIL Rated Company."}</p>
              </div>
            </div>
            <div className="team-office-card" style={{ marginTop: "2.5rem" }}>
              <div className="office-brand-col">
                <div className="office-developer-badge">{"Builders & Land Developers • Since 1992"}</div>
                <h3 className="office-firm-name">KALE B. M.</h3>
                <div className="office-company-tag">{"Shreeyog Builders & Land Developers"}</div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", background: "rgba(154,107,47,0.08)", padding: "0.4rem 0.85rem", borderRadius: "4px", border: "1px solid rgba(154,107,47,0.22)" }}>
                  <span style={{ fontWeight: "700", color: "#7E5521", fontSize: "0.84rem" }}>MahaRERA Reg.: P51600019778</span>
                  {' '}
                  <span style={{ fontSize: "0.76rem", color: "#5E5852" }}>• maharera.mahaonline.gov.in</span>
                </div>
              </div>
              <div className="office-details-col">
                <div className="office-detail-row">
                  <span className="office-detail-label">Developer Office Address (As Printed in Brochure)</span>
                  <p className="office-detail-value">101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">Official Contact Numbers</span>
                  <p className="office-detail-value">Ph.: 0253 (O) 2310351 • Mob.: +91 98235 34751, +91 99224 04237</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">{"Email & Web"}</span>
                  <p className="office-detail-value">Mail: shreeyog51@gmail.com • Visit us: www.shreeyogbuilders.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-enquiry-inpage" id="enquiry">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Direct Developer Contact • Site Visits</span>
              <h2 className="section-title">
                {"Project Enquiries &"}{' '}
                <strong>Bookings</strong>
              </h2>
              <p className="section-lead">{' '}Connect directly with Shreeyog Builders regarding Shree Padma in Indira Nagar, Nashik, or schedule an on-site walkthrough.{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <div className="enquiry-info-header">
                  <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                  <h2 className="enquiry-title enquiry-info-title">
                    Enquire About{' '}
                    <strong>Shree Padma</strong>
                  </h2>
                  <p className="enquiry-subtitle enquiry-info-desc">{' '}Speak directly with our team for official floor plan documentation, architectural details, and site visit scheduling.{' '}</p>
                </div>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Since 1992 • MahaRERA Reg. No.: P51600019778</span>
                </div>
                <div className="enquiry-contact-list">
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="contact-lbl enquiry-contact-label">Official Contact Numbers</span>
                      <div className="contact-links-row">
                        <a href="tel:02532310351" className="enquiry-tel-link">0253 2310351</a>
                        {' '}
                        <span className="contact-sep">•</span>
                        {' '}
                        <a href="tel:+919823534751" className="enquiry-tel-link">+91 98235 34751</a>
                        {' '}
                        <span className="contact-sep">•</span>
                        {' '}
                        <a href="tel:+919922404237" className="enquiry-tel-link">+91 99224 04237</a>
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
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Padma" className="enquiry-mail-link">shreeyog51@gmail.com</a>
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
                      <a href="https://maps.google.com/?q=Cambridge+School,+Indira+Nagar,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Opp. Cambridge School, Indira Nagar, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Office: 101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-sidebar-footer enquiry-badge-note">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  {' '}
                  <span>Direct developer assistance • CRISIL Rated Company • MahaRERA P51600019778</span>
                </div>
              </div>
              <div className="enquiry-card-form enquiry-form-panel">
                <div className="enquiry-tabs modal-tab-row" role="tablist">
                  <button type="button" className="enquiry-tab modal-tab-btn active" data-tab="inquiry" role="tab" aria-selected="true">Project Enquiry</button>
                  <button type="button" className="enquiry-tab modal-tab-btn" data-tab="visit" role="tab" aria-selected="false">Schedule Site Visit</button>
                </div>
                <form className="enquiry-form modal-form" id="brochureEnquiryForm">
                  <input type="hidden" name="project" defaultValue="Shree Padma" />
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
                    <textarea id="enqMessage" name="message" rows="3" placeholder="Tell us about your requirements (e.g. 2 BHK, 3 BHK, preferred wing A/B/C)..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn enquiry-submit-btn" id="submitEnquiryBtn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {' '}
                    <span>Submit Request</span>
                  </button>
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Padma has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-padma/assets/logo-light.webp" alt="Shree Padma Logo" className="footer-logo-img" width={1380} height={740} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Premium Flats by Shreeyog Builders & Land Developers opposite Cambridge School, Indira Nagar, Nashik. MahaRERA Reg. No.: P51600019778."}{' '}</p>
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
                <p className="footer-contact-item">101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.</p>
                <p className="footer-contact-item">Phone: 0253 2310351 • +91 98235 34751 • +91 99224 04237</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.25rem" }}>
                  <a href="/projects/shree-padma/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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
              <p className="footer-disclaimer">Disclaimer: The contents of the original brochure have no legal binding; all architectural plans, images, and specifications are preserved from official Shree Padma brochure records.</p>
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

export default function ShreePadma() {
  const ready = usePageSetup({
    title: "Shree Padma — Completed 2 & 3 BHK Premium Flats in Indira Nagar, Nashik | Shreeyog Builders",
    description: "Explore Shree Padma by Shreeyog Builders & Land Developers. Completed 2 & 3 BHK premium flats Opp. Cambridge School, Indira Nagar, Nashik. MahaRERA Reg. P51600019778. View floor plans and download official brochure.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreePadmaContent /> : null;
}

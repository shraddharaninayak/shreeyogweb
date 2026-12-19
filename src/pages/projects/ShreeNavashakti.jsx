import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-navashakti.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNavashaktiContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Navashakti — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/shree-navashakti/assets/logo.webp" alt={"Shree Navashakti 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={1271} height={679} />
          </a>
          <div className="sidebar-location">Bhabha Nagar, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Land Developers"}</div>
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
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">Regulatory Compliance</span>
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
            <a href="/projects/shree-navashakti/brochure.pdf" download="Shree-Navashakti-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
          <div className="mobile-header-brand">Shree Navashakti</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-navashakti/brochure.pdf" download="Shree-Navashakti-Brochure.pdf" className="mobile-header-btn" title="Download Brochure">
              <span>PDF</span>
            </a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
            <div className="header-project-title">{"Shree Navashakti — 2 & 3 BHK Luxurious Flats"}</div>
          </div>
          <div className="header-meta-right">
            <div className="header-rera-badge">
              {' '}MahaRERA:{' '}
              <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">P51600022623</a>
            </div>
            <a href="/projects/shree-navashakti/brochure.pdf" download="Shree-Navashakti-Brochure.pdf" className="header-btn header-btn--outline">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Navashakti">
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
                <img src="/projects/shree-navashakti/assets/images/elevation.jpg" alt="Shree Navashakti Architectural Elevation" className="hero-visual-img" width={711} height={493} fetchPriority="high" />
              </div>
              <div className="hero-content">
                <span className="hero-tagline">Peaceful Living for Infinity Recognition of Your Divine Soul</span>
                <h1 className="hero-title">Shree Navashakti</h1>
                <div className="hero-subtitle">{"2 & 3 BHK Luxurious Residences"}</div>
                <p className="hero-description">{' '}{"Carefully conceptualized and executed by Shreeyog Builders & Developers, Shree Navashakti reflects over 27 years of uncompromising construction quality. Located opposite Dr. Homi Bhabha Garden at Navshakti Chowk, Bhabha Nagar in Nashik, it offers an elevated standard of comfort, natural light, and architectural grace."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Configuration</span>
                    {' '}
                    <span className="hero-spec-value">{"2 & 3 BHK"}</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Structure</span>
                    {' '}
                    <span className="hero-spec-value">G + 4 Floors</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Location</span>
                    {' '}
                    <span className="hero-spec-value">Bhabha Nagar, Nashik</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Navashakti" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Book Site Visit</span>
                  </button>
                  <a href="/projects/shree-navashakti/brochure.pdf" download="Shree-Navashakti-Brochure.pdf" className="header-btn header-btn--outline" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
                  <span className="section-eyebrow">Shreeyog Heritage</span>
                  <h2 className="section-title">
                    Built on Trust,{' '}
                    <strong>Shaped by Quality</strong>
                  </h2>
                </div>
                <p>{' '}{"\"Shreeyog Builders & Developers\", a construction company was formed with a vision to change the face of property development in Nashik. The firm has built a solid reputation with rock-solid experience in building luxurious residential & commercial projects at Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar & Rajiv Nagar in Nashik."}{' '}</p>
                <p>{' '}{"Our constant adherence to meticulous planning, superior design, modern amenities, excellence in quality, and timely completion has made Shreeyog synonymous with quality construction & reliability."}{' '}</p>
                <div className="legacy-pillars">
                  <div className="pillar-card">
                    <div className="pillar-num">01</div>
                    <div className="pillar-title">Quality Construction</div>
                    <div className="pillar-desc">M20 grade RCC framed structure engineered as per IS standards with natural red soil bricks / eco blocks.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">02</div>
                    <div className="pillar-title">Transparent Deal</div>
                    <div className="pillar-desc">Crystal clear legal titles, approved building sanctions, and MahaRERA registered peace of mind.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">03</div>
                    <div className="pillar-title">Customer Satisfaction</div>
                    <div className="pillar-desc">Equipped with complete ready-to-move provisions: modular kitchen trolley, solar water heating, and water purifier.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">04</div>
                    <div className="pillar-title">Social Awareness</div>
                    <div className="pillar-desc">Rooftop solar lighting system ensuring zero common electricity bills and eco-friendly sustainable living.</div>
                  </div>
                </div>
              </div>
              <div className="legacy-image-wrap" data-zoom-img="/projects/shree-navashakti/assets/images/page-2.webp" data-zoom-alt="Shree Navashakti Heritage Brochure Page">
                <img src="/projects/shree-navashakti/assets/images/page-2.webp" alt={"Shree Navashakti Heritage & Vision"} width={2880} height={1456} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Elevation & Design"}</span>
              <h2 className="section-title">
                Contemporary Facade,{' '}
                <strong>Enduring Design</strong>
              </h2>
              <p className="section-lead">{' '}Shree Navashakti presents a clean, contemporary facade combining crisp geometric lines, vertical privacy louvers, deep sit-out balconies, and textured exterior finishes.{' '}</p>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/shree-navashakti/assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Navashakti">
              <img src="/projects/shree-navashakti/assets/images/elevation.jpg" alt="Shree Navashakti Building Elevation" className="architecture-img" width={711} height={493} loading="lazy" decoding="async" />
            </div>
            <div className="architecture-features">
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="arch-feat-title">M20 Grade RCC Frame</div>
                <div className="arch-feat-desc">Designed according to IS Seismic Code standards with certified RCC structure by expert structural engineers.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </div>
                <div className="arch-feat-title">Maximum Natural Light</div>
                <div className="arch-feat-desc">Strategically planned 3-side open exposures allowing generous daylight and cross ventilation into every residence.</div>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                </div>
                <div className="arch-feat-title">Vastu Compliant Layout</div>
                <div className="arch-feat-desc">Meticulously planned living spaces harmonizing positive energy flow, spatial privacy, and functional ergonomics.</div>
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
                <strong>{"Master Layout & Parking"}</strong>
              </h2>
              <p className="section-lead">{' '}Generous 9.00 M wide approach road, dedicated watchman cabin with private toilet (11'4" x 10'0"), landscaped perimeter, and demarcated parking slots for every flat.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-navashakti/assets/images/ground-floor-plan.webp" data-zoom-alt="Shree Navashakti Ground Floor Plan">
                <img src="/projects/shree-navashakti/assets/images/ground-floor-plan.webp" alt="Ground Floor Parking and Lobby Layout" width={2880} height={640} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-label">Access Road</div>
                  <div className="plan-detail-val">Proposed 9.00 Meter Wide Road</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Security & Watchman"}</div>
                  <div className="plan-detail-val">Dedicated Watchman's Room (11'4" x 10'0") with Toilet</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Circulation & Lift"}</div>
                  <div className="plan-detail-val">Automatic 4-Person Elevator (5'3" x 5'3") with Battery Backup</div>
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
              <p className="section-lead">{' '}Carefully engineered unit layouts featuring zero wasted space, well-appointed living rooms with sit-out balconies, master bedrooms with attached baths, utility-equipped kitchens, and independent entry privacy.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-navashakti/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Navashakti Typical Floor Plan">
                <img src="/projects/shree-navashakti/assets/images/typical-floor-plan.webp" alt="Typical Floor Plan (1st to 4th Floor)" width={2880} height={845} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-label">Residences Per Floor</div>
                  <div className="plan-detail-val">4 Carefully Spaced Units (101–104 to 401–404)</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Balcony & Sit-out"}</div>
                  <div className="plan-detail-val">Attached Living Room Sit-out Balconies (up to 10'6" x 6'0")</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Privacy & Ventilation"}</div>
                  <div className="plan-detail-val">{"3-Side Open Ventilation & Separate Kitchen Utility (9'0\" x 4'6\")"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Lifestyle & Inclusions"}</span>
              <h2 className="section-title">
                Complete{' '}
                <strong>Ready-to-Move Amenities</strong>
              </h2>
              <p className="section-lead">{' '}Shree Navashakti delivers complete everyday conveniences built right in — from solar systems to kitchen trolleys and party terrace provisions.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">Solar Energy Systems</h3>
                </div>
                <ul className="specs-list">
                  <li>Solar water heating connection for each flat's bathroom.</li>
                  <li>Rooftop solar lighting system ensuring zero common electricity bill.</li>
                  <li>Clean, sustainable energy for eco-friendly modern living.</li>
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
                  <h3 className="specs-card-title">Kitchen Inclusions</h3>
                </div>
                <ul className="specs-list">
                  <li>Modern stainless steel modular kitchen trolley.</li>
                  <li>L-shape or parallel polished granite platform with full-height wall tiles dado.</li>
                  <li>Pre-installed Aqua guard water purifier.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Security & Surveillance"}</h3>
                </div>
                <ul className="specs-list">
                  <li>CCTV surveillance camera coverage in entire parking and ground zone.</li>
                  <li>Dedicated watchman room with toilet on the ground floor.</li>
                  <li>Good quality M.S. security safety gate for main door and CD gate for entrance lobby.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                      <line x1="15" y1="3" x2="15" y2="21" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">Ready-To-Live Essentials</h3>
                </div>
                <ul className="specs-list">
                  <li>Complete tube light sets, bulbs, ceiling fans, and curtain rods with curtains.</li>
                  <li>Cloth dryer stand, door mats, bucket, broom, dustbin, and bath accessories.</li>
                  <li>Separate individual letter box and designer nameplate for each flat.</li>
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
                  <h3 className="specs-card-title">{"Recreation & Terrace"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Top party terrace equipped with wash basin and water arrangement for family functions.</li>
                  <li>Basketball practice ring for kids and youth.</li>
                  <li>Good quality Victoria sitting benches in the landscaped garden area.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Vertical Transit & Media"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Automatic 4-person passenger elevator with battery descent backup.</li>
                  <li>Common TATA Sky central dish connectivity.</li>
                  <li>Covered and paved car parking space demarcated for each residence.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Craftsmanship & Finishes"}</span>
              <h2 className="section-title">
                Comprehensive{' '}
                <strong>Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Every material is selected for durability, aesthetic elegance, and long-term peace of mind.{' '}</p>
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
                  <li>M20 Grade R.C.C. earthquake-resistant framed structure with superior finish.</li>
                  <li>Brickwork in natural red soil bricks or eco-light blocks for thermal insulation.</li>
                  <li>External weather-proof exterior plastic paint; internal smooth tractor emulsion plastic finish.</li>
                  <li>{"Staircase, landing & lift lobby areas carefully planned with premium common finishes."}</li>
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
                  <h3 className="specs-card-title">{"Flooring & Tiling"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Premium vitrified flooring and wall tiles of Johnson or RAK brand.</li>
                  <li>Anti-skid designer ceramic tile flooring for sit-out terraces and bathrooms.</li>
                  <li>Polished granite door and window frames on all four sides.</li>
                  <li>Full-height designer glazed ceramic tiles dado in all bathrooms and toilets.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                      <line x1="15" y1="3" x2="15" y2="21" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Doors & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Box-type plywood door frames with both-side high-pressure decorative laminate.</li>
                  <li>Both-side laminated flush door shutters for all bedrooms and main entrance door.</li>
                  <li>Powder-coated aluminum sliding windows with granite framing on all four sides.</li>
                  <li>M.S. safety door and security grill for complete family peace of mind.</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Plumbing & Sanitary"}</h3>
                </div>
                <ul className="specs-list">
                  <li>ISI mark PVC plumbing materials with premium chrome-plated (CP) fittings.</li>
                  <li>Each toilet equipped with branded wash basin, mirror, and complete bath accessories.</li>
                  <li>Granite framing around all toilet door and window openings.</li>
                  <li>{"Concealed hot & cold water piping connected to the central solar water heating system."}</li>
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
                Navshakti Chowk,{' '}
                <strong>Bhabha Nagar, Nashik</strong>
              </h2>
              <p className="section-lead">{' '}Ideally placed opposite Dr. Homi Bhabha Garden at Navshakti Chowk, Shree Navashakti puts prime highways, elite schools, top healthcare, and shopping within quick reach.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/shree-navashakti/assets/images/location-map.webp" data-zoom-alt="Shree Navashakti Location Map">
                <img src="/projects/shree-navashakti/assets/images/location-map.webp" alt="Shree Navashakti Location Map Bhabha Nagar Nashik" width={1605} height={1763} loading="lazy" decoding="async" />
              </div>
              <div className="landmarks-card">
                <h3 className="landmarks-title">Key Connectivity Distances</h3>
                <div className="landmarks-list">
                  <div className="landmark-item">
                    <span className="landmark-name">{"Navshakti Chowk & Bhabha Nagar Garden"}</span>
                    {' '}
                    <span className="landmark-time">Opposite / 0 Min</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Mumbai Naka Junction & Trimbak Road"}</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai-Agra National Highway (NH-3)</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mahamarg Central Bus Stand</span>
                    {' '}
                    <span className="landmark-time">3 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Sahyadri Superspeciality Hospital</span>
                    {' '}
                    <span className="landmark-time">3 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"City Center Mall & Govind Nagar"}</span>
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
        <section className="brochure-section" id="credentials">
          <div className="section-container">
            <div className="compliance-banner">
              <div className="compliance-grid">
                <div>
                  <span className="section-eyebrow" style={{ color: "var(--nk-saffron)" }}>Official Verification</span>
                  <h2 className="compliance-title">MahaRERA Registered Landmark</h2>
                  <p className="compliance-text">{' '}Shree Navashakti is registered under the Maharashtra Real Estate Regulatory Authority. All project approvals, building sanctions, layout plans, and legal clearances are verified and fully compliant with statutory norms.{' '}</p>
                </div>
                <div className="rera-box">
                  <div className="rera-box-label">MahaRERA Registration No.</div>
                  <div className="rera-box-num">P51600022623</div>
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
            <h3 className="modal-title">Experience Shree Navashakti</h3>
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

export default function ShreeNavashakti() {
  const ready = usePageSetup({
    title: "Shree Navashakti — 2 & 3 BHK Luxurious Flats | Shreeyog Builders",
    description: "Explore Shree Navashakti by Shreeyog Builders — 2 & 3 BHK Luxurious Residences at Navshakti Chowk, Opposite Dr. Homi Bhabha Garden, Bhabha Nagar, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & MahaRERA P51600022623.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNavashaktiContent /> : null;
}

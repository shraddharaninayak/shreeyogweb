import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-anant.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeAnantContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Anant — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/anant-brochure/assets/logo.webp" alt={"Shree Anant 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={932} height={509} />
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
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">Specifications</span>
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
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return" title="All Projects Catalog">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>← All Projects</span>
          </Link>
          <div className="sidebar-actions">
            <a href="/projects/anant-brochure/brochure.pdf" download="Shree-Anant-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Anant">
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
          <div className="mobile-header-brand">Shree Anant</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/anant-brochure/brochure.pdf" download="Shree-Anant-Brochure.pdf" className="mobile-header-btn" title="Download Brochure">
              <span>PDF</span>
            </a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Anant">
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
            <div className="header-project-title">{"Shree Anant — 2 & 3 BHK Luxurious Flats"}</div>
          </div>
          <div className="header-meta-right">
            <div className="header-rera-badge">
              {' '}MahaRERA:{' '}
              <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">P51600022962</a>
            </div>
            <a href="/projects/anant-brochure/brochure.pdf" download="Shree-Anant-Brochure.pdf" className="header-btn header-btn--outline">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Anant">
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
                <img src="/projects/anant-brochure/assets/images/elevation.jpg" alt="Shree Anant Architectural Elevation" className="hero-visual-img" width={2440} height={1912} fetchPriority="high" />
              </div>
              <div className="hero-content">
                <span className="hero-tagline">A Tradition of Excellence</span>
                <h1 className="hero-title">Shree Anant</h1>
                <div className="hero-subtitle">{"2 & 3 BHK Luxurious Residences"}</div>
                <p className="hero-description">{' '}{"Carefully conceptualized and executed by Shreeyog Builders & Developers, Shree Anant reflects over two decades of uncompromising construction quality. Located in the coveted residential enclave of Indira Nagar, Nashik, it offers an elevated standard of comfort, light, and architectural grace."}{' '}</p>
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
                    <span className="hero-spec-value">Indira Nagar</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Anant" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Book Site Visit</span>
                  </button>
                  <a href="/projects/anant-brochure/brochure.pdf" download="Shree-Anant-Brochure.pdf" className="header-btn header-btn--outline" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
                    <div className="pillar-desc">Uncompromising structural standards and earthquake-resistant engineering.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">02</div>
                    <div className="pillar-title">Transparent Deal</div>
                    <div className="pillar-desc">Crystal clear legal titles, approved sanctions, and MahaRERA registered peace of mind.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">03</div>
                    <div className="pillar-title">Customer Satisfaction</div>
                    <div className="pillar-desc">Thoughtfully designed living spaces tailored around everyday comfort and elegance.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">04</div>
                    <div className="pillar-title">Social Awareness</div>
                    <div className="pillar-desc">Solar water heating, rainwater harvesting, and sustainable living integration.</div>
                  </div>
                </div>
              </div>
              <div className="legacy-image-wrap" data-zoom-img="/projects/anant-brochure/assets/images/page2_full.webp" data-zoom-alt={"Shree Anant Architecture & Legacy Page"}>
                <img src="/projects/anant-brochure/assets/images/elevation.jpg" alt="Shree Anant Architectural Perspective" width={2440} height={1912} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Elevation & Design"}</span>
              <h2 className="section-title">
                Aesthetic Harmony,{' '}
                <strong>Enduring Design</strong>
              </h2>
              <p className="section-lead">{' '}Shree Anant presents a clean, contemporary facade combining crisp geometric lines, deep balconies, and textured exterior finishes for optimal thermal comfort and weather resistance.{' '}</p>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/anant-brochure/assets/images/elevation.jpg" data-zoom-alt="High Resolution Elevation of Shree Anant">
              <img src="/projects/anant-brochure/assets/images/elevation.jpg" alt="Shree Anant Building Elevation" className="architecture-img" width={2440} height={1912} loading="lazy" decoding="async" />
            </div>
            <div className="architecture-features">
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="arch-feat-title">Earthquake Resistant Frame</div>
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
                <strong>Master Layout</strong>
              </h2>
              <p className="section-lead">{' '}Generous 9.00 M wide approach road, dedicated security cabin, landscaped boundary perimeter, and smooth vehicular circulation with shaded parking slots.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/anant-brochure/assets/images/ground-floor-plan.webp" data-zoom-alt="Shree Anant Ground Floor Plan">
                <img src="/projects/anant-brochure/assets/images/ground-floor-plan.webp" alt="Ground Floor Parking and Lobby Layout" width={2880} height={2036} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-label">{"Security & Entrance"}</div>
                  <div className="plan-detail-val">{"Dedicated Watchman Cabin & Main Gate"}</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Circulation & Lift"}</div>
                  <div className="plan-detail-val">{"Designer Lobby & High-Speed Elevator"}</div>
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
              <p className="section-lead">{' '}Optimally engineered unit layouts featuring zero wasted space, well-appointed living rooms, extended terraces, master bedrooms with attached baths, and utility-equipped kitchens.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/anant-brochure/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Anant Typical Floor Plan">
                <img src="/projects/anant-brochure/assets/images/typical-floor-plan.webp" alt="Typical Floor Plan (1st to 4th Floor)" width={2880} height={2036} loading="lazy" decoding="async" />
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
                  <div className="plan-detail-val">6 Carefully Spaced Units</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Balcony & Terrace"}</div>
                  <div className="plan-detail-val">{"Attached Living & Bedroom Balconies"}</div>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Privacy Factor</div>
                  <div className="plan-detail-val">Independent Door Entrances</div>
                </div>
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
                  <li>R.C.C. earthquake resistant framed structure as per IS specifications.</li>
                  <li>6" thick external brickwork and 4" internal brick partitions.</li>
                  <li>Sand-faced exterior plaster with weather-shield protective paint.</li>
                  <li>Smooth gypsum / Neeru finish internal plaster for walls.</li>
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
                  <li>Premium 32" x 32" vitrified tiles in all living spaces, bedrooms, and kitchen.</li>
                  <li>Anti-skid designer ceramic tile flooring for terraces and bathrooms.</li>
                  <li>Polished black granite kitchen platform with stainless steel sink (Nirali / equivalent).</li>
                  <li>{"Glazed ceramic tiles dado up to lintel level in kitchen & bathrooms."}</li>
                  <li>Provision for water purifier and exhaust fan connections.</li>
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
                  <li>Attractive laminate main entrance door with brass/SS designer fittings and night latch.</li>
                  <li>Waterproof flush doors for toilets with cylindrical locks.</li>
                  <li>Powder-coated aluminum sliding windows with mosquito mesh and safety grills.</li>
                  <li>Natural granite stone window sills on all four sides.</li>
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
                  <li>Concealed copper wiring with premium modular switches (Legrand / Anchor).</li>
                  <li>Dedicated TV, telephone, and broadband internet conduit points.</li>
                  <li>Adequate AC electrical points in master bedrooms.</li>
                  <li>Concealed CPVC/UPVC plumbing with Jaquar or equivalent CP fittings.</li>
                  <li>{"Designer branded sanitaryware (Cera / Hindware) with hot & cold mixer."}</li>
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
                  <h3 className="specs-card-title">{"Eco & Campus Amenities"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Central solar water heating system connected to master bathroom.</li>
                  <li>Rainwater harvesting system to maintain ground water table.</li>
                  <li>Automatic passenger elevator with battery backup system.</li>
                  <li>Rooftop solar provision and energy-efficient LED campus illumination.</li>
                  <li>{"Basketball practice ring & children's recreational area."}</li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Security & Convenience"}</h3>
                </div>
                <ul className="specs-list">
                  <li>Video door phone system for each flat for controlled visitor entry.</li>
                  <li>Dedicated 24x7 security cabin at the entrance gate.</li>
                  <li>Inverter wiring backup provision in all residences.</li>
                  <li>Covered and paved car parking with well-demarcated bays.</li>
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
              <p className="section-lead">{' '}Ideally placed opposite LIC Colony and near Manas Hospital, Shree Anant puts prime highways, elite schools, top healthcare, and shopping within quick reach.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/anant-brochure/assets/images/location-map.webp" data-zoom-alt="Shree Anant Location Map">
                <img src="/projects/anant-brochure/assets/images/location-map.webp" alt="Shree Anant Location Map Indira Nagar Nashik" width={2880} height={2036} loading="lazy" decoding="async" />
              </div>
              <div className="landmarks-card">
                <h3 className="landmarks-title">Key Connectivity Distances</h3>
                <div className="landmarks-list">
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai-Agra National Highway (NH-3)</span>
                    {' '}
                    <span className="landmark-time">2 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Manas Hospital</span>
                    {' '}
                    <span className="landmark-time">1 Min</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"LIC Colony & Jogging Track"}</span>
                    {' '}
                    <span className="landmark-time">Walking Distance</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">{"Govind Nagar & City Centre Mall"}</span>
                    {' '}
                    <span className="landmark-time">7 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Guru Govind Singh College</span>
                    {' '}
                    <span className="landmark-time">4 Mins</span>
                  </div>
                  <div className="landmark-item">
                    <span className="landmark-name">Mumbai Naka (City Center)</span>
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
                  <span className="section-eyebrow" style={{ color: "var(--nk-saffron)" }}>Official Verification</span>
                  <h2 className="compliance-title">MahaRERA Registered Landmark</h2>
                  <p className="compliance-text">{' '}Shree Anant is registered under the Maharashtra Real Estate Regulatory Authority. All project approvals, building sanctions, layout plans, and legal clearances are verified and compliant with statutory norms.{' '}</p>
                </div>
                <div className="rera-box">
                  <div className="rera-box-label">MahaRERA Registration No.</div>
                  <div className="rera-box-num">P51600022962</div>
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
            <h3 className="modal-title">Experience Shree Anant</h3>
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

export default function ShreeAnant() {
  const ready = usePageSetup({
    title: "Shree Anant — 2 & 3 BHK Luxurious Flats | Shreeyog Builders",
    description: "Explore Shree Anant by Shreeyog Builders — 2 & 3 BHK Luxurious Residential Landmarks in Indira Nagar, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & MahaRERA P51600022962.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeAnantContent /> : null;
}

import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-chintamani.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-chintamani.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeChintamaniContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-chintamani/assets/logo-light.webp" alt="Shree Chintamani Logo" className="sidebar-logo-img" width={865} height={325} />
          </div>
          <div className="sidebar-location-sub">Near Nirmala Convent, Gangapur Rd, Nashik</div>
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
          <Link to="/" className="sidebar-btn-return">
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
          <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Chintamani">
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
          <div className="mobile-header-brand">Shree Chintamani</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Chintamani">Enquire</button>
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
            <ProjectTopLinks />
            {' '}
            <span className="header-project-title">{"Shree Chintamani — 2 & 3 BHK Apartments"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Completed Residential Landmark</span>
            {' '}
            <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Chintamani">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-chintamani/assets/images/elevation.webp" data-zoom-alt="Shree Chintamani Architectural Perspective">
                <img src="/projects/shree-chintamani/assets/images/elevation.webp" alt="Shree Chintamani 3D Elevation Perspective" className="hero-visual-img" width={1024} height={714} fetchPriority="high" />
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
                  <strong>Chintamani</strong>
                </h1>
                <p className="hero-tagline">{"2 & 3 BHK Apartments at Datta Chowk, Near Nirmala Convent, Gangapur Road, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Welcome to Shree Chintamani, a landmark completed residential address crafted by Shreeyog Builders & Land Developers. Set in the prestigious, tranquil locale of Gangapur Road, Shree Chintamani offers luxurious 2 & 3 BHK apartments fulfilled with happiness, peace of mind, and prosperity. Featuring a contemporary G+5 elevation, dedicated stilt parking, branded elevator, and unbeatable walking access to Nirmala Convent and Godapark nature corridor."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 & 3 BHK Homes"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Gangapur Road</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Structure</span>
                    {' '}
                    <strong className="spec-value">G+5 Storeys with Lift</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Status</span>
                    {' '}
                    <strong className="spec-value">Delivered Landmark</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Chintamani" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
              <p className="section-lead">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 19 years in building Luxurious Residential Projects at Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada and Rajiv Nagar, Nashik.”"}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-headline">{"Quality Construction & Rock-Solid Reliability"}</h3>
                <p className="legacy-text">{' '}The Shreeyog constant in meticulous planning, superior design, amenities, excellence in quality and timely completion have made them synonymous with quality construction and rock-solid reliability across Nashik.{' '}</p>
                <p className="legacy-text">{' '}Shree Chintamani is situated in the cool, verdant atmosphere of Gangapur Road, just off Datta Chowk on Nirmala Convent Road. In the immediate vicinity are renowned schools, markets, hospitals, temples, and daily conveniences reachable in just a couple of minutes.{' '}</p>
                <p className="legacy-text">{' '}Just think your basic daily needs — it is right within your reach. This is one of the most self-contained, serene and complete places to live in. The project is well-planned with modern luxurious amenities to suit your gracious lifestyle.{' '}</p>
                <div className="legacy-pillars">
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">19+</div>
                    <div className="pillar-label">{"Years of Developer Heritage & Excellence"}</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">100%</div>
                    <div className="pillar-label">Vastu-Compliant Space Planning</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">150 m</div>
                    <div className="pillar-label">{"Walking Distance to Datta Chowk & Gangapur Road"}</div>
                  </div>
                </div>
              </div>
              <div className="legacy-quote-card">
                <div className="quote-mark">“</div>
                <p className="quote-body">{' '}{"The prestigious location for your Home fulfilled with Happiness.. Peace of mind.. & Prosperity! Enjoy the elegance of vastu, luxury, and neighbourhood."}{' '}</p>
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
              <span className="section-eyebrow">Design Philosophy • Modern Elevation</span>
              <h2 className="section-title">
                {"Contemporary Elevation &"}{' '}
                <strong>Engineered Precision</strong>
              </h2>
              <p className="section-lead">{' '}Ground-level covered stilt parking topped with 5 upper residential floors, showcasing an elegant golden-sand and white facade, expansive private balconies, earthquake-resistant RCC frame, and abundant natural ventilation.{' '}</p>
            </div>
            <div className="arch-stats-grid">
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                      <line x1="9" y1="22" x2="9" y2="2" />
                      <line x1="15" y1="22" x2="15" y2="2" />
                      <line x1="4" y1="12" x2="20" y2="12" />
                      <line x1="4" y1="7" x2="20" y2="7" />
                      <line x1="4" y1="17" x2="20" y2="17" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">G+5</div>
                </div>
                <h3 className="arch-stat-title">Floors Structure</h3>
                <p className="arch-stat-desc">Ground stilt parking level plus 5 upper residential floors with dedicated passenger elevator and staircase.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">{"2 & 3 BHK"}</div>
                </div>
                <h3 className="arch-stat-title">Spacious Typology</h3>
                <p className="arch-stat-desc">Optimized vastu layouts with master bedroom suites, expansive living-dining rooms, and private sit-out balconies.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">20' (6.0m)</div>
                </div>
                <h3 className="arch-stat-title">Wide Road Approach</h3>
                <p className="arch-stat-desc">Smooth 20-foot wide approach road off Nirmala Convent Road and Datta Chowk for effortless vehicular access.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">Godapark</div>
                </div>
                <h3 className="arch-stat-title">Nature Corridor</h3>
                <p className="arch-stat-desc">Direct 2-minute proximity to the scenic Godavari riverfront walkway, lush tree-lined promenade, and clean air.</p>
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
              <p className="section-lead">{' '}Demarcated covered car parking spaces allocated for every apartment flat (flats 1 to 18), wide 20' (6.00 M) approach road, smooth vehicular turning radiuses, and direct elevator core access.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">Stilt Parking Floor Plan</h3>
                <p className="plan-card-sub">Numbered, demarcated car bays (1 to 18) • 20' (6.00 M) Wide Approach Road • Passenger Lift Core</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-chintamani/assets/images/stilt-parking-plan.webp" data-zoom-alt="Shree Chintamani Stilt Parking Floor Plan">
                <img src="/projects/shree-chintamani/assets/images/stilt-parking-plan.webp" alt="Shree Chintamani Stilt Parking Floor Plan" className="plan-showcase-img" width={2200} height={1900} loading="lazy" decoding="async" />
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
                  <span className="detail-note">Numbered parking bays (1 to 18) with smooth driveway maneuvering</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Road Frontage</span>
                  {' '}
                  <strong className="detail-value">20' (6.00 M) Wide Road</strong>
                  {' '}
                  <span className="detail-note">Wide approach road off Nirmala Convent Road for effortless access</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Vertical Transit</span>
                  {' '}
                  <strong className="detail-value">High-Speed Passenger Lift</strong>
                  {' '}
                  <span className="detail-note">Dedicated lift and open central staircase from ground stilt level</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Circulation</span>
                  {' '}
                  <strong className="detail-value">Smooth Turning Radiuses</strong>
                  {' '}
                  <span className="detail-note">Safe pedestrian pathways, compound wall, and decorative planters</span>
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
              <p className="section-lead">{' '}{"Typical 1st, 2nd, 3rd, 4th, and 5th residential floor layouts offering spacious 2 & 3 BHK configurations with separate living and dining zones, granite platform kitchens, and private sit-out terraces."}{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Typical 1st to 5th Floors</div>
                <h3 className="plan-card-title">{"Typical Floor Plan (2 & 3 BHK Residences)"}</h3>
                <p className="plan-card-sub">{"Flats 1 to 18 • Expansive Living & Dining • Private Balconies • Central Elevator Core"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-chintamani/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Chintamani Typical Floor Plan">
                <img src="/projects/shree-chintamani/assets/images/typical-floor-plan.webp" alt="Shree Chintamani Typical Floor Plan" className="plan-showcase-img" width={2700} height={1850} loading="lazy" decoding="async" />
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
                  <span className="detail-label">{"Living & Dining"}</span>
                  {' '}
                  <strong className="detail-value">11'0" x 17'0" • 16'0" x 11'0"</strong>
                  {' '}
                  <span className="detail-note">Grand entertainment space opening directly to private sit-out balconies</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">{"Master & Guest Bedrooms"}</span>
                  {' '}
                  <strong className="detail-value">11'0" x 12'0" • 12'7" x 12'0"</strong>
                  {' '}
                  <span className="detail-note">{"Airy master suites with dedicated attached bathroom & cross-ventilation"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">{"Kitchen & Dining"}</span>
                  {' '}
                  <strong className="detail-value">9'6" x 17'0" • 11'0" x 12'0"</strong>
                  {' '}
                  <span className="detail-note">{"Spacious layout with G20 granite platform, 4' glazed dado & dry utility"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Sit-Out Balconies</span>
                  {' '}
                  <strong className="detail-value">7'0" x 12'3" • 12'4" x 8'8"</strong>
                  {' '}
                  <span className="detail-note">Generous covered balconies offering picturesque neighborhood vistas</span>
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
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Chintamani to provide a complete, comfortable, and self-contained living experience.{' '}</p>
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
                  <p className="amenity-desc">Covered, demarcated car parking space allocated to each apartment flat on the ground stilt floor level.</p>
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
                  <p className="amenity-desc">Dedicated passenger elevator serving ground stilt level to all upper residential floors with power backup.</p>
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
                  <p className="amenity-desc">Reliable 24 hours water supply supported by municipal water connection and on-site borewell storage tanks.</p>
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
                  <h3 className="amenity-title">G20 Granite Kitchen Platform</h3>
                  <p className="amenity-desc">Polished G20 granite platform with stainless steel sink and 4' height glazed tile dado for effortless cleaning.</p>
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
                  <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and durable marble sills.</p>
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
                  <h3 className="amenity-title">7' Height Glazed Ceramic Tiles</h3>
                  <p className="amenity-desc">{"Designer glazed ceramic tiles up to 7' height in bathroom & toilet with PVC doors and solid marble frames."}</p>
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
                  <p className="amenity-desc">Concealed CPVC plumbing with branded sanitary fittings, brass bib cocks, and hot/cold wall mixer units.</p>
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
                  <p className="amenity-desc">Concealed copper electrification throughout the flat with telephone and cable TV points in the living room.</p>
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
                    {' '}{"G20 Granite platform with stainless steel sink & 4' height glazed tile dado."}
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}{"3-track powder coated aluminium sliding windows with mosquito net, M.S. safety grills & marble seal."}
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
                    {' '}Glazed tiles up to 7' height, concealed plumbing, and quality fittings with wall mixer.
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
                Prime Gangapur Road{' '}
                <strong>Location Map</strong>
              </h2>
              <p className="section-lead">{' '}Located at Datta Chowk on Nirmala Convent Road, Gangapur Road, Nashik - 422 013, surrounded by renowned schools, riverfront green parks, and prime commercial centers.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-chintamani/assets/images/location-map.webp" data-zoom-alt="Shree Chintamani Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-chintamani/assets/images/location-map.webp" alt="Shree Chintamani Location Plan Map" className="location-map-img" width={1550} height={1180} loading="lazy" decoding="async" />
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
                      <strong>Datta Chowk, Nirmala Convent Road</strong>
                      {' '}
                      <span>Opp. Mauli Hotel, Behind Siddhi Vinayak Appt., Gangapur Road, Nashik.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">150 m</div>
                    <div className="loc-info">
                      <strong>{"Gangapur Road & Datta Chowk"}</strong>
                      {' '}
                      <span>Direct arterial connection to Nashik's premier educational and residential spine.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">200 m</div>
                    <div className="loc-info">
                      <strong>Nirmala Convent High School</strong>
                      {' '}
                      <span>Prestigious educational institution reachable in just 2 minutes walking distance.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">300 m</div>
                    <div className="loc-info">
                      <strong>{"Horizon Academy & Chintamani Karyalaya"}</strong>
                      {' '}
                      <span>Well-known community venues and schools within immediate walking radius.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2 min</div>
                    <div className="loc-info">
                      <strong>{"Godavari River & Godapark Walkway"}</strong>
                      {' '}
                      <span>Scenic riverfront promenade, lush green trees, and tranquil jogging tracks.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">5 min</div>
                    <div className="loc-info">
                      <strong>{"Old Gangapur Naka & Canada Corner"}</strong>
                      {' '}
                      <span>Central commercial centers, shopping complexes, fine dining, and banking.</span>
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
              <p className="section-lead">{' '}Browse high-resolution scans of the original Shree Chintamani printed brochure, architectural renderings, floor layouts, and location drawings.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/page-1.webp" data-zoom-alt="Shree Chintamani Brochure Spread 01 - Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/page-1.webp" alt="Shree Chintamani Official Front Cover Spread" loading="lazy" width={2400} height={880} />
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
                  <h4 className="gallery-item-title">{"Cover & Location Map"}</h4>
                  <p className="gallery-item-desc">{"Title calligraphy, project emblem & strategic Gangapur Road vicinity location plan."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/page-2.webp" data-zoom-alt={"Shree Chintamani Brochure Spread 02 - Elevation & Floor Plan"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/page-2.webp" alt="Shree Chintamani Architectural Elevation Spread" loading="lazy" width={2400} height={880} />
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
                  <h4 className="gallery-item-title">{"Elevation & Typical Floor Plan"}</h4>
                  <p className="gallery-item-desc">{"Architectural 3D perspective with developer heritage and 2 & 3 BHK dimensional layout."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/page-3.jpg" data-zoom-alt={"Shree Chintamani Brochure Spread 03 - Amenities & Specs"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/page-3.jpg" alt="Shree Chintamani Amenities and Specifications Spread" loading="lazy" width={2400} height={880} />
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
                  <h4 className="gallery-item-title">{"Amenities & Specifications"}</h4>
                  <p className="gallery-item-desc">Official material specifications, certified engineering standards, and complete feature list.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/page-4.jpg" data-zoom-alt={"Shree Chintamani Brochure Spread 04 - Stilt Parking & Nature"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/page-4.jpg" alt="Shree Chintamani Stilt Parking and Nature Corridor Spread" loading="lazy" width={2400} height={880} />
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
                  <h4 className="gallery-item-title">{"Stilt Parking & Environment"}</h4>
                  <p className="gallery-item-desc">Detailed stilt parking plan with demarcated car slots and Godavari scenic nature atmosphere.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/elevation.webp" data-zoom-alt="Shree Chintamani Architectural Elevation">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/elevation.webp" alt="Shree Chintamani Architectural Elevation" loading="lazy" width={1024} height={714} />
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
              <div className="gallery-item" data-zoom-img="/projects/shree-chintamani/assets/images/godapark-nature.jpg" data-zoom-alt="Godapark Riverfront Nature Corridor">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-chintamani/assets/images/godapark-nature.jpg" alt="Godapark Riverfront Nature Corridor" loading="lazy" width={2880} height={2112} />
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
                  <span className="gallery-item-tag">Surroundings</span>
                  <h4 className="gallery-item-title">Godavari River Environment</h4>
                  <p className="gallery-item-desc">Verdant riverside landscape and clean air along Gangapur Road's most peaceful residential belt.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete Original Printed Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders official archives</span>
              </div>
              <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
                <div className="team-role-eyebrow">{"Builders & Developers"}</div>
                <h3 className="team-name">KALE B. M.</h3>
                <p className="team-phone">Ph: 0253 2310351</p>
                <p className="team-desc">19+ Years of trusted residential landmark delivery across premier Nashik locations.</p>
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
                  <p className="office-detail-value">Ph: 0253 2310351 • Mob: 94222 49751, 94231 75732</p>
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
              <p className="section-lead">{' '}{"Inquire directly about Shree Chintamani 2 & 3 BHK luxurious residences at Datta Chowk, Gangapur Road, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                <h2 className="enquiry-title enquiry-info-title">
                  Enquire About{' '}
                  <strong>Shree Chintamani</strong>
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
                        {' '}
                        <span className="contact-sep">•</span>
                        {' '}
                        <a href="tel:+919423175732" className="enquiry-tel-link">+91 94231 75732</a>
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
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Chintamani" className="enquiry-mail-link">shreeyog51@gmail.com</a>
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
                      <a href="https://maps.google.com/?q=Nirmala+Convent+Road,+Gangapur+Road,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Datta Chowk, Nirmala Convent Road, Gangapur Road, Nashik</a>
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
                  <input type="hidden" name="project" defaultValue="Shree Chintamani" />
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
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Chintamani has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-chintamani/assets/logo-light.webp" alt="Shree Chintamani Logo" className="footer-logo-img" width={865} height={325} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers at Datta Chowk, Near Nirmala Convent, Gangapur Road, Nashik."}{' '}</p>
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
                <p className="footer-contact-item">Phone: 0253 2310351 / 94222 49751 / 94231 75732</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.2rem" }}>
                  <a href="/projects/shree-chintamani/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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

export default function ShreeChintamani() {
  const ready = usePageSetup({
    title: "Shree Chintamani — 2 & 3 BHK Apartments, Gangapur Road, Nashik | Shreeyog Builders",
    description: "Explore Shree Chintamani by Shreeyog Builders & Land Developers. Completed 2 & 3 BHK luxurious apartments at Datta Chowk, near Nirmala Convent, Gangapur Road, Nashik. View floor plans, stilt parking, specifications and digital brochure.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeChintamaniContent /> : null;
}

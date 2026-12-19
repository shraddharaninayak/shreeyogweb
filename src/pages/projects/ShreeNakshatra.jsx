import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-nakshatra.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-nakshatra.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNakshatraContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop" aria-hidden="true"></div>
      <aside className="brochure-sidebar" id="brochureSidebar" aria-label="Project brochure navigation">
        <button type="button" className="sidebar-close-btn" id="sidebarCloseBtn" aria-label="Close navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="sidebar-branding">
          <a href="#overview" className="sidebar-logo-card" title="Shree Nakshatra Apartment — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/shree-nakshatra/assets/logo.webp" alt="Shree Nakshatra Apartment 2 BHK Apartment" className="sidebar-logo-img" width={852} height={327} />
          </a>
          <div className="sidebar-location">Takali Road, Nashik</div>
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
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-btn-return">
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>All Projects</span>
          </Link>
          <div className="sidebar-actions">
            <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline" title="Open official brochure PDF in browser">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Nakshatra">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {' '}
              <span>Enquire Now</span>
            </button>
          </div>
        </div>
      </aside>
      <header className="brochure-mobile-header" aria-label="Mobile Header">
        <button type="button" className="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open project navigation menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="mobile-header-brand">Shree Nakshatra</div>
        <ProjectTopLinks />
        <div className="mobile-header-actions">
          <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
          <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Nakshatra">Enquire</button>
        </div>
      </header>
      <main className="brochure-main-area">
        <header className="brochure-header">
          <div className="header-meta-left">
            <Link to="/projects" className="header-crumb-link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            <ProjectTopLinks />
            <div className="header-project-title">Shree Nakshatra — 2 BHK Apartment</div>
          </div>
          <div className="header-meta-right">
            <div className="header-rera-badge">{' '}Completed Residential Landmark{' '}</div>
            <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nakshatra">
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
                <img src="/projects/shree-nakshatra/assets/images/elevation.webp" alt="Shree Nakshatra Architectural Elevation" className="hero-visual-img" width={999} height={636} fetchPriority="high" />
              </div>
              <div className="hero-content">
                <span className="hero-tagline">A Glimmer of your own.. A Space Called HOME..!!</span>
                <h1 className="hero-title">Shree Nakshatra</h1>
                <div className="hero-subtitle">2 BHK Premium Apartments</div>
                <p className="hero-description">{' '}Own your star in the sky with Nakshatra — a symbol of your dreams and a mark of your achievement. Designed for those seeking superior architectural design with quality construction, and luxury with economy. Perfectly positioned near Takali Road and IT Park, Bhabha Nagar, Nashik.{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Configuration</span>
                    {' '}
                    <span className="hero-spec-value">2 BHK Apartments</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Structure</span>
                    {' '}
                    <span className="hero-spec-value">Ground + 4 Floors</span>
                  </div>
                  <div className="hero-spec-item">
                    <span className="hero-spec-label">Location</span>
                    {' '}
                    <span className="hero-spec-value">Takali Road, Nashik</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Nakshatra" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Book Site Visit</span>
                  </button>
                  <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure</span>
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
                  <span className="section-eyebrow">The Nakshatra Vision</span>
                  <h2 className="section-title">
                    Own Your Star in the Sky,{' '}
                    <strong>With Nakshatra</strong>
                  </h2>
                </div>
                <p style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", lineHeight: "1.6", color: "var(--sk-charcoal)", fontWeight: "500", marginBottom: "1.2rem" }}>{' '}“YOUR PLACE IN THE SKY. YOUR PIECE OF ETERNAL LIGHT. A GLIMMER OF YOUR OWN. A SPACE CALLED HOME.. !!”{' '}</p>
                <p>{' '}SHREE NAKSHATRA is for those who are looking for superior design with quality construction, and luxury with economy. The building is designed keeping in mind one's need to balance their life as well as feel proud of the position they have reached in their lives.{' '}</p>
                <p>{' '}Nakshatra remains as an expression of your individuality that inspires you to go beyond your dreams and achieve more than you expect from yourself. Nakshatra is the home you have always dreamt of.{' '}</p>
                <div className="legacy-pillars">
                  <div className="pillar-card">
                    <div className="pillar-num">01</div>
                    <div className="pillar-title">Superior Design</div>
                    <div className="pillar-desc">Architectural layout balancing contemporary aesthetics, spatial openness, and everyday functional economy.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">02</div>
                    <div className="pillar-title">Quality Construction</div>
                    <div className="pillar-desc">Earthquake-resistant R.C.C. frame structure with 6-inch exterior masonry and double-coat plastering.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">03</div>
                    <div className="pillar-title">Prime Connectivity</div>
                    <div className="pillar-desc">Situated off Takali Road near IT Park and Bhabha Nagar, within minutes of Dwarka Circle and Mumbai-Agra Highway.</div>
                  </div>
                  <div className="pillar-card">
                    <div className="pillar-num">04</div>
                    <div className="pillar-title">Modern Convenience</div>
                    <div className="pillar-desc">Equipped with dedicated passenger elevator, allotted parking, G20 granite kitchen, and 24-hr dual water supply.</div>
                  </div>
                </div>
              </div>
              <div className="legacy-image-wrap" data-zoom-img="/projects/shree-nakshatra/assets/images/page-2.webp" data-zoom-alt="Shree Nakshatra Vision Brochure Page">
                <img src="/projects/shree-nakshatra/assets/images/page-2.webp" alt={"Shree Nakshatra Vision & Architectural Spread"} className="legacy-img" width={2880} height={1095} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Brochure Spread</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Structural Excellence</span>
              <h2 className="section-title">
                Engineered for{' '}
                <strong>{"Strength, Space & Light"}</strong>
              </h2>
              <p className="section-lead">{' '}Masterfully designed Ground + 4 residential structure built on robust earthquake-resistant principles with premium Johnson vitrified flooring, double-coat plaster, and dedicated vertical circulation.{' '}</p>
            </div>
            <div className="architecture-grid">
              <div className="architecture-features">
                <div className="arch-feature-item">
                  <div className="arch-feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                      <line x1="9" y1="22" x2="9" y2="2" />
                      <line x1="15" y1="22" x2="15" y2="2" />
                      <line x1="4" y1="12" x2="20" y2="12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="arch-feature-title">Earthquake Resistant Frame</h4>
                    <p className="arch-feature-desc">Engineered by Prasanna Bhore with solid R.C.C. frame foundation, 6-inch exterior walls, and 4.5-inch interior brickwork for structural endurance.</p>
                  </div>
                </div>
                <div className="arch-feature-item">
                  <div className="arch-feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="arch-feature-title">Johnson Vitrified Flooring</h4>
                    <p className="arch-feature-desc">Premium 2' x 2' Johnson vitrified flooring across living rooms, bedrooms, and passages ensuring low maintenance and radiant lustre.</p>
                  </div>
                </div>
                <div className="arch-feature-item">
                  <div className="arch-feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="arch-feature-title">3-Track Sliding Windows</h4>
                    <p className="arch-feature-desc">Powder-coated aluminium 3-track sliding windows with mosquito mesh, M.S. safety grills, and elegant marble frames for optimal natural ventilation.</p>
                  </div>
                </div>
                <div className="arch-feature-item">
                  <div className="arch-feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L18 2L18 22L6 22Z" />
                      <circle cx="14" cy="12" r="1" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="arch-feature-title">Dedicated Passenger Elevator</h4>
                    <p className="arch-feature-desc">Comfortable 5'0" x 5'0" elevator serving all floors from the spacious 10'0" x 14'6" ground floor entrance lobby.</p>
                  </div>
                </div>
              </div>
              <div className="architecture-media-card" data-zoom-img="/projects/shree-nakshatra/assets/images/elevation.webp" data-zoom-alt="Shree Nakshatra Architectural Perspective">
                <img src="/projects/shree-nakshatra/assets/images/elevation.webp" alt="Shree Nakshatra Elevation Render" className="arch-media-img" width={999} height={636} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Perspective</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Vehicular & Circulation Layout"}</span>
              <h2 className="section-title">
                {"Ground Floor &"}{' '}
                <strong>Stilt Parking Architecture</strong>
              </h2>
              <p className="section-lead">{' '}Comprehensive stilt parking plan providing allotted parking space for each flat (bays 1 to 16), wide 7.50-meter approach road frontage, generous 10'0" x 14'6" entrance lobby, and dedicated lift access.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nakshatra/assets/images/ground-floor-plan.jpg" data-zoom-alt="Shree Nakshatra Ground Floor Plan">
                <img src="/projects/shree-nakshatra/assets/images/ground-floor-plan.jpg" alt={"Ground Floor & Stilt Parking Plan"} className="plan-img" width={1894} height={1440} loading="lazy" decoding="async" />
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
            </div>
            <div className="plan-details-grid">
              <div className="plan-detail-card">
                <div className="plan-detail-label">Approach Frontage</div>
                <div className="plan-detail-value">7.50 M. Wide Road</div>
                <p className="plan-detail-desc">Wide frontage ensuring effortless two-way vehicular entry, exit, and turning radius.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Entrance Lobby</div>
                <div className="plan-detail-value">10'0" × 14'6"</div>
                <p className="plan-detail-desc">Generous covered lobby space providing welcoming access to the elevator and staircase.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Allotted Parking</div>
                <div className="plan-detail-value">Bays 1 to 16</div>
                <p className="plan-detail-desc">Dedicated vehicle parking bay allocated to every apartment with sheltered protection.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Elevator Core</div>
                <div className="plan-detail-value">5'0" × 5'0" Lift</div>
                <p className="plan-detail-desc">Centrally placed lift core serving stilt to fourth floor with stairwell bypass.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="typical-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Residential Architecture</span>
              <h2 className="section-title">
                Typical Floor Plan{' '}
                <strong>(Flats 1 to 16)</strong>
              </h2>
              <p className="section-lead">{' '}Functional 2 BHK apartment layouts designed to maximize natural sunlight and cross ventilation, featuring spacious living rooms, sit-out balconies, master bedrooms, and L-shape granite kitchens.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-nakshatra/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Nakshatra Typical Floor Plan">
                <img src="/projects/shree-nakshatra/assets/images/typical-floor-plan.webp" alt="Typical Floor Plan (Flats 1 to 16)" className="plan-img" width={1894} height={1440} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Typical Floor Plan</span>
                </div>
              </div>
            </div>
            <div className="plan-details-grid">
              <div className="plan-detail-card">
                <div className="plan-detail-label">Living Rooms</div>
                <div className="plan-detail-value">10'0" × 16'0" / 9'6" × 15'4"</div>
                <p className="plan-detail-desc">Generous family entertainment spaces opening into breezy sit-out balconies (10'0" x 4'6" and 4'6" x 9'0").</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Master Bedrooms</div>
                <div className="plan-detail-value">11'9" × 10'10" / 10'0" × 11'9"</div>
                <p className="plan-detail-desc">Private, serene master suites with attached toilets (7'0" x 4'0") and ample wardrobe niche.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Second Bedrooms</div>
                <div className="plan-detail-value">10'0" × 11'0" / 9'0" × 11'0"</div>
                <p className="plan-detail-desc">Ideal for children or guests with direct access to common bath (5'8" x 4'0") and WC (3'3" x 4'0").</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Kitchens</div>
                <div className="plan-detail-value">8'3" × 12'0" / 8'3" × 11'0"</div>
                <p className="plan-detail-desc">Equipped with G20 granite L-shape platform, stainless steel sink, and full glazed tile dado.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Comfort & Convenience"}</span>
              <h2 className="section-title">
                Thoughtfully Planned{' '}
                <strong>Project Amenities</strong>
              </h2>
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Nakshatra to provide a complete, comfortable, and self-contained living experience.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h4 className="amenity-title">Dedicated Stilt Parking</h4>
                <p className="amenity-desc">Covered parking space demarcated for each apartment flat on the ground floor.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <path d="M12 8l-3 3h6l-3-3zM12 16l3-3H9l3 3z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Passenger Elevator</h4>
                <p className="amenity-desc">Dedicated 5'0" x 5'0" passenger lift providing reliable vertical access to all upper residential floors.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <h4 className="amenity-title">24-Hour Water Supply</h4>
                <p className="amenity-desc">Uninterrupted 24 hours water supply supported by municipal connection and on-site borewell storage.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h4 className="amenity-title">Granite Kitchen Platform</h4>
                <p className="amenity-desc">G20 Granite L-Shape kitchen platform with stainless steel sink and full-height glazed tile dado.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <h4 className="amenity-title">3-Track Sliding Windows</h4>
                <p className="amenity-desc">Aluminium sliding windows with mosquito mesh, M.S. safety grills, and durable marble window frames.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Dual Door Security</h4>
                <p className="amenity-desc">Main entrance door equipped with brass fittings, night latch, and an additional outer safety door.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <h4 className="amenity-title">Full Height Glazed Tiles</h4>
                <p className="amenity-desc">Full height designer glazed ceramic tiles in bathrooms and toilets with PVC doors and marble frames.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h4 className="amenity-title">Concealed Electrification</h4>
                <p className="amenity-desc">Concealed copper wiring with living room telephone and television cable connectivity points.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Material Standards</span>
              <h2 className="section-title">
                Official{' '}
                <strong>Construction Specifications</strong>
              </h2>
              <p className="section-lead">{' '}Detailed technical specifications as specified in the original Shree Nakshatra brochure, ensuring long-term durability and quality living.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"R.C.C. & Masonry"}</h4>
                <ul className="spec-list">
                  <li>Earthquake resistance R.C.C. Frame Structure designed by Prasanna Bhore.</li>
                  <li>External walls: 6" thick quality brick work.</li>
                  <li>Internal walls: 4.5" thick brick masonry.</li>
                </ul>
              </div>
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"Plastering & Paint"}</h4>
                <ul className="spec-list">
                  <li>Double coat external sand-faced plaster with semi-acrylic paint.</li>
                  <li>Neeru finish internal plaster throughout flat.</li>
                  <li>Internal painting with ASIAN Oil Bound Distemper paint.</li>
                </ul>
              </div>
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"Flooring & Kitchen"}</h4>
                <ul className="spec-list">
                  <li>Good quality 2' × 2' Vitrified (Johnson) flooring for entire flat.</li>
                  <li>Granite L-Shape kitchen platform (G20).</li>
                  <li>Stainless steel sink with full-height glazed tile dado above platform.</li>
                </ul>
              </div>
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"Doors & Windows"}</h4>
                <ul className="spec-list">
                  <li>Main door with brass fittings, Night latch, and additional Safety door.</li>
                  <li>{"All internal doors & frames finished with laminate."}</li>
                  <li>{"3-track powder coated aluminium sliding windows with Mosquito Net, M.S. grill & marble frame."}</li>
                </ul>
              </div>
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"Bath & Toilet"}</h4>
                <ul className="spec-list">
                  <li>{"Full height glazed ceramic tiles in bathroom & toilet."}</li>
                  <li>PVC doors with water-resistant marble door frames.</li>
                  <li>Concealed plumbing with good quality fittings and wall mixer.</li>
                </ul>
              </div>
              <div className="spec-category-card">
                <h4 className="spec-category-title">{"Electrification & Utilities"}</h4>
                <ul className="spec-list">
                  <li>Concealed electrification for entire flat.</li>
                  <li>{"Telephone & Cable TV connection points in living room."}</li>
                  <li>Dedicated parking space for each flat in stilt ground floor.</li>
                  <li>24 hours water supply with municipal and boring water provision.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">{"Neighborhood & Transit"}</span>
              <h2 className="section-title">
                Prime Position at{' '}
                <strong>Takali Road, Nashik</strong>
              </h2>
              <p className="section-lead">{' '}Strategically located off Takali Road near IT Park and Bhabha Nagar, placing everyday shopping, schools, transport hubs, and highways within easy reach.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/shree-nakshatra/assets/images/location-map.webp" data-zoom-alt="Shree Nakshatra Location Plan">
                <img src="/projects/shree-nakshatra/assets/images/location-map.webp" alt="Shree Nakshatra Location Plan Map" className="location-map-img" width={1894} height={1440} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Location Plan</span>
                </div>
              </div>
              <div className="location-details">
                <div className="location-node">
                  <div className="location-node-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="location-node-title">Immediate Neighborhood</h4>
                    <p className="location-node-desc">Takali Road, IT Park Bhabha Nagar, Bodhale Nagar Bus Stop, Kathe Galli Chowk, Dwarka Circle.</p>
                  </div>
                </div>
                <div className="location-node">
                  <div className="location-node-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="location-node-title">Renowned Educational Institutions</h4>
                    <p className="location-node-desc">Ryan International School, Ashoka Universal School (Ashoka Marg), Poddar International School, Janta School.</p>
                  </div>
                </div>
                <div className="location-node">
                  <div className="location-node-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="location-node-title">{"Transit & Highway Connectivity"}</h4>
                    <p className="location-node-desc">Mumbai-Agra Highway (NH3), Nashik-Pune Highway, Mahamarg Bus Stand, Mumbai Naka, and Dwarka Circle.</p>
                  </div>
                </div>
                <div className="location-node">
                  <div className="location-node-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L18 2L18 22L6 22Z" />
                      <circle cx="14" cy="12" r="1" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="location-node-title">{"Retail, Entertainment & Hospitality"}</h4>
                    <p className="location-node-desc">{"Fame Multiplex, Reliance Fresh, Dream City, Hotel Quality Inn, Petrol Pumps & daily convenience stores."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="gallery">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Document Archives</span>
              <h2 className="section-title">
                Original Brochure{' '}
                <strong>{"Spreads & Imagery"}</strong>
              </h2>
              <p className="section-lead">{' '}High-resolution scans of the authentic 4-page Shree Nakshatra brochure and delivered architectural perspective. Click any spread to view in full resolution.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/page-1.webp" data-zoom-alt="Shree Nakshatra Brochure Page 1">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/page-1.webp" alt="Brochure Page 1 Spread" loading="lazy" width={2880} height={1095} />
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
                  <h4 className="gallery-item-title">{"Cover & Project Identity"}</h4>
                  <p className="gallery-item-desc">Original cover spread showcasing the Shree Nakshatra emblem, architectural visual, and developer credentials.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/page-2.webp" data-zoom-alt="Shree Nakshatra Brochure Page 2">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/page-2.webp" alt="Brochure Page 2 Spread" loading="lazy" width={2880} height={1095} />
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
                  <h4 className="gallery-item-title">{"Vision & Architectural Spread"}</h4>
                  <p className="gallery-item-desc">Double-page spread detailing the project introduction, builder philosophy, and building orientation.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/page-3.webp" data-zoom-alt="Shree Nakshatra Brochure Page 3">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/page-3.webp" alt="Brochure Page 3 Spread" loading="lazy" width={2880} height={1095} />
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
                  <h4 className="gallery-item-title">{"Ground & Typical Floor Plans"}</h4>
                  <p className="gallery-item-desc">Technical floor plans featuring 16-bay stilt parking and optimized 2 BHK residential apartment units.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/page-4.webp" data-zoom-alt="Shree Nakshatra Brochure Page 4">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/page-4.webp" alt="Brochure Page 4 Spread" loading="lazy" width={2880} height={1095} />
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
                  <h4 className="gallery-item-title">{"Amenities, Specs & Location"}</h4>
                  <p className="gallery-item-desc">Detailed documentation of construction materials, internal specifications, and the Takali Road vicinity map.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/elevation.webp" data-zoom-alt="Shree Nakshatra Master Elevation">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/elevation.webp" alt="Delivered Landmark Architectural Render" loading="lazy" width={999} height={636} />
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
                  <span className="gallery-item-tag">Architectural Visual</span>
                  <h4 className="gallery-item-title">3D Elevation Perspective</h4>
                  <p className="gallery-item-desc">High-resolution 3D perspective visualization depicting the G+4 modern facade and corner balcony treatments.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-nakshatra/assets/images/elevation-real.webp" data-zoom-alt="Shree Nakshatra Real Photo">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-nakshatra/assets/images/elevation-real.webp" alt="Delivered Landmark Photograph" loading="lazy" width={600} height={459} />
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
                  <span className="gallery-item-tag">Actual Photograph</span>
                  <h4 className="gallery-item-title">Delivered Building Landmark</h4>
                  <p className="gallery-item-desc">Actual on-site photograph of the completed Shree Nakshatra apartment building at Takali Road, Nashik.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete 4-Page Original Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders archives (27.3 MB)</span>
              </div>
              <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
              <span className="section-eyebrow">Project Leadership</span>
              <h2 className="section-title">
                {"Professional Consultants &"}{' '}
                <strong>Developers</strong>
              </h2>
              <p className="section-lead">{' '}{"Executed by experienced architectural, structural, and legal professionals under the leadership of Shreeyog Builders & Land Developers / BUILDTECH."}{' '}</p>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-role">Architectural Design</div>
                <h4 className="team-name">Ar. Umesh Bagul</h4>
                <div className="team-agency">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {' '}
                  <span>Ph: 0253 2579667</span>
                </div>
                <p className="team-desc">Principal architectural designer responsible for unit layouts, structural orientation, ventilation, and facade planning.</p>
              </div>
              <div className="team-card">
                <div className="team-role">R.C.C. Structural Designer</div>
                <h4 className="team-name">Prasanna Bhore</h4>
                <div className="team-agency">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {' '}
                  <span>Ph: 0253 2313180</span>
                </div>
                <p className="team-desc">Structural engineer ensuring earthquake-resistant frame stability, load-bearing integrity, and foundation strength.</p>
              </div>
              <div className="team-card">
                <div className="team-role">{"Legal Counsel & Conveyance"}</div>
                <h4 className="team-name">Adv. Subodh M. Shah</h4>
                <div className="team-agency">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {' '}
                  <span>Ph: 0253 2312638</span>
                </div>
                <p className="team-desc">Legal counsel handling title verification, documentation compliance, and clear conveyance.</p>
              </div>
              <div className="team-card">
                <div className="team-role">{"Developers & Promoters"}</div>
                <h4 className="team-name">{"Shreeyog Builders & Developers"}</h4>
                <div className="team-agency">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  {' '}
                  <span>{"BUILDTECH — Kale B. M. & Shinde A. N."}</span>
                </div>
                <p className="team-desc">Member of Association of Consulting Civil Engineers (India), delivering trusted residential homes across Nashik.</p>
              </div>
            </div>
            <div className="team-office-card">
              <div className="team-office-info">
                <span className="team-office-eyebrow">Corporate Headquarters</span>
                <h4 className="team-office-title">{"Shreeyog Builders & Land Developers"}</h4>
                <p className="team-office-address">204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</p>
                <div className="team-office-meta">
                  <span>
                    <strong>Phone:</strong>
                    {' '}0253 2310351
                  </span>
                  {' '}
                  <span>
                    <strong>Mobile:</strong>
                    {' '}94222 49751, 94222 47133
                  </span>
                  {' '}
                  <span>
                    <strong>Email:</strong>
                    {' '}shreeyog51@gmail.com
                  </span>
                  {' '}
                  <span>
                    <strong>Web:</strong>
                    {' '}www.shreeyogbuilders.com
                  </span>
                </div>
              </div>
              <div className="team-office-action">
                <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download Brochure PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--enquiry" id="enquiry">
          <div className="section-container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow">{"Project Enquiries & Bookings"}</span>
              <h2 className="section-title">
                Connect with{' '}
                <strong>Shreeyog Builders</strong>
              </h2>
              <p className="section-lead">{' '}Inquire about Shree Nakshatra Apartment or schedule an appointment with our sales representative.{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-info-panel">
                <span className="enquiry-info-badge">Direct Developer Sales</span>
                <h3 className="enquiry-info-title">Shree Nakshatra Apartment</h3>
                <p className="enquiry-info-desc">{' '}Experience premium 2 BHK living near IT Park, Takali Road, Nashik. Speak with our property experts for unit availability, documentation, or to schedule a guided site inspection.{' '}</p>
                <div className="enquiry-contact-list">
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <span className="enquiry-contact-label">{"Phone & Inquiries"}</span>
                      {' '}
                      <span className="enquiry-contact-val">0253 2310351 / +91 94222 49751</span>
                    </div>
                  </div>
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <span className="enquiry-contact-label">Official Email</span>
                      {' '}
                      <span className="enquiry-contact-val">shreeyog51@gmail.com</span>
                    </div>
                  </div>
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                    </div>
                    <div>
                      <span className="enquiry-contact-label">{"Site & Office Location"}</span>
                      {' '}
                      <span className="enquiry-contact-val">Takali Road, Near IT Park, Bhabha Nagar, Nashik</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-badge-note">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  {' '}
                  <span>Direct developer assistance • No brokerage • Clear title documents</span>
                </div>
              </div>
              <div className="enquiry-form-panel">
                <div className="modal-tab-row">
                  <button type="button" className="modal-tab-btn active" id="tabEnquiry">Project Enquiry</button>
                  <button type="button" className="modal-tab-btn" id="tabVisit">Schedule Site Visit</button>
                </div>
                <form className="modal-form" id="modalForm">
                  <input type="hidden" name="project_name" defaultValue="Shree Nakshatra Apartment" />
                  <input type="hidden" name="enquiry_type" id="enquiryTypeInput" defaultValue="General Enquiry" />
                  <div className="form-group">
                    <label htmlFor="userName">
                      Full Name{' '}
                      <span className="req">*</span>
                    </label>
                    <input type="text" id="userName" name="name" required placeholder="Enter your full name" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="userPhone">
                        Phone Number{' '}
                        <span className="req">*</span>
                      </label>
                      <input type="tel" id="userPhone" name="phone" required placeholder="10-digit mobile number" pattern={"[0-9]{10}"} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="userEmail">Email Address</label>
                      <input type="email" id="userEmail" name="email" placeholder="name@example.com" />
                    </div>
                  </div>
                  <div className="form-group" id="dateFieldGroup" style={{ display: "none" }}>
                    <label htmlFor="visitDate">{"Preferred Visit Date & Time"}</label>
                    <input type="datetime-local" id="visitDate" name="visit_date" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="userMessage">Message / Specific Requirements</label>
                    <textarea id="userMessage" name="message" rows="3" placeholder="Tell us about your requirements..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn">Submit Request</button>
                </form>
                <div className="modal-success-state" id="modalSuccess" style={{ display: "none" }}>
                  <div className="modal-success-icon">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", color: "var(--sk-charcoal)", marginBottom: "0.4rem" }}>Thank You for Reaching Out</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--sk-muted)", lineHeight: "1.6" }}>Your request has been received. Our sales representative will get in touch with you shortly.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-nakshatra/assets/logo.webp" alt="Shree Nakshatra Apartment" className="footer-logo-img" width={852} height={327} />
                <p className="footer-brand-desc">{' '}{"Completed 2 BHK Premium Residences by Shreeyog Builders & Land Developers near IT Park, Takali Road, Bhabha Nagar, Nashik."}{' '}</p>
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
                <div style={{ marginTop: "1rem" }}>
                  <a href="/projects/shree-nakshatra/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline" style={{ display: "inline-block", fontSize: "0.8rem", padding: "0.5rem 1.2rem" }}>{' '}Download Official Brochure (PDF){' '}</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>{"© 2026 Shreeyog Builders & Land Developers. All rights reserved."}</p>
              <p className="footer-disclaimer">{' '}Disclaimer: Whilst every care has been taken in the preparation of this brochure, the promoters reserve every right to make additions, alterations, amendments that may be necessitated from time to time.{' '}</p>
            </div>
          </div>
        </footer>
      </main>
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

export default function ShreeNakshatra() {
  const ready = usePageSetup({
    title: "Shree Nakshatra Apartment — 2 BHK Residences by Shreeyog Builders",
    description: "Shree Nakshatra: Completed 2 BHK residential apartment by Shreeyog Builders near IT Park, Takali Road, Bhabha Nagar, Nashik. Earthquake resistant structure, dedicated lift, stilt parking.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNakshatraContent /> : null;
}

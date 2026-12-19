import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-vithal-park.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-vithal-park.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeVithalParkContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-vithal-park/assets/logo-light.webp" alt="Shree Vithal Park Logo" className="sidebar-logo-img" width={942} height={314} />
          </div>
          <div className="sidebar-location-sub">Near Charvak Chowk, Indira Nagar, Nashik</div>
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
          <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vithal Park">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {' '}
            <span>Enquire Now</span>
          </button>
        </div>
      </aside>
      <main className="brochure-main-area">
        <header className="brochure-mobile-header" aria-label="Mobile Header">
          <button type="button" className="mobile-menu-btn" id="sidebarToggle" aria-label="Open project navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="mobile-header-brand">Shree Vithal Park</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vithal Park">Enquire</button>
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
            <span className="header-project-title">{"Shree Vithal Park — 2 & 3 BHK Luxurious Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Completed Residential Landmark</span>
            {' '}
            <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vithal Park">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-vithal-park/assets/images/elevation.webp" data-zoom-alt="Shree Vithal Park Architectural Perspective">
                <img src="/projects/shree-vithal-park/assets/images/elevation.webp" alt="Shree Vithal Park 3D Elevation Perspective" className="hero-visual-img" width={2880} height={1619} fetchPriority="high" />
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
                <span className="hero-tagline">Completed Residential Landmark</span>
                <h1 className="hero-title">Shree Vithal Park</h1>
                <div className="hero-subtitle">{"श्री विठ्ठल पार्क • 2 & 3 BHK Luxurious Flats"}</div>
                <p className="hero-description">{' '}Located in the pleasant, serene surroundings of Nashik near Charvak Chowk, Indira Nagar, just 0.8 km from the Mumbai-Agra Highway. Shree Vithal Park offers a self-contained, gracious residential sanctuary with wide 3-side road frontage (30m, 18m, and 12m), high-speed passenger elevator, allotted covered stilt parking, and thoughtfully designed living spaces for an elevated lifestyle.{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-node">
                    <span className="hero-spec-label">Typology</span>
                    {' '}
                    <span className="hero-spec-val">{"2 & 3 BHK"}</span>
                  </div>
                  <div className="hero-spec-node">
                    <span className="hero-spec-label">Location</span>
                    {' '}
                    <span className="hero-spec-val">Indira Nagar</span>
                  </div>
                  <div className="hero-spec-node">
                    <span className="hero-spec-label">Connectivity</span>
                    {' '}
                    <span className="hero-spec-val">0.8 km to NH3</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vithal Park" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <span>Schedule Site Visit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <div className="section-container">
            <div className="legacy-grid">
              <div className="legacy-content">
                <span className="section-eyebrow">Developer Heritage</span>
                <h2 className="section-title">
                  Built on Trust,{' '}
                  <strong>Shaped by Experience</strong>
                </h2>
                <div className="legacy-quote">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 17 years in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar and Rajiv Nagar, Nashik.”"}{' '}</div>
                <p className="section-lead" style={{ marginTop: "1.2rem" }}>{' '}Our constant focus on meticulous planning, superior design, modern amenities, excellence in quality, and timely completion has made Shreeyog Builders synonymous with quality construction and lasting reliability across Nashik.{' '}</p>
              </div>
              <div className="legacy-pillars">
                <div className="pillar-card">
                  <div className="pillar-num">01</div>
                  <h4 className="pillar-title">17+ Years Legacy</h4>
                  <p className="pillar-desc">Built upon seventeen years of continuous development experience delivering landmark residences across Nashik.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">02</div>
                  <h4 className="pillar-title">3-Side Wide Roads</h4>
                  <p className="pillar-desc">Enjoy exceptional open ventilation and accessibility bounded by 30.00m, 18.00m, and 12.00m municipal development roads.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">03</div>
                  <h4 className="pillar-title">{"Vastu & Natural Light"}</h4>
                  <p className="pillar-desc">Designed according to traditional Vastu principles with corner sit-out balconies, cross ventilation, and generous daylight in every home.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">04</div>
                  <h4 className="pillar-title">Neighborhood Sanctuary</h4>
                  <p className="pillar-desc">Walking distance to Shree Ganesh Temple, Shree Gajanan Maharaj Temple, hospitals, schools, and essential daily conveniences.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Design Philosophy</span>
              <h2 className="section-title">
                Contemporary Elevation •{' '}
                <strong>Engineered Precision</strong>
              </h2>
              <p className="section-lead">{' '}Shree Vithal Park features a commanding modern facade with elegant purple and white architectural accents, earthquake-resistant RCC engineering, dedicated stilt vehicle parking, and private sit-out terraces.{' '}</p>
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
                <p className="arch-stat-desc">Ground stilt parking plus upper residential floors</p>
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
                <p className="arch-stat-desc">{"Optimized layouts with master suites & sit-outs"}</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">30m • 18m</div>
                </div>
                <h3 className="arch-stat-title">Frontage Roads</h3>
                <p className="arch-stat-desc">Exceptional 3-side municipal road access</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">0.8 km</div>
                </div>
                <h3 className="arch-stat-title">Highway Access</h3>
                <p className="arch-stat-desc">Minutes from Mumbai-Agra Highway (NH3)</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Layout</span>
              <h2 className="section-title">
                Covered{' '}
                <strong>Parking Floor Plan</strong>
              </h2>
              <p className="section-lead">{' '}Comprehensive ground stilt parking design with allocated covered vehicle bays, wide entrance driveways connecting to 30.00m, 9.00m, and 7.50m roads, passenger elevator access, and on-site security facilities.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vithal-park/assets/images/parking-floor-plan.webp" data-zoom-alt="Shree Vithal Park Ground Stilt Parking Plan">
                <img src="/projects/shree-vithal-park/assets/images/parking-floor-plan.webp" alt="Shree Vithal Park Ground Stilt Parking Plan" className="plan-img" width={1800} height={1290} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Parking Plan</span>
                </div>
              </div>
              <div className="plan-details-grid">
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Allocated Parking</div>
                  <div className="plan-detail-val">Allotted Stilt Bays</div>
                  <p className="plan-detail-desc">Demarcated and sheltered vehicle bays on ground level.</p>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">Road Circulation</div>
                  <div className="plan-detail-val">30m • 9m • 7.5m Roads</div>
                  <p className="plan-detail-desc">3-side municipal road access with generous turning radius.</p>
                </div>
                <div className="plan-detail-item">
                  <div className="plan-detail-label">{"Transit & Security"}</div>
                  <div className="plan-detail-val">{"Lift, Stair & Watchman"}</div>
                  <p className="plan-detail-desc">Direct lift connection to all floors with on-site security cabin.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="typical-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Residential Architecture</span>
              <h2 className="section-title">
                Architectural{' '}
                <strong>Floor Plans</strong>
              </h2>
              <p className="section-lead">{' '}{"Optimized 2 & 3 BHK apartment layouts designed for generous daylight and cross-ventilation, featuring spacious living rooms, sit-out balconies, private terraces, master bedrooms, and granite kitchens."}{' '}</p>
            </div>
            <div className="plans-dual-grid">
              <div className="plan-showcase-card">
                <div className="plan-card-header">
                  <span className="plan-card-tag">1st Residential Floor</span>
                  <h3 className="plan-card-title">1st Floor Plan — Private Terraces</h3>
                  <p className="plan-card-desc">{"Flats 1, 2, 3 & 4 featuring spacious private open-to-sky attached terraces (14'9\" × 8'7\")."}</p>
                </div>
                <div className="plan-media-wrap plan-media-wrap--dual" data-zoom-img="/projects/shree-vithal-park/assets/images/stilt-floor-plan.webp" data-zoom-alt="Shree Vithal Park 1st Floor Plan with Private Terraces">
                  <img src="/projects/shree-vithal-park/assets/images/stilt-floor-plan.webp" alt="Shree Vithal Park 1st Floor Plan with Private Terraces" className="plan-img" width={1860} height={1290} loading="lazy" decoding="async" />
                  <div className="plan-zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge 1st Floor Plan</span>
                  </div>
                </div>
                <div className="plan-card-stats">
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Terraces</span>
                    {' '}
                    <span className="stat-val">14'9" × 8'7"</span>
                  </div>
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Sit-Outs</span>
                    {' '}
                    <span className="stat-val">11'0" × 7'0"</span>
                  </div>
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Residences</span>
                    {' '}
                    <span className="stat-val">Flats 1 to 4</span>
                  </div>
                </div>
              </div>
              <div className="plan-showcase-card">
                <div className="plan-card-header">
                  <span className="plan-card-tag">2nd to 5th Floors</span>
                  <h3 className="plan-card-title">Typical Floor Plan — Upper Levels</h3>
                  <p className="plan-card-desc">Flats 5 to 24 featuring expansive corner sit-out balconies (11'0" × 7'0" and 6'0" × 10'6").</p>
                </div>
                <div className="plan-media-wrap plan-media-wrap--dual" data-zoom-img="/projects/shree-vithal-park/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Vithal Park Typical Floor Plan (Flats 5 to 24)">
                  <img src="/projects/shree-vithal-park/assets/images/typical-floor-plan.webp" alt="Shree Vithal Park Typical Floor Plan (1st to 5th Floors)" className="plan-img" width={1820} height={1290} loading="lazy" decoding="async" />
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
                <div className="plan-card-stats">
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Living Rooms</span>
                    {' '}
                    <span className="stat-val">15'0" × 17'6"</span>
                  </div>
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Bedrooms</span>
                    {' '}
                    <span className="stat-val">12'0" × 11'0"</span>
                  </div>
                  <div className="plan-card-stat">
                    <span className="stat-lbl">Residences</span>
                    {' '}
                    <span className="stat-val">Flats 5 to 24</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="plan-details-grid" style={{ marginTop: "1.8rem" }}>
              <div className="plan-detail-item">
                <div className="plan-detail-label">{"Spacious Living & Dining"}</div>
                <div className="plan-detail-val">15'0" × 16'0" / 15'0" × 17'6"</div>
                <p className="plan-detail-desc">Generous open family living areas opening directly into well-ventilated sit-out balconies.</p>
              </div>
              <div className="plan-detail-item">
                <div className="plan-detail-label">Master Bedrooms</div>
                <div className="plan-detail-val">12'0" × 10'6" / 12'0" × 11'0"</div>
                <p className="plan-detail-desc">Private master suites with dedicated attached bathrooms (4'6" × 7'0" / 7'8" × 4'6").</p>
              </div>
              <div className="plan-detail-item">
                <div className="plan-detail-label">{"Kitchen & Utility Balcony"}</div>
                <div className="plan-detail-val">9'0" × 11'8" / 9'0" × 13'6"</div>
                <p className="plan-detail-desc">Granite platform kitchens with dedicated dry-wash utility balconies (4'2" × 6'3").</p>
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
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Vithal Park to provide a complete, comfortable, and self-contained living experience.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h4 className="amenity-title">Allotted Stilt Parking</h4>
                <p className="amenity-desc">Covered, demarcated parking space allocated for each flat on the ground stilt floor level.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <path d="M12 8l-3 3h6l-3-3zM12 16l3-3H9l3 3z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Passenger Elevator</h4>
                <p className="amenity-desc">Dedicated passenger lift providing smooth, reliable vertical access to all upper residential floors.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <h4 className="amenity-title">24-Hour Dual Water Supply</h4>
                <p className="amenity-desc">Reliable 24 hours water supply supported by municipal water connection and on-site borewell storage.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Internal Gas Pipeline</h4>
                <p className="amenity-desc">Internal gas pipeline connection installed from the kitchen to every bathroom and toilet for geyser usage.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h4 className="amenity-title">Granite Kitchen Platform</h4>
                <p className="amenity-desc">G20 fine polished granite kitchen platform with stainless steel sink and 4' height glazed tile dado.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <h4 className="amenity-title">3-Track Aluminium Windows</h4>
                <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and durable marble sills.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Main Safety Door Security</h4>
                <p className="amenity-desc">Laminated main entrance door equipped with brass fittings, night latch, and an additional outer safety door.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <h4 className="amenity-title">7' Height Glazed Tiles</h4>
                <p className="amenity-desc">Full 7' height designer glazed tiles in bathrooms and toilets with waterproof PVC doors and marble frames.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h4 className="amenity-title">Earthquake Resistant RCC</h4>
                <p className="amenity-desc">Earthquake-resistant RCC frame structure with certified structural design by Nitin Tekale.</p>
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
              <p className="section-lead">{' '}Detailed technical specifications as specified in the original Shree Vithal Park brochure, ensuring long-term durability and quality living.{' '}</p>
            </div>
            <div className="specs-category-grid">
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Structure & Brickwork"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>RCC:</strong>
                    {' '}Earth quake Resistance R.C.C. Frame Structure engineered for seismic stability.
                  </li>
                  <li>
                    <strong>Brick Work:</strong>
                    {' '}External walls 6" thick and internal walls 4.5" thick quality brick work.
                  </li>
                  <li>
                    <strong>{"Plaster & Paint:"}</strong>
                    {' '}Double coat external plaster with semi-acrylic paint; Neeru finish internal plaster with ASIAN Oil Bound Distemper paint.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="12" y1="3" x2="12" y2="21" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Flooring & Kitchen"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Flooring:</strong>
                    {' '}Good quality 2' x 2' Vitrified (Johnson) flooring for entire flat.
                  </li>
                  <li>
                    <strong>Kitchen Platform:</strong>
                    {' '}{"Granite kitchen platform (G20) & stainless steel sink with 4' glazed tile dado."}
                  </li>
                  <li>
                    <strong>Gas Pipeline:</strong>
                    {' '}{"Internal Gas Pipeline from Kitchen to every Toilet & Bath."}
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Doors & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Windows:</strong>
                    {' '}{"3 track powder coated aluminium sliding windows with Mosquito Net, M. S. grill & marble seal."}
                  </li>
                  <li>
                    <strong>Main Door:</strong>
                    {' '}Laminated main door with premium brass fittings and Night latch.
                  </li>
                  <li>
                    <strong>Internal Doors:</strong>
                    {' '}Remaining doors will be durable waterproof flush doors with quality fittings.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <div className="specs-card-header">
                  <div className="specs-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <h3 className="specs-card-title">{"Bath, Electrification & Utilities"}</h3>
                </div>
                <ul className="specs-list">
                  <li>
                    <strong>Bath / Toilet:</strong>
                    {' '}{"7' Height Glazed tiles in Bathroom & Toilet; PVC Doors with Marble frame; concealed plumbing with good quality fittings & wall mixer."}
                  </li>
                  <li>
                    <strong>Electrification:</strong>
                    {' '}Concealed electrification for entire flat.
                  </li>
                  <li>
                    <strong>{"Connectivity & Water:"}</strong>
                    {' '}{"Telephone & Cable connection in living room; 24 hours water supply of Municipal & boring water."}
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
              <p className="section-lead">{' '}Strategically located near Charvak Chowk, Indira Nagar, just 0.8 km from Mumbai-Agra Highway (NH3), surrounded by 30-meter, 18-meter, and 12-meter development roads.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-vithal-park/assets/images/location-map.webp" data-zoom-alt="Shree Vithal Park Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-vithal-park/assets/images/location-map.webp" alt="Shree Vithal Park Location Plan Map" className="location-map-img" width={970} height={1260} loading="lazy" decoding="async" />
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
                    <div className="loc-bullet">0.8 km</div>
                    <div className="loc-info">
                      <strong>Mumbai-Agra Highway (NH3)</strong>
                      {' '}
                      <span>Direct seamless connectivity within 2 minutes drive.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">200 m</div>
                    <div className="loc-info">
                      <strong>{"Charvak Chowk & Pethe Nagar Road"}</strong>
                      {' '}
                      <span>Main commercial junction and market street.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">300 m</div>
                    <div className="loc-info">
                      <strong>{"Shree Ganesh & Gajanan Maharaj Temples"}</strong>
                      {' '}
                      <span>Peaceful spiritual landmarks right in your neighborhood.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">500 m</div>
                    <div className="loc-info">
                      <strong>{"Shreekala Apartment & Lekha Nagar"}</strong>
                      {' '}
                      <span>Well-established residential locality with banking and gas agencies.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">5 min</div>
                    <div className="loc-info">
                      <strong>{"Hospitals, Schools & Colleges"}</strong>
                      {' '}
                      <span>Complete daily necessities located within minutes.</span>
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
              <span className="section-eyebrow">Document Archives</span>
              <h2 className="section-title">
                Original Brochure{' '}
                <strong>{"Spreads & Imagery"}</strong>
              </h2>
              <p className="section-lead">{' '}High-resolution scans of the authentic 5-page Shree Vithal Park brochure and architectural perspective. Click any spread to view in full resolution.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/page-1.webp" data-zoom-alt="Shree Vithal Park Brochure Page 1">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/page-1.webp" alt="Shree Vithal Park Cover Page" loading="lazy" width={1916} height={1368} />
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
                  <h4 className="gallery-item-title">{"Cover & Project Emblem"}</h4>
                  <p className="gallery-item-desc">Lord Vithal emblem standing on a brick with halo light and project identity.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/page-2.webp" data-zoom-alt="Shree Vithal Park Brochure Page 2">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/page-2.webp" alt={"Shree Vithal Park Elevation & Location Spread"} loading="lazy" width={2880} height={1040} />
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
                  <h4 className="gallery-item-title">{"Elevation & Location Plan"}</h4>
                  <p className="gallery-item-desc">3D perspective rendering, builder philosophy, and detailed neighborhood connectivity map.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/page-3.webp" data-zoom-alt="Shree Vithal Park Brochure Page 3">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/page-3.webp" alt={"Shree Vithal Park Parking & Stilt Floor Plans"} loading="lazy" width={2880} height={1052} />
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
                  <h4 className="gallery-item-title">{"Parking & Stilt Layouts"}</h4>
                  <p className="gallery-item-desc">Ground stilt vehicle parking bays with 3-side road access and 1st floor plan.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/page-4.webp" data-zoom-alt="Shree Vithal Park Brochure Page 4">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/page-4.webp" alt={"Shree Vithal Park Typical Floor Plan & Specs"} loading="lazy" width={2880} height={1052} />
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
                  <h4 className="gallery-item-title">{"Typical Floor Plan & Specs"}</h4>
                  <p className="gallery-item-desc">Architectural unit floor plans across 1st to 5th floors alongside official material specifications.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/page-5.webp" data-zoom-alt="Shree Vithal Park Brochure Page 5">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/page-5.webp" alt="Shree Vithal Park Professional Team Spread" loading="lazy" width={1872} height={1368} />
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
                  <h4 className="gallery-item-title">Project Leadership Spread</h4>
                  <p className="gallery-item-desc">Professional consultants, structural designers, legal counsel, and developer office credentials.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vithal-park/assets/images/elevation.webp" data-zoom-alt="Shree Vithal Park Building Perspective">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vithal-park/assets/images/elevation.webp" alt="Shree Vithal Park Building Perspective" loading="lazy" width={2880} height={1619} />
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
                  <h4 className="gallery-item-title">Building Elevation</h4>
                  <p className="gallery-item-desc">Modern 7-story purple and white elevation with corner balconies and stilt parking.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete 5-Page Original Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders archives</span>
              </div>
              <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
        <section className="brochure-section section-enquiry-inpage" id="enquiry">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Direct Developer Sales • Site Visits</span>
              <h2 className="section-title">
                {"Project Enquiries &"}{' '}
                <strong>Bookings</strong>
              </h2>
              <p className="section-lead">{' '}{"Inquire directly about Shree Vithal Park 2 & 3 BHK luxurious flats near Charvak Chowk, Indira Nagar, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-info-panel">
                <span className="enquiry-info-badge">Developer Sales • Official Information</span>
                <h3 className="enquiry-info-title">Shree Vithal Park</h3>
                <p className="enquiry-info-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers, situated near Charvak Chowk, Indira Nagar, Nashik. Offering spacious layouts, stilt parking, 2 passenger elevators, and prime 3-side road connectivity."}{' '}</p>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Association of Consulting Civil Engineers</span>
                </div>
                <div className="enquiry-contact-list">
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="enquiry-contact-label">Official Phone Numbers</span>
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
                      <span className="enquiry-contact-label">Official Email</span>
                      {' '}
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Vithal%20Park" className="enquiry-mail-link">shreeyog51@gmail.com</a>
                    </div>
                  </div>
                  <div className="enquiry-contact-item">
                    <div className="enquiry-contact-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="enquiry-contact-text">
                      <span className="enquiry-contact-label">{"Project & Office Location"}</span>
                      {' '}
                      <a href="https://maps.google.com/?q=Charvak+Chowk,+Indira+Nagar,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Near Charvak Chowk, Indira Nagar, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Head Office: 204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-quick-actions">
                  <button type="button" className="enquiry-action-btn enquiry-action-btn--primary" id="btnEnquiryNow" data-open-enquiry="" data-enquiry-type="enquiry">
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
                <div className="enquiry-badge-note">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  {' '}
                  <span>Direct Developer Assistance • No Brokerage • Clear Title Documentation</span>
                </div>
              </div>
              <div className="enquiry-form-panel">
                <div className="modal-tab-row" role="tablist">
                  <button type="button" className="modal-tab-btn active" id="tabEnquiry">Project Enquiry</button>
                  <button type="button" className="modal-tab-btn" id="tabVisit">Schedule Site Visit</button>
                </div>
                <form className="modal-form" id="modalForm">
                  <input type="hidden" name="project" defaultValue="Shree Vithal Park" />
                  <input type="hidden" name="type" id="enquiryTypeInput" defaultValue="General Enquiry" />
                  <div className="form-group">
                    <label htmlFor="userName">
                      Full Name{' '}
                      <span className="req">*</span>
                    </label>
                    <input type="text" id="userName" name="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="userPhone">
                        Phone Number{' '}
                        <span className="req">*</span>
                      </label>
                      <input type="tel" id="userPhone" name="phone" placeholder="10-digit mobile number" pattern={"[0-9]{10}"} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="userEmail">Email Address</label>
                      <input type="email" id="userEmail" name="email" placeholder="name@example.com" />
                    </div>
                  </div>
                  <div className="form-row" id="dateFieldGroup" style={{ display: "none" }}>
                    <div className="form-group">
                      <label htmlFor="visitDate">
                        Preferred Date{' '}
                        <span className="req">*</span>
                      </label>
                      <input type="date" id="visitDate" name="visit_date" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="visitTime">
                        Preferred Time Slot{' '}
                        <span className="req">*</span>
                      </label>
                      <select id="visitTime" name="visit_time">
                        <option defaultValue="">Select suitable time slot</option>
                        <option defaultValue="10:00 AM - 12:00 PM">Morning (10:00 AM - 12:00 PM)</option>
                        <option defaultValue="12:00 PM - 03:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                        <option defaultValue="03:00 PM - 06:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="userMessage">Message / Specific Requirements</label>
                    <textarea id="userMessage" name="message" rows="3" placeholder="Tell us about your requirements (e.g. 2 BHK, 3 BHK, budget, preferred floor)..."></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn" id="submitEnquiryBtn">
                    <span>Submit Request</span>
                  </button>
                  <div className="form-success-note" id="modalSuccess" style={{ display: "none", padding: "1rem", background: "#E8F5E9", color: "#2E7D32", borderRadius: "6px", fontWeight: "500", fontSize: "0.9rem", textAlign: "center" }}>{' '}Thank you! Your enquiry for Shree Vithal Park has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
            <div className="project-credentials-strip" id="compliance">
              <div className="cred-strip-header">
                <span className="cred-strip-title">{"Project Leadership & Consultants"}</span>
                {' '}
                <span className="cred-strip-sub">{"Official project panel recognized by Shreeyog Builders & Developers"}</span>
              </div>
              <div className="cred-strip-grid">
                <div className="cred-strip-card">
                  <span className="cred-role">Architectural Design</span>
                  {' '}
                  <strong className="cred-name">Ar. Umesh Bagul</strong>
                  {' '}
                  <span className="cred-detail">{"Ph: 0253 2579667 • Space planning & elevation"}</span>
                </div>
                <div className="cred-strip-card">
                  <span className="cred-role">R.C.C. Structural Designer</span>
                  {' '}
                  <strong className="cred-name">Nitin Tekale</strong>
                  {' '}
                  <span className="cred-detail">Nashik • Earthquake-resistant engineering</span>
                </div>
                <div className="cred-strip-card">
                  <span className="cred-role">{"Legal Counsel & Title"}</span>
                  {' '}
                  <strong className="cred-name">Adv. Subodh M. Shah</strong>
                  {' '}
                  <span className="cred-detail">{"Nashik • Clear title & legal conveyance"}</span>
                </div>
                <div className="cred-strip-card">
                  <span className="cred-role">{"Developers & Promoters"}</span>
                  {' '}
                  <strong className="cred-name">Shreeyog Builders</strong>
                  {' '}
                  <span className="cred-detail">KALE B. M. • Association of Consulting Civil Engineers</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-vithal-park/assets/logo-light.webp" alt="Shree Vithal Park Logo" className="footer-logo-img" width={942} height={314} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers at Near Charvak Chowk, Indira Nagar, Nashik."}{' '}</p>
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
                  <a href="/projects/shree-vithal-park/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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
      <div className="lightbox-modal" id="lightboxModal" aria-hidden="true" role="dialog">
        <div className="lightbox-backdrop" id="lightboxBackdrop"></div>
        <div className="lightbox-content">
          <button type="button" className="lightbox-close-btn" id="lightboxClose" aria-label="Close image preview">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="lightbox-img-wrapper">
            <img src="" alt="" className="lightbox-img" id="lightboxImg" />
          </div>
          <div className="lightbox-caption" id="lightboxCaption"></div>
        </div>
      </div>
    </div>
  );
}

export default function ShreeVithalPark() {
  const ready = usePageSetup({
    title: "Shree Vithal Park — 2 & 3 BHK Luxurious Flats, Indira Nagar, Nashik | Shreeyog Builders",
    description: "Explore Shree Vithal Park by Shreeyog Builders. Completed 2 & 3 BHK luxurious residences near Charvak Chowk, Indira Nagar, Off Mumbai-Agra Highway, Nashik. View floor plans, amenities, specifications and digital brochure.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeVithalParkContent /> : null;
}

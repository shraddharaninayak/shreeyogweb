import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-vrundavan.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-vrundavan.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeVrundavanContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-vrundavan/assets/logo.webp" alt="Shree Vrundavan Logo" className="sidebar-logo-img" width={707} height={455} />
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
          <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vrundavan">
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
          <div className="mobile-header-brand">Shree Vrundavan</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vrundavan">Enquire</button>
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
            <span className="header-project-title">{"Shree Vrundavan — 2 & 3 BHK Premium Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">Completed Residential Landmark</span>
            {' '}
            <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vrundavan">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-vrundavan/assets/images/elevation.webp" data-zoom-alt="Shree Vrundavan Architectural Perspective">
                <img src="/projects/shree-vrundavan/assets/images/elevation.webp" alt="Shree Vrundavan 3D Elevation Perspective" className="hero-visual-img" width={1024} height={592} fetchPriority="high" />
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
                <h1 className="hero-title">Shree Vrundavan</h1>
                <div className="hero-subtitle">{"एक आपुलकीचे घर • 2 & 3 BHK Premium Flats"}</div>
                <p className="hero-description">{' '}Located in the pleasant surroundings of Indira Nagar, Nashik, just 1.5 km from the Mumbai-Agra Highway. Shree Vrundavan offers a self-contained, peaceful residential sanctuary complete with dual-wing architecture, dedicated stilt parking, dual elevators, and thoughtfully designed living spaces for a gracious family lifestyle.{' '}</p>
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
                    <span className="hero-spec-val">1.5 km to NH3</span>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vrundavan" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
                <div className="legacy-quote">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock-solid experience of more than 2 decades in building Luxurious Residential Projects at Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar, and Rajiv Nagar, Nashik.”"}{' '}</div>
                <p className="section-lead" style={{ marginTop: "1.2rem" }}>{' '}Our constant focus on meticulous planning, superior design, modern amenities, excellence in structural quality, and timely completion has made Shreeyog Builders synonymous with quality construction and lasting reliability across Nashik.{' '}</p>
              </div>
              <div className="legacy-pillars">
                <div className="pillar-card">
                  <div className="pillar-num">01</div>
                  <h4 className="pillar-title">2+ Decades Heritage</h4>
                  <p className="pillar-desc">Over 20 years of continuous development legacy with dozens of landmark residential projects successfully delivered across Nashik.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">02</div>
                  <h4 className="pillar-title">{"Vastu & Natural Light"}</h4>
                  <p className="pillar-desc">Designed according to traditional Vastu principles with corner balconies, cross ventilation, and generous daylight in every apartment.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">03</div>
                  <h4 className="pillar-title">Self-Contained Living</h4>
                  <p className="pillar-desc">A complete community with hospitals, schools, markets, IT centers, and transit hubs located just minutes from your front door.</p>
                </div>
                <div className="pillar-card">
                  <div className="pillar-num">04</div>
                  <h4 className="pillar-title">Rock Solid Engineering</h4>
                  <p className="pillar-desc">Earthquake-resistant RCC frame structure with certified structural design by Prasanna Bhore and precision architectural execution.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Architectural Concept</span>
              <h2 className="section-title">
                Dual Wing Planning with{' '}
                <strong>Private Living Spaces</strong>
              </h2>
              <p className="section-lead">{' '}Shree Vrundavan is designed as a twin-wing G+4 residential building featuring independent elevator cores, sheltered stilt parking, wide access roads, and contemporary blue-and-white facade styling.{' '}</p>
            </div>
            <div className="architecture-visual-grid">
              <div className="arch-card" data-zoom-img="/projects/shree-vrundavan/assets/images/elevation.webp" data-zoom-alt="Shree Vrundavan Master 3D Architectural Perspective Visual">
                <div className="arch-media-wrap">
                  <img src="/projects/shree-vrundavan/assets/images/elevation.webp" alt="Shree Vrundavan Master 3D Architectural Perspective Visual" className="arch-img" width={1024} height={592} loading="lazy" decoding="async" />
                  <div className="plan-zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge Visual</span>
                  </div>
                </div>
                <div className="arch-caption-box">
                  <span className="arch-card-badge">3D Architectural Perspective</span>
                  <h3 className="arch-caption-title">Master Exterior Elevation Visual</h3>
                  <p className="arch-caption-desc">Full 3D exterior visualization showcasing the twin-wing G+4 configuration, modern blue-and-white facade geometry, corner balconies, and perimeter landscaping.</p>
                </div>
              </div>
              <div className="arch-card" data-zoom-img="/projects/shree-vrundavan/assets/images/elevation-real.jpg" data-zoom-alt="Shree Vrundavan Delivered Landmark Visual">
                <div className="arch-media-wrap">
                  <img src="/projects/shree-vrundavan/assets/images/elevation-real.jpg" alt="Shree Vrundavan Delivered Landmark Elevation" className="arch-img" width={600} height={397} loading="lazy" decoding="async" />
                  <div className="plan-zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click to Enlarge Visual</span>
                  </div>
                </div>
                <div className="arch-caption-box">
                  <span className="arch-card-badge">Delivered Landmark Visual</span>
                  <h3 className="arch-caption-title">Completed Residential Perspective</h3>
                  <p className="arch-caption-desc">Architectural elevation vantage illustrating the completed landmark profile, roadside approach, and tranquil neighborhood setting in Indira Nagar, Nashik.</p>
                </div>
              </div>
            </div>
            <div className="architecture-features">
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                </div>
                <h4 className="arch-feat-title">{"Twin Wing Layout (Wing A & B)"}</h4>
                <p className="arch-feat-desc">Wing A features 16 units (4 flats per floor) and Wing B features 8 units (2 flats per floor), ensuring reduced hallway traffic and greater personal privacy.</p>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <h4 className="arch-feat-title">{"Dedicated Stilt Parking & Security"}</h4>
                <p className="arch-feat-desc">Covered ground floor parking bays for all flats, dual welcoming entrance lobbies, on-site watchman room, and 6.00-meter wide surrounding circulation roads.</p>
              </div>
              <div className="arch-feat-card">
                <div className="arch-feat-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <h4 className="arch-feat-title">{"Corner Sit-Outs & Dry Balconies"}</h4>
                <p className="arch-feat-desc">Every 2 and 3 BHK home features expansive sit-out balconies extending from the living room, plus dedicated kitchen utility drying balconies.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="parking-plan">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Ground Layout</span>
              <h2 className="section-title">
                Stilt Ground{' '}
                <strong>Parking Floor Plan</strong>
              </h2>
              <p className="section-lead">{' '}Sheltered ground floor parking layout showing designated vehicle parking bays, entrance lobbies, lift shafts, watchman room, and 6.00-meter wide roads.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vrundavan/assets/images/ground-floor-plan.webp" data-zoom-alt="Shree Vrundavan Stilt Parking Plan">
                <img src="/projects/shree-vrundavan/assets/images/ground-floor-plan.webp" alt="Shree Vrundavan Stilt Parking Floor Plan" className="plan-img" width={2730} height={1800} loading="lazy" decoding="async" />
                <div className="plan-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click to Enlarge Stilt Parking Plan</span>
                </div>
              </div>
            </div>
            <div className="plan-details-grid">
              <div className="plan-detail-card">
                <div className="plan-detail-label">Wing A Allotted Bays</div>
                <div className="plan-detail-value">Bays A-1 to A-16</div>
                <p className="plan-detail-desc">16 covered parking spaces clearly demarcated on stilt level for Wing A residents.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Wing B Allotted Bays</div>
                <div className="plan-detail-value">Bays B-1 to B-8</div>
                <p className="plan-detail-desc">8 covered vehicle parking bays reserved for Wing B apartment owners.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Covered Lobbies</div>
                <div className="plan-detail-value">{"10'0\" × 16'3\" & 10'0\" × 12'0\""}</div>
                <p className="plan-detail-desc">Two distinct sheltered entrance lobbies providing seamless access to stairs and lifts.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Security Facilities</div>
                <div className="plan-detail-value">{"Watchman Room & Toilet"}</div>
                <p className="plan-detail-desc">Ground security personnel room (10'0" x 12'0") with attached dedicated restroom (7'0" x 4'0").</p>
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
                <strong>(1st to 4th Floor)</strong>
              </h2>
              <p className="section-lead">{' '}{"Optimized 2 & 3 BHK apartment layouts across Wing A (Flats 1 to 16) and Wing B (Flats 1 to 8), featuring spacious living rooms, sit-out balconies, master bedrooms, and granite kitchens."}{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vrundavan/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Vrundavan Typical Floor Plan">
                <img src="/projects/shree-vrundavan/assets/images/typical-floor-plan.webp" alt={"Typical Floor Plan (1st to 4th Floor) Wing A & Wing B"} className="plan-img" width={2880} height={1082} loading="lazy" decoding="async" />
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
                <div className="plan-detail-label">Spacious Living Rooms</div>
                <div className="plan-detail-value">10'0" × 16'0"</div>
                <p className="plan-detail-desc">Comfortable family living spaces opening into breezing corner sit-out balconies (10'4" x 5'0" and 5'6" x 10'4").</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">{"Kitchen & Dining"}</div>
                <div className="plan-detail-value">9'0" × 14'0"</div>
                <p className="plan-detail-desc">{"Large culinary platforms with G20 granite, stainless steel sink, and attached private utility balconies (5'0\" x 4'0\" & 5'6\" x 4'0\")."}</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Master Bedrooms</div>
                <div className="plan-detail-value">10'2" × 12'0" / 11'2" × 10'2"</div>
                <p className="plan-detail-desc">Private suites with attached toilets (7'0" x 4'0" and 4'4" x 7'0") and generous wardrobe niches.</p>
              </div>
              <div className="plan-detail-card">
                <div className="plan-detail-label">Second Bedrooms</div>
                <div className="plan-detail-value">10'0" × 11'0" / 10'0" × 12'0"</div>
                <p className="plan-detail-desc">Airy bedrooms ideal for children or guests, with direct access to common bath/toilet (4'4" x 6'4").</p>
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
              <p className="section-lead">{' '}Every essential amenity has been carefully integrated into Shree Vrundavan to provide a complete, comfortable, and self-contained living experience.{' '}</p>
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
                <h4 className="amenity-title">Dedicated Stilt Parking</h4>
                <p className="amenity-desc">Covered, demarcated parking space allocated to each apartment flat on the ground stilt level.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <path d="M12 8l-3 3h6l-3-3zM12 16l3-3H9l3 3z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Dual Passenger Lifts</h4>
                <p className="amenity-desc">Dedicated passenger elevators for Wing A and Wing B serving ground stilt to all upper residential floors.</p>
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
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h4 className="amenity-title">Granite Kitchen Platform</h4>
                <p className="amenity-desc">G20 Granite kitchen platform with stainless steel sink and full-height designer glazed ceramic tile dado.</p>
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
                <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and durable marble frames.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4 className="amenity-title">Dual Entrance Door Security</h4>
                <p className="amenity-desc">Main entrance door equipped with brass fittings, night latch, and an additional protective safety door.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <h4 className="amenity-title">Full Height Glazed Tiles</h4>
                <p className="amenity-desc">Full height glazed ceramic tiles in bathrooms and toilets with moisture-resistant PVC doors and marble frames.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h4 className="amenity-title">Concealed Electrification</h4>
                <p className="amenity-desc">Concealed copper wiring with living room telephone and television cable connectivity points.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h4 className="amenity-title">Earthquake Resistant RCC</h4>
                <p className="amenity-desc">Robust earthquake-resistant RCC frame structure with certified structural design by Prasanna Bhore.</p>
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
              <p className="section-lead">{' '}Detailed technical specifications as specified in the original Shree Vrundavan brochure, ensuring long-term durability and quality living.{' '}</p>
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
                  <li>Granite kitchen platform (G20).</li>
                  <li>Stainless steel sink with full glazed tile dado above platform.</li>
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
                <strong>Indira Nagar, Nashik</strong>
              </h2>
              <p className="section-lead">{' '}Strategically located at Shreejay Nagar, behind HDFC Bank in Indira Nagar, just 1.5 km from Mumbai-Agra Highway (NH3) with everyday shopping, schools, IT centers, and transit hubs within easy reach.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-wrap" data-zoom-img="/projects/shree-vrundavan/assets/images/location-map.webp" data-zoom-alt="Shree Vrundavan Location Plan">
                <img src="/projects/shree-vrundavan/assets/images/location-map.webp" alt="Shree Vrundavan Location Plan Map" className="location-map-img" width={1320} height={1740} loading="lazy" decoding="async" />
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
                    <h4 className="location-node-title">{"Immediate Landmarks & Banks"}</h4>
                    <p className="location-node-desc">Shreejay Nagar, H.D.F.C. Bank, Sainath Nagar, Shani Mandir, and Indira Nagar Jogging Track.</p>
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
                    <h4 className="location-node-title">{"Highway & Transit Arteries"}</h4>
                    <p className="location-node-desc">Mumbai-Agra Highway (NH3) just 1.5 km away, Wadala-Pathardi Road, and direct connectivity to Nashik Road Railway Station.</p>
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
                    <h4 className="location-node-title">{"IT & Business Hubs"}</h4>
                    <p className="location-node-desc">V-Tech IT Park, Ambad MIDC corridor, financial institutions, and corporate offices across Indira Nagar.</p>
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
                    <h4 className="location-node-title">{"Daily Convenience & Healthcare"}</h4>
                    <p className="location-node-desc">Multi-specialty hospitals, retail markets, grocery stores, reputed schools, and temples within walking distance.</p>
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
              <p className="section-lead">{' '}High-resolution scans of the authentic 4-page Shree Vrundavan brochure and delivered architectural perspective. Click any spread to view in full resolution.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/page-1.webp" data-zoom-alt="Shree Vrundavan Brochure Page 1">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/page-1.webp" alt="Brochure Page 1 Spread" loading="lazy" width={2880} height={1083} />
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
                  <p className="gallery-item-desc">Original cover spread showcasing the Shree Vrundavan emblem, architectural visual, and developer credentials.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/page-2.webp" data-zoom-alt="Shree Vrundavan Brochure Page 2">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/page-2.webp" alt="Brochure Page 2 Spread" loading="lazy" width={2880} height={1083} />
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
                  <h4 className="gallery-item-title">{"Vision & Neighborhood Spread"}</h4>
                  <p className="gallery-item-desc">Double-page spread detailing the project introduction, builder philosophy, and Indira Nagar location.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/page-3.webp" data-zoom-alt="Shree Vrundavan Brochure Page 3">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/page-3.webp" alt="Brochure Page 3 Spread" loading="lazy" width={2880} height={1083} />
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
                  <h4 className="gallery-item-title">{"Wing A & B Typical Floor Plans"}</h4>
                  <p className="gallery-item-desc">{"Technical floor plans featuring 2 & 3 BHK layouts across Wing A (16 flats) and Wing B (8 flats)."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/page-4.webp" data-zoom-alt="Shree Vrundavan Brochure Page 4">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/page-4.webp" alt="Brochure Page 4 Spread" loading="lazy" width={2880} height={1083} />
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
                  <h4 className="gallery-item-title">{"Amenities, Specs & Parking Plan"}</h4>
                  <p className="gallery-item-desc">Detailed documentation of construction materials, internal specifications, stilt parking, and location map.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/elevation.webp" data-zoom-alt="Shree Vrundavan Master Elevation">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/elevation.webp" alt="Delivered Landmark Architectural Render" loading="lazy" width={1024} height={592} />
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
                  <p className="gallery-item-desc">High-resolution 3D perspective visualization depicting the modern facade and palm-fringed landscaping.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vrundavan/assets/images/elevation-real.jpg" data-zoom-alt="Shree Vrundavan Real Photo">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vrundavan/assets/images/elevation-real.jpg" alt="Delivered Landmark Photograph" loading="lazy" width={600} height={397} />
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
                  <p className="gallery-item-desc">Actual on-site photograph of the completed Shree Vrundavan residential project at Indira Nagar, Nashik.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete 4-Page Original Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders archives</span>
              </div>
              <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
              <p className="section-lead">{' '}{"Executed by experienced architectural, structural, and legal professionals under the leadership of Shreeyog Builders & Land Developers / KALE B. M."}{' '}</p>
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
                  <span>KALE B. M. • Association of Consulting Civil Engineers</span>
                </div>
                <p className="team-desc">Delivering trusted residential homes and commercial spaces across Nashik for over two decades.</p>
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
                    {' '}94222 49751, 94231 75732, 99219 27893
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
                <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
              <p className="section-lead">{' '}Inquire about Shree Vrundavan or schedule an appointment with our sales representative.{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-info-panel">
                <span className="enquiry-info-badge">Direct Developer Sales</span>
                <h3 className="enquiry-info-title">Shree Vrundavan</h3>
                <p className="enquiry-info-desc">{' '}{"Experience peaceful 2 & 3 BHK premium living at Shreejay Nagar, Behind HDFC Bank, Indira Nagar, Nashik. Speak with our property experts for details or to schedule a site visit."}{' '}</p>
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
                      <span className="enquiry-contact-val">Shreejay Nagar, Behind HDFC Bank, Indira Nagar, Nashik</span>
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
                  <input type="hidden" name="project_name" defaultValue="Shree Vrundavan" />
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
                <img decoding="async" loading="lazy" src="/projects/shree-vrundavan/assets/logo.webp" alt="Shree Vrundavan" className="footer-logo-img" width={707} height={455} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Premium Residences by Shreeyog Builders & Land Developers at Shreejay Nagar, Behind HDFC Bank, Indira Nagar, Nashik."}{' '}</p>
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
                  <a href="/projects/shree-vrundavan/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline" style={{ display: "inline-block", fontSize: "0.8rem", padding: "0.5rem 1.2rem" }}>{' '}Download Official Brochure (PDF){' '}</a>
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

export default function ShreeVrundavan() {
  const ready = usePageSetup({
    title: "Shree Vrundavan — 2 & 3 BHK Premium Flats, Indira Nagar, Nashik | Shreeyog Builders",
    description: "Explore Shree Vrundavan by Shreeyog Builders. Completed 2 & 3 BHK premium residences at Shreejay Nagar, Behind HDFC Bank, Indira Nagar, Nashik. View floor plans, amenities, specifications and digital brochure.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeVrundavanContent /> : null;
}

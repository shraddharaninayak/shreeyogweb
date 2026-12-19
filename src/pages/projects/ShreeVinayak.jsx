import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-vinayak.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-vinayak.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeVinayakContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-vinayak/assets/logo-light.webp" alt="Shree Vinayak Logo" className="sidebar-logo-img" width={868} height={469} />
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
          <a href="/projects/shree-vinayak/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vinayak">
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
          <div className="mobile-header-brand">Shree Vinayak</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-vinayak/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Vinayak">Enquire</button>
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
            <span className="header-project-title">{"Shree Vinayak — 2 & 3 BHK Luxurious Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">RERA Reg. Delivered Landmark</span>
            {' '}
            <a href="/projects/shree-vinayak/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vinayak">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-vinayak/assets/images/elevation.webp" data-zoom-alt="Shree Vinayak Architectural Elevation Perspective">
                <img src="/projects/shree-vinayak/assets/images/elevation.webp" alt="Shree Vinayak 3D Elevation Perspective" className="hero-visual-img" width={2880} height={1627} fetchPriority="high" />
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
                <span className="section-eyebrow">॥ सुख-समृद्धीचा वास होऊ दे,, सर्व घराघरात ! ॥</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Vinayak</strong>
                </h1>
                <p className="hero-tagline">{"2 & 3 BHK Premium Flats Behind Hotel Tapasvi, Indira Nagar, Nashik"}</p>
                <p className="hero-narrative">{' '}Welcome to Shree Vinayak — an intimate, low-density boutique residential community situated in the cool, elevated environment of Indira Nagar. Designed with meticulous spatial planning and earthquake-resistant RCC construction, Shree Vinayak combines peaceful neighborhood tranquility with 200-meter highway connectivity, covered stilt parking, passenger elevator, Sanskar Mandir, and private open terraces.{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 & 3 BHK Flats"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Indira Nagar, Nashik</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Structure</span>
                    {' '}
                    <strong className="spec-value">Ground Stilt + 3 (G+3)</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Highway Access</span>
                    {' '}
                    <strong className="spec-value">200m to NH3</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-vinayak/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vinayak" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
              <p className="section-lead">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience in building Luxurious Residential Projects across Nashik. Constant dedication to meticulous planning, superior design, quality amenities, and timely completion have made them synonymous with reliability.”"}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-card">
                <span className="legacy-quote-icon">“</span>
                <p className="legacy-body-paragraph">
                  <strong>SHREE VINAYAK</strong>
                  {' '}is located in the cool atmosphere of Nashik, just 200 meters away from the Mumbai-Agra Highway. Situated in the most promising, futuristic destination of Indira Nagar, Shree Vinayak presents an undeniable advantage for residential living.{' '}
                </p>
                <p className="legacy-body-paragraph">{' '}{"The location is not only dotted with IT Park and the best abodes, but also surrounded by several leisure spots — Temples, Jogging Track, Phalke Smarak, Shopping Malls, Water Park, Gardens, Hotels, MIDC & much more."}{' '}</p>
                <p className="legacy-body-paragraph">{' '}With over 30 years of development expertise, Shreeyog Builders ensures each home is built with uncompromising structural strength, clear title documentation, and timeless aesthetic quality.{' '}</p>
                <div className="legacy-founder-badge">
                  <strong>KALE B. M.</strong>
                  {' '}
                  <span>{"Shreeyog Builders & Land Developers"}</span>
                </div>
              </div>
              <div className="legacy-highlights-card">
                <div className="legacy-feat-item">
                  <div className="legacy-feat-num">30+</div>
                  <div className="legacy-feat-content">
                    <h4>Years of Building Legacy</h4>
                    <p>Renowned for landmark residential developments across prime neighborhoods of Nashik.</p>
                  </div>
                </div>
                <div className="legacy-feat-item">
                  <div className="legacy-feat-num">100%</div>
                  <div className="legacy-feat-content">
                    <h4>{"Clear Title & Transparency"}</h4>
                    <p>Clean legal sanctioning, approved architectural drawings, and reliable title documentation.</p>
                  </div>
                </div>
                <div className="legacy-feat-item">
                  <div className="legacy-feat-num">200m</div>
                  <div className="legacy-feat-content">
                    <h4>Prime Highway Access</h4>
                    <p>Convenient walking proximity to Mumbai-Agra Highway (NH3) while nestled in peaceful residential calm.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section section-alt" id="architecture">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">Design Philosophy • Contemporary Architecture</span>
              <h2 className="section-title">
                Boutique Stilt Elevation •{' '}
                <strong>Engineered Precision</strong>
              </h2>
              <p className="section-lead">{' '}Ground covered stilt parking topped with 3 residential storeys, earthquake-resistant RCC frame engineering, and dedicated sit-outs.{' '}</p>
            </div>
            <div className="arch-stats-grid">
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">G+3</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                      <line x1="9" y1="22" x2="9" y2="22.01" />
                      <line x1="15" y1="22" x2="15" y2="22.01" />
                      <line x1="9" y1="18" x2="9" y2="18.01" />
                      <line x1="15" y1="18" x2="15" y2="18.01" />
                      <line x1="9" y1="14" x2="9" y2="14.01" />
                      <line x1="15" y1="14" x2="15" y2="14.01" />
                      <line x1="9" y1="10" x2="9" y2="10.01" />
                      <line x1="15" y1="10" x2="15" y2="10.01" />
                      <line x1="9" y1="6" x2="9" y2="6.01" />
                      <line x1="15" y1="6" x2="15" y2="6.01" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Floors Structure</h3>
                <p className="arch-stat-desc">Ground stilt covered car parking plus 3 upper residential levels offering low-density exclusivity and privacy.</p>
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
                <p className="arch-stat-desc">Optimized layouts ranging from 1,005 to 1,238 sq. ft. total area, planned for maximum cross-ventilation and privacy.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">200 m</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">Highway Access</h3>
                <p className="arch-stat-desc">Just 200 meters from Mumbai-Agra Highway (NH3) behind Hotel Tapasvi for effortless transit without traffic noise.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <span className="arch-stat-val">Terraces</span>
                  {' '}
                  <span className="arch-stat-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="arch-stat-title">{"Sit-Outs & Terraces"}</h3>
                <p className="arch-stat-desc">Every home includes a 10'0" x 6'6" sit-out; second-floor apartments feature massive 14'4" x 12'6" private open terraces.</p>
              </div>
            </div>
            <div className="architecture-showcase" data-zoom-img="/projects/shree-vinayak/assets/images/elevation.webp" data-zoom-alt="Shree Vinayak Architectural Elevation">
              <img src="/projects/shree-vinayak/assets/images/elevation.webp" alt="Shree Vinayak Full Architectural Elevation" className="architecture-img" width={2880} height={1627} loading="lazy" decoding="async" />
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
              <span className="section-eyebrow">Ground Stilt • Amenities Layout</span>
              <h2 className="section-title">
                Thoughtfully Planned{' '}
                <strong>Stilt Parking Plan</strong>
              </h2>
              <p className="section-lead">{' '}Demarcated covered car parking spaces (Bays 1 to 16) plus reserved visitor bays, security watchman cabin, landscaped approach, and dedicated community Sanskar Mandir.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">{"Stilt Floor Parking & Community Plan"}</h3>
                <p className="plan-card-sub">Numbered bays (1 to 16) • Sanskar Mandir • Watchman Cabin • Passenger Lift Core • Wide Approach</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vinayak/assets/images/stilt-parking-plan.webp" data-zoom-alt="Shree Vinayak Ground Floor Stilt Parking Plan">
                <img src="/projects/shree-vinayak/assets/images/stilt-parking-plan.webp" alt="Shree Vinayak Ground Floor Stilt Parking Plan" className="plan-showcase-img" width={2750} height={2125} loading="lazy" decoding="async" />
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
                  <strong className="plan-detail-val">16 Allotted Covered Bays</strong>
                  {' '}
                  <span className="plan-detail-desc">Demarcated numbered slots (1 to 16) ensuring dedicated parking for each flat, plus reserved bays.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Sanskar Mandir</span>
                  {' '}
                  <strong className="plan-detail-val">15'3" × 7'6" Temple Hall</strong>
                  {' '}
                  <span className="plan-detail-desc">Dedicated ground-floor community mandir hall for daily pooja, peaceful meditation, and devotional gatherings.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Security Cabin</span>
                  {' '}
                  <strong className="plan-detail-val">15'3" × 7'6" Watchman Room</strong>
                  {' '}
                  <span className="plan-detail-desc">Self-contained security guard cabin positioned directly at the main entrance gate for 24x7 vigil.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Vertical Transit</span>
                  {' '}
                  <strong className="plan-detail-val">{"Passenger Lift & Lobby"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Central entrance lobby with high-efficiency passenger lift and spacious staircase circulation.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Road Frontage</span>
                  {' '}
                  <strong className="plan-detail-val">{"Smooth Ingress & Egress"}</strong>
                  {' '}
                  <span className="plan-detail-desc">Wide approach road connecting effortlessly to Indira Nagar artery and internal driveways.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Safety & Compound"}</span>
                  {' '}
                  <strong className="plan-detail-val">Gated Boundary Wall</strong>
                  {' '}
                  <span className="plan-detail-desc">All-around decorative boundary wall, elegant entrance gate, paved driveways, and exterior illumination.</span>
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
              <p className="section-lead">{' '}{"Spacious 2 & 3 BHK configurations across Stilt & First Floor up to Third Floor, featuring expansive living rooms, covered sit-outs, and magnificent private open terraces."}{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">{"Stilt & First Floor • Flats 1 to 8"}</div>
                <h3 className="plan-card-title">Typical 3 BHK Residential Floor Plan</h3>
                <p className="plan-card-sub">{"Expansive Living & Dining • Private Sit-Out • Master Suite • Kitchen with Utility Balcony"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vinayak/assets/images/typical-floor-plan.webp" data-zoom-alt={"Shree Vinayak Stilt & First Floor Typical 3 BHK Plan"}>
                <img src="/projects/shree-vinayak/assets/images/typical-floor-plan.webp" alt={"Shree Vinayak Stilt & First Floor Typical 3 BHK Plan"} className="plan-showcase-img" width={2750} height={2125} loading="lazy" decoding="async" />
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
                  <strong className="plan-detail-val">15'2" × 16'7"</strong>
                  {' '}
                  <span className="plan-detail-desc">Grand entertainment space with cross-ventilation opening onto a private 10'0" × 6'6" sit-out terrace.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Master Bedroom</span>
                  {' '}
                  <strong className="plan-detail-val">13'0" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Private master bedroom suite with attached 4'6" × 6'6" luxury toilet and ample wardrobe space.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Bedrooms 02 & 03"}</span>
                  {' '}
                  <strong className="plan-detail-val">10'0" × 12'0" • 9'6" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Well-proportioned family bedrooms; Bedroom 2 includes an attached 4'0" wide balcony.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Utility"}</span>
                  {' '}
                  <strong className="plan-detail-val">9'0" × 12'4" (Dry Balcony 4'0" × 7'0")</strong>
                  {' '}
                  <span className="plan-detail-desc">L-shaped granite cooking platform, stainless steel sink, and dedicated wash/utility space.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Bathrooms & Toilets"}</span>
                  {' '}
                  <strong className="plan-detail-val">4'6" × 6'6" • 4'4" × 6'8"</strong>
                  {' '}
                  <span className="plan-detail-desc">Full-height glazed tile dado, concealed plumbing, hot/cold mixer fittings, and anti-skid flooring.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Area Statement (Flats 1 to 8)</span>
                  {' '}
                  <strong className="plan-detail-val">1222 to 1238 Sq. Ft. Total</strong>
                  {' '}
                  <span className="plan-detail-desc">Flats 1, 2: 1238 sq.ft. • Flats 3, 4: 1222 sq.ft. • Flats 5, 6, 7, 8: 1235 sq.ft. (B/up 1175 sq.ft.)</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Second Floor Level • Flats 9 to 12</div>
                <h3 className="plan-card-title">Second Floor 2 BHK with Grand Open Sky Terrace</h3>
                <p className="plan-card-sub">Exclusive Residences with 14'4" × 12'6" Private Open Terraces • Covered Sit-Out • 2 Bathrooms</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vinayak/assets/images/second-floor-plan.webp" data-zoom-alt="Shree Vinayak Second Floor Terrace Residence Plan">
                <img src="/projects/shree-vinayak/assets/images/second-floor-plan.webp" alt="Shree Vinayak Second Floor Terrace Residence Plan" className="plan-showcase-img" width={2750} height={2125} loading="lazy" decoding="async" />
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
                  <span className="plan-detail-label">Private Open Terrace</span>
                  {' '}
                  <strong className="plan-detail-val">14'4" × 12'6" (Expansive Sky Terrace)</strong>
                  {' '}
                  <span className="plan-detail-desc">Rare open-to-sky terrace ideal for rooftop gardening, outdoor dining, and private family relaxation.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Living & Dining"}</span>
                  {' '}
                  <strong className="plan-detail-val">15'2" × 16'7" • Sit-Out 10'0" × 6'6"</strong>
                  {' '}
                  <span className="plan-detail-desc">Generous living lounge enjoying dual outdoor connections via sit-out balcony and grand open terrace.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Utility"}</span>
                  {' '}
                  <strong className="plan-detail-val">9'0" × 12'4" • Utility 4'0" × 7'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Spacious kitchen layout with granite platform and separate dry utility balcony.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Master Bedroom</span>
                  {' '}
                  <strong className="plan-detail-val">13'0" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Quiet master suite with private attached bathroom and serene garden/tree views.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Bedroom 02</span>
                  {' '}
                  <strong className="plan-detail-val">9'6" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Comfortable children's or guest bedroom with large windows for natural daylight.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Area Statement (Flats 9 to 12)</span>
                  {' '}
                  <strong className="plan-detail-val">1083 to 1085 Sq. Ft. Total</strong>
                  {' '}
                  <span className="plan-detail-desc">Built-up: 960 sq.ft. • Terrace (50%): 156 sq.ft. • Flats 9, 10: 1085 sq.ft. • Flats 11, 12: 1083 sq.ft.</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Third Floor Level • Flats 13 to 16</div>
                <h3 className="plan-card-title">Third Floor Optimized 2 BHK Floor Plan</h3>
                <p className="plan-card-sub">Top Floor Living • Panoramic Views • 15'2" × 16'7" Living/Dining • Private Sit-Out</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-vinayak/assets/images/third-floor-plan.webp" data-zoom-alt="Shree Vinayak Third Floor 2 BHK Plan">
                <img src="/projects/shree-vinayak/assets/images/third-floor-plan.webp" alt="Shree Vinayak Third Floor 2 BHK Plan" className="plan-showcase-img" width={2750} height={2125} loading="lazy" decoding="async" />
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
                  <strong className="plan-detail-val">15'2" × 16'7"</strong>
                  {' '}
                  <span className="plan-detail-desc">High-ceiling top-floor living room opening onto a covered sit-out with panoramic residential views.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Covered Sit-Out</span>
                  {' '}
                  <strong className="plan-detail-val">10'0" × 6'6"</strong>
                  {' '}
                  <span className="plan-detail-desc">Dedicated outdoor sit-out balcony for morning tea and refreshing breeze.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Master Bedroom</span>
                  {' '}
                  <strong className="plan-detail-val">13'0" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Master bedroom with en-suite attached toilet (4'6" × 6'6") and excellent privacy.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Bedroom 02</span>
                  {' '}
                  <strong className="plan-detail-val">9'6" × 11'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Second bedroom with cross-ventilation and adjacent common bathroom (4'4" × 6'8").</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">{"Kitchen & Utility"}</span>
                  {' '}
                  <strong className="plan-detail-val">9'0" × 12'4" • Utility 4'0" × 7'0"</strong>
                  {' '}
                  <span className="plan-detail-desc">Functional culinary space with separate service/washing utility area.</span>
                </div>
                <div className="plan-detail-item">
                  <span className="plan-detail-label">Area Statement (Flats 13 to 16)</span>
                  {' '}
                  <strong className="plan-detail-val">1005.00 Sq. Ft. Total</strong>
                  {' '}
                  <span className="plan-detail-desc">Built-up: 960.00 sq.ft. • Total Area: 1005.00 sq.ft. per unit across Flats 13, 14, 15, and 16.</span>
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
              <p className="section-lead">{' '}Every detail is tailored to enhance daily lifestyle comfort, community fellowship, and lasting security.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3 className="amenity-title">Dedicated Sanskar Mandir</h3>
                <p className="amenity-desc">Ground-floor community sanctum (15'3" × 7'6") reserved for daily pooja, spiritual reflection, and festive gatherings.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="amenity-title">24/7 Security Watchman Room</h3>
                <p className="amenity-desc">Self-contained on-site security cabin (15'3" × 7'6") located right at the entrance gate for constant monitoring.</p>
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
                <p className="amenity-desc">Covered, numbered parking spaces allocated for each resident on the ground floor with wide vehicle circulation driveways.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"Private Sit-Outs & Terraces"}</h3>
                <p className="amenity-desc">Every home has an attached 10'0" × 6'6" sit-out; second-floor apartments feature massive 14'4" × 12'6" private open sky terraces.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="9" y1="9" x2="9" y2="15" />
                    <line x1="15" y1="9" x2="15" y2="15" />
                    <path d="M9 12h6" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"Passenger Elevator & Lobby"}</h3>
                <p className="amenity-desc">Modern automatic elevator connecting ground stilt parking to all upper residential levels through a welcoming entrance lobby.</p>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <h3 className="amenity-title">{"24-Hr Dual Water & Cabling"}</h3>
                <p className="amenity-desc">Continuous water supply with municipal and borewell connection; concealed telephone and cable wiring in living room.</p>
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
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">01</span>
                  <h3 className="spec-group-title">{"R.C.C. & Masonry"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>R.C.C. Structure:</strong>
                    {' '}Earth quake Resistance R.C.C. Frame Structure engineered to high seismic safety standards.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>Brick Work:</strong>
                    {' '}External 6" thick brick masonry and internal wall 4.5" thick brick work for optimal acoustic and thermal insulation.{' '}
                  </li>
                </ul>
              </div>
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">02</span>
                  <h3 className="spec-group-title">{"Plaster & Paint"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>External Paint:</strong>
                    {' '}Double coat external plaster with weather-resistant semi-acrylic paint finish.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>Internal Paint:</strong>
                    {' '}Neeru finish internal plaster with ASIAN Oil Bound Distemper paint for elegant, smooth interiors.{' '}
                  </li>
                </ul>
              </div>
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">03</span>
                  <h3 className="spec-group-title">{"Flooring & Kitchen"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>Flooring:</strong>
                    {' '}Good quality 2' × 2' Vitrified (Johnson) flooring across the entire flat including bedrooms and living room.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>Kitchen:</strong>
                    {' '}Polished Granite kitchen platform (G20) with stainless steel sink and 4' glazed ceramic tile dado.{' '}
                  </li>
                </ul>
              </div>
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">04</span>
                  <h3 className="spec-group-title">{"Doors & Windows"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>Doors:</strong>
                    {' '}Main door with brass fittings and Night latch. Laminated main door; remaining doors waterproof flush doors; toilet doors with PVC Shutters.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>Windows:</strong>
                    {' '}3 track powder coated aluminium sliding windows with built-in Mosquito Net, M.S. safety grill, and Green marble sills.{' '}
                  </li>
                </ul>
              </div>
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">05</span>
                  <h3 className="spec-group-title">{"Bath & Toilet"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>Wall Tiles:</strong>
                    {' '}7' Height Glazed tiles in Toilet with Green marble door frames and R.C.C. frame doors.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>Plumbing:</strong>
                    {' '}{"Concealed plumbing in Bathroom & Toilet with good quality chrome fittings and wall mixer."}{' '}
                  </li>
                </ul>
              </div>
              <div className="spec-group-card">
                <div className="spec-group-header">
                  <span className="spec-group-num">06</span>
                  <h3 className="spec-group-title">{"Electrical & Utilities"}</h3>
                </div>
                <ul className="specs-list">
                  <li className="spec-item">
                    <strong>Electrification:</strong>
                    {' '}Concealed electrification wiring for entire flat with adequate power points.{' '}
                  </li>
                  <li className="spec-item">
                    <strong>{"Communication & Water:"}</strong>
                    {' '}{"Telephone & Cable connection in living room; 24 hours water supply with Municipal and borewell water."}{' '}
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
              <p className="section-lead">{' '}Strategically located behind Hotel Tapasvi in Indira Nagar, just 200 meters from Mumbai-Agra Highway (NH3), surrounded by premier transit and urban hubs.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-vinayak/assets/images/location-map.webp" data-zoom-alt="Shree Vinayak Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-vinayak/assets/images/location-map.webp" alt="Shree Vinayak Location Plan Map" className="location-map-img" width={1568} height={1445} loading="lazy" decoding="async" />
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
                      <strong>Behind Hotel Tapasvi, Indira Nagar</strong>
                      {' '}
                      <span>Prime residential address in cool, elevated surroundings.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">200 m</div>
                    <div className="loc-info">
                      <strong>Mumbai-Agra Highway (NH3)</strong>
                      {' '}
                      <span>Immediate 2-minute walking access to national arterial corridor.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">100 m</div>
                    <div className="loc-info">
                      <strong>{"Hotel Tapasvi & Dining Junction"}</strong>
                      {' '}
                      <span>Recognized landmark hospitality and transit intersection.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">300 m</div>
                    <div className="loc-info">
                      <strong>Indira Nagar Jogging Track</strong>
                      {' '}
                      <span>Lush morning fitness, open garden promenade, and recreation strip.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">250 m</div>
                    <div className="loc-info">
                      <strong>{"Gajanan Maharaj Mandir & Park"}</strong>
                      {' '}
                      <span>Revered neighborhood temple and peaceful Shree Gajanan Park.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">150 m</div>
                    <div className="loc-info">
                      <strong>{"Mahila Bank & Commercial High Street"}</strong>
                      {' '}
                      <span>Daily banking, pharmacies, supermarkets, and local conveniences.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">1.5 km</div>
                    <div className="loc-info">
                      <strong>{"Mumbai Naka & Mahamarga Bus Stand"}</strong>
                      {' '}
                      <span>Central city junction and direct interstate transit hub.</span>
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
              <p className="section-lead">{' '}Browse high-resolution scans of the original Shree Vinayak printed brochure, architectural renderings, floor layouts, and location drawings.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-vinayak/assets/images/page-1.webp" data-zoom-alt="Shree Vinayak Brochure Page 01 - Front Cover">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vinayak/assets/images/page-1.webp" alt="Shree Vinayak Official Front Cover" loading="lazy" width={2750} height={2125} />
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
                  <p className="gallery-item-desc">Artistic Ganpati calligraphy motif with authentic Marathi project blessing.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vinayak/assets/images/page-2.webp" data-zoom-alt={"Shree Vinayak Brochure Page 02 - Legacy, Specs & 3D Perspective"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vinayak/assets/images/page-2.webp" alt="Shree Vinayak Legacy, Specs and Elevation Spread" loading="lazy" width={2880} height={1113} />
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
                  <h4 className="gallery-item-title">{"Legacy, Specs & 3D Elevation"}</h4>
                  <p className="gallery-item-desc">Original printed architectural render with developer introduction and detailed specifications.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vinayak/assets/images/page-3.webp" data-zoom-alt={"Shree Vinayak Brochure Page 03 - Ground & Stilt/1st Floor Plans"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vinayak/assets/images/page-3.webp" alt="Shree Vinayak Ground Stilt and 1st Floor Plans" loading="lazy" width={2880} height={1113} />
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
                  <h4 className="gallery-item-title">{"Ground & 1st Floor Plans"}</h4>
                  <p className="gallery-item-desc">Ground stilt parking bays, Sanskar Mandir, watchman room, and typical 3 BHK unit layout.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vinayak/assets/images/page-4.webp" data-zoom-alt={"Shree Vinayak Brochure Page 04 - Second & Third Floor Plans"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vinayak/assets/images/page-4.webp" alt="Shree Vinayak Second and Third Floor Plans" loading="lazy" width={2880} height={1113} />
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
                  <h4 className="gallery-item-title">{"2nd & 3rd Floor Plans"}</h4>
                  <p className="gallery-item-desc">Second-floor terrace penthouses and third-floor 2 BHK residences with area statements.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-vinayak/assets/images/page-5.webp" data-zoom-alt={"Shree Vinayak Brochure Page 05 - Location Plan & Professional Team"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-vinayak/assets/images/page-5.webp" alt="Shree Vinayak Location Map and Team Details" loading="lazy" width={2750} height={2125} />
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
                  <h4 className="gallery-item-title">{"Location Plan & Team"}</h4>
                  <p className="gallery-item-desc">Detailed Indira Nagar neighborhood map and professional team credentials.</p>
                </div>
              </div>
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
                <p className="team-desc">Master architectural planning, modern façade elevation, and cross-ventilated spatial layouts.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">R.C.C. Designer</div>
                <h3 className="team-name">Er. Nitin Tekale</h3>
                <p className="team-phone">Call: 0253 2576800</p>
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
                  <span style={{ fontWeight: "700", color: "#465B36", fontSize: "0.85rem" }}>DELIVERED RESIDENCE</span>
                  {' '}
                  <span style={{ fontSize: "0.75rem", color: "#666" }}>Indira Nagar Landmark • Clear Title</span>
                </div>
                <div style={{ marginTop: "0.6rem", fontSize: "0.75rem", color: "#888" }}>
                  {' '}Advertising:{' '}
                  <strong>Maa Advtg. (9225101311)</strong>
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
              <p className="section-lead">{' '}{"Inquire directly about Shree Vinayak 2 & 3 BHK premium residences behind Hotel Tapasvi, Indira Nagar, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                <h2 className="enquiry-title enquiry-info-title">
                  Enquire About{' '}
                  <strong>Shree Vinayak</strong>
                </h2>
                <p className="enquiry-subtitle enquiry-info-desc">{' '}Speak directly with our senior representative for authentic project information, documentation, and property guidance.{' '}</p>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Association of Consulting Civil Engineers • Delivered Residential Landmark</span>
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
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Vinayak" className="enquiry-mail-link">shreeyog51@gmail.com</a>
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
                      <a href="https://maps.google.com/?q=Hotel+Tapasvi,+Indira+Nagar,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Behind Hotel Tapasvi, Indira Nagar, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Office: 204, Padma Vishwa Centre, Above Kabra Emporium, Old Pandit Colony, Nashik - 422 005.</span>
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
                  <span>Direct developer assistance • No brokerage • Clear title documents • Delivered Landmark</span>
                </div>
              </div>
              <div className="enquiry-card-form enquiry-form-panel">
                <div className="enquiry-tabs modal-tab-row" role="tablist">
                  <button type="button" className="enquiry-tab modal-tab-btn active" data-tab="inquiry" role="tab" aria-selected="true">Project Enquiry</button>
                  <button type="button" className="enquiry-tab modal-tab-btn" data-tab="visit" role="tab" aria-selected="false">Schedule Site Visit</button>
                </div>
                <form className="enquiry-form modal-form" id="brochureEnquiryForm">
                  <input type="hidden" name="project" defaultValue="Shree Vinayak" />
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
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Vinayak has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-vinayak/assets/logo-light.webp" alt="Shree Vinayak Logo" className="footer-logo-img" width={868} height={469} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers at Opp. LIC Colony, Indira Nagar, Nashik. RERA Reg. Delivered Landmark."}{' '}</p>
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
                <p className="footer-contact-item">101/102, 'Shreenath Enclave', Shreehari Kute Marg, Mumbai Naka, Nashik - 422 002.</p>
                <p className="footer-contact-item">Phone: 0253 2310351 / 94222 49751 / 94231 75732</p>
                <p className="footer-contact-item">Email: shreeyog51@gmail.com</p>
                <div style={{ marginTop: "1.2rem" }}>
                  <a href="/projects/shree-vinayak/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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
              <p className="footer-disclaimer">Disclaimer: The contents of this Brochure have no legal binding on us. The developer reserves the right to amend the layout, the number of floors, no. of flats, elevation, colour scheme, amenities and specifications without prior notice.</p>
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

export default function ShreeVinayak() {
  const ready = usePageSetup({
    title: "Shree Vinayak — Completed 2 & 3 BHK Premium Flats in Indira Nagar, Nashik | Shreeyog Builders",
    description: "Explore Shree Vinayak by Shreeyog Builders & Land Developers. Completed 2 & 3 BHK premium residences located behind Hotel Tapasvi, Indira Nagar, Nashik. Download official brochure and view floor plans.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeVinayakContent /> : null;
}

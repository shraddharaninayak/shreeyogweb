import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-pandurang.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-pandurang.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreePandurangContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <aside className="brochure-sidebar" id="brochureSidebar" aria-label="Project Brochure Navigation">
        <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close Navigation Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="sidebar-branding">
          <a href="#overview" className="sidebar-logo-card" title="Shree Pandurang • Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/pandurang-brochure/assets/logo.webp" alt={"Shree Pandurang 2 & 3 BHK Luxurious Homes"} className="sidebar-logo-img" width={821} height={325} />
          </a>
          <div className="sidebar-location">Opp. Podar School, Tapovan Rd, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Developers"}</div>
        </div>
        <nav className="sidebar-nav">
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__item">
              <a href="#overview" className="sidebar-nav__link active">
                <span className="sidebar-nav__num">01</span>
                {' '}
                <span className="sidebar-nav__text">{"Overview & Landmark"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#legacy" className="sidebar-nav__link">
                <span className="sidebar-nav__num">02</span>
                {' '}
                <span className="sidebar-nav__text">{"Legacy & BAI Awards"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#architecture" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">{"Architecture & Elevation"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#amenities" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Terrace Amenities</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floor-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#unit-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">{"2 & 3 BHK Unit Layouts"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">Complete Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__link-item sidebar-nav__item">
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
                <span className="sidebar-nav__text">{"RERA & Project Partners"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <a href="/projects/pandurang-brochure/brochure.pdf" download="Shree-Pandurang-Brochure.pdf" className="sidebar-btn-download" title="Download Official PDF Brochure">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download Brochure (PDF)</span>
          </a>
          <button type="button" className="sidebar-btn-secondary" data-open-enquiry="" data-enquiry-type="visit">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {' '}
            <span>Book Site Visit</span>
          </button>
          <Link to="/" className="sidebar-back-home">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" />
            </svg>
            {' '}
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-back-home">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {' '}
            <span>All Projects</span>
          </Link>
        </div>
      </aside>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <div className="mobile-brochure-bar">
        <div className="mobile-bar-brand">
          <img decoding="async" loading="lazy" src="/projects/pandurang-brochure/assets/logo-transparent.webp" alt="Shree Pandurang" className="mobile-bar-logo" width={821} height={325} />
          <div className="mobile-bar-title">
            {' '}Shree Pandurang{' '}
            <span>{"2 & 3 BHK Homes"}</span>
          </div>
        </div>
        <button type="button" className="mobile-bar-toggle" id="sidebarToggle" aria-label="Open Navigation">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          {' '}
          <span>Menu</span>
        </button>
      </div>
      <ProjectTopLinks />
      <main className="brochure-main-area">
        <section className="brochure-section" id="overview">
          <div className="hero-showcase">
            <div className="hero-content">
              <div className="hero-pill-badge">
                <span className="dot"></span>
                {' '}Ongoing Residential Landmark • Tapovan Road{' '}
              </div>
              <h1 className="hero-main-title">
                <span className="hero-devanagari">॥ श्रीपांडुरंग ॥</span>
                {' '}Shree Pandurang{' '}
              </h1>
              <p className="hero-marathi-tagline">{' '}"का नाव नाथा, आपुलकीचं, आपल्या हिताचं!"{' '}</p>
              <p className="hero-desc">{' '}An address crafted for elevated comfort, timeless peace, and modern luxury. Shree Pandurang represents a harmonious blend of refined architecture, generous space planning, and thoughtful rooftop lifestyle amenities situated directly opposite Podar International School on Tapovan Road, Nashik.{' '}</p>
              <div className="hero-specs-strip">
                <div className="spec-item">
                  <div className="spec-item__label">Configurations</div>
                  <div className="spec-item__value">{"2 & 3 BHK"}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-item__label">Elevation</div>
                  <div className="spec-item__value">Ground + 7 Floors</div>
                </div>
                <div className="spec-item">
                  <div className="spec-item__label">MahaRERA Reg.</div>
                  <div className="spec-item__value" style={{ fontSize: "1.05rem" }}>P51600080259</div>
                </div>
              </div>
              <div className="hero-actions">
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}
                  <span>Schedule Private Site Visit</span>
                </button>
                <a href="/projects/pandurang-brochure/brochure.pdf" download="Shree-Pandurang-Brochure.pdf" className="btn-outline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download Official Brochure</span>
                </a>
              </div>
            </div>
            <div className="hero-visual-card" data-zoomable="" title="Click to enlarge 3D Elevation View">
              <img src="/projects/pandurang-brochure/assets/images/elevation-hero.webp" alt="Shree Pandurang 3D Architectural Elevation" width={700} height={653} loading="lazy" decoding="async" />
              <div className="zoom-overlay-hint">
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
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="legacy">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
              {' '}{"Recognized Heritage & Distinctions"}{' '}
            </div>
            <h2 className="section-title">{"A Legacy Built on Trust, Quality & Transparency Since 1992"}</h2>
            <p className="section-subtitle">{' '}Over three decades of architectural excellence across premier residential corridors of Nashik. Each landmark embodies four foundational pillars: Quality Construction, Transparent Deals, Customer Satisfaction, and Social Awareness.{' '}</p>
          </div>
          <div className="legacy-grid">
            <div className="legacy-card-main">
              <h3>{"Shreeyog Builders & Land Developers"}</h3>
              <p>{' '}{"Formed with a visionary commitment to elevate property development standards in Nashik, Shreeyog Builders (B. M. Kale Builders & Land Developers) brings more than 30 years of rock-solid experience. We have delivered celebrated landmarks across Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Bodhale Nagar, Kathe Galli, Karmyogi Nagar, and Rane Nagar."}{' '}</p>
              <p>{' '}Meticulous planning, uncompromising structural engineering, timeless aesthetic finishes, and strict adherence to project timelines make every Shreeyog residence a treasured family legacy.{' '}</p>
              <div className="four-pillars">
                <div className="pillar-box">
                  <strong>Quality Construction</strong>
                  {' '}
                  <span>{"Uncompromised materials & ISO-grade execution"}</span>
                </div>
                <div className="pillar-box">
                  <strong>Transparent Deal</strong>
                  {' '}
                  <span>{"100% legal clarity & clean titling"}</span>
                </div>
                <div className="pillar-box">
                  <strong>Customer Delight</strong>
                  {' '}
                  <span>Equipped for modern comfortable family living</span>
                </div>
                <div className="pillar-box">
                  <strong>Social Awareness</strong>
                  {' '}
                  <span>{"Eco-friendly practices & net-metered common power"}</span>
                </div>
              </div>
            </div>
            <div className="awards-column">
              <div className="award-card">
                <div className="award-badge-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <div className="award-info">
                  <h4>Outstanding Concrete Structure Award 2021-22</h4>
                  <div className="award-by">Conferred by UltraTech Cement Pvt. Ltd.</div>
                  <div className="award-project">Awarded to: Shree Vishwa, Bodhale Nagar, Nashik</div>
                </div>
              </div>
              <div className="award-card">
                <div className="award-badge-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <div className="award-info">
                  <h4>Outstanding Concrete Structure Award 2022-23</h4>
                  <div className="award-by">Conferred by UltraTech Cement Pvt. Ltd.</div>
                  <div className="award-project">Awarded to: Shree Navshakti, Bhabha Nagar, Mumbai Naka</div>
                </div>
              </div>
              <div className="award-card">
                <div className="award-badge-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                </div>
                <div className="award-info">
                  <h4>Best Building of the Year 2013-15</h4>
                  <div className="award-by">Conferred by Builders Association of India (BAI)</div>
                  <div className="award-project">Awarded to: Shree Sankalp, Indira Nagar, Nashik</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="architecture">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              {' '}Architectural Grandeur{' '}
            </div>
            <h2 className="section-title">"Give Your Little Wonders Their Dream Wonderland"</h2>
            <p className="section-subtitle">{' '}Designed by renowned architect Ar. Umesh Bagul and engineered with earthquake-resistant RCC by Er. Bhavesh Patel, Shree Pandurang stands tall as a contemporary 7-storey residential sanctuary.{' '}</p>
          </div>
          <div className="architecture-feature">
            <div className="elevation-frame" data-zoomable="" title="Click to view full architectural elevation">
              <img src="/projects/pandurang-brochure/assets/images/elevation-full.webp" alt="Shree Pandurang Full Elevation" width={2212} height={1695} loading="lazy" decoding="async" />
              <div className="zoom-overlay-hint">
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
            <div className="arch-highlights-list">
              <div className="arch-item">
                <div className="arch-item__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <div className="arch-item__content">
                  <h4>Wide 9.00-Meter Frontage Road</h4>
                  <p>Direct accessibility with 9-meter wide existing and proposed roads ensuring effortless vehicular access, ample turning radius, and clear unobstructed sightlines.</p>
                </div>
              </div>
              <div className="arch-item">
                <div className="arch-item__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div className="arch-item__content">
                  <h4>{"Designer Entrance Lobby & Security Cabin"}</h4>
                  <p>Sophisticated 10'0" x 17'0" entrance lobby featuring a dedicated CD security gate, CCTV surveillance network, and watchman’s room (8'5" x 10'0") with separate common toilet.</p>
                </div>
              </div>
              <div className="arch-item">
                <div className="arch-item__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div className="arch-item__content">
                  <h4>Automatic 6-Passenger Elevator with Backup</h4>
                  <p>High-efficiency 6-person automatic passenger lift with comprehensive battery backup, delivering smooth, whisper-quiet vertical transit across all seven residential floors.</p>
                </div>
              </div>
              <div className="arch-item">
                <div className="arch-item__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                </div>
                <div className="arch-item__content">
                  <h4>{"Natural Red Soil Brick & Cross Ventilation"}</h4>
                  <p>Constructed using authentic natural red soil bricks and eco-light blocks ensuring superior thermal insulation, acoustic tranquility, and constant cross-breeze.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="amenities">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {' '}Exclusive Rooftop Sanctuary{' '}
            </div>
            <h2 className="section-title">"Taking Modern Living at the Majestically New Heights"</h2>
            <p className="section-subtitle">{' '}Experience thoughtfully curated terrace amenities designed for morning fitness, serene relaxation for elders, joyful gatherings, and children's open play under the starry sky.{' '}</p>
          </div>
          <div className="amenities-showcase">
            <div className="amenity-render-box" data-zoomable="" title="Click to view 3D Terrace Amenities Render">
              <img src="/projects/pandurang-brochure/assets/images/amenities-render.webp" alt="Shree Pandurang Rooftop Terrace Amenities" width={2106} height={1695} loading="lazy" decoding="async" />
              <div className="zoom-overlay-hint">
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
            <div className="terrace-amenities-grid">
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                  </svg>
                </div>
                <h4>Senior Citizen Seating</h4>
              </div>
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <h4>Open Air Green Gym</h4>
              </div>
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v7M12 14v7M16 14v7" />
                  </svg>
                </div>
                <h4>Gazebo for Seating</h4>
              </div>
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h4>Community Stage</h4>
              </div>
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <h4>Acupressure Walk Way</h4>
              </div>
              <div className="terrace-amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h4>Lush Green Lawn</h4>
              </div>
            </div>
          </div>
          <div className="building-amenities-strip">
            <div className="bldg-amenity-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <h5>Net Metering Power</h5>
              <p>Zero common electricity billing via common solar net metering.</p>
            </div>
            <div className="bldg-amenity-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              <h5>CCTV Surveillance</h5>
              <p>{"Complete camera coverage for lobby, parking & perimeter gates."}</p>
            </div>
            <div className="bldg-amenity-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <h5>Separate Parking</h5>
              <p>Dedicated demarcated car parking allocation for every flat.</p>
            </div>
            <div className="bldg-amenity-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <h5>Rooftop Party Basin</h5>
              <p>{"Equipped with basin & running water setup for family events."}</p>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="floor-plans">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
              {' '}Master Architectural Plans{' '}
            </div>
            <h2 className="section-title">{"Floor Plans & Level Organization"}</h2>
            <p className="section-subtitle">{' '}Intelligently planned ground level with spacious driveways, reception, watchman cabin, and typical floor plates (1st through 7th) with generous open corridors and four private corner residences.{' '}</p>
          </div>
          <div className="plans-tab-nav">
            <button type="button" className="plan-tab-btn active" data-tab="panel-ground-plan">Ground Floor Plan</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-typical-plan">Typical 1st to 7th Floor Plan</button>
          </div>
          <div className="plan-panel active" id="panel-ground-plan">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge Ground Floor Plan">
                <img src="/projects/pandurang-brochure/assets/images/plan-ground.webp" alt="Shree Pandurang Ground Floor Plan" width={1541} height={1655} loading="lazy" decoding="async" />
                <div className="zoom-overlay-hint">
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
              <div className="plan-info-box">
                <div className="plan-badge">{"Level 00 • Access & Parking"}</div>
                <h3>Ground Floor Layout</h3>
                <p style={{ color: "#4A5D75", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}The ground floor provides secure entry from the 9.00-meter wide roadway, a guarded security post, well-ventilated parking bays, and a grand entrance foyer.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Space / Facility</th>
                      <th>Dimensions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Entrance Lobby</td>
                      <td>
                        <strong>10'0" x 17'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Watchman's Room</td>
                      <td>
                        <strong>8'5" x 10'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Security Cabin</td>
                      <td>
                        <strong>4'0" x 4'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Common Restroom</td>
                      <td>
                        <strong>7'6" x 4'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Frontage Roadway</td>
                      <td>
                        <strong>{"9.00 m. Wide Existing & Proposed"}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Book Project Tour</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-typical-plan">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge Typical Floor Plan">
                <img src="/projects/pandurang-brochure/assets/images/plan-typical.webp" alt="Shree Pandurang Typical Floor Plan (1st to 7th Floor)" width={1824} height={1655} loading="lazy" decoding="async" />
                <div className="zoom-overlay-hint">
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
              <div className="plan-info-box">
                <div className="plan-badge">Floors 01 to 07 • Residential Cluster</div>
                <h3>Typical 1st to 7th Floor Plan</h3>
                <p style={{ color: "#4A5D75", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Featuring four homes per level (Units 101/201..701, 102..702, 103..703, 104..704). Staircase, lift, and landing areas are excluded from built-up to maximize usable carpet efficiency.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Unit Number</th>
                      <th>Configuration</th>
                      <th>Key Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Flat 101 to 701</td>
                      <td>
                        <strong>2 BHK</strong>
                      </td>
                      <td>Dual Balconies, Private Dining, Separate Utility</td>
                    </tr>
                    <tr>
                      <td>Flat 102 to 702</td>
                      <td>
                        <strong>3 BHK</strong>
                      </td>
                      <td>Corner 3-Sided Open, Master Bedroom Balcony</td>
                    </tr>
                    <tr>
                      <td>Flat 103 to 703</td>
                      <td>
                        <strong>3 BHK</strong>
                      </td>
                      <td>Expansive 10'x17' Living, 11'6" Master Balcony</td>
                    </tr>
                    <tr>
                      <td>Flat 104 to 704</td>
                      <td>
                        <strong>3 BHK</strong>
                      </td>
                      <td>Spacious Kitchen with Utility, 3 Bed Chambers</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Reserve a Selected Floor</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="unit-plans">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h7v7H3z" />
                <path d="M14 3h7v7h-7z" />
                <path d="M14 14h7v7h-7z" />
                <path d="M3 14h7v7H3z" />
              </svg>
              {' '}Individual Unit Architecture{' '}
            </div>
            <h2 className="section-title">{"2 & 3 BHK Luxurious Unit Layouts"}</h2>
            <p className="section-subtitle">{' '}Every residence is thoughtfully proportioned to deliver optimum natural illumination, peaceful room zoning, private balconies, and dedicated utility spaces.{' '}</p>
          </div>
          <div className="plans-tab-nav">
            <button type="button" className="plan-tab-btn active" data-tab="panel-unit-2bhk">2 BHK Unit Plan</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-unit-3bhk">3 BHK Unit Plan</button>
          </div>
          <div className="plan-panel active" id="panel-unit-2bhk">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge 2 BHK Unit Plan">
                <img src="/projects/pandurang-brochure/assets/images/unit-plan-2bhk.webp" alt="Shree Pandurang 2 BHK Luxurious Home Layout" width={1612} height={1655} loading="lazy" decoding="async" />
                <div className="zoom-overlay-hint">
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
              <div className="plan-info-box">
                <div className="plan-badge">2 BHK Residence • Units 101 to 701</div>
                <h3>2 BHK Luxurious Home</h3>
                <p style={{ color: "#4A5D75", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Engineered with zero wasted passage area, dual balconies, a separate dedicated dining recess, parallel kitchen with utility balcony, and comfortable bedrooms.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Chamber / Room</th>
                      <th>Clear Dimensions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Living Room</td>
                      <td>
                        <strong>10'0" x 17'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Living Balcony</td>
                      <td>
                        <strong>10'0" x 5'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Dining Alcove</td>
                      <td>
                        <strong>5'0" x 4'3"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Kitchen</td>
                      <td>
                        <strong>8'3" x 12'8"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Dry Utility Balcony</td>
                      <td>
                        <strong>8'3" x 4'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Master Bedroom</td>
                      <td>
                        <strong>12'0" x 10'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Master Bedroom Balcony</td>
                      <td>
                        <strong>4'3" x 10'6"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Bedroom 02</td>
                      <td>
                        <strong>11'0" x 10'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Toilet 01</td>
                      <td>
                        <strong>6'7" x 4'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Toilet 02</td>
                      <td>
                        <strong>7'6" x 4'0"</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Enquire for 2 BHK</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-unit-3bhk">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge 3 BHK Unit Plan">
                <img src="/projects/pandurang-brochure/assets/images/unit-plan-3bhk.webp" alt="Shree Pandurang 3 BHK Luxurious Home Layout" width={1753} height={1655} loading="lazy" decoding="async" />
                <div className="zoom-overlay-hint">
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
              <div className="plan-info-box">
                <div className="plan-badge">3 BHK Residence • Units 103 to 703</div>
                <h3>3 BHK Luxurious Home</h3>
                <p style={{ color: "#4A5D75", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Grand 3-bedroom residence showcasing generous space proportions, an expansive 11'6" x 3'5" master private terrace balcony, formal dining salon, and full-length kitchen setup.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Chamber / Room</th>
                      <th>Clear Dimensions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Living Room</td>
                      <td>
                        <strong>10'0" x 17'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Front Balcony</td>
                      <td>
                        <strong>10'0" x 5'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Dedicated Dining Space</td>
                      <td>
                        <strong>7'3" x 4'9"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Kitchen</td>
                      <td>
                        <strong>8'6" x 12'2"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Utility Balcony</td>
                      <td>
                        <strong>8'6" x 4'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Master Bedroom 01</td>
                      <td>
                        <strong>12'0" x 10'4"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Master Terrace Balcony</td>
                      <td>
                        <strong>11'6" x 3'5"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Bedroom 02</td>
                      <td>
                        <strong>11'0" x 11'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Bedroom 03</td>
                      <td>
                        <strong>10'0" x 11'2"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Toilet 01</td>
                      <td>
                        <strong>6'0" x 4'9"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Toilet 02</td>
                      <td>
                        <strong>4'5" x 7'0"</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Enquire for 3 BHK</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="specifications">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              {' '}Uncompromising Quality{' '}
            </div>
            <h2 className="section-title">Complete Technical Specifications</h2>
            <p className="section-subtitle">{' '}Over 25 carefully specified construction and lifestyle elements verified directly from page 2 of the official Shree Pandurang brochure.{' '}</p>
          </div>
          <div className="specs-category-grid">
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 20h20" />
                    <path d="M5 20V8l7-5 7 5v12" />
                  </svg>
                </div>
                <h4>{"Structure & Masonry"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>Earthquake-resistant RCC framed structure designed by Er. Bhavesh Patel.</li>
                <li>Brickwork in natural red soil bricks or eco-light block.</li>
                <li>{"Staircase, landing & lift area excluded from built-up calculation."}</li>
                <li>Asian Paints Apex weather-protect external paint finish.</li>
                <li>Internal tractor emulsion paint finish for all walls.</li>
              </ul>
            </div>
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                  </svg>
                </div>
                <h4>{"Doors & Windows"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>Good quality M.S. security gate for main entrance door.</li>
                <li>{"All door shutters of bedrooms & main door with both sides laminate."}</li>
                <li>Door frames of box-type in plywood with both sides laminate.</li>
                <li>All windows fitted with premium granite framing.</li>
                <li>Curtain rods with curtains provided for entire home.</li>
              </ul>
            </div>
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </div>
                <h4>{"Flooring & Wall Tiling"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>{"Premium flooring & wall tiles of Johnson brand or RAK ceramics."}</li>
                <li>Full height wall tiles for all bathrooms and toilets.</li>
                <li>All toilet door openings crafted with elegant granite frames.</li>
                <li>{"Mirror arrangement in wash basin area & bath accessories included."}</li>
                <li>Anti-skid ceramic flooring for all attached balconies.</li>
              </ul>
            </div>
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                  </svg>
                </div>
                <h4>{"Kitchen & Utility"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>Parallel granite kitchen platform with full height ceramic dado.</li>
                <li>Pre-installed modern kitchen trolley with crockery unit.</li>
                <li>Dedicated dry utility balcony with washing machine tap points.</li>
                <li>Foldable cloth dryer stand installed for every residence.</li>
                <li>Aqua Guard water purifier pre-installed in kitchen.</li>
              </ul>
            </div>
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <h4>{"Electrical & Smart Tech"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>Net metering for common lighting (Zero common lighting electricity bill).</li>
                <li>Provision for complete inverter wiring throughout entire home.</li>
                <li>Air conditioner (A/C) conduit provisions in bedrooms.</li>
                <li>Common TATA Sky with high-speed Wi-Fi cabling.</li>
                <li>{"CCTV surveillance covering entrance lobby & parking area."}</li>
              </ul>
            </div>
            <div className="specs-card">
              <div className="specs-card__header">
                <div className="specs-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h4>{"Plumbing, Lift & Welcome Kit"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>{"ISI-marked PVC plumbing materials & sanitary fittings."}</li>
                <li>Geyser system pre-installed in every bathroom.</li>
                <li>Automatic 6-person elevator with battery backup.</li>
                <li>Provision of designer false ceiling in living room.</li>
                <li>{"Complimentary move-in set: tube lights, ceiling fans, doormats, bucket, dustbin, supli, bath stools, key holder, and separate nameplate & letter box."}</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {' '}Strategic Tapovan Road Address{' '}
            </div>
            <h2 className="section-title">{"Location & Accessibility Matrix"}</h2>
            <p className="section-subtitle">{' '}Situated at Uttara Nagar, Opp. Podar International School, Tapovan Road, Nashik. Connected effortlessly to Nashik-Pune Highway, Ashoka Marg, and central transit arteries.{' '}</p>
          </div>
          <div className="location-showcase">
            <div className="location-map-frame" data-zoomable="" title="Click to enlarge official location map">
              <img src="/projects/pandurang-brochure/assets/images/location-map.webp" alt={"Shree Pandurang Location Plan & Road Map"} width={2458} height={1655} loading="lazy" decoding="async" />
              <div className="zoom-overlay-hint">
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
            <div className="location-matrix-grid">
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  {' '}{"Schools & Education"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Podar International School</span>
                    {' '}
                    <span className="location-distance-badge">0.5 KM</span>
                  </li>
                  <li>
                    <span>Rangubai School</span>
                    {' '}
                    <span className="location-distance-badge">1.4 KM</span>
                  </li>
                  <li>
                    <span>Ravindra School</span>
                    {' '}
                    <span className="location-distance-badge">1.6 KM</span>
                  </li>
                  <li>
                    <span>Ashoka Universal School</span>
                    {' '}
                    <span className="location-distance-badge">2.0 KM</span>
                  </li>
                  <li>
                    <span>K.J. Mehta School</span>
                    {' '}
                    <span className="location-distance-badge">4.0 KM</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  {' '}{"Shopping & Retail"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Metro Mall</span>
                    {' '}
                    <span className="location-distance-badge">0.6 KM</span>
                  </li>
                  <li>
                    <span>Inox Multiplex Cinema</span>
                    {' '}
                    <span className="location-distance-badge">1.2 KM</span>
                  </li>
                  <li>
                    <span>Local Super Market</span>
                    {' '}
                    <span className="location-distance-badge">3.0 KM</span>
                  </li>
                  <li>
                    <span>Fresh Vegetable Market</span>
                    {' '}
                    <span className="location-distance-badge">3.0 KM</span>
                  </li>
                  <li>
                    <span>D-Mart Highway</span>
                    {' '}
                    <span className="location-distance-badge">3.1 KM</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  {' '}Healthcare Facilities{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Suvichar Hospital</span>
                    {' '}
                    <span className="location-distance-badge">1.0 KM</span>
                  </li>
                  <li>
                    <span>City Care Hospital</span>
                    {' '}
                    <span className="location-distance-badge">1.2 KM</span>
                  </li>
                  <li>
                    <span>Wockhardt Hospital</span>
                    {' '}
                    <span className="location-distance-badge">2.2 KM</span>
                  </li>
                  <li>
                    <span>Sahyadri Hospital</span>
                    {' '}
                    <span className="location-distance-badge">2.3 KM</span>
                  </li>
                  <li>
                    <span>Ashoka Medicover</span>
                    {' '}
                    <span className="location-distance-badge">3.5 KM</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}{"Transit & Key Nodes"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Mahamarg Bus Stand</span>
                    {' '}
                    <span className="location-distance-badge">3.0 KM</span>
                  </li>
                  <li>
                    <span>CBS Central Bus Station</span>
                    {' '}
                    <span className="location-distance-badge">4.0 KM</span>
                  </li>
                  <li>
                    <span>Aurangabad Highway Junction</span>
                    {' '}
                    <span className="location-distance-badge">4.0 KM</span>
                  </li>
                  <li>
                    <span>Nashik Railway Station</span>
                    {' '}
                    <span className="location-distance-badge">6.4 KM</span>
                  </li>
                  <li>
                    <span>Nashik Airport (Ozar)</span>
                    {' '}
                    <span className="location-distance-badge">19.8 KM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="credentials">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              {' '}{"Legal Approvals & Professional Team"}{' '}
            </div>
            <h2 className="section-title">{"Government Approvals & Project Consultants"}</h2>
            <p className="section-subtitle">{' '}Registered and approved under Maharashtra Real Estate Regulatory Authority (MahaRERA) with verified credentials.{' '}</p>
          </div>
          <div className="rera-block">
            <div className="rera-badge-title">MahaRERA Registered Project</div>
            <div className="rera-reg-number">P51600080259</div>
            <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="rera-link">
              <span>Verify on Official MahaRERA Portal (maharera.mahaonline.gov.in)</span>
              {' '}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
          <div className="credentials-grid">
            <div className="credentials-box">
              <h4>Project Site Office</h4>
              <p style={{ color: "rgba(255,253,248,0.78)", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "1rem" }}>{' '}Uttara Nagar, Opp. Podar International School, Tapovan Road, Nashik, Maharashtra.{' '}</p>
              <div style={{ fontSize: "0.84rem", color: "rgba(255,253,248,0.78)" }}>
                {' '}Direct Enquiries:{' '}
                <a href="tel:+919823534751" style={{ color: "var(--pd-gold)", display: "block", fontWeight: "600", marginTop: "0.2rem" }}>+91 98235 34751</a>
                {' '}
                <a href="tel:+919422514151" style={{ color: "var(--pd-gold)", display: "block", fontWeight: "600" }}>+91 94225 14151</a>
              </div>
            </div>
            <div className="credentials-box">
              <h4>Head Office</h4>
              <p style={{ color: "rgba(255,253,248,0.78)", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "0.8rem" }}>{' '}101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.{' '}</p>
              <div style={{ fontSize: "0.84rem", color: "rgba(255,253,248,0.78)" }}>
                {' '}Office Tel:{' '}
                <a href="tel:02532310351" style={{ color: "var(--pd-gold)" }}>0253 - 2310351</a>
                <br />
                {' '}Email:{' '}
                <a href="mailto:shreeyog51@gmail.com" style={{ color: "var(--pd-gold)" }}>shreeyog51@gmail.com</a>
              </div>
            </div>
            <div className="credentials-box">
              <h4>{"Consultants & Advisory"}</h4>
              <ul className="team-members-list">
                <li className="team-member-item">
                  <strong>Architect</strong>
                  {' '}
                  <span>Ar. Umesh Bagul</span>
                  {' '}•{' '}
                  <a href="tel:02532579667">Ph: 0253 - 2579667</a>
                </li>
                <li className="team-member-item">
                  <strong>R.C.C. Structural Designer</strong>
                  {' '}
                  <span>Er. Bhavesh Patel</span>
                  {' '}•{' '}
                  <a href="tel:02532311756">Ph: 0253 - 2311756</a>
                </li>
                <li className="team-member-item">
                  <strong>Legal Advisor</strong>
                  {' '}
                  <span>Adv. Subodh Shah</span>
                  {' '}•{' '}
                  <a href="tel:02532312638">Ph: 0253 - 2312638</a>
                </li>
                <li className="team-member-item" style={{ paddingTop: "0.4rem", borderTop: "1px dashed rgba(255,255,255,0.1)" }}>
                  <span style={{ color: "var(--pd-gold)", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>CRISIL Rated Company • Member of CREDAI</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="brochure-footer-bottom">
            <div>{' '}{"© 2026 Shreeyog Builders & Land Developers. All rights reserved."}{' '}</div>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              <Link to="/projects" style={{ color: "rgba(255,253,248,0.78)", fontSize: "0.82rem" }}>← Back to Projects Catalog</Link>
              {' '}
              <Link to="/" style={{ color: "rgba(255,253,248,0.78)", fontSize: "0.82rem" }}>Home</Link>
              {' '}
              <a href="#overview" style={{ color: "var(--pd-gold)", fontSize: "0.82rem" }}>Top ↑</a>
            </div>
          </div>
        </section>
      </main>
      <div className="lightbox-modal" id="lightboxModal" role="dialog" aria-modal="true" aria-label="Enlarged Architectural Drawing">
        <div className="lightbox-container">
          <button type="button" className="lightbox-close-btn" id="lightboxClose" aria-label="Close Lightbox">×</button>
          <img src="" alt="Enlarged Architectural Drawing" className="lightbox-img" id="lightboxImg" />
        </div>
      </div>
      <div className="enquiry-modal" id="enquiryModal" role="dialog" aria-modal="true" aria-label="Project Enquiry">
        <div className="enquiry-modal-card">
          <button type="button" className="enquiry-close-btn" id="enquiryClose" aria-label="Close Modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3 className="enquiry-modal-title" id="enquiryModalTitle">Book a Private Site Visit</h3>
          <p className="enquiry-modal-desc">{' '}Connect with the Shreeyog Builders project team for Shree Pandurang, Tapovan Road, Nashik.{' '}</p>
          <form id="enquiryForm">
            <input type="hidden" name="project" defaultValue="Shree Pandurang" />
            <input type="hidden" name="type" id="enquiryTypeInput" defaultValue="Site Visit" />
            <div className="form-group">
              <label className="form-label" htmlFor="leadName">Your Full Name *</label>
              <input type="text" id="leadName" name="name" className="form-input" placeholder="e.g. Shraddha Patel" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="leadPhone">Phone Number *</label>
              <input type="tel" id="leadPhone" name="phone" className="form-input" placeholder="+91 98XXX XXXXX" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="leadConfig">Preferred Configuration</label>
              <select id="leadConfig" name="configuration" className="form-select">
                <option defaultValue="2 BHK">2 BHK Luxurious Flat</option>
                <option defaultValue="3 BHK">3 BHK Luxurious Flat</option>
                <option defaultValue="Both">Both / Undecided</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="leadMessage">Special Requests / Preferred Timing</label>
              <textarea id="leadMessage" name="message" className="form-textarea" rows="3" placeholder={"Preferred visit date & time or questions..."}></textarea>
            </div>
            <button type="submit" className="form-submit-btn">Submit Request</button>
          </form>
          <div className="enquiry-success-box" id="enquirySuccess">
            <div className="enquiry-success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", color: "#1B5E20", marginBottom: "0.5rem" }}>Request Registered!</h4>
            <p style={{ fontSize: "0.88rem", color: "#37474F" }}>{' '}Thank you! Our senior sales consultant for Shree Pandurang will contact you shortly.{' '}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShreePandurang() {
  const ready = usePageSetup({
    title: "Shree Pandurang | 2 & 3 BHK Luxurious Homes | Shreeyog Builders Nashik",
    description: "Official interactive digital brochure for Shree Pandurang, 2 & 3 BHK Luxurious Homes at Uttara Nagar, Opp. Podar School, Tapovan Road, Nashik by Shreeyog Builders & Developers. MahaRERA No. P51600080259.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreePandurangContent /> : null;
}

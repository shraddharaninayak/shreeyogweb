import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-safalya.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-safalya.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeSafalyaContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Safalya • Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/safalya-brochure/assets/safalya-logo.webp" alt="SHREE Safalya - Live Ultra, Live Opulent" className="sidebar-logo-img" width={755} height={463} />
          </a>
          <div className="sidebar-location">Karmyogi Nagar, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Developers"}</div>
        </div>
        <nav className="sidebar-nav">
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__item">
              <a href="#overview" className="sidebar-nav__link active">
                <span className="sidebar-nav__num">01</span>
                {' '}
                <span className="sidebar-nav__text">{"Overview & Prestige"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#legacy" className="sidebar-nav__link">
                <span className="sidebar-nav__num">02</span>
                {' '}
                <span className="sidebar-nav__text">{"Legacy & Distinctions"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#highlights" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Project Highlights</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#architecture" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">{"Architecture & Facade"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#recreational" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Recreational Floor (8,500 sq ft)</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">Rooftop Terrace Amenities</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floor-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">Master Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#unit-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">{"XL, Opulent & Duplex Layouts"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">Technical Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">10</span>
                {' '}
                <span className="sidebar-nav__text">{"Location & Connectivity"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">11</span>
                {' '}
                <span className="sidebar-nav__text">{"Project Consultants & Team"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <a href="/projects/safalya-brochure/brochure.pdf" download="Shree-Safalya-Brochure.pdf" className="sidebar-btn-download" title="Download Official PDF Brochure">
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
          <img decoding="async" loading="lazy" src="/projects/safalya-brochure/assets/safalya-logo-transparent.webp" alt="Shree Safalya" className="mobile-bar-logo" width={755} height={463} />
          <div className="mobile-bar-title">
            {' '}Shree Safalya{' '}
            <span>Live Ultra, Live Opulent</span>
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
                {' '}G+14.1 Prestige Residential Tower • Karmyogi Nagar{' '}
              </div>
              <h1 className="hero-main-title">{' '}Shree Safalya{' '}</h1>
              <p className="hero-tagline-quote">{' '}"Live Ultra, Live Opulent — Experience Fruitfulness in Every Breath."{' '}</p>
              <p className="hero-desc">{' '}Your success deserves a life draped in grandeur, luxury, and timeless elegance. Shree Safalya rises as an iconic G+14.1 level tower of prestige, exclusively hosting just 50 distinguished families amidst 20,000+ sq. ft. of curated lifestyle and rooftop amenities in prime Karmyogi Nagar, Nashik.{' '}</p>
              <div className="hero-specs-strip">
                <div className="spec-item">
                  <div className="spec-item__label">Configurations</div>
                  <div className="spec-item__value" style={{ fontSize: "1.15rem" }}>{"3, 4, 5 & 6 BHK"}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-item__label">Structure</div>
                  <div className="spec-item__value">G+14.1 Storeys</div>
                </div>
                <div className="spec-item">
                  <div className="spec-item__label">Residences</div>
                  <div className="spec-item__value">52 Residences</div>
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
                <a href="/projects/safalya-brochure/brochure.pdf" download="Shree-Safalya-Brochure.pdf" className="btn-outline">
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
            <div className="hero-visual-card" data-zoomable="" title="Click to view 3D Elevation View">
              <img src="/projects/safalya-brochure/assets/images/elevation-hero.webp?v=2" alt="Shree Safalya Architectural Facade Render" loading="lazy" decoding="async" />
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
            <p className="section-subtitle">{' '}Over 35 years of uncompromised building excellence across Nashik's finest neighborhoods. Each home of Shreeyog Builders is anchored upon four core values: Quality Construction, Transparent Deals, Customer Satisfaction, and Social Awareness.{' '}</p>
          </div>
          <div className="legacy-grid">
            <div className="legacy-card-main">
              <h3>{"Shreeyog Builders & Land Developers"}</h3>
              <p>{' '}{"Formed with a vision to change the face of property development in Nashik, B. M. Kale Builders & Land Developers has built an impeccable reputation across more than three decades. Celebrated developments have shaped prime addresses including Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Kathe Galli, Karmyogi Nagar, and Rane Nagar."}{' '}</p>
              <p>{' '}Constant meticulous planning, superior design, modern global lifestyle amenities, and timely completion have made Shreeyog synonymous with engineering excellence and customer confidence.{' '}</p>
              <div className="four-pillars">
                <div className="pillar-box">
                  <strong>Quality Construction</strong>
                  {' '}
                  <span>Uncompromised ISO-grade execution</span>
                </div>
                <div className="pillar-box">
                  <strong>Transparent Deal</strong>
                  {' '}
                  <span>{"100% legal clarity & clean titling"}</span>
                </div>
                <div className="pillar-box">
                  <strong>Customer Delight</strong>
                  {' '}
                  <span>Ultra-luxurious lifestyle spaces</span>
                </div>
                <div className="pillar-box">
                  <strong>Social Awareness</strong>
                  {' '}
                  <span>{"Eco-light blocks & solar net metering"}</span>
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
                  <div className="award-project">Awarded to: Shree Vishwa, Bodhale Nagar</div>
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
                  <h4>Best Building of the Year Award</h4>
                  <div className="award-by">Conferred by Builders Association of India (BAI)</div>
                  <div className="award-project">Awarded to: Shree Sankalp, Indira Nagar</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="highlights">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {' '}Unrivaled Living Parameters{' '}
            </div>
            <h2 className="section-title">The Twelve Signature Pillars of Shree Safalya</h2>
            <p className="section-subtitle">{' '}Every aspect of Shree Safalya has been engineered to exceed international residential benchmarks, setting an unmatched precedent for luxury in Nashik.{' '}</p>
          </div>
          <div className="highlights-grid">
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
              <h4>8,500 sq. ft. Recreational Floor</h4>
              <p>An entire dedicated level committed to co-working, reading, fitness, social banquets, and games.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h4>11 Ft. Grand Ceiling Height</h4>
              <p>Lofty 11-foot clear floor-to-ceiling heights in every home, amplifying light, airflow, and aristocratic elegance.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                  <line x1="7" y1="2" x2="7" y2="22" />
                  <line x1="17" y1="2" x2="17" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                </svg>
              </div>
              <h4>Column-Free Living Spaces</h4>
              <p>Seamless structural engineering allowing open, unhindered room layouts for personalized interior curation.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                </svg>
              </div>
              <h4>Solar Net-Metering Power</h4>
              <p>Rooftop solar energy grid tied to common lighting, guaranteeing zero common electricity billing for residents.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h4>2 Stretcher-Sized Elevators</h4>
              <p>High-speed 14 to 16 passenger stretcher elevators with battery backup ensuring emergency medical readiness.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
              </div>
              <h4>Private Servant Quarters</h4>
              <p>Dedicated self-contained servant room in all 4 BHK and Combined Residences for discreet household management.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h4>Dedicated 2 Car Parkings</h4>
              <p>Basement and ground level parking allocated with two dedicated vehicle bays for every apartment.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h4>{"Landscaped Garden & Lawn"}</h4>
              <p>Lush ground level green garden area, children's outdoor play park, and elderly promenade.</p>
            </div>
            <div className="highlight-box">
              <div className="highlight-box__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3h7v7H3z" />
                  <path d="M14 3h7v7h-7z" />
                  <path d="M14 14h7v7h-7z" />
                  <path d="M3 14h7v7H3z" />
                </svg>
              </div>
              <h4>{"Duplex & Combined Mansions"}</h4>
              <p>{"Prestigious 5 & 6 BHK Duplex penthouses on the 13th & 14th floors, and expansive full-wing combined homes."}</p>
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
            <h2 className="section-title">"The Unseen Magnificence..."</h2>
            <p className="section-subtitle">{' '}Designed by visionary architect Ar. Umesh Bagul and structurally engineered by Er. Shailesh Dhumane, Shree Safalya creates a regal skyline statement rising 14 levels into the skies of Karmyogi Nagar.{' '}</p>
          </div>
          <div className="architecture-feature">
            <div className="elevation-frame" data-zoomable="" title="Click to view full 14-storey architectural elevation">
              <img src="/projects/safalya-brochure/assets/images/elevation-full.webp" alt="Shree Safalya Full G+14 Elevation" width={1920} height={1920} loading="lazy" decoding="async" />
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
                  <h4>G+14.1 Prestige Tower</h4>
                  <p>Stately vertical community engineered with seismic-resistant RCC frame and premium eco-light block masonry for unparalleled thermal balance and acoustic quietness.</p>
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
                  <h4>{"Security Post & Society Office"}</h4>
                  <p>24x7 guarded boom-barrier entry, driver's rest suite with common restrooms, dedicated garbage segregation rooms, and a furnished society boardroom (12'4" x 19'4").</p>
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
                  </svg>
                </div>
                <div className="arch-item__content">
                  <h4>{"Refuge Floors at Levels 8 & 13"}</h4>
                  <p>Built with uncompromising international life-safety protocols, featuring dedicated cantilevered refuge balconies on the 8th and 13th storeys.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="recreational">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              {' '}Dedicated 8,500 Sq. Ft. Club Floor{' '}
            </div>
            <h2 className="section-title">Where Every Moment Turns Into a Memory</h2>
            <p className="section-subtitle">{' '}{"\"Crafted for Relaxation, Learning & Everyday Joy.\" Shree Safalya reserves an entire 8,500 sq. ft. floor exclusively for high-caliber social, physical, and intellectual recreation."}{' '}</p>
          </div>
          <div className="amenities-showcase">
            <div className="amenity-render-box" data-zoomable="" title="Click to view 8,500 sq. ft. Recreational Floor 3D Render">
              <img src="/projects/safalya-brochure/assets/images/amenities-recreational.jpg" alt={"Shree Safalya Recreational Floor Layout & 3D Render"} width={1920} height={998} loading="lazy" decoding="async" />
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
            <div className="amenities-badges-grid">
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <h4>Co-Working Workspace</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <h4>{"Library & Café Lounge"}</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <h4>Modern Gymnasium</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4>Multipurpose Celebration Hall</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94" />
                  </svg>
                </div>
                <h4>{"Foosball & Indoor Games"}</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M3 15h18" />
                    <path d="M9 3v18" />
                    <path d="M15 3v18" />
                  </svg>
                </div>
                <h4>{"Chess & Carrom Salons"}</h4>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="terrace">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {' '}Sky Sanctuary{' '}
            </div>
            <h2 className="section-title">"A Terrace Above The Ordinary"</h2>
            <p className="section-subtitle">{' '}{"\"Open Skies, Serene Views & Beautiful Moments Await.\" 13 curated rooftop amenities designed for tranquility, children's engagement, and celestial gatherings."}{' '}</p>
          </div>
          <div className="amenities-showcase">
            <div className="amenity-render-box" data-zoomable="" title="Click to view Rooftop Terrace 3D Master Plan">
              <img src="/projects/safalya-brochure/assets/images/amenities-terrace.jpg" alt="Shree Safalya Rooftop Terrace Amenities Layout" width={1920} height={998} loading="lazy" decoding="async" />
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
            <div className="amenities-badges-grid">
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                  </svg>
                </div>
                <h4>Senior Citizen Area</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <h4>Acupressure Reflex Path</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h4>Lush Green Lawn</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11" />
                  </svg>
                </div>
                <h4>{"Wooden Deck & Gazebo"}</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h4>Celebration Stage</h4>
              </div>
              <div className="amenity-card">
                <div className="icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h4>{"Giant Ludo & Hopscotch"}</h4>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="floor-plans">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
              {' '}Master Blueprint{' '}
            </div>
            <h2 className="section-title">Architectural Level Blueprints</h2>
            <p className="section-subtitle">{' '}Intelligently zoned access ramps, basement parking, four corner residences per typical plate, and exclusive duplex configurations.{' '}</p>
          </div>
          <div className="plans-tab-nav">
            <button type="button" className="plan-tab-btn active" data-tab="panel-ground">{"Ground & Basement Plan"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-typical">Typical Floor Plan (1st–11th, 13th–14th)</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-combined">{"Combined Floor Plan (5 & 6 BHK)"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-duplex">{"Duplex Penthouses (13th & 14th)"}</button>
          </div>
          <div className="plan-panel active" id="panel-ground">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title={"Click to enlarge Ground & Basement Floor Plan"}>
                <img src="/projects/safalya-brochure/assets/images/plan-ground.webp" alt={"Shree Safalya Ground & Basement Floor Plan"} width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">{"Level 00 & Sub-Level • Entry & Parking"}</div>
                <h3>{"Ground & Basement Layout"}</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Effortless two-way vehicular ramps connecting to basement bays, landscaped front lawns, children's park, society office (12'4" x 19'4"), and driver rest quarters.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Space / Facility</th>
                      <th>{"Dimensions & Features"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Society Office</td>
                      <td>
                        <strong>12'4" x 19'4"</strong>
                        {' '}(Air-Conditioned)
                      </td>
                    </tr>
                    <tr>
                      <td>{"Entrance Foyer & Lobby"}</td>
                      <td>
                        <strong>12'9" x 16'5"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Elevator Banks</td>
                      <td>
                        <strong>2 Stretcher Lifts (14-16 Person)</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Driver's Rest Room</td>
                      <td>Equipped with dedicated common toilet</td>
                    </tr>
                    <tr>
                      <td>Parking Hierarchy</td>
                      <td>Dedicated 2 Car Parkings for Every Home</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Book Site Visit Tour</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-typical">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge Typical Floor Plan">
                <img src="/projects/safalya-brochure/assets/images/plan-typical.webp" alt="Shree Safalya Typical Floor Plan" width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">Levels 01 to 14 • Residential Cluster</div>
                <h3>Typical Floor Plan</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}{"Four corner residences per floor (Flats 101/201..1401, 102..1402, 103..1403, 104..1404). Features wide central elevator lobby and designated safety refuge balconies on floors 8 & 13."}{' '}</p>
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
                      <td>Units 101 to 1401</td>
                      <td>
                        <strong>3 BHK Opulent</strong>
                      </td>
                      <td>Living (10'x18'), Master W.I.W., Sit-out (11'x6')</td>
                    </tr>
                    <tr>
                      <td>Units 102 to 1402</td>
                      <td>
                        <strong>3 BHK Opulent</strong>
                      </td>
                      <td>Master (16'x12'), Sit-out (4' wide), Utility (9'x5'5")</td>
                    </tr>
                    <tr>
                      <td>Units 103 to 1403</td>
                      <td>
                        <strong>3 BHK Opulent</strong>
                      </td>
                      <td>Spacious Kitchen (9'x19'5"), 3 Attached Baths</td>
                    </tr>
                    <tr>
                      <td>Units 104 to 1404</td>
                      <td>
                        <strong>4 BHK Opulent</strong>
                      </td>
                      <td>Servant Room, 4 Beds, Large 16'7" Master Suite</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Select Available Flat</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-combined">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge Combined Floor Plan">
                <img src="/projects/safalya-brochure/assets/images/plan-combined.webp" alt="Shree Safalya Combined Floor Plan" width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">{"Full-Wing Mansions • 5 & 6 BHK"}</div>
                <h3>Combined Floor Plan</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Palatial full-floor or half-floor combined estates featuring pooja room, dual walk-in-wardrobes, expansive entertaining salons, and private family lounges.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Chamber</th>
                      <th>{"Dimensions & Allocation"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Grand Living Salon</td>
                      <td>
                        <strong>20'4" x 19'5"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Pooja Room</td>
                      <td>Dedicated Auspicious Enclave</td>
                    </tr>
                    <tr>
                      <td>{"Store & Utilities"}</td>
                      <td>
                        <strong>5'0" x 8'3"</strong>
                        {' '}{"Store & Dual Utilities"}
                      </td>
                    </tr>
                    <tr>
                      <td>Master En-Suite</td>
                      <td>{"Double Dressing W.I.W. & Jacuzzi Bath"}</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Inquire for Combined Mansions</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-duplex">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge Duplex Penthouse Floor Plan">
                <img src="/projects/safalya-brochure/assets/images/plan-duplex.webp" alt="Shree Safalya Duplex Penthouse Floor Plan" width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">{"Floors 13 & 14 • Signature Penthouses"}</div>
                <h3>{"Duplex Floor Plans (Type 1 & Type 2)"}</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}{"Two-storey duplex sky homes situated on the 13th & 14th storeys with internal architectural staircases, double-height voids, and expansive open sky view terraces."}{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Duplex Level</th>
                      <th>Key Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Lower Level (13th Floor)</td>
                      <td>Formal Living, Dining, Kitchen, Guest Suite, Balcony</td>
                    </tr>
                    <tr>
                      <td>Upper Level (14th Floor)</td>
                      <td>Private Family Lounge (10'4"x13'6"), Master Chamber (16'7"x12'0")</td>
                    </tr>
                    <tr>
                      <td>Walk-in Wardrobe (W.I.W.)</td>
                      <td>Dual Deluxe Dressing Closets</td>
                    </tr>
                    <tr>
                      <td>Balconies</td>
                      <td>Wide Panorama Viewing Sit-Outs</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Inquire for Duplex Penthouse</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="unit-plans">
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
            <h2 className="section-title">{"XL, Opulent & Combined Residences"}</h2>
            <p className="section-subtitle">{' '}Engineered with an aristocratic sense of scale, natural daylighting, column-free freedom, and 11-foot clear ceiling heights.{' '}</p>
          </div>
          <div className="plans-tab-nav">
            <button type="button" className="plan-tab-btn active" data-tab="panel-unit-xl">{"2 & 3 BHK XL Homes"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-unit-opulent">{"3 & 4 BHK Opulent Homes (with 3D View)"}</button>
          </div>
          <div className="plan-panel active" id="panel-unit-xl">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title="Click to enlarge XL Homes Layout">
                <img src="/projects/safalya-brochure/assets/images/unit-plan-xl.webp" alt={"Shree Safalya 2 BHK & 3 BHK XL Homes Layout"} width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">XL Series • Superior Living Dimensions</div>
                <h3>{"2 BHK & 3 BHK XL Homes"}</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Expansive living rooms with attached 20'4" sit-out terraces, private stores, and oversized master bed chambers.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Room / Space</th>
                      <th>Dimensions (XL Series)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Living / Dining Hall</td>
                      <td>
                        <strong>20'4" x 19'5" / 18'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Grand Sit-Out Balcony</td>
                      <td>
                        <strong>20'4" x 6'0"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Kitchen</td>
                      <td>
                        <strong>10'8" x 16'2"</strong>
                        {' '}with Parallel Granite Platform
                      </td>
                    </tr>
                    <tr>
                      <td>Master Bedroom Suite</td>
                      <td>
                        <strong>16'7" x 12'0"</strong>
                        {' '}with Walk-in Wardrobe
                      </td>
                    </tr>
                    <tr>
                      <td>Attached En-Suite Toilet</td>
                      <td>
                        <strong>5'0" x 8'3"</strong>
                        {' '}(Full Height Tiles)
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Book XL Residence</span>
                </button>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-unit-opulent">
            <div className="plan-detail-card">
              <div className="plan-image-frame" data-zoomable="" title={"Click to enlarge 3 & 4 BHK Opulent Homes with 3D Axonometrics"}>
                <img src="/projects/safalya-brochure/assets/images/unit-plan-3bhk-4bhk.webp" alt={"Shree Safalya 3 BHK & 4 BHK Opulent Homes with 3D Axonometrics"} width={2000} height={1040} loading="lazy" decoding="async" />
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
                <div className="plan-badge">Opulent Series • Units 101 to 1404</div>
                <h3>{"3 BHK & 4 BHK Opulent Mansions"}</h3>
                <p style={{ color: "#43544B", marginBottom: "1.4rem", fontSize: "0.92rem" }}>{' '}Features 3D axonometric layout design, servant quarters in 4 BHK, dedicated walk-in-wardrobes in master suites, and multiple wide balconies.{' '}</p>
                <table className="plan-measurements-table">
                  <thead>
                    <tr>
                      <th>Chamber</th>
                      <th>Dimensions (Opulent Series)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Living Room</td>
                      <td>
                        <strong>10'0" x 18'0"</strong>
                        {' '}with 11 Ft. Ceiling
                      </td>
                    </tr>
                    <tr>
                      <td>Master Bedroom 01</td>
                      <td>
                        <strong>16'7" x 12'0"</strong>
                        {' '}+ Walk-in Wardrobe
                      </td>
                    </tr>
                    <tr>
                      <td>Bedroom 02</td>
                      <td>
                        <strong>16'0" x 12'0"</strong>
                        {' '}with Attached Bath
                      </td>
                    </tr>
                    <tr>
                      <td>Bedroom 03</td>
                      <td>
                        <strong>11'0" x 12'6"</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>{"Kitchen & Dining"}</td>
                      <td>
                        <strong>9'0" x 18'0"</strong>
                        {' '}with Utility (9'0" x 5'5")
                      </td>
                    </tr>
                    <tr>
                      <td>Servant Quarters (4 BHK)</td>
                      <td>{"Independent Access & Attached Restroom"}</td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" className="btn-primary" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Book Opulent Residence</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              {' '}Uncompromising Quality{' '}
            </div>
            <h2 className="section-title">Complete Technical Specifications</h2>
            <p className="section-subtitle">{' '}Over 25 carefully specified construction and lifestyle elements verified directly from page 15 of the official Shree Safalya brochure.{' '}</p>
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
                <li>Seismic-resistant RCC framed structure designed by Er. Shailesh Dhumane.</li>
                <li>Masonry work executed in high-efficiency eco-light blocks.</li>
                <li>11-foot clear ceiling height throughout all residential levels.</li>
                <li>Asian Paints Apex weather-protect external paint finish.</li>
                <li>Internal Tractor Emulsion paint finish for smooth, elegant walls.</li>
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
                <li>Good quality heavy M.S. security gate for main entrance door.</li>
                <li>Door frames of box-type in plywood with laminate on both sides.</li>
                <li>All bedroom and main door shutters laminated on both sides.</li>
                <li>All window frames finished in premium polished granite.</li>
                <li>Curtain rods provided throughout entire residence.</li>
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
                <li>{"Flooring & wall tiles of Johnson brand or RAK ceramics."}</li>
                <li>Full height designer wall tiles in each toilet.</li>
                <li>All toilet openings and bathroom sills crafted with granite frames.</li>
                <li>{"Mirror arrangement in wash basin area & bath accessories included."}</li>
                <li>Anti-skid flooring for all attached balconies and utility areas.</li>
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
                <li>Modular kitchen trolley with crockery unit pre-installed.</li>
                <li>Dedicated dry utility balcony with washing machine tap points.</li>
                <li>Foldable cloth dryer stand provided for every residence.</li>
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
                <li>Air conditioner (A/C) conduit provisions in all bedrooms and living hall.</li>
                <li>Common TATA Sky connection with high-speed Wi-Fi cabling.</li>
                <li>{"CCTV surveillance covering lobby, parking bays & perimeter gates."}</li>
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
                <h4>{"Elevators, Parking & Fixtures"}</h4>
              </div>
              <ul className="specs-items-list">
                <li>Two automatic 14 to 16 passenger stretcher elevators with battery backup.</li>
                <li>Dedicated two car parking spaces for each residence.</li>
                <li>Geyser system pre-installed in every bathroom.</li>
                <li>Fire-fighting sprinkler and hydrant infrastructure.</li>
                <li>{"Move-in kit: tube lights, ceiling fans, doormats, dustbin, bath accessories, key holder, and separate nameplate & letter box."}</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="location">
          <div className="section-header">
            <div className="section-eyebrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {' '}Prestigious Karmyogi Nagar Address{' '}
            </div>
            <h2 className="section-title">"The Center Point of Effortless City Living"</h2>
            <p className="section-subtitle">{' '}{"\"A Residence That Reflects Your Power, Prestige & Success.\" Located beside Blue Bell Building and near Ranbhumi Box Cricket in Karmyogi Nagar, Nashik."}{' '}</p>
          </div>
          <div className="location-showcase">
            <div className="location-map-frame" data-zoomable="" title="Click to enlarge official location map">
              <img src="/projects/safalya-brochure/assets/images/location-map.webp" alt={"Shree Safalya Location Plan & Road Map"} width={2000} height={1040} loading="lazy" decoding="async" />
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  {' '}{"Key City Nodes & Circles"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Ranbhumi Box Cricket</span>
                    {' '}
                    <span className="location-distance-badge">Adjacent</span>
                  </li>
                  <li>
                    <span>Golf Club Nashik</span>
                    {' '}
                    <span className="location-distance-badge">3 Mins</span>
                  </li>
                  <li>
                    <span>Chandak Circle</span>
                    {' '}
                    <span className="location-distance-badge">4 Mins</span>
                  </li>
                  <li>
                    <span>Gadkari Chowk</span>
                    {' '}
                    <span className="location-distance-badge">5 Mins</span>
                  </li>
                  <li>
                    <span>{"ABB Circle & Mahatma Nagar"}</span>
                    {' '}
                    <span className="location-distance-badge">6 Mins</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}Transit Corridors{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>Mahamarg Bus Stand</span>
                    {' '}
                    <span className="location-distance-badge">5 Mins</span>
                  </li>
                  <li>
                    <span>Mumbai Naka Highway</span>
                    {' '}
                    <span className="location-distance-badge">6 Mins</span>
                  </li>
                  <li>
                    <span>CS Thakkar Bus Stand</span>
                    {' '}
                    <span className="location-distance-badge">7 Mins</span>
                  </li>
                  <li>
                    <span>Govind Nagar Main Road</span>
                    {' '}
                    <span className="location-distance-badge">4 Mins</span>
                  </li>
                  <li>
                    <span>Indira Nagar Underpass</span>
                    {' '}
                    <span className="location-distance-badge">6 Mins</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  {' '}{"Healthcare & Social"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>{"Civil Hospital & Medical Centers"}</span>
                    {' '}
                    <span className="location-distance-badge">7 Mins</span>
                  </li>
                  <li>
                    <span>Rugved Banquet Hall</span>
                    {' '}
                    <span className="location-distance-badge">4 Mins</span>
                  </li>
                  <li>
                    <span>MICO Circle Commercial Hub</span>
                    {' '}
                    <span className="location-distance-badge">5 Mins</span>
                  </li>
                  <li>
                    <span>Shreeyog Builders Head Office</span>
                    {' '}
                    <span className="location-distance-badge">6 Mins</span>
                  </li>
                </ul>
              </div>
              <div className="location-group-card">
                <h5>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  {' '}{"Schools & Lifestyle"}{' '}
                </h5>
                <ul className="location-items-list">
                  <li>
                    <span>New Era English School</span>
                    {' '}
                    <span className="location-distance-badge">3 Mins</span>
                  </li>
                  <li>
                    <span>{"Reputed High Schools & Colleges"}</span>
                    {' '}
                    <span className="location-distance-badge">5 Mins</span>
                  </li>
                  <li>
                    <span>High-End Auto Showrooms</span>
                    {' '}
                    <span className="location-distance-badge">3 Mins</span>
                  </li>
                  <li>
                    <span>{"Major Bank Branches & ATMs"}</span>
                    {' '}
                    <span className="location-distance-badge">2 Mins</span>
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
              {' '}{"Professional Architecture & Development"}{' '}
            </div>
            <h2 className="section-title">{"Project Leadership & Consultants"}</h2>
            <p className="section-subtitle">{' '}{"Brought to life by Shreeyog Builders & Land Developers in collaboration with Nashik's foremost architects and structural consultants."}{' '}</p>
          </div>
          <div className="credentials-grid">
            <div className="credentials-box">
              <h4>Project Site Office</h4>
              <p style={{ color: "#B5CCC0", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "1rem" }}>{' '}Nr. Ranbhumi Box Cricket, Beside Blue Bell Building, Karmyogi Nagar, Nashik, Maharashtra.{' '}</p>
              <div style={{ fontSize: "0.84rem", color: "#B5CCC0" }}>
                {' '}Direct Enquiries:{' '}
                <a href="tel:+919823534751" style={{ color: "var(--sf-gold)", display: "block", fontWeight: "600", marginTop: "0.2rem" }}>+91 98235 34751</a>
                {' '}
                <a href="tel:+919422514151" style={{ color: "var(--sf-gold)", display: "block", fontWeight: "600" }}>+91 94225 14151</a>
              </div>
            </div>
            <div className="credentials-box">
              <h4>Head Office</h4>
              <p style={{ color: "#B5CCC0", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "0.8rem" }}>{' '}101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.{' '}</p>
              <div style={{ fontSize: "0.84rem", color: "#B5CCC0" }}>
                {' '}Office Tel:{' '}
                <a href="tel:02532310351" style={{ color: "var(--sf-gold)" }}>0253 - 2310351</a>
                <br />
                {' '}Email:{' '}
                <a href="mailto:shreeyog51@gmail.com" style={{ color: "var(--sf-gold)" }}>shreeyog51@gmail.com</a>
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
                  <span>Er. Shailesh Dhumane</span>
                </li>
                <li className="team-member-item">
                  <strong>Legal Advisor</strong>
                  {' '}
                  <span>Adv. Subodh Shah</span>
                  {' '}•{' '}
                  <a href="tel:02532312638">Ph: 0253 - 2312638</a>
                </li>
                <li className="team-member-item" style={{ paddingTop: "0.4rem", borderTop: "1px dashed rgba(255,255,255,0.1)" }}>
                  <span style={{ color: "var(--sf-gold)", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>CRISIL Rated Developer • Member of CREDAI</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="brochure-footer-bottom">
            <div>{' '}{"© 2026 Shreeyog Builders & Land Developers. All rights reserved."}{' '}</div>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              <Link to="/projects" style={{ color: "#B5CCC0", fontSize: "0.82rem" }}>← Back to Projects Catalog</Link>
              {' '}
              <Link to="/" style={{ color: "#B5CCC0", fontSize: "0.82rem" }}>Home</Link>
              {' '}
              <a href="#overview" style={{ color: "var(--sf-gold)", fontSize: "0.82rem" }}>Top ↑</a>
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
          <p className="enquiry-modal-desc">{' '}Connect with the Shreeyog Builders senior team for Shree Safalya, Karmyogi Nagar, Nashik.{' '}</p>
          <form id="enquiryForm">
            <input type="hidden" name="project" defaultValue="Shree Safalya" />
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
                <option defaultValue="3 BHK Opulent">3 BHK Opulent Home</option>
                <option defaultValue="4 BHK Opulent">4 BHK Opulent Home (with Servant Room)</option>
                <option defaultValue="XL Homes">{"2 & 3 BHK XL Homes"}</option>
                <option defaultValue="Duplex Penthouses">{"5 & 6 BHK Duplex Penthouse"}</option>
                <option defaultValue="Combined Mansions">{"5 & 6 BHK Combined Residence"}</option>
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
            <p style={{ fontSize: "0.88rem", color: "#37474F" }}>{' '}Thank you! Our senior sales consultant for Shree Safalya will contact you shortly.{' '}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShreeSafalya() {
  const ready = usePageSetup({
    title: "Shree Safalya | Live Ultra, Live Opulent | 3 & 4 BHK Opulent Homes | Shreeyog Builders Nashik",
    description: "Official interactive digital brochure for Shree Safalya, G+14 Prestige Tower featuring 3 & 4 BHK Opulent Homes, 2 & 3 BHK XL Homes, and Duplex Residences at Karmyogi Nagar, Nashik by Shreeyog Builders & Developers.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeSafalyaContent /> : null;
}

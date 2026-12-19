import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-neelkanth.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-neelkanth.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNeelkanthContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <aside className="brochure-sidebar" id="brochureSidebar" aria-label="Brochure Sidebar Navigation">
        <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close navigation sidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="sidebar-branding">
          <div className="sidebar-logo-card">
            <img decoding="async" loading="lazy" src="/projects/neelkanth-brochure/assets/images/neelkanth-logo.webp" alt={"Shree Neelkanth — 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={821} height={319} />
          </div>
          <div className="sidebar-location">Rajiv Nagar, Nashik</div>
          <div className="sidebar-developer">{"Kale B. M. Builders & Land Developers"}</div>
        </div>
        <nav className="sidebar-nav" aria-label="Brochure section links">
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
                <span className="sidebar-nav__text">{"About & Legacy"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floorplans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Rooftop Terrace</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#units" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">Unit Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">Location</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">Credentials</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-btn-return">
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return" id="sidebarReturnBtn" title="Return to Shreeyog Builders Projects">
            <span>← All Projects</span>
          </Link>
          <div className="sidebar-action-buttons">
            <a href="/projects/neelkanth-brochure/brochure.pdf" download="Shri-Neelkanth-Project-Brochure.pdf" className="sidebar-btn-pdf" title="Download original high-resolution PDF brochure">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-btn-visit" data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeNeelkanth">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {' '}
              <span>Book Site Visit</span>
            </button>
          </div>
          <div className="sidebar-badges">
            <div className="sidebar-badge-item">
              <span>MahaRERA:</span>
              {' '}
              <strong>P51600045701</strong>
            </div>
            <div className="sidebar-badge-item">
              <strong>CRISIL Rated Company</strong>
            </div>
          </div>
        </div>
      </aside>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <div className="brochure-main-area">
        <header className="brochure-mobile-header">
          <button type="button" className="mobile-header-toggle" id="sidebarToggle" aria-label="Open brochure navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            {' '}
            <span>Menu</span>
          </button>
          <img decoding="async" loading="lazy" src="/projects/neelkanth-brochure/assets/images/neelkanth-logo.webp" alt="Shree Neelkanth" className="mobile-header-logo-img" width={821} height={319} />
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/neelkanth-brochure/brochure.pdf" download="Shri-Neelkanth-Project-Brochure.pdf" className="mobile-header-btn-pdf">{' '}PDF{' '}</a>
          </div>
        </header>
        <header className="brochure-desktop-header">
          <div className="desktop-header-left">
            <ProjectTopLinks />
            <div className="desktop-header-brand-tag">
              {' '}Shree{' '}
              <span>Neelkanth</span>
            </div>
            <div className="desktop-header-location">{' '}Rajiv Nagar, Off Mumbai-Agra Highway, Nashik{' '}</div>
          </div>
          <div className="desktop-header-actions">
            <span className="desktop-header-rera-badge">
              {' '}MahaRERA:{' '}
              <strong>P51600045701</strong>
            </span>
            {' '}
            <span className="desktop-header-rera-badge">
              <strong>CRISIL Rated</strong>
            </span>
            {' '}
            <a href="/projects/neelkanth-brochure/brochure.pdf" download="Shri-Neelkanth-Project-Brochure.pdf" className="desktop-header-btn-download" title="Download original high-resolution PDF brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="btn-hero-primary" style={{ padding: "0.55rem 1.3rem", fontSize: "0.7rem" }} data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeNeelkanth">
              <span>Enquire</span>
            </button>
          </div>
        </header>
        <header className="neelkanth-hero" id="overview">
          <div className="neelkanth-hero__bg">
            <img src="/projects/neelkanth-brochure/assets/images/pages/page-6.webp" alt="Shree Neelkanth Architectural 3D Elevation" className="neelkanth-hero__img" width={1215} height={1215} fetchPriority="high" />
            <div className="neelkanth-hero__overlay"></div>
          </div>
          <div className="neelkanth-hero__watermark">NEELKANTH</div>
          <div className="neelkanth-hero__content">
            <div className="neelkanth-hero__info">
              <div className="neelkanth-hero__meta-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {' '}
                <span>Rajiv Nagar, Nashik • Since 1992</span>
              </div>
              <p className="neelkanth-hero__pretitle">{"Kale B. M. Builders & Land Developers Presents"}</p>
              <h1 className="neelkanth-hero__title">
                {' '}Shree{' '}
                <em>Neelkanth</em>
              </h1>
              <p className="neelkanth-hero__subtitle">{"2 & 3 BHK Luxurious Residences"}</p>
              <p className="neelkanth-hero__quote">{' '}“Welcomes into blessed homes! Where wholesome luxury meets thoughtful planning and uncompromising construction excellence.”{' '}</p>
              <div className="neelkanth-hero__actions">
                <a href="#building-overview" className="btn-hero-primary">
                  <span>Explore Digital Brochure</span>
                  {' '}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>
                {' '}
                <a href="/projects/neelkanth-brochure/brochure.pdf" download="Shri-Neelkanth-Project-Brochure.pdf" className="btn-hero-secondary">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download PDF</span>
                </a>
                <button type="button" className="btn-hero-secondary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeNeelkanth">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}
                  <span>Schedule Site Visit</span>
                </button>
              </div>
            </div>
            <div className="neelkanth-hero__card">
              <div className="neelkanth-hero__card-header">
                <span className="neelkanth-hero__card-label">Architectural Fact Sheet</span>
                <h3 className="neelkanth-hero__card-title">Project Key Metrics</h3>
              </div>
              <div className="neelkanth-hero__stats-grid">
                <div className="hero-stat">
                  <span className="hero-stat__value">36</span>
                  {' '}
                  <span className="hero-stat__label">Exclusive Apartments</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">6</span>
                  {' '}
                  <span className="hero-stat__label">Storeys with Lifts</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">{"2 & 3 BHK"}</span>
                  {' '}
                  <span className="hero-stat__label">Spacious Unit Plans</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">60+</span>
                  {' '}
                  <span className="hero-stat__label">Curated Amenities</span>
                </div>
              </div>
              <div className="neelkanth-hero__card-footer">
                <span>Location: Off Mumbai-Agra Highway</span>
                {' '}
                <span>MahaRERA: P51600045701</span>
              </div>
            </div>
          </div>
        </header>
        <section className="brochure-section" id="building-overview">
          <div className="brochure-container">
            <div className="neelkanth-overview__grid">
              <div className="neelkanth-overview__image-card">
                <img decoding="async" src="/projects/neelkanth-brochure/assets/images/pages/page-6.webp" alt="Shree Neelkanth 3D Elevation Perspective Rendering" className="neelkanth-overview__img" loading="lazy" width={1215} height={1215} />
                <button type="button" className="neelkanth-overview__zoom-badge" data-lightbox-src="/projects/neelkanth-brochure/assets/images/pages/page-6.webp" data-lightbox-caption="Shree Neelkanth — Architectural 3D Elevation Rendering">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Inspect Elevation</span>
                </button>
              </div>
              <div className="neelkanth-overview__content">
                <span className="brochure-label">ARCHITECTURAL OVERVIEW</span>
                <h2 className="brochure-title">
                  {' '}An Experience of Wholesome Luxury{' '}
                  <em>at Rajiv Nagar</em>
                </h2>
                <p className="neelkanth-overview__quote">{' '}“Introducing ultra-luxurious apartments situated at Rajiv Nagar, off Mumbai-Agra Highway, Nashik.”{' '}</p>
                <div className="neelkanth-overview__paras">
                  <p>{' '}A state of great comfort, luxury, and bliss in an independent universe tailor-made for you and your family. Smart living designed to make every single day effortless and comfortable.{' '}</p>
                  <p>
                    {' '}Stunning{' '}
                    <strong>36 flats</strong>
                    {' '}across a{' '}
                    <strong>6-storeyed</strong>
                    {' '}architectural edifice with carefully integrated lifestyle amenities and features, all set to elevate daily life.{' '}
                  </p>
                  <p>{' '}All your daily essentials are just a leisurely walk away — reputable schools, lively markets, multispecialty hospitals, and high-frequency transit facilities along the national corridor.{' '}</p>
                </div>
                <ul className="neelkanth-overview__feature-list">
                  <li className="neelkanth-overview__feature-item">
                    <span className="feature-check-icon">✓</span>
                    {' '}
                    <span>Vastu-Aligned Floor Geometry</span>
                  </li>
                  <li className="neelkanth-overview__feature-item">
                    <span className="feature-check-icon">✓</span>
                    {' '}
                    <span>Separate Parking for Every Home</span>
                  </li>
                  <li className="neelkanth-overview__feature-item">
                    <span className="feature-check-icon">✓</span>
                    {' '}
                    <span>Automatic Lift with Battery Backup</span>
                  </li>
                  <li className="neelkanth-overview__feature-item">
                    <span className="feature-check-icon">✓</span>
                    {' '}
                    <span>Solar Net Metering for Common Power</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="legacy">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">DEVELOPER HERITAGE • SINCE 1992</span>
              <h2 className="brochure-title">
                {' '}Built on Transparency,{' '}
                <em>{"Perfection & Trust"}</em>
              </h2>
              <p className="brochure-description">{' '}Over three decades of delivering enduring landmarks across Nashik without compromise on quality, ethics, or morals.{' '}</p>
            </div>
            <div className="neelkanth-legacy__grid">
              <div className="neelkanth-legacy__card-story">
                <div>
                  <span className="brochure-label">THE B. M. KALE FOUNDATION</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: "500", color: "var(--nk-text-dark)", margin: "0.5rem 0 1rem" }}>{' '}{"A Legacy of Novelty & Uncompromising Principles"}{' '}</h3>
                  <p style={{ fontFamily: "var(--sans)", fontSize: "0.92rem", lineHeight: "1.7", color: "var(--nk-text-muted)", marginBottom: "1rem" }}>
                    {' '}Backed by founder{' '}
                    <strong>B. M. Kale</strong>
                    , who possesses a rare eye for novelty and tireless dedication. Established in 1992, Shreeyog Builders and Land Developers was founded upon four unshakeable pillars:{' '}
                    <em>Transparency, Perfection, Quality, and Customer Satisfaction</em>
                    .{' '}
                  </p>
                  <div className="neelkanth-legacy__motto-box">
                    <div className="neelkanth-legacy__motto-label">Foundational Brand Philosophy</div>
                    <div className="neelkanth-legacy__motto-text">{' '}“Do first and publicize later.”{' '}</div>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "0.78rem", color: "var(--nk-text-muted)", marginTop: "0.4rem" }}>{' '}Every amenity claimed is delivered fully ready and functional before buyers step in.{' '}</p>
                  </div>
                </div>
                <div className="neelkanth-legacy__pillars">
                  <div className="legacy-pillar">
                    <h4 className="legacy-pillar__title">{"Vastu & Natural Energy"}</h4>
                    <p className="legacy-pillar__desc">Homes engineered with abundant natural ventilation, pleasant ambience, and harmonious energy.</p>
                  </div>
                  <div className="legacy-pillar">
                    <h4 className="legacy-pillar__title">Central Location USP</h4>
                    <p className="legacy-pillar__desc">Strategic nodes saving travel time and maximizing long-term asset value across prime Nashik sectors.</p>
                  </div>
                </div>
              </div>
              <div className="neelkanth-legacy__advisory">
                <div className="advisory-header">
                  <span className="brochure-label" style={{ color: "#FFA3A8" }}>{"ADVISORY & CONSULTING TEAM"}</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--nk-white)", fontWeight: "400", marginTop: "0.3rem" }}>{' '}Distinguished Professional Council{' '}</h3>
                </div>
                <div className="advisory-list">
                  <div className="advisory-item">
                    <div className="advisory-item__icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 4v14" />
                      </svg>
                    </div>
                    <div>
                      <div className="advisory-item__role">Architectural Design</div>
                      <div className="advisory-item__name">Ar. Umesh Bagul</div>
                      <div className="advisory-item__contact">Nashik • Ph: 0253 - 2579667</div>
                    </div>
                  </div>
                  <div className="advisory-item">
                    <div className="advisory-item__icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                        <polyline points="2 17 12 22 22 17" />
                        <polyline points="2 12 12 17 22 12" />
                      </svg>
                    </div>
                    <div>
                      <div className="advisory-item__role">R.C.C. Structural Consultants</div>
                      <div className="advisory-item__name">{"Er. Bhavesh Patel & Prasanna Bhore"}</div>
                      <div className="advisory-item__contact">Nashik • Ph: 0253 - 2311756</div>
                    </div>
                  </div>
                  <div className="advisory-item">
                    <div className="advisory-item__icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </div>
                    <div>
                      <div className="advisory-item__role">Legal Advisory</div>
                      <div className="advisory-item__name">Adv. Subodh Shah</div>
                      <div className="advisory-item__contact">Nashik • Ph: 0253 - 2312638</div>
                    </div>
                  </div>
                </div>
                <div className="advisory-landmarks">
                  <div className="advisory-landmarks__label">60+ Landmarks Delivered Across Nashik</div>
                  <div className="advisory-landmarks__tags">
                    <span className="landmark-tag">Shreesamartha</span>
                    {' '}
                    <span className="landmark-tag">Shreesankalp</span>
                    {' '}
                    <span className="landmark-tag">Shreenisarg</span>
                    {' '}
                    <span className="landmark-tag">Shreevrundavan</span>
                    {' '}
                    <span className="landmark-tag">Shreenath</span>
                    {' '}
                    <span className="landmark-tag">Shreevishwa</span>
                    {' '}
                    <span className="landmark-tag">Shreeanant</span>
                    {' '}
                    <span className="landmark-tag">Shreenavshakti</span>
                    {' '}
                    <span className="landmark-tag">Shreemauli</span>
                    {' '}
                    <span className="landmark-tag">Shreeniwas</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">QUALITY BENCHMARKS</span>
              <h2 className="brochure-title">
                {' '}Construction{' '}
                <em>Specifications</em>
              </h2>
              <p className="brochure-description">{' '}Complete technical and finishing specifications from the official brochure, engineered for supreme longevity, comfort, and zero compromise.{' '}</p>
            </div>
            <div className="specs-tabs">
              <button type="button" className="specs-tab-btn active" data-category="all">All Specifications</button>
              <button type="button" className="specs-tab-btn" data-category="structure">{"Structure & Doors"}</button>
              <button type="button" className="specs-tab-btn" data-category="kitchen-bath">{"Kitchen & Bathrooms"}</button>
              <button type="button" className="specs-tab-btn" data-category="electrical">{"Electrical & Smart"}</button>
              <button type="button" className="specs-tab-btn" data-category="security">{"Safety & Common"}</button>
            </div>
            <div className="specs-grid">
              <div className="spec-category-card" data-category="structure">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <circle cx="15" cy="12" r="1" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Doors & Windows"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Main door and bedroom door shutters laminated on both sides.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Heavy, premium-grade M.S. security safety gate for main door.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>All windows and toilet openings finished with granite frame.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Designer curtain rods with curtains provided for the entire home.</span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card" data-category="structure">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M2 20h20M7 20v-4M17 20v-4M12 20V4M7 4h10M7 8h10M7 12h10M7 16h10" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Masonry & Painting"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Brickwork done with natural red soil brick or Eco light blocks.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Provision for architectural false ceiling in living room.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Internal painting: Asian Paints Tractor Emulsion finish.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>External painting: Asian Paints Apex Weather Protect coating.</span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card" data-category="kitchen-bath">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Kitchen & Utility"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>L-shape or parallel granite kitchen platform with full wall dado.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>SS kitchen trolleys with dedicated crockery storage unit.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Aquaguard water purifier installed and ready for use.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Cloth dryer stand provided for utility area in each home.</span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card" data-category="kitchen-bath">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6M4 12l8-8 8 8" />
                    <line x1="12" y1="4" x2="12" y2="12" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Flooring & Bathrooms"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>800 x 800 mm premium vitrified flooring of well-known brand.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Full ceramic wall dado tiles up to lintel in every toilet.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>ISI mark PVC plumbing materials and Jaguar CP bath fittings.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Geyser system in every toilet + wash basin mirror and accessories.</span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card" data-category="electrical">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Electrical & Solar"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Net metering for common light</strong>
                      {' '}(Zero common light bill).
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Full-home inverter wiring provision for uninterrupted power.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Dedicated A/C conduit provision for clean installation.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>{"Common TATA Sky connection + tube light sets, bulbs & fans included."}</span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card" data-category="security">
                <div className="spec-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3 className="spec-card__title">{"Safety & Elevators"}</h3>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Automatic 6-passenger elevators with dedicated battery backup.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>{"Comprehensive 24/7 CCTV surveillance across perimeter & lobbies."}</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>Entrance lobby with safety gate and watchman cabin with toilet.</span>
                  </li>
                  <li className="spec-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>{"Separate allocated parking, custom letter box & nameplate per home."}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="floorplans">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">ENGINEERING DRAWINGS</span>
              <h2 className="brochure-title">
                {' '}Master{' '}
                <em>Floor Plans</em>
              </h2>
              <p className="brochure-description">{' '}Explore authentic architectural layouts for Ground Level and Typical Residential Floors (1st to 6th) with precise dimensions. Click any plan to inspect in ultra-high resolution.{' '}</p>
            </div>
            <div className="plans-filter-bar">
              <button type="button" className="plan-tab-btn active" data-plan="ground">Ground Floor Plan</button>
              <button type="button" className="plan-tab-btn" data-plan="typical">Typical Floor Plan (1st to 6th Floor)</button>
            </div>
            <div className="plans-viewport">
              <div className="plan-panel active" data-plan-panel="ground">
                <div className="plan-floating-actions">
                  <button type="button" className="plan-btn-inspect" data-lightbox-src="/projects/neelkanth-brochure/assets/images/spread-4.webp" data-lightbox-caption={"Shree Neelkanth — Ground Floor Plan (Fitness Centre, Parking Bays, Dual Lifts & Watchman Room)"}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Zoom Full Blueprint</span>
                  </button>
                </div>
                <div className="plan-img-wrap" data-lightbox-src="/projects/neelkanth-brochure/assets/images/spread-4.webp" data-lightbox-caption="Shree Neelkanth — Ground Floor Plan">
                  <img decoding="async" src="/projects/neelkanth-brochure/assets/images/spread-4.webp" alt="Shree Neelkanth Ground Floor Plan Layout" loading="lazy" width={2430} height={1215} />
                </div>
                <div className="plan-highlights-bar">
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">9.0 Metres</span>
                    {' '}
                    <span className="plan-highlight-item__label">Wide Front Access Road</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">10'0" x 14'8"</span>
                    {' '}
                    <span className="plan-highlight-item__label">Ground Fitness Centre</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">Dual Wings</span>
                    {' '}
                    <span className="plan-highlight-item__label">{"Wing-A & Wing-B Access"}</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">Two Lifts</span>
                    {' '}
                    <span className="plan-highlight-item__label">{"6'3\"x6'9\" & 6'3\"x8'0\" Auto Lifts"}</span>
                  </div>
                </div>
              </div>
              <div className="plan-panel" data-plan-panel="typical">
                <div className="plan-floating-actions">
                  <button type="button" className="plan-btn-inspect" data-lightbox-src="/projects/neelkanth-brochure/assets/images/spread-5.webp" data-lightbox-caption={"Shree Neelkanth — Typical Floor Plan 1st to 6th Floor (Wing-A & Wing-B Residences)"}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Zoom Full Blueprint</span>
                  </button>
                </div>
                <div className="plan-img-wrap" data-lightbox-src="/projects/neelkanth-brochure/assets/images/spread-5.webp" data-lightbox-caption="Shree Neelkanth — Typical Floor Plan 1st to 6th Floor">
                  <img decoding="async" src="/projects/neelkanth-brochure/assets/images/spread-5.webp" alt="Shree Neelkanth Typical Floor Plan (First to Sixth Floor)" loading="lazy" width={2430} height={1215} />
                </div>
                <div className="plan-highlights-bar">
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">6 Storeys</span>
                    {' '}
                    <span className="plan-highlight-item__label">First to Sixth Floor</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">Wing-A Units</span>
                    {' '}
                    <span className="plan-highlight-item__label">Flats 101 to 604</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">Wing-B Units</span>
                    {' '}
                    <span className="plan-highlight-item__label">Flats 101 to 602</span>
                  </div>
                  <div className="plan-highlight-item">
                    <span className="plan-highlight-item__value">Private Sit-Outs</span>
                    {' '}
                    <span className="plan-highlight-item__label">10'0"x6'0" Balconies in Each Flat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="terrace">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">ELEVATED LIFESTYLE</span>
              <h2 className="brochure-title">
                {' '}Panoramic Rooftop{' '}
                <em>Terrace Amenities</em>
              </h2>
              <p className="brochure-description">{' '}A serene sanctuary perched above the city with 5 dedicated recreational zones designed for wellness, morning workouts, yoga, and community gatherings.{' '}</p>
            </div>
            <div className="neelkanth-terrace__hero-card">
              <img decoding="async" src="/projects/neelkanth-brochure/assets/images/spread-7.webp" alt="Shree Neelkanth Panoramic 3D Terrace View Rendering" className="neelkanth-terrace__img" loading="lazy" width={2430} height={1215} />
              <div className="neelkanth-terrace__badge-overlay">
                <span>Rooftop Horizon • 5 Dedicated Zones</span>
              </div>
              <button type="button" className="plan-btn-inspect" style={{ position: "absolute", bottom: "1.25rem", right: "1.25rem" }} data-lightbox-src="/projects/neelkanth-brochure/assets/images/spread-7.webp" data-lightbox-caption={"Shree Neelkanth — Panoramic 3D Terrace View: Stage, Yoga, Green Gym & Sitting Space"}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Inspect Terrace 3D View</span>
              </button>
            </div>
            <div className="terrace-amenities-grid">
              <div className="terrace-card">
                <span className="terrace-card__num">1</span>
                <h4 className="terrace-card__title">Walk Way</h4>
                <p className="terrace-card__desc">Paved rooftop walking track for refreshing morning and evening walks with unobstructed open sky vistas.</p>
              </div>
              <div className="terrace-card">
                <span className="terrace-card__num">2</span>
                <h4 className="terrace-card__title">Seating Space</h4>
                <p className="terrace-card__desc">Comfortable landscaped seating corners under pergola shade for quiet reading and family conversations.</p>
              </div>
              <div className="terrace-card">
                <span className="terrace-card__num">3</span>
                <h4 className="terrace-card__title">Stage</h4>
                <p className="terrace-card__desc">Dedicated elevated open-air platform designed for festive celebrations, cultural events, and society meets.</p>
              </div>
              <div className="terrace-card">
                <span className="terrace-card__num">4</span>
                <h4 className="terrace-card__title">Green Gym</h4>
                <p className="terrace-card__desc">Open-air fitness equipment for invigorating workouts amidst fresh morning air and panoramic horizon.</p>
              </div>
              <div className="terrace-card">
                <span className="terrace-card__num">5</span>
                <h4 className="terrace-card__title">Yoga Pavilion</h4>
                <p className="terrace-card__desc">Peaceful meditation and sunrise yoga area surrounded by greenery and tranquility.</p>
              </div>
            </div>
            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <button type="button" className="btn-hero-secondary" style={{ display: "inline-flex" }} data-lightbox-src="/projects/neelkanth-brochure/assets/images/pages/page-12.webp" data-lightbox-caption="Shree Neelkanth — Terrace Architectural Floor Plan with Zone Key">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                {' '}
                <span>{"View Rooftop Architectural Layout & Wash Basin Plan"}</span>
              </button>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="units">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">INDIVIDUAL RESIDENCES</span>
              <h2 className="brochure-title">
                {' '}{"Unit Plans &"}{' '}
                <em>3D Axonometric Views</em>
              </h2>
              <p className="brochure-description">{' '}Choose between meticulously planned 2 BHK and 3 BHK homes featuring 3D cut-sections, private sit-outs, and verified room dimensions.{' '}</p>
            </div>
            <div className="units-switcher-bar">
              <button type="button" className="unit-tab-btn active" data-unit="2bhk">2 BHK Luxurious Flat</button>
              <button type="button" className="unit-tab-btn" data-unit="3bhk">3 BHK Luxurious Flat</button>
            </div>
            <div className="unit-panel active" data-unit-panel="2bhk">
              <div className="unit-showcase-grid">
                <div className="unit-media-card">
                  <img decoding="async" src="/projects/neelkanth-brochure/assets/images/pages/page-15.webp" alt="2 BHK Flat Axonometric 3D Cut Section View" className="unit-media-card__img" loading="lazy" width={1215} height={1215} />
                  <button type="button" className="plan-btn-inspect" style={{ position: "absolute", bottom: "1.5rem", right: "1.5rem" }} data-lightbox-src="/projects/neelkanth-brochure/assets/images/pages/page-15.webp" data-lightbox-caption={"Shree Neelkanth — 2 BHK Flat Unit Plan & 3D Axonometric View"}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Zoom 2 BHK Cut-Section</span>
                  </button>
                </div>
                <div className="unit-details-card">
                  <span className="unit-details__badge">RESIDENTIAL CONFIGURATION</span>
                  <h3 className="unit-details__title">2 BHK Luxurious Flat</h3>
                  <p className="unit-details__subtitle">Optimal spatial planning with expansive living, dedicated dining, dual balconies, and private sit-outs.</p>
                  <table className="dimensions-table">
                    <thead>
                      <tr>
                        <th>Space / Room</th>
                        <th style={{ textAlign: "right" }}>{"Dimensions (Ft & In)"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td className="dim-val">10'0" x 16'0"</td>
                      </tr>
                      <tr>
                        <td>Private Sit-Out</td>
                        <td className="dim-val">10'0" x 6'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen Platform</td>
                        <td className="dim-val">8'3" x 11'8"</td>
                      </tr>
                      <tr>
                        <td>Dining Area</td>
                        <td className="dim-val">4'0" x 4'3"</td>
                      </tr>
                      <tr>
                        <td>Utility Space</td>
                        <td className="dim-val">8'3" x 4'0"</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td className="dim-val">10'6" x 11'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td className="dim-val">10'0" x 11'0"</td>
                      </tr>
                      <tr>
                        <td>Toilets (2 Nos)</td>
                        <td className="dim-val">{"6'6\" x 4'0\" & 4'0\" x 7'0\""}</td>
                      </tr>
                      <tr>
                        <td>Additional Sit-Out</td>
                        <td className="dim-val">5'8" x 6'6"</td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: "1.5rem" }}>
                    <button type="button" className="btn-hero-primary" style={{ width: "100%", justifyContent: "center" }} data-open-enquiry="" data-enquiry-type="enquiry" data-project-name="ShreeNeelkanth (2 BHK)">
                      <span>Enquire on 2 BHK Unit</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="unit-panel" data-unit-panel="3bhk">
              <div className="unit-showcase-grid">
                <div className="unit-media-card">
                  <img decoding="async" src="/projects/neelkanth-brochure/assets/images/pages/page-16.webp" alt="3 BHK Flat Axonometric 3D Cut Section View" className="unit-media-card__img" loading="lazy" width={1215} height={1215} />
                  <button type="button" className="plan-btn-inspect" style={{ position: "absolute", bottom: "1.5rem", right: "1.5rem" }} data-lightbox-src="/projects/neelkanth-brochure/assets/images/pages/page-16.webp" data-lightbox-caption={"Shree Neelkanth — 3 BHK Flat Unit Plan & 3D Axonometric View"}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Zoom 3 BHK Cut-Section</span>
                  </button>
                </div>
                <div className="unit-details-card">
                  <span className="unit-details__badge">PREMIUM FAMILY RESIDENCE</span>
                  <h3 className="unit-details__title">3 BHK Luxurious Flat</h3>
                  <p className="unit-details__subtitle">Grand 3-bedroom residence with expansive master suite, attached designer bath, utility yard, and two outdoor sit-outs.</p>
                  <table className="dimensions-table">
                    <thead>
                      <tr>
                        <th>Space / Room</th>
                        <th style={{ textAlign: "right" }}>{"Dimensions (Ft & In)"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td className="dim-val">10'0" x 16'0"</td>
                      </tr>
                      <tr>
                        <td>Main Sit-Out</td>
                        <td className="dim-val">10'0" x 6'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen Platform</td>
                        <td className="dim-val">8'3" x 11'8"</td>
                      </tr>
                      <tr>
                        <td>Dining Area</td>
                        <td className="dim-val">4'0" x 4'3"</td>
                      </tr>
                      <tr>
                        <td>Utility Yard</td>
                        <td className="dim-val">8'3" x 4'3"</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom (Ensuite)</td>
                        <td className="dim-val">12'0" x 10'0"</td>
                      </tr>
                      <tr>
                        <td>Master Bath</td>
                        <td className="dim-val">7'0" x 4'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td className="dim-val">10'2" x 11'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 3</td>
                        <td className="dim-val">10'0" x 11'0"</td>
                      </tr>
                      <tr>
                        <td>Balcony</td>
                        <td className="dim-val">10'0" x 3'3"</td>
                      </tr>
                      <tr>
                        <td>{"Toilets (2 & 3)"}</td>
                        <td className="dim-val">{"4'3\" x 6'9\" & 7'0\" x 4'0\""}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: "1.5rem" }}>
                    <button type="button" className="btn-hero-primary" style={{ width: "100%", justifyContent: "center" }} data-open-enquiry="" data-enquiry-type="enquiry" data-project-name="ShreeNeelkanth (3 BHK)">
                      <span>Enquire on 3 BHK Unit</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="location">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">PRIME ACCESSIBILITY</span>
              <h2 className="brochure-title">
                {' '}{"Strategic Location &"}{' '}
                <em>Key Connectivity</em>
              </h2>
              <p className="brochure-description">{' '}Situated at Rajiv Nagar, immediately off Mumbai-Agra Highway in Nashik. Rapid access to major transport corridors, premier healthcare, and retail landmarks.{' '}</p>
            </div>
            <div className="neelkanth-location__grid">
              <div className="location-map-wrap">
                <img decoding="async" src="/projects/neelkanth-brochure/assets/images/pages/page-11.webp" alt={"Shree Neelkanth Location Plan & Connectivity Map"} className="location-map-img" loading="lazy" width={1215} height={1215} />
                <button type="button" className="plan-btn-inspect" style={{ position: "absolute", bottom: "1.5rem", right: "1.5rem" }} data-lightbox-src="/projects/neelkanth-brochure/assets/images/pages/page-11.webp" data-lightbox-caption="Shree Neelkanth — Official Location Plan Map">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Inspect Full Location Map</span>
                </button>
              </div>
              <div className="location-landmarks-group">
                <div className="location-cat-card">
                  <div className="location-cat-card__header">
                    <svg className="location-cat-card__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="2" x2="12" y2="12" />
                      <line x1="12" y1="12" x2="18" y2="15" />
                    </svg>
                    <h3 className="location-cat-card__title">{"Highways & Key Corridors"}</h3>
                  </div>
                  <ul className="landmark-items-list">
                    <li className="landmark-item-pill">Mumbai-Agra Highway (Direct Access)</li>
                    <li className="landmark-item-pill">Rane Nagar - Indira Nagar Link Road</li>
                    <li className="landmark-item-pill">Pethenagar Road</li>
                    <li className="landmark-item-pill">To Mumbai Naka (5 Mins)</li>
                    <li className="landmark-item-pill">Lekha Nagar</li>
                  </ul>
                </div>
                <div className="location-cat-card">
                  <div className="location-cat-card__header">
                    <svg className="location-cat-card__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                    <h3 className="location-cat-card__title">{"Healthcare & Hospitals"}</h3>
                  </div>
                  <ul className="landmark-items-list">
                    <li className="landmark-item-pill">Lifecare Hospital</li>
                    <li className="landmark-item-pill">Somani Hospital</li>
                    <li className="landmark-item-pill">{"Nearby Pharmacies & Clinics"}</li>
                  </ul>
                </div>
                <div className="location-cat-card">
                  <div className="location-cat-card__header">
                    <svg className="location-cat-card__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                      <line x1="7" y1="2" x2="7" y2="22" />
                      <line x1="17" y1="2" x2="17" y2="22" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                    <h3 className="location-cat-card__title">{"Hospitality & Commercial"}</h3>
                  </div>
                  <ul className="landmark-items-list">
                    <li className="landmark-item-pill">Hotel Sai Palace</li>
                    <li className="landmark-item-pill">Hotel Seven Heaven</li>
                    <li className="landmark-item-pill">Hotel Grand Rio</li>
                    <li className="landmark-item-pill">Kaka Ka Dhaba</li>
                    <li className="landmark-item-pill">CIDCO Office</li>
                    <li className="landmark-item-pill">{"Alco Market & HP Petrol Pump"}</li>
                    <li className="landmark-item-pill">Skoda Showroom</li>
                  </ul>
                </div>
                <div className="location-cat-card">
                  <div className="location-cat-card__header">
                    <svg className="location-cat-card__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    <h3 className="location-cat-card__title">Spiritual Landmarks</h3>
                  </div>
                  <ul className="landmark-items-list">
                    <li className="landmark-item-pill">Mahadev Mandir</li>
                    <li className="landmark-item-pill">Jay Malhar Temple</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="credentials">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">REGULATORY COMPLIANCE</span>
              <h2 className="brochure-title">
                {' '}{"Project Credentials &"}{' '}
                <em>Advisory Directory</em>
              </h2>
              <p className="brochure-description">{' '}Complete MahaRERA certification, CRISIL ratings, consultant contacts, and registered office details for Shree Neelkanth.{' '}</p>
            </div>
            <div className="neelkanth-credentials__grid">
              <div className="rera-crisil-card">
                <div>
                  <span className="brochure-label" style={{ color: "#FFA3A8" }}>MAHARERA VERIFICATION</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "2rem", color: "var(--nk-white)", fontWeight: "400", marginTop: "0.3rem" }}>{' '}{"Fully Approved & Registered"}{' '}</h3>
                  <p style={{ fontFamily: "var(--sans)", fontSize: "0.86rem", color: "var(--nk-text-light-muted)", lineHeight: "1.6", marginTop: "0.75rem" }}>{' '}The project Shree Neelkanth is registered under MahaRERA as per the Real Estate (Regulation and Development) Act. Detailed plans and approvals are publicly verifiable on the official portal.{' '}</p>
                  <div className="rera-badge-box">
                    <div>
                      <div style={{ fontFamily: "var(--sans)", fontSize: "0.66rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--nk-teal-soft)" }}>MahaRERA Registration No.</div>
                      <div className="rera-number-text">P51600045701</div>
                    </div>
                    <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="rera-verify-link">
                      <span>Verify Online ↗</span>
                    </a>
                  </div>
                  <div className="crisil-rating-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7BA8A6" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    {' '}
                    <span className="crisil-rating-text">CRISIL Rated Real Estate Company</span>
                  </div>
                </div>
                <p className="disclaimer-note">{' '}Note: Whilst every care has been taken in the preparation of this brochure, the promoters reserve every right to make additions, alterations, amendments that may be necessitated from time to time.{' '}</p>
              </div>
              <div className="consultants-card">
                <div>
                  <span className="brochure-label">CONSULTING COUNCIL</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: "500", color: "var(--nk-text-dark)", marginTop: "0.2rem", marginBottom: "1.5rem" }}>{' '}{"Project Consultants & Office"}{' '}</h3>
                  <div className="consultants-list">
                    <div className="consultant-item">
                      <div className="consultant-role">Architect</div>
                      <div className="consultant-name">Ar. Umesh Bagul</div>
                      <div className="consultant-phone">Ph: 0253 - 2579667</div>
                    </div>
                    <div className="consultant-item">
                      <div className="consultant-role">R.C.C. Designer</div>
                      <div className="consultant-name">Er. Bhavesh Patel</div>
                      <div className="consultant-phone">Ph: 0253 - 2311756</div>
                    </div>
                    <div className="consultant-item">
                      <div className="consultant-role">Legal Advisor</div>
                      <div className="consultant-name">Adv. Subodh Shah</div>
                      <div className="consultant-phone">Ph: 0253 - 2312638</div>
                    </div>
                  </div>
                </div>
                <div className="office-info-box">
                  <div className="office-info-title">{"Kale B. M. Builders & Land Developers"}</div>
                  <p className="office-info-address">
                    {' '}101/102, 'Shreenath Enclave', Shreehari Kute Marg,
                    <br />
                    {' '}Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.
                    <br />
                    <strong>Tel:</strong>
                    {' '}0253-2310351 |{' '}
                    <strong>Mob:</strong>
                    {' '}98235 34751, 94221 44151
                    <br />
                    <strong>Email:</strong>
                    {' '}shreeyog51@gmail.com |{' '}
                    <strong>Web:</strong>
                    {' '}www.shreeyogbuilders.com{' '}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="brochure-lightbox" id="brochureLightbox" aria-hidden="true" role="dialog" aria-modal="true">
        <div className="lightbox-dialog">
          <button type="button" className="lightbox-close-btn" id="lightboxCloseBtn" aria-label="Close blueprint viewer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="lightbox-img-wrap">
            <img src="" alt="Architectural Blueprint" id="lightboxImg" />
          </div>
          <div className="lightbox-caption" id="lightboxCaption"></div>
        </div>
      </div>
      <div className="enquiry-modal" id="enquiryModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="modalHeading">
        <div className="enquiry-modal__backdrop" id="modalBackdrop"></div>
        <div className="enquiry-modal__dialog">
          <button type="button" className="enquiry-modal__close" id="modalClose" aria-label="Close dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="enquiry-modal__header">
            <span className="enquiry-modal__brand-badge">SHREEYOG BUILDERS</span>
            <h3 className="enquiry-modal__title" id="modalHeading">Enquire About Shree Neelkanth</h3>
            <p className="enquiry-modal__subtitle">Connect directly with our dedicated property advisory team in Nashik.</p>
            <div className="enquiry-modal__tabs" role="tablist">
              <button type="button" className="enquiry-modal__tab enquiry-modal__tab--active" id="tabEnquiry" role="tab" aria-selected="true">{' '}General Enquiry{' '}</button>
              <button type="button" className="enquiry-modal__tab" id="tabSiteVisit" role="tab" aria-selected="false">{' '}Book a Site Visit{' '}</button>
            </div>
          </div>
          <form className="enquiry-modal__form" id="enquiryForm" novalidate="">
            <input type="hidden" name="enquiry_type" id="enquiryTypeInput" defaultValue="General Enquiry" />
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="leadName">
                  Full Name{' '}
                  <span className="required">*</span>
                </label>
                <input type="text" id="leadName" name="name" placeholder="Enter your full name" required />
                <span className="form-error" id="nameError"></span>
              </div>
              <div className="form-group">
                <label htmlFor="leadPhone">
                  Phone Number{' '}
                  <span className="required">*</span>
                </label>
                <input type="tel" id="leadPhone" name="phone" placeholder="+91 98765 43210" required />
                <span className="form-error" id="phoneError"></span>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="leadEmail">Email Address</label>
                <input type="email" id="leadEmail" name="email" placeholder="name@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="leadProject">Project of Interest</label>
                <select id="leadProject" name="project">
                  <option defaultValue="ShreeNeelkanth" defaultSelected>{"ShreeNeelkanth (2 & 3 BHK)"}</option>
                  <option defaultValue="ShreeVishwa">ShreeVishwa (Delivered)</option>
                  <option defaultValue="ShreeSamruddhi Park">ShreeSamruddhi Park (Delivered)</option>
                  <option defaultValue="ShreePadma">ShreePadma (Delivered)</option>
                  <option defaultValue="ShreeAnant">ShreeAnant (Delivered)</option>
                  <option defaultValue="ShreeNiwas">ShreeNiwas (Delivered)</option>
                  <option defaultValue="Ongoing Developments">{"Upcoming & Ongoing Developments"}</option>
                </select>
              </div>
            </div>
            <div className="form-group" id="visitDateGroup" style={{ display: "none" }}>
              <label htmlFor="leadVisitDate">
                {"Preferred Date & Time"}{' '}
                <span className="required">*</span>
              </label>
              <input type="datetime-local" id="leadVisitDate" name="visit_date" />
              <span className="form-error" id="dateError"></span>
            </div>
            <div className="form-group">
              <label htmlFor="leadMessage">Message / Specific Requirements</label>
              <textarea id="leadMessage" name="message" rows="3" placeholder="Tell us what you are looking for (e.g. 2 BHK or 3 BHK, budget, preferred visit slot)..."></textarea>
            </div>
            <div className="enquiry-modal__actions">
              <button type="submit" className="enquiry-modal__submit-btn" id="submitEnquiryBtn">
                <span>Submit Request</span>
                {' '}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
            <div className="enquiry-modal__success" id="enquirySuccess" style={{ display: "none" }}>
              <div className="enquiry-modal__success-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h4>Thank You for Reaching Out</h4>
              <p>Your enquiry for Shree Neelkanth has been successfully recorded. Our property consultant will contact you promptly.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ShreeNeelkanth() {
  const ready = usePageSetup({
    title: "Shree Neelkanth — 2 & 3 BHK Luxurious Residences | Official Digital Brochure",
    description: "Official interactive digital brochure of Shree Neelkanth by Shreeyog Builders. 2 & 3 BHK luxury residences at Rajiv Nagar, off Mumbai-Agra Highway, Nashik. MahaRERA P51600045701.",
    bodyClass: "brochure-page",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNeelkanthContent /> : null;
}

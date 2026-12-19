import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/samruddhi-park.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/samruddhi-park.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function SamruddhiParkContent() {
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
            <img decoding="async" loading="lazy" src="/projects/samruddhi-park/assets/samruddhi-park-logo.webp" alt={"Shree Samruddhi Park — 2 & 3 BHK Premium Homes"} className="sidebar-logo-img" width={799} height={360} />
          </div>
          <div className="sidebar-location">Karmyogi Nagar, Nashik</div>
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
              <a href="#architecture" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Architecture</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#features" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Special Features</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floorplans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">Terrace Living</span>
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
                <span className="sidebar-nav__text">Location</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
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
            <a href="/projects/samruddhi-park/brochure.pdf" download="Shree-Samruddhi-Park-Brochure.pdf" className="sidebar-btn-pdf" title="Download original high-resolution PDF brochure">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-btn-visit" data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeSamruddhi Park">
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
              <span className="badge-label">MahaRERA Reg.</span>
              {' '}
              <span className="badge-value">P51600025875</span>
            </div>
            <div className="sidebar-badge-item">
              <span className="badge-label">Rating</span>
              {' '}
              <span className="badge-value">CRISIL Rated</span>
            </div>
          </div>
        </div>
      </aside>
      <div className="sidebar-backdrop" id="sidebarBackdrop" aria-hidden="true"></div>
      <div className="brochure-main-area">
        <header className="brochure-mobile-header" id="mobileHeader">
          <button type="button" className="mobile-header-toggle" id="sidebarToggle" aria-label="Open brochure navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            {' '}
            <span>Menu</span>
          </button>
          <div className="mobile-header-brand">
            <img decoding="async" loading="lazy" src="/projects/samruddhi-park/assets/samruddhi-park-logo.webp" alt="Shree Samruddhi Park" className="mobile-header-logo-img" width={799} height={360} />
          </div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/samruddhi-park/brochure.pdf" download="Shree-Samruddhi-Park-Brochure.pdf" className="mobile-header-btn-pdf">PDF</a>
            <button type="button" className="sidebar-btn-visit" style={{ padding: "0.4rem 0.8rem", fontSize: "0.68rem" }} data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeSamruddhi Park">
              <span>Visit</span>
            </button>
          </div>
        </header>
        <header className="brochure-desktop-header" id="brochureHeader">
          <div className="desktop-header-left">
            <Link to="/projects" className="sidebar-btn-return" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", margin: "0", fontSize: "0.72rem" }}>
              <span>← Back to Projects</span>
            </Link>
            <ProjectTopLinks />
            <div className="desktop-header-brand-tag">
              {' '}Shree{' '}
              <span>Samruddhi Park</span>
            </div>
            <div className="desktop-header-location">Karmyogi Nagar, Nashik</div>
          </div>
          <div className="desktop-header-actions">
            <div className="desktop-header-rera-badge">
              {' '}MahaRERA:{' '}
              <strong>P51600025875</strong>
              {' '}• CRISIL Rated{' '}
            </div>
            <a href="/projects/samruddhi-park/brochure.pdf" download="Shree-Samruddhi-Park-Brochure.pdf" className="sidebar-btn-pdf" style={{ padding: "0.55rem 1.1rem", width: "auto" }} title="Download Samruddhi Park PDF Brochure">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
          </div>
        </header>
        <header className="samruddhi-hero" id="overview">
          <div className="samruddhi-hero__bg">
            <img src="/projects/samruddhi-park/assets/images/building-render.webp" alt="Shree Samruddhi Park Architectural 3D Elevation" className="samruddhi-hero__img" width={1875} height={1875} fetchPriority="high" />
            <div className="samruddhi-hero__overlay"></div>
          </div>
          <div className="samruddhi-hero__watermark">SAMRUDDHI</div>
          <div className="samruddhi-hero__content">
            <div className="samruddhi-hero__info">
              <div className="samruddhi-hero__meta-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {' '}
                <span>Karmyogi Nagar, Nashik • Since 1992</span>
              </div>
              <p className="samruddhi-hero__pretitle">{"Kale B. M. Builders & Land Developers Presents"}</p>
              <h1 className="samruddhi-hero__title">
                {' '}Shree{' '}
                <em>Samruddhi Park</em>
              </h1>
              <p className="samruddhi-hero__subtitle">{"2 & 3 BHK Premium Homes"}</p>
              <p className="samruddhi-hero__quote">{' '}“A crest of comfort... an abode of pleasure! Exquisite comfort and opulence to enhance your living.”{' '}</p>
              <div className="samruddhi-hero__actions">
                <a href="#features" className="btn-hero-primary">
                  <span>Explore Digital Brochure</span>
                  {' '}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>
                {' '}
                <a href="/projects/samruddhi-park/brochure.pdf" download="Shree-Samruddhi-Park-Brochure.pdf" className="btn-hero-secondary">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download PDF</span>
                </a>
                <button type="button" className="btn-hero-secondary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeSamruddhi Park">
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
            <div className="samruddhi-hero__card">
              <div className="samruddhi-hero__card-header">
                <span className="samruddhi-hero__card-label">Architectural Fact Sheet</span>
                <h3 className="samruddhi-hero__card-title">Project Key Metrics</h3>
              </div>
              <div className="samruddhi-hero__stats-grid">
                <div className="hero-stat">
                  <span className="hero-stat__value">{"2 & 3 BHK"}</span>
                  {' '}
                  <span className="hero-stat__label">Premium Residences</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">7</span>
                  {' '}
                  <span className="hero-stat__label">{"Storeys (Wing A & B)"}</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">Rooftop</span>
                  {' '}
                  <span className="hero-stat__label">{"Yoga & Green Gym"}</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__value">100%</span>
                  {' '}
                  <span className="hero-stat__label">Dedicated Parking</span>
                </div>
              </div>
              <div className="samruddhi-hero__card-footer">
                <span>Location: Karmyogi Nagar, Nashik</span>
                {' '}
                <span>MahaRERA: P51600025875</span>
              </div>
            </div>
          </div>
        </header>
        <section className="brochure-section brochure-section--alt" id="legacy">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">DEVELOPER LEGACY</span>
              <h2 className="brochure-title">
                {' '}Built on Trust,{' '}
                <em>Shaped by Excellence</em>
              </h2>
              <p className="brochure-description">{' '}Over 28 years of rock-solid property development creating prestigious residential and commercial landmarks across Nashik.{' '}</p>
            </div>
            <div className="about-grid">
              <div className="about-card-text">
                <span className="brochure-label" style={{ color: "var(--sp-amber)" }}>28+ YEARS REPUTATION</span>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "2.1rem", color: "var(--nk-text-dark)", margin: "0.5rem 0 1rem", fontWeight: "400", lineHeight: "1.2" }}>{' '}The Vision Behind Shreeyog Builders{' '}</h3>
                <p style={{ fontFamily: "var(--sans)", fontSize: "0.95rem", lineHeight: "1.75", color: "var(--nk-text-muted)", marginBottom: "1.1rem" }}>{' '}{"The SHREEYOG BUILDERS & DEVELOPERS was formed with a vision to change the face of property development in Nashik. The firm has built a solid reputation with rock-solid experience of more than 28 years in building luxurious residential & commercial projects at Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar & Rajiv Nagar in Nashik."}{' '}</p>
                <p style={{ fontFamily: "var(--sans)", fontSize: "0.95rem", lineHeight: "1.75", color: "var(--nk-text-muted)", marginBottom: "1.8rem" }}>{' '}{"Our constant commitment to meticulous planning, superior design, amenities, excellence in quality, and timely completion have made Shreeyog synonymous with quality construction & reliability."}{' '}</p>
                <div className="pillars-container" style={{ background: "var(--nk-white)", borderRadius: "8px", padding: "1.5rem", border: "1px solid var(--nk-teal-border-light)" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", color: "var(--nk-text-dark)", marginBottom: "1rem" }}>{' '}Built on Four Core Aspects:{' '}</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.85rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--nk-text-dark)", fontWeight: "500" }}>
                      <span style={{ color: "var(--nk-crimson)", fontWeight: "700" }}>•</span>
                      {' '}Quality Construction{' '}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--nk-text-dark)", fontWeight: "500" }}>
                      <span style={{ color: "var(--nk-crimson)", fontWeight: "700" }}>•</span>
                      {' '}Transparent Deal{' '}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--nk-text-dark)", fontWeight: "500" }}>
                      <span style={{ color: "var(--nk-crimson)", fontWeight: "700" }}>•</span>
                      {' '}Customer Satisfaction{' '}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--nk-text-dark)", fontWeight: "500" }}>
                      <span style={{ color: "var(--nk-crimson)", fontWeight: "700" }}>•</span>
                      {' '}Social Awareness{' '}
                    </div>
                  </div>
                </div>
              </div>
              <div className="about-card-image" style={{ position: "relative" }}>
                <img src="/projects/samruddhi-park/assets/images/family-concept.webp" alt="Charming retreat with an air of exclusivity" style={{ width: "100%", height: "100%", minHeight: "400px", objectFit: "cover", borderRadius: "8px" }} width={1875} height={1875} loading="lazy" decoding="async" />
                <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem", background: "rgba(17, 33, 26, 0.88)", backdropFilter: "blur(8px)", padding: "1.25rem", borderRadius: "6px", color: "#fff" }}>
                  <div style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontStyle: "italic", color: "#FFA3A8", marginBottom: "0.3rem" }}>{' '}“Charming retreat with an air of exclusivity”{' '}</div>
                  <div style={{ fontSize: "0.76rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255, 255, 255, 0.7)" }}>{' '}Shree Samruddhi Park • Karmyogi Nagar{' '}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="architecture">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">{"DESIGN & FAÇADE"}</span>
              <h2 className="brochure-title">
                {' '}Contemporary Elevation,{' '}
                <em>Enduring Landmark</em>
              </h2>
              <p className="brochure-description">{' '}A striking residential complex featuring clean vertical louvers, balanced cantilevered balconies, and sophisticated architectural color contrasts.{' '}</p>
            </div>
            <div style={{ position: "relative", borderRadius: "8px", overflow: "hidden", boxShadow: "0 12px 36px rgba(17, 33, 26, 0.12)", marginBottom: "2.5rem" }}>
              <img src="/projects/samruddhi-park/assets/images/building-render.webp" alt="Shree Samruddhi Park 3D Architectural Perspective" style={{ width: "100%", height: "auto", display: "block" }} width={1875} height={1875} loading="lazy" decoding="async" />
              <button type="button" className="plan-zoom-trigger" style={{ bottom: "1.5rem", right: "1.5rem" }} data-zoom-img="/projects/samruddhi-park/assets/images/building-render.webp" data-zoom-caption="Shree Samruddhi Park — 3D Exterior Elevation Render" aria-label="Expand 3D rendering">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
                {' '}
                <span>View Fullscreen Render</span>
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
              <div style={{ background: "var(--nk-white)", padding: "1.75rem", borderRadius: "8px", border: "1px solid var(--nk-teal-border-light)" }}>
                <div style={{ fontSize: "1.4rem", color: "var(--nk-crimson)", marginBottom: "0.5rem", fontFamily: "var(--serif)" }}>01. Dual Wing Architecture</div>
                <p style={{ fontSize: "0.9rem", color: "var(--nk-text-muted)", lineHeight: "1.6" }}>Wing ‘A’ and Wing ‘B’ provide isolated access with individual passenger lifts and wide staircase cores.</p>
              </div>
              <div style={{ background: "var(--nk-white)", padding: "1.75rem", borderRadius: "8px", border: "1px solid var(--nk-teal-border-light)" }}>
                <div style={{ fontSize: "1.4rem", color: "var(--nk-crimson)", marginBottom: "0.5rem", fontFamily: "var(--serif)" }}>02. Cross-Ventilated Homes</div>
                <p style={{ fontSize: "0.9rem", color: "var(--nk-text-muted)", lineHeight: "1.6" }}>Corner-positioned living rooms and large 3-track sliding windows ensure natural sunlight and breezes throughout.</p>
              </div>
              <div style={{ background: "var(--nk-white)", padding: "1.75rem", borderRadius: "8px", border: "1px solid var(--nk-teal-border-light)" }}>
                <div style={{ fontSize: "1.4rem", color: "var(--nk-crimson)", marginBottom: "0.5rem", fontFamily: "var(--serif)" }}>03. Engineered Durability</div>
                <p style={{ fontSize: "0.9rem", color: "var(--nk-text-muted)", lineHeight: "1.6" }}>Built with natural red soil bricks and weather-protect exterior paint for lasting beauty and thermal comfort.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--alt" id="features">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label" style={{ color: "var(--sp-amber)" }}>{"COMMUNITY & HEALTH"}</span>
              <h2 className="brochure-title">
                {' '}{"Special Features &"}{' '}
                <em>Lifestyle Amenities</em>
              </h2>
              <p className="brochure-description">{' '}“The sun rises, and you can see from your window this is the heart and soul of your home in our project. Salute the sun with an invigorating class at our yoga space on terrace.”{' '}</p>
            </div>
            <div className="special-features-grid">
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/green-gym.webp" alt="Outdoor Green Gym at Shree Samruddhi Park" className="special-feature-img" loading="lazy" width={613} height={470} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Green Gym</h3>
                  <p>Outdoor fitness equipment set amidst natural breezes for refreshing morning workouts.</p>
                </div>
              </div>
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/sitting-space.webp" alt="Senior citizen sitting space" className="special-feature-img" loading="lazy" width={615} height={471} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Sitting Space</h3>
                  <p>Tranquil shaded benches designed for senior citizens and peaceful community conversations.</p>
                </div>
              </div>
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/basketball-ring.webp" alt="Basketball ring recreation area" className="special-feature-img" loading="lazy" width={614} height={473} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Basketball Ring</h3>
                  <p>Dedicated sports installation offering recreational play and active outdoor recreation.</p>
                </div>
              </div>
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/gazebo.webp" alt="Sheltered rooftop gazebo pavilion" className="special-feature-img" loading="lazy" width={613} height={438} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Gazebo Pavilion</h3>
                  <p>Sheltered architectural pavilion providing shaded leisure and small family gatherings.</p>
                </div>
              </div>
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/green-lawn.webp" alt="Landscaped green lawn" className="special-feature-img" loading="lazy" width={617} height={471} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Green Lawn</h3>
                  <p>Lush green carpet grass spaces creating a serene, natural environment around the estate.</p>
                </div>
              </div>
              <div className="special-feature-card">
                <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/flower-bed.webp" alt="Ornamental flower beds and flora" className="special-feature-img" loading="lazy" width={614} height={471} />
                <div className="special-feature-info">
                  <h3 className="special-feature-title">Flower Bed</h3>
                  <p>Artfully curated seasonal flowering shrubs and perennial botanical borders.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="floorplans">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">ARCHITECTURAL BLUEPRINTS</span>
              <h2 className="brochure-title">
                {' '}Meticulously Planned{' '}
                <em>Floor Layouts</em>
              </h2>
              <p className="brochure-description">{' '}Inspect the high-resolution architectural layouts. Click on any plan to view it in the full-screen interactive lightbox.{' '}</p>
            </div>
            <div className="plan-tabs-bar">
              <button type="button" className="plan-tab-btn active" data-plan="typical">
                <span>Typical Floor Plan (1st to 7th Floor)</span>
              </button>
              <button type="button" className="plan-tab-btn" data-plan="ground">
                <span>{"Ground Floor Plan (Parking & Lobbies)"}</span>
              </button>
            </div>
            <div className="plan-panel active" id="plan-typical">
              <div className="plan-card">
                <div className="plan-card__media">
                  <img src="/projects/samruddhi-park/assets/images/typical-floorplan.webp" alt="Typical Floor Plan (1st to 7th Floor) Shree Samruddhi Park" className="plan-blueprint-img" width={1875} height={1875} loading="lazy" decoding="async" />
                  <button type="button" className="plan-zoom-trigger" data-zoom-img="/projects/samruddhi-park/assets/images/typical-floorplan.webp" data-zoom-caption={"Typical Floor Plan (1st to 7th Floor) — Wing A & Wing B Units, Shree Samruddhi Park"} aria-label="Inspect Typical Floor Plan full-screen">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Inspect Full-Screen Blueprint</span>
                  </button>
                </div>
                <div className="plan-card__specs">
                  <div className="plan-badge">RESIDENTIAL LEVELS 1 TO 7</div>
                  <h3 className="plan-title">{"Wing A & Wing B Residence Layouts"}</h3>
                  <p className="plan-desc">{' '}Symmetric dual-tower layout housing 2 BHK and 3 BHK homes per floor. Features independent central lifts, double staircases, separate utility verandas, attached sit-outs, and optimum room zoning.{' '}</p>
                  <div className="plan-quick-list">
                    <div className="quick-item">
                      <span className="quick-title">Wing A Units:</span>
                      {' '}
                      <span className="quick-val">A-101 to A-701, A-102 to A-702, A-103 to A-703, A-104 to A-704</span>
                    </div>
                    <div className="quick-item">
                      <span className="quick-title">Wing B Units:</span>
                      {' '}
                      <span className="quick-val">B-101 to B-701, B-102 to B-702, B-103 to B-703, B-104 to B-704</span>
                    </div>
                    <div className="quick-item">
                      <span className="quick-title">Road Frontage:</span>
                      {' '}
                      <span className="quick-val">{"12.00 Meter Wide Road & 9.00 Meter Wide Road"}</span>
                    </div>
                  </div>
                  <div className="plan-actions">
                    <button type="button" className="brochure-cta-primary" data-open-enquiry="" data-enquiry-type="enquiry" data-project-name="ShreeSamruddhi Park">
                      <span>Enquire on Available Units</span>
                      {' '}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="plan-ground">
              <div className="plan-card">
                <div className="plan-card__media">
                  <img src="/projects/samruddhi-park/assets/images/ground-floorplan.webp" alt="Ground Floor Plan Shree Samruddhi Park" className="plan-blueprint-img" width={1875} height={1875} loading="lazy" decoding="async" />
                  <button type="button" className="plan-zoom-trigger" data-zoom-img="/projects/samruddhi-park/assets/images/ground-floorplan.webp" data-zoom-caption={"Ground Floor Plan — Parking Layout & Double Lobbies, Shree Samruddhi Park"} aria-label="Inspect Ground Floor Plan full-screen">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Inspect Full-Screen Blueprint</span>
                  </button>
                </div>
                <div className="plan-card__specs">
                  <div className="plan-badge">{"GROUND LEVEL & PARKING"}</div>
                  <h3 className="plan-title">{"Lobby Circulation & Parking Layout"}</h3>
                  <p className="plan-desc">{' '}Organized vehicle access with dual entrance roads (12.00 M and 9.00 M wide). Features dedicated four-wheeler and two-wheeler parking bays for each residence, security cabin, and two grand entrance lobbies.{' '}</p>
                  <div className="plan-quick-list">
                    <div className="quick-item">
                      <span className="quick-title">Wing A Grand Lobby:</span>
                      {' '}
                      <span className="quick-val">17’7” × 10’6”</span>
                    </div>
                    <div className="quick-item">
                      <span className="quick-title">Wing B Grand Lobby:</span>
                      {' '}
                      <span className="quick-val">19’4” × 12’4”</span>
                    </div>
                    <div className="quick-item">
                      <span className="quick-title">{"Watchman Room & Restroom:"}</span>
                      {' '}
                      <span className="quick-val">12’0” × 8’0” with attached toilet</span>
                    </div>
                    <div className="quick-item">
                      <span className="quick-title">Adjacent Open Space:</span>
                      {' '}
                      <span className="quick-val">Landscaped green buffer at rear</span>
                    </div>
                  </div>
                  <div className="plan-actions">
                    <button type="button" className="brochure-cta-primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="ShreeSamruddhi Park">
                      <span>Schedule Site Inspection</span>
                      {' '}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="terrace">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label" style={{ color: "#FFA3A8" }}>ROOFTOP RECREATION DECK</span>
              <h2 className="brochure-title">
                {' '}{"Terrace Living &"}{' '}
                <em>Skyline Retreat</em>
              </h2>
              <p className="brochure-description" style={{ color: "rgba(255, 255, 255, 0.78)" }}>{' '}Experience elevated living on the expansive rooftop terrace featuring pergolas, open-air yoga space, green gym stations, and seating pavilions.{' '}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2rem" }}>
              <div style={{ background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
                <div style={{ position: "relative" }}>
                  <img src="/projects/samruddhi-park/assets/images/terrace-floorplan.webp" alt="Terrace Floor Plan Shree Samruddhi Park" style={{ width: "100%", height: "320px", objectFit: "cover", display: "block" }} width={1875} height={1875} loading="lazy" decoding="async" />
                  <button type="button" className="plan-zoom-trigger" data-zoom-img="/projects/samruddhi-park/assets/images/terrace-floorplan.webp" data-zoom-caption={"Terrace Floor Plan — Rooftop Green Gym, Gazebos, & Yoga Space, Shree Samruddhi Park"} aria-label="Inspect Terrace Floor Plan">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Inspect Terrace Layout</span>
                  </button>
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: "#fff", marginBottom: "0.5rem" }}>Terrace Floor Plan</h4>
                  <p style={{ fontSize: "0.88rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.6" }}>Zoned recreation layout featuring dual pergolas, open yoga space, curved seating decks, flower bed enclosures, and party washbasin arrangements.</p>
                </div>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
                <div style={{ position: "relative" }}>
                  <img src="/projects/samruddhi-park/assets/images/aerial-terrace.webp" alt="3D Aerial View of Terrace Amenities" style={{ width: "100%", height: "320px", objectFit: "cover", display: "block" }} width={1875} height={1875} loading="lazy" decoding="async" />
                  <button type="button" className="plan-zoom-trigger" data-zoom-img="/projects/samruddhi-park/assets/images/aerial-terrace.webp" data-zoom-caption={"Aerial 3D Perspective — Rooftop Amenities & Green Surroundings, Shree Samruddhi Park"} aria-label="Inspect 3D Aerial View">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>View Aerial 3D Render</span>
                  </button>
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: "#fff", marginBottom: "0.5rem" }}>{"3D Terrace View & Canopy Walk"}</h4>
                  <p style={{ fontSize: "0.88rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.6" }}>Panoramic aerial view illustrating the outdoor fitness zone, shaded pavilions, timber decking, and sweeping views over Karmyogi Nagar.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="brochure-container">
            <div className="brochure-section__header">
              <span className="brochure-label">QUALITY STANDARDS</span>
              <h2 className="brochure-title">
                {' '}Comprehensive{' '}
                <em>{"Specifications & Features"}</em>
              </h2>
              <p className="brochure-description">{' '}Every specification is crafted using tested materials, branded fittings, and sustainable green energy provisions.{' '}</p>
            </div>
            <div className="specs-categories-grid">
              <div className="spec-category-card">
                <div className="spec-card__header">
                  <div className="spec-card__icon-wrap" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 21h18" />
                      <path d="M5 21V7l8-4v18" />
                      <path d="M19 21V11l-6-4" />
                    </svg>
                  </div>
                  <h3 className="spec-card__title">{"Structure, Doors & Windows"}</h3>
                </div>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Masonry & Brickwork:"}</strong>
                      {' '}Natural red soil brick or Eco light blocks ensuring durability and thermal insulation.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Doors & Shutters:"}</strong>
                      {' '}All bedroom and main door shutters laminated on both sides with high-quality brass/SS hardware.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Security Gate:</strong>
                      {' '}Heavy-gauge, aesthetic M.S. safety gate installed for main entrance door of each flat.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Windows & Frames:"}</strong>
                      {' '}3-track anodized sliding windows with mosquito nets. All toilets and windows finished with granite framing.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card">
                <div className="spec-card__header">
                  <div className="spec-card__icon-wrap" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="12" y1="3" x2="12" y2="21" />
                    </svg>
                  </div>
                  <h3 className="spec-card__title">{"Flooring, Kitchen & Baths"}</h3>
                </div>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Flooring:</strong>
                      {' '}Premium 800 mm × 800 mm double-charged vitrified flooring of reputed brand across all living spaces.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Kitchen Platform:</strong>
                      {' '}L-shape or parallel granite kitchen platform with full-height designer glazed tiles dado.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Kitchen Accessories:</strong>
                      {' '}Modular stainless steel (SS) kitchen trolley set fitted.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Bathrooms & Toilets:"}</strong>
                      {' '}Full-height glazed dado tiles with anti-skid floor ceramic. Geyser system provision in every toilet.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card">
                <div className="spec-card__header">
                  <div className="spec-card__icon-wrap" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <h3 className="spec-card__title">{"Plumbing, Finishes & Home Fittings"}</h3>
                </div>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Plumbing & Sanitary:"}</strong>
                      {' '}ISI-mark PVC plumbing conduits with branded Jaquar bathroom fittings and accessories.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Painting:</strong>
                      {' '}Internal walls treated with tractor emulsion; exterior finished with Asian Paints Apex weather protect.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Living Room Decor:</strong>
                      {' '}Designer false ceiling provision in drawing hall with ambient LED cove arrangement.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Smart Additions:</strong>
                      {' '}Entire home equipped with tube light set, ceiling fans, Aquaguard water purifier, and shoe rack.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="spec-category-card">
                <div className="spec-card__header">
                  <div className="spec-card__icon-wrap" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <h3 className="spec-card__title">{"Electrical, Green Energy & Security"}</h3>
                </div>
                <ul className="spec-list">
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Solar Net Metering:</strong>
                      {' '}Rooftop solar system with net metering for common lighting — zero common electric charges.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Electrical Wiring:</strong>
                      {' '}Concealed copper wiring with inverter backup wiring for the entire home, plus A/C conduits.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>Elevator:</strong>
                      {' '}Automatic 6-person passenger lift with generator/genset power backup.
                    </span>
                  </li>
                  <li className="spec-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {' '}
                    <span>
                      <strong>{"Security & Parking:"}</strong>
                      {' '}Dedicated parking bay per home, CCTV surveillance system, watchman room with toilet, and security entrance lobby.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="specs-highlights-grid">
              <div className="spec-highlight-card">
                <div className="spec-highlight-media">
                  <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/tata-sky.webp" alt="Common TATA Sky" className="spec-highlight-img" loading="lazy" width={452} height={324} />
                </div>
                <div className="spec-highlight-label">Common TATA Sky</div>
              </div>
              <div className="spec-highlight-card">
                <div className="spec-highlight-media">
                  <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/parking.webp" alt="Dedicated Parking for each flat" className="spec-highlight-img" loading="lazy" width={452} height={324} />
                </div>
                <div className="spec-highlight-label">Dedicated Parking</div>
              </div>
              <div className="spec-highlight-card">
                <div className="spec-highlight-media">
                  <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/cctv.webp" alt={"CCTV Surveillance in Parking & Common Area"} className="spec-highlight-img" loading="lazy" width={452} height={324} />
                </div>
                <div className="spec-highlight-label">CCTV Surveillance</div>
              </div>
              <div className="spec-highlight-card">
                <div className="spec-highlight-media">
                  <img decoding="async" src="/projects/samruddhi-park/assets/images/amenities/solar-meter.webp" alt="Solar Net Metering System" className="spec-highlight-img" loading="lazy" width={452} height={324} />
                </div>
                <div className="spec-highlight-label">Solar Net-Meter</div>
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
              <p className="brochure-description">{' '}Situated at Karmyogi Nagar, near Ranbhumi Box Cricket and beside Blue Bell Building, offering seamless access to Trimbak Road, 100 ft Ring Road, and Mumbai-Agra Highway.{' '}</p>
            </div>
            <div className="location-layout-grid">
              <div className="location-map-panel">
                <img src="/projects/samruddhi-park/assets/images/locations-map.webp" alt="Shree Samruddhi Park Location Plan Map" className="location-layout-img" width={1875} height={1875} loading="lazy" decoding="async" />
                <button type="button" className="plan-zoom-trigger location-map-trigger" data-zoom-img="/projects/samruddhi-park/assets/images/locations-map.webp" data-zoom-caption="Locations Plan — Shree Samruddhi Park, Karmyogi Nagar, Nashik" aria-label="Inspect Location Plan Map">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Inspect Full Location Map</span>
                </button>
              </div>
              <div className="location-details-panel">
                <h3 className="location-details-title">{"Nearby Landmarks & Distances"}</h3>
                <p className="location-details-intro">{' '}Centrally connected to commercial centers, leading schools, and transportation hubs across Nashik:{' '}</p>
                <div className="location-landmarks-list">
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>City Center Mall</strong>
                    </div>
                    <span className="location-landmark-time">5 mins</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>New Era English School</strong>
                    </div>
                    <span className="location-landmark-time">3 mins</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>Mumbai-Agra Highway</strong>
                    </div>
                    <span className="location-landmark-time">4 mins</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>{"Mumbai Naka & Sandeep Hotel"}</strong>
                    </div>
                    <span className="location-landmark-time">6 mins</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>Leading Multi-Speciality Hospitals</strong>
                    </div>
                    <span className="location-landmark-time">5 mins</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>{"Jogging Track & Sports Grounds"}</strong>
                    </div>
                    <span className="location-landmark-time">Walking distance</span>
                  </div>
                  <div className="location-landmark-row">
                    <div className="location-landmark-name">
                      <span className="location-landmark-dot" aria-hidden="true"></span>
                      {' '}
                      <strong>{"Hotels, Cafes & Retail Outlets"}</strong>
                    </div>
                    <span className="location-landmark-time">Vicinity</span>
                  </div>
                </div>
                <div className="location-address-box">
                  <div className="location-address-label">Site Address:</div>
                  <p className="location-address-text">
                    {' '}Near Ranbhumi Box Cricket, Beside Blue Bell Building,
                    <br />
                    {' '}Karmyogi Nagar, Nashik, Maharashtra.{' '}
                  </p>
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
              <p className="brochure-description">{' '}Complete MahaRERA approval details, professional engineering team, legal consultants, and registered developer contacts.{' '}</p>
            </div>
            <div className="samruddhi-credentials__grid">
              <div className="rera-crisil-card">
                <div>
                  <span className="brochure-label" style={{ color: "#FFA3A8" }}>MAHARERA VERIFICATION</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "2rem", color: "var(--nk-white)", fontWeight: "400", marginTop: "0.3rem" }}>{' '}{"Fully Approved & Registered"}{' '}</h3>
                  <p style={{ fontFamily: "var(--sans)", fontSize: "0.88rem", color: "rgba(255, 255, 255, 0.78)", lineHeight: "1.6", marginTop: "0.6rem" }}>{' '}The project Shree Samruddhi Park is registered under MahaRERA as per the Real Estate (Regulation and Development) Act. Detailed plans and approvals are publicly verifiable on the official portal.{' '}</p>
                </div>
                <div className="rera-id-badge">
                  <div>
                    <span className="rera-id-label">MahaRERA Registration No.</span>
                    {' '}
                    <span className="rera-id-num">P51600025875</span>
                  </div>
                  <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="rera-verify-btn" title="Verify MahaRERA certificate online">
                    <span>Verify Online ↗</span>
                  </a>
                </div>
                <div className="crisil-tag">
                  <span style={{ fontSize: "1.1rem", color: "var(--nk-soft)" }}>☆</span>
                  {' '}
                  <span>{"CRISIL RATED REAL ESTATE COMPANY • CREDAI & BAI MEMBER"}</span>
                </div>
                <div className="rera-disclaimer">{' '}Note: Whilst every care has been taken in the preparation of this brochure, the promoters reserve every right to make additions, alterations, amendments that may be necessitated from time to time.{' '}</div>
              </div>
              <div className="consultants-card">
                <div className="consultants-header">
                  <span className="brochure-label" style={{ color: "var(--nk-crimson)" }}>CONSULTING COUNCIL</span>
                  <h3 className="consultants-title">{"Project Consultants & Office"}</h3>
                </div>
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
                <div className="office-info-box">
                  <div className="office-info-title">{"Kale B. M. Builders & Land Developers"}</div>
                  <p className="office-info-address">
                    {' '}101/102, ‘Shreenath Enclave’, Shreehari Kute Marg,
                    <br />
                    {' '}Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.
                    <br />
                    <strong>Tel:</strong>
                    {' '}0253-2310351 |{' '}
                    <strong>Mob:</strong>
                    {' '}94221 44151, 94225 14151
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
            <h3 className="enquiry-modal__title" id="modalHeading">Enquire About Shree Samruddhi Park</h3>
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
                  <option defaultValue="ShreeSamruddhi Park" defaultSelected>{"Shree Samruddhi Park (2 & 3 BHK)"}</option>
                  <option defaultValue="ShreeNeelkanth">{"ShreeNeelkanth (2 & 3 BHK)"}</option>
                  <option defaultValue="ShreeVishwa">ShreeVishwa (Delivered)</option>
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
              <p>Your enquiry for Shree Samruddhi Park has been successfully recorded. Our property consultant will contact you promptly.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function SamruddhiPark() {
  const ready = usePageSetup({
    title: "Shree Samruddhi Park — 2 & 3 BHK Premium Homes | Official Digital Brochure",
    description: "Official interactive digital brochure for Shree Samruddhi Park by Shreeyog Builders. 2 & 3 BHK premium residences at Karmyogi Nagar, Nashik. MahaRERA P51600025875.",
    bodyClass: "brochure-page",
    stylesheets: [FONTS, css],
  });
  return ready ? <SamruddhiParkContent /> : null;
}

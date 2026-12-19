import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-samarth.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-samarth.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeSamarthContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside className="brochure-sidebar" id="brochureSidebar">
        <div className="sidebar-branding">
          <div className="sidebar-logo-wrap">
            <img decoding="async" loading="lazy" src="/projects/shree-samarth/assets/logo-light.webp" alt="Shree Samarth Logo" className="sidebar-logo-img" width={876} height={458} />
          </div>
          <div className="sidebar-location-sub">Indira Nagar Annex, Nashik</div>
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
          <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="sidebar-action-btn sidebar-action-btn--outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span>Download PDF</span>
          </a>
          <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Samarth">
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
          <div className="mobile-header-brand">Shree Samarth</div>
          <ProjectTopLinks />
          <div className="mobile-header-actions">
            <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="mobile-header-btn" title="Download official PDF brochure">PDF</a>
            <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="general" data-project-name="Shree Samarth">Enquire</button>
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
            <span className="header-project-title">{"Shree Samarth — 2 & 3 BHK Luxurious Flats"}</span>
          </div>
          <div className="header-meta-right">
            <span className="header-rera-badge">RERA Reg. P51600000748</span>
            {' '}
            <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>PDF Brochure</span>
            </a>
            <button type="button" className="header-btn header-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Samarth">
              <span>Book Visit</span>
            </button>
          </div>
        </header>
        <section className="brochure-section section-hero" id="overview">
          <div className="section-container">
            <div className="hero-grid">
              <div className="hero-visual-card" data-zoom-img="/projects/shree-samarth/assets/images/elevation.webp" data-zoom-alt="Shree Samarth Architectural Elevation Perspective">
                <img src="/projects/shree-samarth/assets/images/elevation.webp" alt="Shree Samarth 3D Elevation Perspective" className="hero-visual-img" width={1024} height={462} fetchPriority="high" />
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
                <span className="section-eyebrow">Make your life divine !</span>
                <h1 className="hero-title">
                  Shree{' '}
                  <strong>Samarth</strong>
                </h1>
                <p className="hero-tagline">{"2 & 3 BHK Luxurious Flats at Indira Nagar Annex, Near LIC Colony, Nashik"}</p>
                <p className="hero-narrative">{' '}{"Tucked away from the madding crowd, Shree Samarth is created for people who want a home unlike any other and a lifestyle to match their attitude. Developed by Shreeyog Builders & Developers with dual residential wings (A & B), dedicated stilt parking, branded dual elevators, landscaped green lawn, children's play area, and unmatched connectivity to Charwak Chowk and Mumbai-Agra Highway."}{' '}</p>
                <div className="hero-specs-row">
                  <div className="hero-spec-item">
                    <span className="spec-label">Typology</span>
                    {' '}
                    <strong className="spec-value">{"2 & 3 BHK Flats"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Location</span>
                    {' '}
                    <strong className="spec-value">Indira Nagar Annex</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">{"Wings & Floors"}</span>
                    {' '}
                    <strong className="spec-value">{"Wings A & B (G+4)"}</strong>
                  </div>
                  <div className="hero-spec-item">
                    <span className="spec-label">Status</span>
                    {' '}
                    <strong className="spec-value">RERA Delivered</strong>
                  </div>
                </div>
                <div className="hero-cta-group">
                  <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Digital Brochure (PDF)</span>
                  </a>
                  <button type="button" className="header-btn header-btn--outline" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Samarth" style={{ padding: "0.8rem 1.6rem", fontSize: "0.85rem" }}>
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
              <p className="section-lead">{' '}{"“The SHREEYOG BUILDERS & DEVELOPERS have built a solid reputation with rock solid experience of 27 years in building Luxurious Residential Projects at Mumbai Naka, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar & Rajiv Nagar in Nashik.”"}{' '}</p>
            </div>
            <div className="legacy-grid">
              <div className="legacy-content">
                <h3 className="legacy-headline">Make Your Life Divine...</h3>
                <p className="legacy-text">{' '}{"SHREEYOG Builders & Developers constant in meticulous planning, superior design, amenities, excellence in quality and timely completion have made them synonymous with quality construction and rock-solid reliability across Nashik."}{' '}</p>
                <p className="legacy-text">{' '}Tucked away from the madding crowd, 'SHREE SAMARTH' is created for people who want a home unlike any other and lifestyle to match their attitude. Modern conveniences are a plenty. With so much to offer this is indeed the address you have always desired.{' '}</p>
                <p className="legacy-text">{' '}A flourishing community is one where residents come together to socialise, relax, and enjoy each other's company. 'SHREE SAMARTH' has been designed as a special destination where these connections are encouraged and cultivated. Family and friends are the pillars on which life at 'SHREE SAMARTH' rests.{' '}</p>
                <div className="legacy-pillars">
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">27+</div>
                    <div className="pillar-label">{"Years of Developer Heritage & Excellence"}</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">2 Wings</div>
                    <div className="pillar-label">{"Wing A & Wing B with Dedicated Lifts"}</div>
                  </div>
                  <div className="legacy-pillar-item">
                    <div className="pillar-num">CRISIL</div>
                    <div className="pillar-label">{"Rated Developer & CREDAI Member"}</div>
                  </div>
                </div>
              </div>
              <div className="legacy-quote-card">
                <div className="quote-mark">“</div>
                <p className="quote-body">{' '}Make your life divine... A flourishing community where residents come together to socialise, relax, and cultivate lasting connections in a gracious, secure environment.{' '}</p>
                <div className="quote-author">
                  <strong>{"Shreeyog Builders & Land Developers"}</strong>
                  {' '}
                  <span>KALE B. M. • RERA Reg. P51600000748</span>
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
                {"Contemporary Facade &"}{' '}
                <strong>Engineered Precision</strong>
              </h2>
              <p className="section-lead">{' '}{"Ground covered stilt parking topped with 4 residential storeys across two balanced wings (A & B), showcasing warm beige and terracotta architectural accents, landscaped garden amenities, and seismic-engineered RCC durability."}{' '}</p>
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
                  <div className="arch-stat-val">G+4</div>
                </div>
                <h3 className="arch-stat-title">Two Distinct Wings</h3>
                <p className="arch-stat-desc">Wing A and Wing B with independent 10'0" x 10'0" entrance lobbies, separate lift cores, and open central staircases.</p>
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
                <p className="arch-stat-desc">Vastu-optimized layouts with grand living-dining halls, master suites, attached utility dry balconies, and sit-out terraces.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">6.00 M</div>
                </div>
                <h3 className="arch-stat-title">Dual Road Frontage</h3>
                <p className="arch-stat-desc">Surrounded by 6.00-meter wide concrete internal roads for effortless two-way vehicular transit and secure compound gates.</p>
              </div>
              <div className="arch-stat-card">
                <div className="arch-stat-top">
                  <div className="arch-stat-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="arch-stat-val">Green Zone</div>
                </div>
                <h3 className="arch-stat-title">Ground Amenities</h3>
                <p className="arch-stat-desc">Dedicated children's play area, landscaped lawn with mound, outdoor performance stage, green gym, and senior citizen seating.</p>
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
                <strong>{"Stilt Parking & Lifestyle Plan"}</strong>
              </h2>
              <p className="section-lead">{' '}Demarcated covered car parking spaces for Wing A (A-1 to A-13) and Wing B (B-1 to B-13), open visitor bays, dual 6.00 M approach roads, and integrated children's play lawn.{' '}</p>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Ground Stilt Level</div>
                <h3 className="plan-card-title">{"Parking & Lifestyle Layout"}</h3>
                <p className="plan-card-sub">Numbered bays (A-1 to A-13, B-1 to B-13) • Children's Play Area • Green Gym • Dual 6.00 M Wide Roads</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-samarth/assets/images/stilt-parking-plan.webp" data-zoom-alt="Shree Samarth Stilt Parking Floor Plan">
                <img src="/projects/shree-samarth/assets/images/stilt-parking-plan.webp" alt="Shree Samarth Stilt Parking Floor Plan" className="plan-showcase-img" width={2880} height={937} loading="lazy" decoding="async" />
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
                  <strong className="detail-value">Demarcated Bay per Flat</strong>
                  {' '}
                  <span className="detail-note">{"Numbered bays (A-1..A-13 & B-1..B-13) plus open parking"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Approach Roads</span>
                  {' '}
                  <strong className="detail-value">Dual 6.00 M. Wide Roads</strong>
                  {' '}
                  <span className="detail-note">{"Wide corner frontage ensuring smooth vehicular ingress & egress"}</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Vertical Transit</span>
                  {' '}
                  <strong className="detail-value">Dual 2.50 x 1.70 M Lifts</strong>
                  {' '}
                  <span className="detail-note">Dedicated elevator core and entrance lobby for each wing</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Recreation Zone</span>
                  {' '}
                  <strong className="detail-value">{"Children's Play & Lawn"}</strong>
                  {' '}
                  <span className="detail-note">Mound, outdoor stage, green gym, and senior sitting area</span>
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
              <p className="section-lead">{' '}{"Spacious 2 & 3 BHK configurations across First to Third residential floors, plus magnificent fourth-floor penthouse residences with expansive open sky terraces."}{' '}</p>
            </div>
            <div className="plan-showcase-card" style={{ marginBottom: "2.5rem" }}>
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">First to Third Floor</div>
                <h3 className="plan-card-title">{"Typical Floor Plan (Wing A & Wing B)"}</h3>
                <p className="plan-card-sub">{"Flats 1 to 12 across both wings • Expansive Living & Dining • Private Balconies • Master Suites"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-samarth/assets/images/typical-floor-plan.webp" data-zoom-alt="Shree Samarth Typical Floor Plan">
                <img src="/projects/shree-samarth/assets/images/typical-floor-plan.webp" alt="Shree Samarth Typical Floor Plan" className="plan-showcase-img" width={2880} height={918} loading="lazy" decoding="async" />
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
                  <strong className="detail-value">14'0" x 15'0" • 14'6" x 15'6"</strong>
                  {' '}
                  <span className="detail-note">Grand entertainment spaces opening to 10'0" x 5'0" sit-out balconies</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">{"Master & Guest Bedrooms"}</span>
                  {' '}
                  <strong className="detail-value">12'0" x 10'2" • 11'0" x 10'2"</strong>
                  {' '}
                  <span className="detail-note">Cross-ventilated private bedrooms with attached bathroom suites</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">{"Kitchen & Utility"}</span>
                  {' '}
                  <strong className="detail-value">8'6" x 11'2" • 8'3" x 11'0"</strong>
                  {' '}
                  <span className="detail-note">G20 granite platform with separate attached dry utility balcony</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Sit-Out Balconies</span>
                  {' '}
                  <strong className="detail-value">10'0" x 5'0" • 7'0" x 6'0"</strong>
                  {' '}
                  <span className="detail-note">Covered sit-out terraces offering tranquil green views</span>
                </div>
              </div>
            </div>
            <div className="plan-showcase-card">
              <div className="plan-showcase-header">
                <div className="plan-badge-tag">Fourth Floor Level</div>
                <h3 className="plan-card-title">Fourth Floor Terrace Residence Plan</h3>
                <p className="plan-card-sub">{"Exclusive Flats A-13 & B-13 with expansive private open terraces, private gardens, and sit-outs"}</p>
              </div>
              <div className="plan-media-wrap" data-zoom-img="/projects/shree-samarth/assets/images/fourth-floor-plan.webp" data-zoom-alt="Shree Samarth Fourth Floor Plan">
                <img src="/projects/shree-samarth/assets/images/fourth-floor-plan.webp" alt="Shree Samarth Fourth Floor Plan" className="plan-showcase-img" width={2880} height={918} loading="lazy" decoding="async" />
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
                  <span className="detail-label">{"Flats A-13 & B-13"}</span>
                  {' '}
                  <strong className="detail-value">Penthouse Living</strong>
                  {' '}
                  <span className="detail-note">Private entrance lobbies (5'0" x 5'6") leading into spacious living rooms</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Expansive Terraces</span>
                  {' '}
                  <strong className="detail-value">Open-Sky Terraces</strong>
                  {' '}
                  <span className="detail-note">Spacious open terraces for private terrace gardening and star-gazing</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">{"Living & Kitchen"}</span>
                  {' '}
                  <strong className="detail-value">13'8" x 15'0" • 8'3" x 10'8"</strong>
                  {' '}
                  <span className="detail-note">Vastu-aligned living with sit-out and attached utility balcony</span>
                </div>
                <div className="plan-detail-card">
                  <span className="detail-label">Elevator Core</span>
                  {' '}
                  <strong className="detail-value">Direct Lift Access</strong>
                  {' '}
                  <span className="detail-note">Direct lift and staircase circulation directly to top terrace level</span>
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
                Thoughtfully Planned{' '}
                <strong>Project Amenities</strong>
              </h2>
              <p className="section-lead">{' '}Every lifestyle and essential amenity has been carefully integrated into Shree Samarth to provide a blissful, self-contained family sanctuary.{' '}</p>
            </div>
            <div className="amenities-grid">
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Children’s Play Area</h3>
                  <p className="amenity-desc">Dedicated, safe play zone equipped with children's play equipment, swings, and sandbox for healthy recreation.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">{"Landscaped Lawn & Mound"}</h3>
                  <p className="amenity-desc">Lush green manicured lawn with decorative mound and tree planters creating a tranquil natural oasis.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">{"Outdoor Stage & Seating"}</h3>
                  <p className="amenity-desc">Elevated circular stage for community festivals and events, surrounded by cozy senior citizen seating benches.</p>
                </div>
              </div>
              <div className="amenity-card">
                <div className="amenity-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <div className="amenity-content">
                  <h3 className="amenity-title">Open Green Gym</h3>
                  <p className="amenity-desc">Outdoor fitness exercise station enabling residents to enjoy workouts amidst fresh air and landscaped greenery.</p>
                </div>
              </div>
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
                  <p className="amenity-desc">Separate covered car parking space allocated for each flat plus open visitor parking bays.</p>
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
                  <h3 className="amenity-title">Dual Passenger Lifts</h3>
                  <p className="amenity-desc">Spacious 2.50m x 1.70m passenger elevators serving Wing A and Wing B from stilt to top floor.</p>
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
                  <p className="amenity-desc">Continuous 24 hours water supply supported by municipal water connection and on-site borewell storage.</p>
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
                  <p className="amenity-desc">{"Granite kitchen platform (G20) & stainless steel sink with full-height glazed tile dado."}</p>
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
                  <p className="amenity-desc">Powder-coated sliding aluminium windows with mosquito net, M.S. safety grills, and marble frame seals.</p>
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
                  <p className="amenity-desc">Concealed copper electrification throughout the flat with telephone and cable TV points in living room.</p>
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
                    {' '}Earth quake Resistance R.C.C. Frame Structure engineered to withstand seismic forces.
                  </li>
                  <li>
                    <strong>Brick Work:</strong>
                    {' '}External wall 6" thick and Internal wall 4.5" thick quality brick masonry.
                  </li>
                  <li>
                    <strong>Plaster:</strong>
                    {' '}Double coat external plaster with semi-acrylic paint and Neeru finish internal plaster.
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
                    {' '}Good quality 2' x 2' Vitrified flooring for entire flat.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Kitchen & Windows"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Kitchen Platform:</strong>
                    {' '}{"Granite kitchen platform (G20) & stainless steel sink with full glazed tile dado."}
                  </li>
                  <li>
                    <strong>Windows:</strong>
                    {' '}3-track powder coated aluminium sliding windows with mosquito net, M.S. grill with all side marble seal.
                  </li>
                </ul>
              </div>
              <div className="specs-card">
                <h3 className="specs-card-title">{"Doors, Plumbing & Electrical"}</h3>
                <ul className="specs-card-list">
                  <li>
                    <strong>Main Door:</strong>
                    {' '}Laminated main door with brass fittings and Night latch.
                  </li>
                  <li>
                    <strong>Internal Doors:</strong>
                    {' '}Water proof flush doors with both side laminate; marble frames for toilets.
                  </li>
                  <li>
                    <strong>{"Bath & Toilet:"}</strong>
                    {' '}{"Full Height Glazed tiles in Bath & Toilet, concealed plumbing with good quality C.P. fittings & wall mixer."}
                  </li>
                  <li>
                    <strong>Electrification:</strong>
                    {' '}{"Concealed electrification for entire flat with Telephone & Cable TV connections in living room."}
                  </li>
                  <li>
                    <strong>{"Water & Parking:"}</strong>
                    {' '}{"24 hours water supply of Municipal & Borewell water; separate parking space for each flat."}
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
                Prime Indira Nagar Annex{' '}
                <strong>Location Map</strong>
              </h2>
              <p className="section-lead">{' '}Located opposite LIC Colony, behind Samrat Sweet, near Anmol Apartment, Indira Nagar Annex, Nashik — connected by 30-meter DP road and Mumbai-Agra Highway.{' '}</p>
            </div>
            <div className="location-grid">
              <div className="location-map-card" data-zoom-img="/projects/shree-samarth/assets/images/location-map.webp" data-zoom-alt="Shree Samarth Location Plan Map">
                <div className="location-map-media">
                  <img src="/projects/shree-samarth/assets/images/location-map.webp" alt="Shree Samarth Location Plan Map" className="location-map-img" width={2875} height={1722} loading="lazy" decoding="async" />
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
                      <strong>Opp. LIC Colony, Indira Nagar Annex</strong>
                      {' '}
                      <span>Behind Samrat Sweet, Near Anmol Apartment, Nashik.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">200 m</div>
                    <div className="loc-info">
                      <strong>{"30.00 M Wide DP Road & Charwak Chowk"}</strong>
                      {' '}
                      <span>{"Direct arterial connection to Mumbai-Agra Highway (NH3) & Pathardi."}</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">300 m</div>
                    <div className="loc-info">
                      <strong>{"Guru Govind Singh School & College Campus"}</strong>
                      {' '}
                      <span>Renowned educational campus within immediate walking distance.</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">500 m</div>
                    <div className="loc-info">
                      <strong>{"Cambridge High School & New Era School"}</strong>
                      {' '}
                      <span>{"Premier schools, Vishwas Bank & Corporation Bank ATM nearby."}</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">2 min</div>
                    <div className="loc-info">
                      <strong>{"Temples & Cultural Centers"}</strong>
                      {' '}
                      <span>{"Gajanan Maharaj Temple, Shani Mandir, Shree Sai Baba Temple & Church."}</span>
                    </div>
                  </li>
                  <li>
                    <div className="loc-bullet">5 min</div>
                    <div className="loc-info">
                      <strong>{"Jogging Track & City Center Mall"}</strong>
                      {' '}
                      <span>Lush jogging promenade and central shopping/entertainment hubs.</span>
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
              <p className="section-lead">{' '}Browse high-resolution scans of the original Shree Samarth printed brochure, architectural renderings, floor layouts, and location drawings.{' '}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-1.webp" data-zoom-alt={"Shree Samarth Brochure Spread 01 - Front & Back Cover"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-1.webp" alt={"Shree Samarth Official Front & Back Cover Spread"} loading="lazy" width={2400} height={855} />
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
                  <h4 className="gallery-item-title">{"Front & Back Cover"}</h4>
                  <p className="gallery-item-desc">{"Title calligraphy, \"Make your life divine !\", developer credentials & RERA Reg. P51600000748."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-2.jpg" data-zoom-alt={"Shree Samarth Brochure Spread 02 - Elevation & Philosophy"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-2.jpg" alt="Shree Samarth Architectural Elevation Spread" loading="lazy" width={2400} height={855} />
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
                  <h4 className="gallery-item-title">{"Elevation & Heritage"}</h4>
                  <p className="gallery-item-desc">Commanding 3D building perspective with 27-year developer legacy overview.</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-3.jpg" data-zoom-alt={"Shree Samarth Brochure Spread 03 - Parking & Play Area"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-3.jpg" alt="Shree Samarth Stilt Parking and Amenities Layout Spread" loading="lazy" width={2400} height={855} />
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
                  <h4 className="gallery-item-title">{"Parking & Lifestyle Layout"}</h4>
                  <p className="gallery-item-desc">{"Ground stilt parking bays for wings A & B, children's play area, lawn, and green gym."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-4.webp" data-zoom-alt="Shree Samarth Brochure Spread 04 - Typical Floor Plan">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-4.webp" alt="Shree Samarth Typical Floor Plan Spread" loading="lazy" width={2400} height={855} />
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
                  <h4 className="gallery-item-title">Typical Floor Plan (1st to 3rd)</h4>
                  <p className="gallery-item-desc">{"Complete dimensional layout of 2 & 3 BHK apartments for Wing A and Wing B."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-5.webp" data-zoom-alt="Shree Samarth Brochure Spread 05 - Fourth Floor Terrace Plan">
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-5.webp" alt="Shree Samarth Fourth Floor Terrace Plan Spread" loading="lazy" width={2400} height={855} />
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
                  <h4 className="gallery-item-title">Fourth Floor Terrace Residences</h4>
                  <p className="gallery-item-desc">{"Exclusive penthouse terrace homes A-13 & B-13 with expansive private open terraces."}</p>
                </div>
              </div>
              <div className="gallery-item" data-zoom-img="/projects/shree-samarth/assets/images/page-6.webp" data-zoom-alt={"Shree Samarth Brochure Spread 06 - Amenities & Location"}>
                <div className="gallery-item-media">
                  <img decoding="async" src="/projects/shree-samarth/assets/images/page-6.webp" alt="Shree Samarth Amenities and Location Spread" loading="lazy" width={2400} height={855} />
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
                  <span className="gallery-item-tag">Brochure Spread 06</span>
                  <h4 className="gallery-item-title">{"Amenities & Location Map"}</h4>
                  <p className="gallery-item-desc">Official material specifications, lifestyle amenities, and strategic Indira Nagar connectivity map.</p>
                </div>
              </div>
            </div>
            <div className="gallery-action-bar">
              <div className="gallery-action-info">
                <span className="gallery-action-title">Complete Original Printed Brochure</span>
                {' '}
                <span className="gallery-action-sub">Authentic document scanned from Shreeyog Builders official archives</span>
              </div>
              <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="header-btn header-btn--primary">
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
                <h3 className="team-name">Umesh Bagul</h3>
                <p className="team-phone">Ph: 0253 2579667</p>
                <p className="team-desc">Architectural planning, building elevations, and vastu-compliant residential space design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">R.C.C. Designer</div>
                <h3 className="team-name">Er. Prasanna Bhore</h3>
                <p className="team-phone">Call: 0253 313180</p>
                <p className="team-desc">Earthquake-resistant structural framework, foundation analysis, and certified stability design.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">Legal Advisor</div>
                <h3 className="team-name">Adv. Subodh M. Shah</h3>
                <p className="team-phone">Call: 0253 2312638</p>
                <p className="team-desc">Clear legal title scrutiny, documentation, compliance, and transparent customer conveyancing.</p>
              </div>
              <div className="team-card">
                <div className="team-role-eyebrow">{"Builders & Developers"}</div>
                <h3 className="team-name">KALE B. M.</h3>
                <p className="team-phone">Ph: 0253 2310351</p>
                <p className="team-desc">27+ Years of trusted residential landmark delivery across premier Nashik locations.</p>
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
                  <span style={{ fontSize: "0.75rem", color: "#666" }}>Member Developer • CRISIL Rated</span>
                </div>
                <div style={{ marginTop: "0.6rem", fontSize: "0.75rem", color: "#888" }}>
                  {' '}RERA Reg. No:{' '}
                  <strong>P51600000748</strong>
                  {' '}• maharera.mahaonline.gov.in{' '}
                </div>
              </div>
              <div className="office-details-col">
                <div className="office-detail-row">
                  <span className="office-detail-label">Registered Office</span>
                  <p className="office-detail-value">101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.</p>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">{"Telephone & Mobile"}</span>
                  <p className="office-detail-value">Ph: 0253 (O) 2310351 • Mob: 94222 49751, 94231 75732</p>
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
              <p className="section-lead">{' '}{"Inquire directly about Shree Samarth 2 & 3 BHK luxurious residences at Indira Nagar Annex, Nashik, or schedule a personalized on-site visit."}{' '}</p>
            </div>
            <div className="enquiry-card-wrapper">
              <div className="enquiry-card-sidebar enquiry-info-panel">
                <span className="enquiry-eyebrow enquiry-info-badge">Connect With Developer</span>
                <h2 className="enquiry-title enquiry-info-title">
                  Enquire About{' '}
                  <strong>Shree Samarth</strong>
                </h2>
                <p className="enquiry-subtitle enquiry-info-desc">{' '}Speak directly with our senior representative for complete documentation, floor plan walkthroughs, and site visit appointments.{' '}</p>
                <div className="enquiry-dev-profile">
                  <span className="enquiry-dev-name">{"Shreeyog Builders & Land Developers"}</span>
                  {' '}
                  <span className="enquiry-dev-lead">KALE B. M. • Association of Consulting Civil Engineers • CREDAI Nashik • CRISIL Rated</span>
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
                      <a href="mailto:shreeyog51@gmail.com?subject=Enquiry%20regarding%20Shree%20Samarth" className="enquiry-mail-link">shreeyog51@gmail.com</a>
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
                      <a href="https://maps.google.com/?q=LIC+Colony,+Indira+Nagar,+Nashik" target="_blank" rel="noopener" className="enquiry-map-link">Opp. LIC Colony, Behind Samrat Sweet, Near Anmol Apartment, Indira Nagar Annex, Nashik</a>
                      {' '}
                      <span className="enquiry-office-sub">Head Office: 101/102, 'Shreenath Enclave', Shreehari Kute Marg, Mumbai Naka, Nashik - 422 002.</span>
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
                  <span>Direct developer assistance • No brokerage • Clear title documents • RERA P51600000748</span>
                </div>
              </div>
              <div className="enquiry-card-form enquiry-form-panel">
                <div className="enquiry-tabs modal-tab-row" role="tablist">
                  <button type="button" className="enquiry-tab modal-tab-btn active" data-tab="inquiry" role="tab" aria-selected="true">Project Enquiry</button>
                  <button type="button" className="enquiry-tab modal-tab-btn" data-tab="visit" role="tab" aria-selected="false">Schedule Site Visit</button>
                </div>
                <form className="enquiry-form modal-form" id="brochureEnquiryForm">
                  <input type="hidden" name="project" defaultValue="Shree Samarth" />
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
                  <div className="form-success-note" id="formSuccessNote" style={{ display: "none" }}>{' '}Thank you! Your enquiry for Shree Samarth has been submitted. Our team will contact you shortly.{' '}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="section-container">
            <div className="footer-content">
              <div className="footer-brand-wrap">
                <img decoding="async" loading="lazy" src="/projects/shree-samarth/assets/logo-light.webp" alt="Shree Samarth Logo" className="footer-logo-img" width={876} height={458} />
                <p className="footer-brand-desc">{' '}{"Completed 2 & 3 BHK Luxurious Residences by Shreeyog Builders & Land Developers at Opp. LIC Colony, Indira Nagar Annex, Nashik. RERA Reg. P51600000748."}{' '}</p>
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
                  <a href="/projects/shree-samarth/brochure.pdf" target="_blank" rel="noopener" className="footer-pdf-btn">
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

export default function ShreeSamarth() {
  const ready = usePageSetup({
    title: "Shree Samarth — 2 & 3 BHK Luxurious Flats, Indira Nagar Annex, Nashik | Shreeyog Builders",
    description: "Explore Shree Samarth by Shreeyog Builders & Land Developers. Completed 2 & 3 BHK luxurious apartments at Indira Nagar Annex, near LIC Colony, Nashik. RERA Reg. P51600000748. View floor plans, stilt parking, amenities, specifications and digital brochure.",
    bodyClass: "brochure-page-body",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeSamarthContent /> : null;
}

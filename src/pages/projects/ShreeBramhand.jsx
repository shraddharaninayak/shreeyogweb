import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-bramhand.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-bramhand.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeBramhandContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Bramhand — Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/bramhand-brochure/assets/logo.webp" alt={"Shree Bramhand 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={991} height={479} />
          </a>
          <div className="sidebar-location">Bodhle Nagar, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Developers"}</div>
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
                <span className="sidebar-nav__text">{"Vision & Legacy"}</span>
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
                <span className="sidebar-nav__text">Unit Layouts</span>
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
                <span className="sidebar-nav__text">{"Location & Map"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">{"Compliance & Team"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-btn-return">
            <span>Home</span>
          </Link>
          <Link to="/projects" className="sidebar-btn-return" title="Return to Projects Catalog">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {' '}
            <span>← All Projects</span>
          </Link>
          <div className="sidebar-actions">
            <a href="/projects/bramhand-brochure/brochure.pdf" download="Shree-Bramhand-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {' '}
              <span>Download PDF</span>
            </a>
            <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {' '}
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>
      </aside>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <main className="brochure-main-area">
        <header className="brochure-topbar">
          <img decoding="async" loading="lazy" src="/projects/bramhand-brochure/assets/logo.webp" alt="Shree Bramhand" className="brochure-topbar__logo" width={991} height={479} />
          <ProjectTopLinks />
          <button type="button" className="brochure-topbar__toggle" id="sidebarToggle" aria-label="Open Navigation">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            {' '}
            <span>Menu</span>
          </button>
        </header>
        <section className="overview-hero brochure-section--dark" id="overview">
          <div className="overview-grid">
            <div className="overview-content">
              <div className="hero-status-pill">
                <span className="hero-status-dot"></span>
                {' '}
                <span>Ongoing Luxury Residence</span>
              </div>
              <h1 className="overview-title">Shree Bramhand</h1>
              <div className="overview-subtitle">{"2 & 3 BHK Luxurious Flats"}</div>
              <p className="overview-tagline">{' '}“A home that is a style statement, an address that is a status symbol...”{' '}</p>
              <div className="overview-stats">
                <div className="overview-stat-box">
                  <div className="overview-stat-val">{"2 & 3 BHK"}</div>
                  <div className="overview-stat-lbl">Premium Homes</div>
                </div>
                <div className="overview-stat-box">
                  <div className="overview-stat-val">Bodhle Nagar</div>
                  <div className="overview-stat-lbl">Prime Nashik Address</div>
                </div>
                <div className="overview-stat-box">
                  <div className="overview-stat-val">G + B + 7</div>
                  <div className="overview-stat-lbl">Terrace Leisure Deck</div>
                </div>
                <div className="overview-stat-box">
                  <div className="overview-stat-val">P51600030062</div>
                  <div className="overview-stat-lbl">MahaRERA Registered</div>
                </div>
              </div>
              <div className="overview-cta-group">
                <a href="/projects/bramhand-brochure/brochure.pdf" download="Shree-Bramhand-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--primary" style={{ width: "auto", padding: "0.8rem 1.6rem" }} title="Download Shree Bramhand PDF">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download Brochure (PDF)</span>
                </a>
                <button type="button" className="sidebar-action-btn sidebar-action-btn--outline" style={{ width: "auto", padding: "0.8rem 1.6rem" }} data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}
                  <span>Schedule Private Visit</span>
                </button>
              </div>
            </div>
            <div className="overview-media">
              <div className="overview-frame">
                <img src="/projects/bramhand-brochure/assets/images/elevation-full.webp" alt="Shree Bramhand 3D Architectural Elevation" width={1850} height={1850} loading="lazy" decoding="async" />
                <div className="overview-badge-floating">Architectural Elevation</div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <span className="section-tag">{"Legacy & Philosophy"}</span>
          <h2 className="section-title">Rooted in Trust, Driven by Excellence</h2>
          <p className="section-desc">{' '}Since 1992, Shreeyog Builders and Land Developers has delivered exceptional residential and commercial landmarks across Nashik.{' '}</p>
          <div className="legacy-quote-card">
            <p className="legacy-quote-text">{' '}“Look at the stars from your window, look how they shine for you.”{' '}</p>
            <div className="legacy-quote-author">{"Shreeyog Builders & Developers — 29+ Years of Landmark Excellence"}</div>
          </div>
          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-num">01</div>
              <h3 className="pillar-title">Quality Construction</h3>
              <p className="pillar-desc">Uncompromising architectural integrity using branded materials, R.C.C. framed earthquake-resistant structure, and rigorous standards.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num">02</div>
              <h3 className="pillar-title">Transparent Deal</h3>
              <p className="pillar-desc">Clear legal titles, authentic RERA compliance, ethical business practices, and complete customer transparency at every stage.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num">03</div>
              <h3 className="pillar-title">Customer’s Satisfaction</h3>
              <p className="pillar-desc">Thoughtfully designed living spaces tailored for family comfort, natural ventilation, modern convenience, and enduring value.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num">04</div>
              <h3 className="pillar-title">Social Awareness</h3>
              <p className="pillar-desc">Green building considerations, rainwater harvesting, solar integration, and community wellbeing embedded in every development.</p>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--elevated" id="architecture">
          <div className="arch-grid">
            <div className="arch-media">
              <img src="/projects/bramhand-brochure/assets/images/elevation-hero.jpg" alt="Shree Bramhand Architectural Elevation Render" width={700} height={647} loading="lazy" decoding="async" />
            </div>
            <div className="arch-content">
              <span className="section-tag">Architectural Masterpiece</span>
              <h2 className="section-title">An Address is a Symbol of Status</h2>
              <p>
                <strong>Shree Bramhand</strong>
                {' '}is a limited-edition residence of the township, designed keeping in mind modern-day comfort and luxury. Situated at a prime location with close proximity to the Mumbai-Agra Highway and Nashik-Pune Highway.{' '}
              </p>
              <p>{' '}{"A rare perfection in contemporary style and finish are these individually designed 2 & 3 BHK homes. These spacious homes speak of privacy and warmth, overlooking a lushly landscaped terrace."}{' '}</p>
              <ul className="arch-highlights-list">
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {' '}
                  <span>{"Individually planned 2 & 3 BHK luxury residences with zero wasted space"}</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {' '}
                  <span>Spacious private sit-outs and balconies offering breathtaking open vistas</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {' '}
                  <span>Grand entrance lobby with secured access control and high-speed automatic lifts</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {' '}
                  <span>Designed in harmony with Vastu principles and natural cross-ventilation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="amenities">
          <span className="section-tag">Rooftop Leisure Deck</span>
          <h2 className="section-title">A Project with Enormous Amenities</h2>
          <p className="section-desc">{' '}With a perfect set of well-planned amenities at the terrace, Shree Bramhand is just the home you’ve been looking for. Well thought-out amenities for every age group ensure peace and delight every day.{' '}</p>
          <div className="amenities-hero-card">
            <img src="/projects/bramhand-brochure/assets/images/amenities-render.webp" alt="Shree Bramhand Terrace Amenities Render" width={1950} height={1850} loading="lazy" decoding="async" />
            <div className="amenities-hero-overlay">
              <h3 className="amenities-hero-title">Exclusive Terrace Leisure Deck</h3>
              <p className="amenities-hero-desc">Yoga Deck • Open Gym • Walking Way • Performance Stage • Party Lawn • Gazebo</p>
            </div>
          </div>
          <div className="amenities-grid">
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="5" r="3" />
                  <path d="M4 19l4-6 4 2 4-5 4 9" />
                </svg>
              </div>
              <h3 className="amenity-name">Yoga Space</h3>
              <p className="amenity-desc">A peaceful open-air meditation and yoga sanctuary on the top terrace, oriented for the morning sun and fresh air.</p>
            </div>
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 5v14M18 5v14M2 9h4M18 9h4M2 15h4M18 15h4M6 12h12" />
                </svg>
              </div>
              <h3 className="amenity-name">Green Gym</h3>
              <p className="amenity-desc">Fully equipped outdoor fitness equipment surrounded by fresh breeze for everyday strength and vitality.</p>
            </div>
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M13 4v16M7 8l6-4 6 4M7 16l6 4 6-4" />
                </svg>
              </div>
              <h3 className="amenity-name">Walking Way</h3>
              <p className="amenity-desc">Dedicated perimeter jogging and walking track on the rooftop, providing a safe and tranquil evening promenade.</p>
            </div>
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M2 12h20M7 12v5M17 12v5M12 7l5 5H7l5-5z" />
                </svg>
              </div>
              <h3 className="amenity-name">Performance Stage</h3>
              <p className="amenity-desc">An elevated cultural platform designed for festive celebrations, society gatherings, and children's performances.</p>
            </div>
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="amenity-name">Party Lawn</h3>
              <p className="amenity-desc">Landscaped terrace celebration area with washbasin and water arrangement for family get-togethers and birthday parties.</p>
            </div>
            <div className="amenity-card">
              <div className="amenity-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 10l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <h3 className="amenity-name">Gazebo</h3>
              <p className="amenity-desc">Sheltered pavilion for seniors and neighbors to relax, enjoy conversations, and unwind amidst panoramic city views.</p>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="floor-plans">
          <span className="section-tag">Architectural Layouts</span>
          <h2 className="section-title">{"Floor Plans & Distribution"}</h2>
          <p className="section-desc">{' '}Explore the precise layout of Shree Bramhand, from the ground-level commercial and parking zones to the upper residential levels and rooftop leisure deck. Click on any plan to view enlarged.{' '}</p>
          <div className="plan-tabs-nav">
            <button type="button" className="plan-tab-btn active" data-tab="panel-ground">{"Ground & Basement"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-1st-3rd">{"1st, 2nd & 3rd Floors"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-4th-5th">{"4th & 5th Floors"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-6th-7th">{"6th & 7th Floors"}</button>
            <button type="button" className="plan-tab-btn" data-tab="panel-terrace">Terrace Floor Plan</button>
          </div>
          <div className="plan-panel active" id="panel-ground">
            <div className="plan-figure" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/plan-ground-basement.webp" alt="Shree Bramhand Ground and Basement Floor Plan" width={2880} height={1495} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural Drawing</span>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-1st-3rd">
            <div className="plan-figure" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/plan-1st-3rd.webp" alt="Shree Bramhand 1st, 2nd and 3rd Floor Plan" width={2880} height={1495} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural Drawing</span>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-4th-5th">
            <div className="plan-figure" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/plan-4th-5th.webp" alt="Shree Bramhand 4th and 5th Floor Plan" width={2880} height={1495} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural Drawing</span>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-6th-7th">
            <div className="plan-figure" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/plan-6th-7th.webp" alt="Shree Bramhand 6th and 7th Floor Plan" width={2880} height={1495} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural Drawing</span>
              </div>
            </div>
          </div>
          <div className="plan-panel" id="panel-terrace">
            <div className="plan-figure" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/plan-terrace.webp" alt="Shree Bramhand Terrace Floor Plan" width={1928} height={1825} loading="lazy" decoding="async" />
              <div className="plan-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}
                <span>Click to Enlarge Architectural Drawing</span>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--elevated" id="unit-plans">
          <span className="section-tag">Precision Living</span>
          <h2 className="section-title">{"2 & 3 BHK Unit Plans"}</h2>
          <p className="section-desc">{' '}Every residence at Shree Bramhand is individually engineered for optimal space utilization, natural sunlight, and complete privacy.{' '}</p>
          <div className="units-grid">
            <div className="unit-card">
              <div className="unit-header">
                <h3 className="unit-type">2 BHK Luxury Flat</h3>
                <span className="unit-tag">Spacious Layout</span>
              </div>
              <div className="unit-image-wrap" data-zoomable="">
                <img src="/projects/bramhand-brochure/assets/images/unit-plan-2bhk.webp" alt="2 BHK Unit Plan Dimensions" width={1850} height={1725} loading="lazy" decoding="async" />
              </div>
              <table className="unit-specs-table">
                <tbody>
                  <tr>
                    <td>Living Room</td>
                    <td>10'0" × 15'0"</td>
                  </tr>
                  <tr>
                    <td>Kitchen / Dining</td>
                    <td>8'3" × 15'0"</td>
                  </tr>
                  <tr>
                    <td>Master Bedroom</td>
                    <td>11'0" × 11'2"</td>
                  </tr>
                  <tr>
                    <td>Bedroom 2</td>
                    <td>10'0" × 11'0"</td>
                  </tr>
                  <tr>
                    <td>Sit-out Deck</td>
                    <td>10'0" × 6'0"</td>
                  </tr>
                  <tr>
                    <td>Toilets (2 Nos.)</td>
                    <td>5'0"×6'0" • 4'0"×7'6"</td>
                  </tr>
                  <tr>
                    <td>Dry Utility</td>
                    <td>8'3" × 4'0"</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="unit-card">
              <div className="unit-header">
                <h3 className="unit-type">3 BHK Grand Residence</h3>
                <span className="unit-tag">Elite Living</span>
              </div>
              <div className="unit-image-wrap" data-zoomable="">
                <img src="/projects/bramhand-brochure/assets/images/unit-plan-3bhk.webp" alt="3 BHK Unit Plan Dimensions" width={1850} height={1725} loading="lazy" decoding="async" />
              </div>
              <table className="unit-specs-table">
                <tbody>
                  <tr>
                    <td>Expansive Living</td>
                    <td>Grand Hall • Sit-out Deck</td>
                  </tr>
                  <tr>
                    <td>{"Dining & Kitchen"}</td>
                    <td>Full L/Parallel Platform • Utility</td>
                  </tr>
                  <tr>
                    <td>Master Suite</td>
                    <td>Private Balcony • Attached Bath</td>
                  </tr>
                  <tr>
                    <td>{"Bedroom 2 & 3"}</td>
                    <td>Generous Natural Cross-Ventilation</td>
                  </tr>
                  <tr>
                    <td>Balcony</td>
                    <td>3'3" Wide Panoramic Vista</td>
                  </tr>
                  <tr>
                    <td>En-Suite Toilets</td>
                    <td>Full Dado • Jaquar Bath Fittings</td>
                  </tr>
                  <tr>
                    <td>Dedicated Storage</td>
                    <td>Crockery Unit • SS Kitchen Trolleys</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <span className="section-tag">Quality Benchmark</span>
          <h2 className="section-title">Comprehensive Specifications</h2>
          <p className="section-desc">{' '}Every detail at Shree Bramhand is crafted with branded fittings, durable construction, and thoughtful inclusions to give you an effortless lifestyle from day one.{' '}</p>
          <div className="specs-categories">
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                {' '}
                <span>{"Security & Common Safety"}</span>
              </h3>
              <ul className="spec-list">
                <li>CCTV surveillance throughout common campus.</li>
                <li>Entrance lobby with security gate and watchman cabin.</li>
                <li>Watchman room and driver's rest room with dedicated toilet.</li>
                <li>Good quality of M.S. safety gate for the main entrance door.</li>
                <li>Separate letter box and custom nameplate for each home.</li>
              </ul>
            </div>
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                {' '}
                <span>{"Power & Vertical Mobility"}</span>
              </h3>
              <ul className="spec-list">
                <li>Stretcher lift and one 8-person automatic lift with genset backup.</li>
                <li>Provision of inverter wiring for the entire home.</li>
                <li>Provision of E-vehicle charging point in the parking area.</li>
                <li>Net metering for common light to ensure minimum common light bills.</li>
                <li>Common TATA Sky connection for the entire building.</li>
                <li>Provision of Internet fiber optic cable for each home.</li>
                <li>Provision for A/C conduit in living and bedrooms.</li>
              </ul>
            </div>
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
                {' '}
                <span>{"Plumbing & Water Systems"}</span>
              </h3>
              <ul className="spec-list">
                <li>Geyser system provided in every toilet.</li>
                <li>Provision of separate overhead bore water tank for flushing to save NMC water.</li>
                <li>ISI mark PVC plumbing material and premium Jaquar fittings.</li>
                <li>Mirror arrangement on basin area and complete bath accessories for each flat.</li>
                <li>Top terrace with washbasin and water arrangement for small parties or get-togethers.</li>
              </ul>
            </div>
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3h18v18H3zM3 9h18M9 21V9" />
                </svg>
                {' '}
                <span>{"Kitchen & Storage Craft"}</span>
              </h3>
              <ul className="spec-list">
                <li>Kitchen trolley in premium Stainless Steel (SS) make.</li>
                <li>L-shape or parallel granite kitchen platform with full height dado.</li>
                <li>Designer Crockery Unit provided with every residence.</li>
                <li>Shoe rack and cloth dryer stand provided for each home.</li>
                <li>Entire home enlightened with tube light set, bulbs, fans, Aquaguard, and exhaust fans.</li>
              </ul>
            </div>
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="9" />
                  <rect x="14" y="3" width="7" height="5" />
                  <rect x="14" y="12" width="7" height="9" />
                  <rect x="3" y="16" width="7" height="5" />
                </svg>
                {' '}
                <span>{"Flooring & Joinery"}</span>
              </h3>
              <ul className="spec-list">
                <li>800 × 800 vitrified tile flooring of well-known brand throughout.</li>
                <li>Three-track anodized sliding windows with mosquito net.</li>
                <li>All door shutters of bedroom and main door are laminated on both sides.</li>
                <li>All toilets and window openings finished with polished granite frames.</li>
                <li>Each toilet provided with full-height designer ceramic dado.</li>
              </ul>
            </div>
            <div className="spec-category-box">
              <h3 className="spec-category-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                {' '}
                <span>{"Finishes & Structure"}</span>
              </h3>
              <ul className="spec-list">
                <li>Masonry work completed with superior eco-light blocks for thermal insulation.</li>
                <li>Provision of aesthetic false ceiling in the living hall.</li>
                <li>Curtain rods with curtains provided for the entire home.</li>
                <li>Internal coloring in Asian Paints Tractor Emulsion.</li>
                <li>External paint in Asian Paints Apex weather protect exterior finish.</li>
                <li>Separate demarcated parking slot for each home.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--elevated" id="location">
          <div className="location-grid">
            <div className="location-map-wrap" data-zoomable="">
              <img src="/projects/bramhand-brochure/assets/images/location-map.webp" alt="Shree Bramhand Location and Connectivity Map" width={2045} height={1625} loading="lazy" decoding="async" />
            </div>
            <div className="location-details">
              <span className="section-tag">Prime Connectivity</span>
              <h2 className="section-title">Convenience at Your Doorstep</h2>
              <p className="section-desc">{' '}Nestled at Bodhle Nagar near Metro City Mall, Shree Bramhand places you within minutes of Nashik's principal business, educational, and transportation corridors.{' '}</p>
              <ul className="location-landmarks">
                <li className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                    </svg>
                  </div>
                  <div>
                    <div className="landmark-title">{"Metro City Mall & Podar School"}</div>
                    <div className="landmark-dist">Immediate walking vicinity • Prime Bodhle Nagar</div>
                  </div>
                </li>
                <li className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h2" />
                      <circle cx="7" cy="17" r="2" />
                      <path d="M9 17h6" />
                      <circle cx="17" cy="17" r="2" />
                    </svg>
                  </div>
                  <div>
                    <div className="landmark-title">Mumbai - Agra Highway (NH 3)</div>
                    <div className="landmark-dist">Quick effortless connectivity • Dwarka Circle 5 Mins</div>
                  </div>
                </li>
                <li className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div className="landmark-title">Nashik - Pune Highway (NH 50)</div>
                    <div className="landmark-dist">Seamless expressway transit for daily intercity commuting</div>
                  </div>
                </li>
                <li className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="landmark-title">{"Mumbai Naka & City Center"}</div>
                    <div className="landmark-dist">8 to 10 Minutes from key civic amenities and hospital hubs</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section brochure-section--dark" id="credentials">
          <span className="section-tag">{"Approvals & Consultants"}</span>
          <h2 className="section-title">{"Regulatory Compliance & Partners"}</h2>
          <p className="section-desc">{' '}Complete legal transparency with verified MahaRERA registration and expert consultants guiding the structural engineering and architecture.{' '}</p>
          <div className="compliance-box">
            <div className="compliance-info">
              <span className="compliance-lbl">MahaRERA Registration Number</span>
              <div className="compliance-val">P51600030062</div>
              <span className="compliance-sub">Verified at government portal: maharera.mahaonline.gov.in</span>
            </div>
            <div className="compliance-info">
              <span className="compliance-lbl">Corporate Rating</span>
              <div className="compliance-val" style={{ fontSize: "1.5rem" }}>CRISIL Rated</div>
              <span className="compliance-sub">{"B. M. Kale Builders & Land Developers (Since 1992)"}</span>
            </div>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-role">Architect</div>
              <div className="team-name">Ar. Umesh Bagul</div>
              <div className="team-contact">Phone: 0253 - 2579667</div>
            </div>
            <div className="team-card">
              <div className="team-role">R.C.C. Designer</div>
              <div className="team-name">Shailesh Dhumne</div>
              <div className="team-contact">Phone: 0253 - 2311112</div>
            </div>
            <div className="team-card">
              <div className="team-role">Legal Advisor</div>
              <div className="team-name">Adv. Subodh Shah</div>
              <div className="team-contact">Phone: 0253 - 2312638</div>
            </div>
          </div>
          <div style={{ marginTop: "2.5rem", paddingTop: "1.8rem", borderTop: "1px solid var(--bm-space-border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ fontSize: "0.82rem", color: "#8C9BB3" }}>{"Site Address: Near Metro City Mall & Podar International School, Bodhle Nagar, Nashik - 422011."}</div>
              <div style={{ fontSize: "0.82rem", color: "#8C9BB3" }}>Head Office: 101/102, Shreenath Enclave, Shreehari Kute Marg, Mumbai Naka, Nashik - 422 002.</div>
            </div>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <Link to="/projects" className="sidebar-action-btn sidebar-action-btn--outline" style={{ width: "auto", padding: "0.6rem 1.2rem" }}>Back to Projects</Link>
              <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" style={{ width: "auto", padding: "0.6rem 1.2rem" }} data-open-enquiry="" data-enquiry-type="enquiry">Enquire Now</button>
            </div>
          </div>
        </section>
      </main>
      <div className="lightbox-modal" id="lightboxModal" aria-hidden="true">
        <div className="lightbox-content">
          <button type="button" className="lightbox-close" id="lightboxClose" aria-label="Close Enlarged View">×</button>
          <img src="" alt="" className="lightbox-img" id="lightboxImg" />
        </div>
      </div>
      <div className="enquiry-modal" id="enquiryModal" aria-hidden="true">
        <div className="enquiry-card">
          <button type="button" className="enquiry-close" id="enquiryClose" aria-label="Close Dialog">×</button>
          <h3 className="enquiry-title" id="enquiryModalTitle">Schedule a Private Visit</h3>
          <p className="enquiry-subtitle">{"Shree Bramhand • 2 & 3 BHK Luxurious Flats at Bodhle Nagar"}</p>
          <form className="enquiry-form" id="enquiryForm">
            <input type="hidden" name="project" defaultValue="Shree Bramhand" />
            <input type="hidden" name="type" id="enquiryTypeInput" defaultValue="Site Visit" />
            <div className="form-group">
              <label htmlFor="leadName">Your Full Name</label>
              <input type="text" id="leadName" name="name" placeholder="Enter your full name" required />
            </div>
            <div className="form-group">
              <label htmlFor="leadPhone">Phone Number</label>
              <input type="tel" id="leadPhone" name="phone" placeholder="+91 98765 43210" required />
            </div>
            <div className="form-group">
              <label htmlFor="leadConfig">Preferred Configuration</label>
              <select id="leadConfig" name="config">
                <option defaultValue="2 BHK">2 BHK Luxurious Flat</option>
                <option defaultValue="3 BHK">3 BHK Luxurious Flat</option>
                <option defaultValue="Both">Interested in Both Options</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="leadMessage">Message / Specific Requirements</label>
              <textarea id="leadMessage" name="message" rows="3" placeholder="Tell us about your preferred visit timing or questions..."></textarea>
            </div>
            <button type="submit" className="enquiry-submit-btn">Submit Request</button>
          </form>
          <div className="enquiry-success-msg" id="enquirySuccess">
            <h4>Thank You for Your Enquiry</h4>
            <p>Your request for Shree Bramhand has been recorded. Our property consultant will get in touch with you shortly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShreeBramhand() {
  const ready = usePageSetup({
    title: "Shree Bramhand | 2 & 3 BHK Luxurious Flats | Shreeyog Builders Nashik",
    description: "Official interactive digital brochure for Shree Bramhand, 2 & 3 BHK Luxurious Flats at Bodhle Nagar, Nashik by Shreeyog Builders & Developers. MahaRERA No. P51600030062.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeBramhandContent /> : null;
}

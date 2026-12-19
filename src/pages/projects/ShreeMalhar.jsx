import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-malhar.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-malhar.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeMalharContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Malhar • Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/malhar-brochure/assets/malhar-logo.webp" alt="SHREE Malhar - 3 BHK Luxurious Flats" className="sidebar-logo-img" width={867} height={482} />
          </a>
          <div className="sidebar-location">Gangapur Road, Nashik</div>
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
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">{"Amenities & 32 Specs"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Rooftop Terrace Deck</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floor-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Architectural Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#axonometric" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">3D Axonometric Cutaway</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">{"Location & Connectivity"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">{"Consultants & MahaRERA"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <a href="/projects/malhar-brochure/brochure.pdf" download="Shree-Malhar-Brochure.pdf" className="sidebar-btn-download" title="Download Official PDF Brochure">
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
          <Link to="/" className="sidebar-btn-return sidebar-back-home">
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
          <img decoding="async" loading="lazy" src="/projects/malhar-brochure/assets/malhar-logo-transparent.webp" alt="Shree Malhar" className="mobile-bar-logo" width={867} height={482} />
          <div className="mobile-bar-title">
            {' '}Shree Malhar{' '}
            <span>3 BHK Luxurious Flats</span>
          </div>
        </div>
        <ProjectTopLinks />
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
      <main className="brochure-main-area">
        <section className="brochure-section" id="overview">
          <div className="hero-showcase">
            <div className="hero-bg-container">
              <img src="/projects/malhar-brochure/assets/images/malhar-cover.webp" alt="Shree Malhar Luxury Elevation" className="hero-bg-img" width={2880} height={2088} fetchPriority="high" />
              <div className="hero-gradient-overlay"></div>
            </div>
            <div className="hero-content">
              <div className="hero-badge-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                {' '}
                <span>Exclusive 3 BHK Living • Gangapur Road</span>
              </div>
              <h1 className="hero-title">
                {' '}Shree Malhar{' '}
                <span>The Rhythm of the Delighted Life</span>
              </h1>
              <p className="hero-tagline">{' '}Boutique 3 BHK residences situated behind Vishwas Bank on Veer Savarkar Nagar Road, Gangapur Road. Crafted for elevated comfort, privacy, and serene urban tranquility.{' '}</p>
              <div className="hero-meta-row">
                <div className="hero-meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {' '}
                  <span>Savarkar Nagar, Gangapur Road, Nashik</span>
                </div>
                <div className="hero-meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                    <path d="M15 3v18" />
                    <path d="M3 9h18" />
                    <path d="M3 15h18" />
                  </svg>
                  {' '}
                  <span>G+6 Storeys • Only 2 Flats Per Floor</span>
                </div>
                <div className="hero-meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  {' '}
                  <span>MahaRERA: P51600048639</span>
                </div>
              </div>
              <div className="hero-actions">
                <a href="#floor-plans" className="btn-primary-luxury">
                  <span>Explore Floor Plans</span>
                  {' '}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                {' '}
                <a href="/projects/malhar-brochure/brochure.pdf" download="Shree-Malhar-Brochure.pdf" className="btn-secondary-luxury">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {' '}
                  <span>Download PDF Brochure</span>
                </a>
                <button type="button" className="btn-secondary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
          </div>
          <div className="stats-ribbon">
            <div className="stat-item">
              <div className="stat-num">3 BHK</div>
              <div className="stat-label">Luxurious Flats</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">6</div>
              <div className="stat-label">Residential Floors</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">2 Car</div>
              <div className="stat-label">Parking For Every Home</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">5 KW</div>
              <div className="stat-label">Solar Powered Common Grid</div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <div className="section-header">
            <div className="section-tag">{"Trust & Heritage Since 1992"}</div>
            <h2 className="section-title">{"A Legacy Built on Rock-Solid Quality & Precision"}</h2>
            <p className="section-desc">{' '}{"Shreeyog Builders & Developers (B. M. Kale Builders & Land Developers) was formed with a clear vision to redefine property development across Nashik with uncompromising engineering standards."}{' '}</p>
          </div>
          <div className="legacy-grid">
            <div className="legacy-text">
              <p>
                {' '}With over{' '}
                <strong>30 years of hands-on experience</strong>
                , Shreeyog Builders has built a stellar reputation crafting luxurious residential and landmark commercial projects across Nashik's premier locations—Mumbai Naka, Gangapur Road, Govind Nagar, Indira Nagar, Bhabha Nagar, Bodhale Nagar, Karmyogi Nagar, and Rane Nagar.{' '}
              </p>
              <p>{' '}Our hallmark lies in meticulous planning, superior aesthetic design, future-ready amenities, and timely completion. We believe in creating a whole new paradigm of comfort and luxury living that anticipates evolving family requirements.{' '}</p>
              <div className="pillars-grid">
                <div className="pillar-card">
                  <div className="pillar-title">Quality Construction</div>
                  <div className="pillar-desc">Rigorous multi-stage structural testing, premium materials, and earthquake-resistant RCC design.</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Transparent Deals</div>
                  <div className="pillar-desc">Crystal-clear documentation, verified legal titles, CRISIL rating, and full MahaRERA compliance.</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Customer Satisfaction</div>
                  <div className="pillar-desc">Over 30 years of enduring customer relationships and high-value asset appreciation.</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Social Awareness</div>
                  <div className="pillar-desc">Environment-first green initiatives including solar energy, rainwater harvesting, and eco-light construction.</div>
                </div>
              </div>
            </div>
            <div className="awards-card">
              <span className="awards-card__badge">Industry Recognitions</span>
              <div className="award-box">
                <div className="award-year">2021 – 2022</div>
                <h3 className="award-title">Outstanding Concrete Structure Award</h3>
                <p className="award-org">
                  Conferred by{' '}
                  <strong>UltraTech Cement Pvt. Ltd.</strong>
                  {' '}for the landmark{' '}
                  <em>Shree Vishwa</em>
                  {' '}project at Bodhale Nagar, Nashik.
                </p>
              </div>
              <div className="award-box">
                <div className="award-year">2013 – 2015</div>
                <h3 className="award-title">Best Building of the Year</h3>
                <p className="award-org">
                  Awarded by{' '}
                  <strong>Builders Association of India (BAI)</strong>
                  {' '}for the prestigious{' '}
                  <em>Shree Sankalp</em>
                  {' '}project at Indira Nagar, Nashik.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-header">
            <div className="section-tag">{"Pure Indulgence & Convenience"}</div>
            <h2 className="section-title">{"32 Authentic Project Amenities & Specifications"}</h2>
            <p className="section-desc">{' '}Every detail at Shree Malhar has been thoughtfully specified to eliminate post-possession hassles—from complete stainless steel kitchen trolleys to geysers in every bathroom and 2 dedicated car parking bays per residence.{' '}</p>
          </div>
          <div className="specs-container">
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                {' '}{"Living & Interiors"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Designer decorative false ceiling provided in the main living hall.</li>
                <li className="spec-item">Premium 800mm x 800mm vitrified tile flooring of reputed brand.</li>
                <li className="spec-item">Internal walls painted with Asian Paints Tractor Emulsion.</li>
                <li className="spec-item">Curtain rods with tailored curtains provided for the entire home.</li>
                <li className="spec-item">{"Complete lighting setup: LED tube lights, designer bulbs, ceiling fans, shoe rack & exhaust fans."}</li>
                <li className="spec-item">Common Tata Sky dish connection for the entire building.</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                </div>
                {' '}{"Modular Kitchen & Utility"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Full modular kitchen trolleys in premium SS (Stainless Steel) make.</li>
                <li className="spec-item">Elegant designer crockery unit included.</li>
                <li className="spec-item">L-shape or parallel premium polished granite kitchen platform.</li>
                <li className="spec-item">Full height designer wall dado tiles above the kitchen counter.</li>
                <li className="spec-item">Aquaguard water purifier pre-installed in kitchen.</li>
                <li className="spec-item">Dedicated cloth dryer stand provided for every residence.</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                {' '}{"Bathrooms & Plumbing"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Water geyser system installed in every bathroom/toilet.</li>
                <li className="spec-item">Premium Jaquar CP bath fittings and sanitaryware.</li>
                <li className="spec-item">ISI mark heavy-duty PVC plumbing and drainage pipelines.</li>
                <li className="spec-item">Full height glazed ceramic dado tiles in all toilets.</li>
                <li className="spec-item">Decorative mirror arrangement with complete luxury bath accessories.</li>
                <li className="spec-item">Heavy polished granite door and window frames for all bathrooms.</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </div>
                {' '}{"Doors, Windows & Safety"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Heavy-duty M.S. safety gate for the main entrance door.</li>
                <li className="spec-item">Both sides laminated waterproof flush doors for all bedrooms and main door.</li>
                <li className="spec-item">3-Track anodized aluminum sliding windows with mosquito mesh net.</li>
                <li className="spec-item">Polished granite frames around all windows.</li>
                <li className="spec-item">Individual personalized letter box and engraved nameplate for each flat.</li>
                <li className="spec-item">Grand entrance lobby with secure automated access gate.</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                {' '}{"Electrical, EV & Connectivity"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Separate 2 car parking bays allocated for each home.</li>
                <li className="spec-item">Provision of E-vehicle (EV) charging point in the parking bay.</li>
                <li className="spec-item">One 8-person automatic elevator with battery backup.</li>
                <li className="spec-item">Provision of inverter wiring for the entire home.</li>
                <li className="spec-item">Pre-laid fiber optic internet cable connection to each flat.</li>
                <li className="spec-item">{"Provision for A/C copper piping & electrical conduit."}</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                  </svg>
                </div>
                {' '}{"Sustainability & Building Services"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Net metering 5 KW solar panel system for common lighting (minimum electricity bills).</li>
                <li className="spec-item">Separate overhead bore water tank for flushing to preserve drinking water.</li>
                <li className="spec-item">High-definition CCTV surveillance across premises and lobby.</li>
                <li className="spec-item">Dedicated watchman cabin with private attached toilet.</li>
                <li className="spec-item">High-grade eco-light blocks and red brick masonry for superior thermal insulation.</li>
                <li className="spec-item">External painting with Asian Paints Apex Weather Protect.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="terrace">
          <div className="section-header">
            <div className="section-tag">Sky-High Recreation</div>
            <h2 className="section-title">{"Rooftop Terrace Lifestyle & Celebration Deck"}</h2>
            <p className="section-desc">{' '}Escape into the open skies. Shree Malhar features a comprehensively designed rooftop lifestyle deck equipped for health, wellness, intimate gatherings, and green energy.{' '}</p>
          </div>
          <div className="terrace-grid">
            <div className="terrace-visual" data-lightbox="/projects/malhar-brochure/assets/images/terrace-amenities-plan.webp">
              <img src="/projects/malhar-brochure/assets/images/terrace-amenities-plan.webp" alt="Shree Malhar Terrace Amenities Plan" className="terrace-img" width={2880} height={2088} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}Click to Zoom Terrace Plan{' '}
              </div>
            </div>
            <div className="terrace-feature-cards">
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Pergola & Gazebo Seating"}</h4>
                  <p>Tranquil shaded seating zones surrounded by landscaped planters for quiet evenings and community conversation.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 20V10" />
                    <path d="M12 20V4" />
                    <path d="M6 20v-6" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Green Gym & Fitness Zone"}</h4>
                  <p>Open-air fitness stations set under the fresh morning air overlooking the lush Gangapur Road greens.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Yoga & Meditation Space"}</h4>
                  <p>East-facing peaceful deck ideal for morning surya namaskar, pranayama, and mindful rejuvenation.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Celebration Stage & Party Basin"}</h4>
                  <p>Dedicated stage area with wash basin and water connection for small family parties, festivals, and birthday celebrations.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>5 KW Rooftop Solar Panels</h4>
                  <p>High-efficiency solar array feeding directly into the building's net meter to power the elevator and common lights.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="floor-plans">
          <div className="section-header">
            <div className="section-tag">Engineering Precision</div>
            <h2 className="section-title">{"Architectural Floor Plans & Dimensions"}</h2>
            <p className="section-desc">{' '}Designed with zero wasted corridors, maximum carpet efficiency, 3 balconies per residence, and three-sided cross ventilation. Click any plan to open the high-resolution lightbox viewer.{' '}</p>
          </div>
          <div className="plans-wrapper">
            <div className="plan-tabs">
              <button type="button" className="plan-tab-btn active" data-tab="tab-typical">Typical Floor Plan (1st – 6th)</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-unit-101">Flat 101 to 601 (3 BHK)</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-unit-102">Flat 102 to 602 (3 BHK)</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-ground">{"Ground Parking & Entry"}</button>
            </div>
            <div className="plan-panel active" id="tab-typical">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/malhar-brochure/assets/images/typical-floor-plan.webp">
                  <img src="/projects/malhar-brochure/assets/images/typical-floor-plan.webp" alt="Shree Malhar Typical 1st to 6th Floor Plan" className="plan-img" width={2880} height={2088} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}Click to Enlarge Full Resolution{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>Typical Floor Layout (1st to 6th)</h3>
                  <p>Only two residences per floor, served by a central 8-passenger automatic elevator and wide well-lit staircase overlooking the 9-meter approach road.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Floor Feature</th>
                        <th>Specification</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Residences Per Floor</td>
                        <td>{"2 Units (Flat 101 & Flat 102 series)"}</td>
                      </tr>
                      <tr>
                        <td>Configuration</td>
                        <td>Spacious 3 BHK with 3 Private Balconies</td>
                      </tr>
                      <tr>
                        <td>Elevator</td>
                        <td>1 Automatic 8-Person Lift with Battery Backup</td>
                      </tr>
                      <tr>
                        <td>Central Lobby</td>
                        <td>Spacious 19'6" x 8'2" Landing</td>
                      </tr>
                      <tr>
                        <td>Road Facing</td>
                        <td>9.00 Metre Wide Proposed Road</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="pricing">
                    <span>Request Floor Wise Pricing</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-unit-101">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/malhar-brochure/assets/images/unit-plan-101-601.webp">
                  <img src="/projects/malhar-brochure/assets/images/unit-plan-101-601.webp" alt="Flat 101 to 601 3 BHK Detailed Unit Plan" className="plan-img" width={1420} height={1830} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Dimensions{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>Flat 101 to 601 (3 BHK Wing A)</h3>
                  <p>{"Lavish 3 BHK featuring an expansive 16'2\" living room, 3 private balconies, and dedicated store & utility rooms."}</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Space</th>
                        <th>Clear Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td>16'2" x 11'0" (Balcony 8'0" x 4'7")</td>
                      </tr>
                      <tr>
                        <td>Kitchen / Dining</td>
                        <td>9'0" x 16'3" with Utility</td>
                      </tr>
                      <tr>
                        <td>Store Room</td>
                        <td>4'3" x 7'11"</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td>11'0" x 12'0" (Balcony 5'3" x 11'0") + Bath</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>11'0" x 11'8" (Balcony 4'0" x 9'0") + Bath</td>
                      </tr>
                      <tr>
                        <td>Bedroom 3</td>
                        <td>10'0" x 12'4" with Balcony</td>
                      </tr>
                      <tr>
                        <td>Common Toilet</td>
                        <td>4'5" x 8'0"</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Book a Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-unit-102">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/malhar-brochure/assets/images/unit-plan-102-602.webp">
                  <img src="/projects/malhar-brochure/assets/images/unit-plan-102-602.webp" alt="Flat 102 to 602 3 BHK Detailed Unit Plan" className="plan-img" width={1420} height={1830} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Dimensions{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>Flat 102 to 602 (3 BHK Wing B)</h3>
                  <p>Well-balanced 3 BHK offering a wide 16'5" living hall with an expansive 10'0" x 4'9" terrace balcony and optimum natural light.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Space</th>
                        <th>Clear Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td>16'5" x 9'0" (Balcony 10'0" x 4'9")</td>
                      </tr>
                      <tr>
                        <td>Kitchen / Dining</td>
                        <td>{"16'5\" x 9'0\" with Store & Utility"}</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td>11'0" x 12'0" (Balcony 5'3" x 11'0") + Bath 7'0"x4'3"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>10'0" x 13'0" (Balcony 4'0" x 9'0") + Bath 7'8"x4'9"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 3</td>
                        <td>10'0" x 12'4"</td>
                      </tr>
                      <tr>
                        <td>Lobby / Foyer</td>
                        <td>5'0" x 5'0"</td>
                      </tr>
                      <tr>
                        <td>Common Toilet</td>
                        <td>Well-ventilated full dado</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Book a Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-ground">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/malhar-brochure/assets/images/ground-floor-layout.webp">
                  <img src="/projects/malhar-brochure/assets/images/ground-floor-layout.webp" alt={"Ground Floor Parking & Access Layout"} className="plan-img" width={1500} height={1000} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Ground Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Ground Floor Layout & Parking Bays"}</h3>
                  <p>Smartly planned circulation with independent 2 car parking bays allocated for every residence, secure gated perimeter, and watchman facilities.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Facility</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Road Width</td>
                        <td>9.00 Metres Wide Proposed Approach Road</td>
                      </tr>
                      <tr>
                        <td>Main Entrance Lobby</td>
                        <td>19'6" x 8'2" with Designer Tile Finish</td>
                      </tr>
                      <tr>
                        <td>Watchman Cabin</td>
                        <td>11'0" x 8'0" with Attached Toilet (4'9" x 6'4")</td>
                      </tr>
                      <tr>
                        <td>Car Parking</td>
                        <td>Dedicated 2 Car Covered Bays Per Flat</td>
                      </tr>
                      <tr>
                        <td>EV Charging</td>
                        <td>E-Vehicle Power Conduit Point Provided</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Inquire About Parking Allotment</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="axonometric">
          <div className="section-header">
            <div className="section-tag">3D Volumetric Visualization</div>
            <h2 className="section-title">3 BHK Flat Axonometric 3D Cutaway</h2>
            <p className="section-desc">{' '}Gain complete clarity on spatial flow, natural ventilation channels, furniture layout, and room proportions with this true-to-scale axonometric cutaway render.{' '}</p>
          </div>
          <div className="axon-showcase-box">
            <div className="axon-grid">
              <div className="axon-view-img-wrap" data-lightbox="/projects/malhar-brochure/assets/images/axonometric-3bhk-view.webp">
                <img src="/projects/malhar-brochure/assets/images/axonometric-3bhk-view.webp" alt="Shree Malhar 3 BHK Axonometric 3D Cutaway" className="axon-view-img" width={2880} height={2088} loading="lazy" decoding="async" />
                <div className="zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  {' '}Click for High-Resolution 3D Inspection{' '}
                </div>
              </div>
              <div className="axon-callouts">
                <div className="axon-citem">
                  <h5>Triple Balcony Advantage</h5>
                  <p>Every apartment includes 3 private balconies adjoining the living room and bedrooms, bringing soothing breezes and natural sunlight throughout the day.</p>
                </div>
                <div className="axon-citem">
                  <h5>Ergonomic Modular Kitchen</h5>
                  <p>Includes high-grade SS trolleys, dedicated crockery cabinet, Aquaguard purifier, and an attached dry utility balcony.</p>
                </div>
                <div className="axon-citem">
                  <h5>Master Suite Privacy</h5>
                  <p>Carefully secluded master bedroom with private attached bath, premium Jaquar fittings, pre-installed geyser, and personal outdoor balcony.</p>
                </div>
                <div className="axon-citem">
                  <h5>Complete Move-In Ease</h5>
                  <p>False ceiling in hall, safety entrance gate, laminated flush doors, curtain rods, and complete light fittings ready from day one.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-header">
            <div className="section-tag">Strategic Gangapur Road Address</div>
            <h2 className="section-title">Prime Connectivity at Savarkar Nagar, Nashik</h2>
            <p className="section-desc">{' '}Situated right behind Vishwas Bank on Savarkar Nagar Road, off Gangapur Road. Enjoy close proximity to premier schools, lush riverside parks, upscale dining, and major arterial circles.{' '}</p>
          </div>
          <div className="location-grid">
            <div className="location-map-wrap" data-lightbox="/projects/malhar-brochure/assets/images/page6-ground-location.webp">
              <img src="/projects/malhar-brochure/assets/images/page6-ground-location.webp" alt="Shree Malhar Gangapur Road Location Map" className="location-map-img" width={2880} height={2088} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                {' '}{"Click to Zoom Location & Layout Plan"}{' '}
              </div>
            </div>
            <div className="connectivity-card">
              <h3>Immediate Neighborhood Highlights</h3>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Schools & Education"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Nirmala Convent School</span>
                  {' '}
                  <span className="landmark-tag">Horizon School</span>
                  {' '}
                  <span className="landmark-tag">KBT Circle Institutions</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Recreation & Nature"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Goda Park Riverside</span>
                  {' '}
                  <span className="landmark-tag">Bapu Pool</span>
                  {' '}
                  <span className="landmark-tag">Gangapur Jogging Track</span>
                  {' '}
                  <span className="landmark-tag">The Kensington Club</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Dining & Hospitality"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Hotel Curry Leaves</span>
                  {' '}
                  <span className="landmark-tag">Hotel River Dine</span>
                  {' '}
                  <span className="landmark-tag">Nandanwan Lawn</span>
                  {' '}
                  <span className="landmark-tag">Akshda Lawn</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Key Hubs & Healthcare"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Vishwas Bank (Behind Site)</span>
                  {' '}
                  <span className="landmark-tag">Nerlikar Hospital</span>
                  {' '}
                  <span className="landmark-tag">Jehan Circle</span>
                  {' '}
                  <span className="landmark-tag">Swami Samarth Circle</span>
                  {' '}
                  <span className="landmark-tag">Datta Mandir Chowk</span>
                </div>
              </div>
              <div style={{ marginTop: "25px" }}>
                <button type="button" className="btn-primary-luxury" style={{ width: "100%", justifyContent: "center" }} data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {' '}
                  <span>Get Site Directions</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="credentials">
          <div className="section-header">
            <div className="section-tag">Professional Excellence</div>
            <h2 className="section-title">{"Project Consultants & Statutory Approvals"}</h2>
            <p className="section-desc">{' '}Shree Malhar is brought to life by reputed industry stalwarts, backed by complete statutory clearances, CRISIL rating, and full MahaRERA compliance.{' '}</p>
          </div>
          <div className="consultants-grid">
            <div className="consultant-card">
              <div className="consultant-role">Architect</div>
              <div className="consultant-name">Ar. Umeshji Bagul</div>
              <div className="consultant-phone">Ph: 0253 - 2579667</div>
            </div>
            <div className="consultant-card">
              <div className="consultant-role">R.C.C. Designer</div>
              <div className="consultant-name">Er. Bhaveshji Patel</div>
              <div className="consultant-phone">Ph: 0253 - 2311756</div>
            </div>
            <div className="consultant-card">
              <div className="consultant-role">Legal Advisor</div>
              <div className="consultant-name">Adv. Subodhji Shah</div>
              <div className="consultant-phone">Ph: 0253 - 2312638</div>
            </div>
          </div>
          <div className="rera-box">
            <div className="rera-info">
              <h4>Government Approved MahaRERA Project</h4>
              <p>
                Verified on Maharashtra Real Estate Regulatory Authority Portal:{' '}
                <strong>maharera.mahaonline.gov.in</strong>
              </p>
            </div>
            <div className="rera-badge-display">{' '}MahaRERA No. P51600048639{' '}</div>
          </div>
        </section>
        <footer className="brochure-footer">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>{"Shreeyog Builders & Developers"}</h3>
              <p>{' '}{"B. M. Kale Builders & Land Developers (Since 1992). Creating benchmark residential landmarks across Nashik for over 30 years."}{' '}</p>
              <div style={{ marginTop: "15px", fontSize: "0.82rem", color: "var(--ml-gold)" }}>{' '}CRISIL Rated Company • CREDAI Nashik Metro Member{' '}</div>
            </div>
            <div className="footer-col">
              <h4>Project Site</h4>
              <p>Shree Malhar, 3 BHK Luxurious Flats,</p>
              <p>Savarkar Nagar Road, Behind Vishwas Bank,</p>
              <p>Gangapur Road, Nashik, Maharashtra.</p>
            </div>
            <div className="footer-col">
              <h4>Head Office</h4>
              <p>101/102, Shreenath Enclave, Shreehari Kute Marg,</p>
              <p>Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.</p>
              <p>Phone: 0253 2310351 | Mobile: +91 98235 34751 / 94221 44151</p>
              <p>Email: shreeyog51@gmail.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <div>{' '}© 2026 Shreeyog Builders and Land Developers. All rights reserved.{' '}</div>
            <div>
              {' '}MahaRERA Reg. No.:{' '}
              <strong>P51600048639</strong>
              {' '}•{' '}
              <Link to="/projects" style={{ textDecoration: "underline", color: "#FFFFFF" }}>Return to All Projects</Link>
            </div>
          </div>
        </footer>
      </main>
      <div className="modal-overlay" id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-card">
          <button type="button" className="modal-close-btn" id="modalCloseBtn" aria-label="Close Modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3 className="modal-title" id="modalTitle">Inquire About Shree Malhar</h3>
          <p className="modal-subtitle">Connect directly with our luxury residential advisory team for floor-wise pricing, personalized site visits, and availability.</p>
          <form className="enquiry-form" id="enquiryForm">
            <div className="form-group">
              <label htmlFor="clientName">Full Name *</label>
              <input type="text" id="clientName" required placeholder="e.g. Rajesh Patil" />
            </div>
            <div className="form-group">
              <label htmlFor="clientPhone">Mobile Number *</label>
              <input type="tel" id="clientPhone" required placeholder="+91 98XXX XXXXX" />
            </div>
            <div className="form-group">
              <label htmlFor="clientEmail">Email Address</label>
              <input type="email" id="clientEmail" placeholder="you@domain.com" />
            </div>
            <div className="form-group">
              <label htmlFor="flatInterest">Preferred Unit Wing</label>
              <select id="flatInterest">
                <option defaultValue="Flat 101-601 (3 BHK)">Flat 101 to 601 (3 BHK - 16'2" Living)</option>
                <option defaultValue="Flat 102-602 (3 BHK)">Flat 102 to 602 (3 BHK - 16'5" Living)</option>
                <option defaultValue="General Enquiry">General Project Enquiry / Site Visit</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="clientMessage">Preferred Visit Date / Message</label>
              <textarea id="clientMessage" rows="3" placeholder="Tell us your preferred date or questions..."></textarea>
            </div>
            <button type="submit" className="form-submit-btn">Send Enquiry</button>
          </form>
        </div>
      </div>
      <div className="lightbox-overlay" id="lightboxOverlay" role="dialog" aria-label="Floor Plan Lightbox">
        <div className="lightbox-img-wrap">
          <button type="button" className="lightbox-close" id="lightboxClose">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            {' '}
            <span>Close</span>
          </button>
          <img src="" alt="" id="lightboxImg" className="lightbox-img" />
        </div>
      </div>
    </div>
  );
}

export default function ShreeMalhar() {
  const ready = usePageSetup({
    title: "Shree Malhar | 3 BHK Luxurious Flats | Gangapur Road, Nashik | Shreeyog Builders",
    description: "Official interactive digital brochure for Shree Malhar, 3 BHK Luxurious Flats at Savarkar Nagar, Gangapur Road, Nashik by Shreeyog Builders & Developers (B. M. Kale). MahaRERA No. P51600048639.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeMalharContent /> : null;
}

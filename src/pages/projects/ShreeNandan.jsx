import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks.jsx';
import css from '../../styles/projects/shree-nandan.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-nandan.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeNandanContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Nandan • Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/nandan-brochure/assets/nandan-logo.webp" alt={"SHREE Nandan - 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={956} height={426} />
          </a>
          <div className="sidebar-location">Near Trikoni Garden, Kathe Galli, Nashik</div>
          <div className="sidebar-developer">{"Shreeyog Builders & Developers"}</div>
        </div>
        <nav className="sidebar-nav">
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__item">
              <a href="#overview" className="sidebar-nav__link active">
                <span className="sidebar-nav__num">01</span>
                {' '}
                <span className="sidebar-nav__text">{"Overview & Elevation"}</span>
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
              <a href="#plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Architectural Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Rooftop Terrace View</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">26 Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#special-amenities" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">Special Amenities</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">{"Location & Landmarks"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">{"MahaRERA & Approvals"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <a href="/projects/nandan-brochure/brochure.pdf" download="Shree-Nandan-Brochure.pdf" className="sidebar-btn-download" title="Download Official PDF Brochure">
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
          <img decoding="async" loading="lazy" src="/projects/nandan-brochure/assets/nandan-logo.webp" alt="Shree Nandan" className="mobile-bar-logo" width={956} height={426} />
          <div className="mobile-bar-title">
            {' '}Shree Nandan{' '}
            <span>{"2 & 3 BHK Luxurious Flats"}</span>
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
              <img src="/projects/nandan-brochure/assets/images/hero-render.webp" alt="Shree Nandan Grand Elevation" className="hero-bg-img" width={700} height={653} fetchPriority="high" />
              <div className="hero-gradient-overlay"></div>
            </div>
            <div className="hero-content">
              <div className="hero-badge-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                {' '}
                <span>{"2 & 3 BHK Luxurious Flats • Near Trikoni Garden, Kathe Galli"}</span>
              </div>
              <h1 className="hero-title">
                {' '}Shree Nandan{' '}
                <span>Happiness Forever • Elevate Your Lifestyle</span>
              </h1>
              <p className="hero-tagline">{' '}{"Shreeyog Builders & Developers presents its new premium project 'Shree Nandan' with 2 & 3 BHK apartments situated near Trikoni Garden at Kathe Galli, Nashik. Just minutes away from Dwarka Circle, Nashik-Pune Highway, and Mumbai-Agra Highway. In Shree Nandan, your wishes for the perfect family home will be fulfilled."}{' '}</p>
              <div className="hero-meta-row">
                <div className="hero-meta-item">
                  <span className="hero-meta-label">CONFIGURATION</span>
                  {' '}
                  <span className="hero-meta-val">{"2 & 3 BHK Luxury Residences"}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-label">WINGS</span>
                  {' '}
                  <span className="hero-meta-val">{"Wing A & Wing B (1st to 7th Floor)"}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-label">LOCATION</span>
                  {' '}
                  <span className="hero-meta-val">Near Trikoni Garden, Kathe Galli</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-label">MAHARERA NO.</span>
                  {' '}
                  <span className="hero-meta-val highlight">P51600032910</span>
                </div>
              </div>
              <div className="hero-cta-group">
                <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {' '}
                  <span>Schedule Personal Visit</span>
                </button>
                <a href="/projects/nandan-brochure/brochure.pdf" download="Shree-Nandan-Brochure.pdf" className="btn-outline-luxury">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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
          <div className="elevation-showcase-card">
            <div className="elevation-header">
              <div className="elevation-tag">Architectural Landmark</div>
              <h3>Modern Architectural Perspective • Shree Nandan</h3>
              <p>Two contemporary multi-storey residential wings designed with natural light ventilation, spacious sit-out balconies, and private entrance lobbies.</p>
            </div>
            <div className="elevation-img-wrap" data-lightbox="/projects/nandan-brochure/assets/images/building-elevation.jpg">
              <img src="/projects/nandan-brochure/assets/images/building-elevation.jpg" alt="Shree Nandan Architectural Day Elevation" className="elevation-full-img" width={1709} height={992} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}Click to View Full-Resolution Architectural Elevation{' '}
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <div className="section-header">
            <div className="section-tag">Principles of Excellence Since 1992</div>
            <h2 className="section-title">{"Transparency, Perfection, Quality & Customer Satisfaction"}</h2>
            <p className="section-desc">{' '}Shreeyog Builders and Land Developers are backed by owner B. M. Kale who has an eye for novelty. Founded in 1992 on four uncompromising pillars, creating residential benchmarks across Nashik.{' '}</p>
          </div>
          <div className="legacy-grid">
            <div className="legacy-card">
              <div className="legacy-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3>Transparency</h3>
              <p>Every transaction, legal title, statutory MahaRERA approval, and technical sanction is crystal clear with zero ambiguity and complete customer trust.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h3>Perfection</h3>
              <p>Constructed with natural red soil brick or Eco light blocks, granite window framing, and precision structural detailing under experienced engineering supervision.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>Uncompromised Quality</h3>
              <p>800×800 vitrified flooring, Jaguar CP fittings, ISI PVC plumbing, SS kitchen trolleys, and Asian Paints Apex weather protect exterior finishes.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <h3>Customer Satisfaction</h3>
              <p>Believing in the motto "Do first and publicize later". Homes delivered fully functional with tube lights, fans, Aquaguard, and ready-to-use rooftop amenities.</p>
            </div>
          </div>
          <div className="founder-story-card">
            <div className="founder-story-text">
              <h3>30+ Years of Crafting Homes Across Nashik</h3>
              <p>{' '}{"Shreeyog Builders & Developers till date has delivered more than 60 benchmark projects including Shree Samartha, Shree Sankalp, Shree Nisarg, Shree Vrundavan, and Shree Nath. Having established a solid reputation with rock-solid experience in building luxurious residential & commercial landmarks at Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Karmyogi Nagar, Rane Nagar, Rajiv Nagar in Nashik and Ghoti."}{' '}</p>
              <p>{' '}The firm focuses on minor details so as to reduce any inconvenience while moving in. Shreeyog does not sell house spaces, but homes beautified with more than 60 practical, everyday amenities. Leading financial institutions and banks are always ready to finance Shreeyog projects.{' '}</p>
              <div className="story-badges">
                <span className="story-badge">Delivered 60+ Landmark Projects</span>
                {' '}
                <span className="story-badge">CRISIL Rated Construction Company</span>
                {' '}
                <span className="story-badge">CREDAI Nashik Metro Member</span>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="plans">
          <div className="section-header">
            <div className="section-tag">Precision Engineering</div>
            <h2 className="section-title">{"Architectural Master Plans & Unit Layouts"}</h2>
            <p className="section-desc">{' '}{"Designed with dedicated wings (A & B), generous room dimensions, cross ventilation, private sit-out balconies, and direct high-speed elevator connectivity."}{' '}</p>
          </div>
          <div className="plan-tabs-container">
            <button type="button" className="plan-tab-btn active" data-tab="tab-typical">
              <span>Typical Floor Plan (1st to 7th Floor)</span>
            </button>
            <button type="button" className="plan-tab-btn" data-tab="tab-ground">
              <span>{"Ground Parking & Activity Area"}</span>
            </button>
            <button type="button" className="plan-tab-btn" data-tab="tab-3bhk">
              <span>3 BHK Luxury Flat Layout</span>
            </button>
            <button type="button" className="plan-tab-btn" data-tab="tab-2bhk">
              <span>2 BHK Luxury Flat Layout</span>
            </button>
          </div>
          <div className="plan-panels-wrap">
            <div className="plan-panel active" id="tab-typical">
              <div className="plan-display-grid">
                <div className="plan-visual" data-lightbox="/projects/nandan-brochure/assets/images/typical-floor-plan.webp">
                  <img src="/projects/nandan-brochure/assets/images/typical-floor-plan.webp" alt="Shree Nandan Typical Floor Plan 1st to 7th Floor" className="plan-img" width={1368} height={1944} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}Click to Enlarge 1st to 7th Floor Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>First to Seventh Floor Typical Layout</h3>
                  <p>{"Well-orchestrated two-wing layout (A Wing & B Wing) featuring two independent high-speed elevators, spacious entrance lobbies, and privacy-oriented unit entrances."}</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Wing / Units</th>
                        <th>Configuration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>A Wing: Units 101 to 701</td>
                        <td>2 BHK Luxury Flat with Balcony</td>
                      </tr>
                      <tr>
                        <td>A Wing: Units 102 to 702</td>
                        <td>2 BHK Luxury Flat with Balcony</td>
                      </tr>
                      <tr>
                        <td>A Wing: Units 103 to 703</td>
                        <td>3 BHK Luxury Flat with Sit-out</td>
                      </tr>
                      <tr>
                        <td>A Wing: Units 104 to 704</td>
                        <td>3 BHK Luxury Flat with Sit-out</td>
                      </tr>
                      <tr>
                        <td>B Wing: Units 101 to 701</td>
                        <td>2 BHK Luxury Flat with Balcony</td>
                      </tr>
                      <tr>
                        <td>B Wing: Units 102 to 702</td>
                        <td>2 BHK Luxury Flat with Balcony</td>
                      </tr>
                      <tr>
                        <td>B Wing: Units 103 to 703</td>
                        <td>3 BHK Luxury Flat with Sit-out</td>
                      </tr>
                      <tr>
                        <td>B Wing: Units 104 to 704</td>
                        <td>3 BHK Luxury Flat with Sit-out</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Inquire About Available Units</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-ground">
              <div className="plan-display-grid">
                <div className="plan-visual" data-lightbox="/projects/nandan-brochure/assets/images/ground-parking-plan.webp">
                  <img src="/projects/nandan-brochure/assets/images/ground-parking-plan.webp" alt={"Shree Nandan Ground Floor Parking & Activity Area"} className="plan-img" width={1368} height={1944} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}Click to Enlarge Ground Floor Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Ground Floor Parking & Activity Area"}</h3>
                  <p>Organized ground-level vehicular flow with separate car parking bays for each residence, security cabin, activity area, and direct lift lobbies.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Facility</th>
                        <th>Brochure Dimension</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Activity Area</td>
                        <td>13'8" × 13'8"</td>
                      </tr>
                      <tr>
                        <td>Watchman's Room</td>
                        <td>9'4" × 8'3"</td>
                      </tr>
                      <tr>
                        <td>Security Cabin</td>
                        <td>6'0" × 8'3"</td>
                      </tr>
                      <tr>
                        <td>Ground Toilet</td>
                        <td>4'0" × 8'3"</td>
                      </tr>
                      <tr>
                        <td>Double Lift Core</td>
                        <td>{"A Wing & B Wing Lifts with Genset Backup"}</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>{"Request Parking & Floor Consultation"}</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-3bhk">
              <div className="plan-display-grid">
                <div className="plan-visual" data-lightbox="/projects/nandan-brochure/assets/images/unit-plan-3bhk.webp">
                  <img src="/projects/nandan-brochure/assets/images/unit-plan-3bhk.webp" alt={"Shree Nandan 3 BHK Unit Plan & Axonometric View"} className="plan-img" width={1368} height={1944} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}Click to Zoom 3 BHK Axonometric 3D Cutaway{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"3 BHK Luxurious Flat (Units 103/703 & 104/704)"}</h3>
                  <p>Opulent 3-bedroom residence designed for expansive living, featuring an expansive formal living room, private sit-out, utility balcony, and dual toilets with designer fixtures.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Room / Area</th>
                        <th>Exact Brochure Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td>16'0" × 10'0"</td>
                      </tr>
                      <tr>
                        <td>Private Sit-out</td>
                        <td>6'0" × 10'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen</td>
                        <td>13'0" × 8'3"</td>
                      </tr>
                      <tr>
                        <td>Utility Space</td>
                        <td>4'5" × 8'3"</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td>10'6" × 11'2"</td>
                      </tr>
                      <tr>
                        <td>Master Balcony</td>
                        <td>5'0" × 5'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>11'0" × 10'0"</td>
                      </tr>
                      <tr>
                        <td>Master Toilet</td>
                        <td>5'0" × 7'0"</td>
                      </tr>
                      <tr>
                        <td>Common Toilet</td>
                        <td>4'2" × 7'0"</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="3bhk">
                    <span>Book 3 BHK Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-2bhk">
              <div className="plan-display-grid">
                <div className="plan-visual" data-lightbox="/projects/nandan-brochure/assets/images/unit-plan-2bhk.webp">
                  <img src="/projects/nandan-brochure/assets/images/unit-plan-2bhk.webp" alt={"Shree Nandan 2 BHK Unit Plan & Axonometric View"} className="plan-img" width={1368} height={1944} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}Click to Zoom 2 BHK Axonometric 3D Cutaway{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"2 BHK Luxurious Flat (Units 101/701 & 102/702)"}</h3>
                  <p>Efficiently planned 2-bedroom home maximizing natural sunlight and usable floor area, featuring an entrance lobby, spacious dining-kitchen, private balcony, and utility area.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Room / Area</th>
                        <th>Exact Brochure Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Entrance Lobby</td>
                        <td>4'5" × 4'0"</td>
                      </tr>
                      <tr>
                        <td>Living Room</td>
                        <td>10'0" × 16'0"</td>
                      </tr>
                      <tr>
                        <td>Private Sit-out</td>
                        <td>10'0" × 6'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen / Dining</td>
                        <td>8'3" × 15'0"</td>
                      </tr>
                      <tr>
                        <td>Utility Space</td>
                        <td>8'0" × 4'5"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 1</td>
                        <td>10'0" × 11'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 1 Balcony</td>
                        <td>11'6" × 4'0"</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>11'0" × 11'4"</td>
                      </tr>
                      <tr>
                        <td>Toilet 1</td>
                        <td>6'7" × 4'0"</td>
                      </tr>
                      <tr>
                        <td>Toilet 2</td>
                        <td>4'5" × 7'8"</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="2bhk">
                    <span>Book 2 BHK Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="terrace">
          <div className="section-header">
            <div className="section-tag">Rooftop Sky Indulgence</div>
            <h2 className="section-title">{"Terrace View & Special Lifestyle Amenities"}</h2>
            <p className="section-desc">{' '}Conceived as an elevated leisure retreat with panoramic vistas of Nashik, featuring dedicated zones for health, meditation, social gatherings, and open-air relaxation.{' '}</p>
          </div>
          <div className="terrace-grid">
            <div className="terrace-visual" data-lightbox="/projects/nandan-brochure/assets/images/terrace-lifestyle-panoramic.webp">
              <img src="/projects/nandan-brochure/assets/images/terrace-lifestyle-render.webp" alt="Shree Nandan Rooftop Terrace View" className="terrace-img" width={1368} height={1944} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {' '}Click to Zoom 3D Terrace Model{' '}
              </div>
            </div>
            <div className="terrace-feature-cards">
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>Stage for Gatherings</h4>
                  <p>Elevated open-air stage platform equipped for family events, festival celebrations, and private community gatherings.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Yoga & Meditation Deck"}</h4>
                  <p>Peaceful wooden-finished yoga deck designed to welcome morning sunlight and calm contemplative routines.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 18h12" />
                    <path d="M6 14h12" />
                    <path d="M6 10h12" />
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>Green Outdoor Gym</h4>
                  <p>All-weather open-air fitness equipment enabling invigorating morning and evening workouts under open skies.</p>
                </div>
              </div>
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
                  <h4>{"Sitting Space & Pergolas"}</h4>
                  <p>{"Comfortable shaded seating arrangements and paved walkways connecting Wings A & B for evening relaxation."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="elevation-showcase-card" style={{ marginTop: "35px" }}>
            <div className="elevation-header">
              <div className="elevation-tag">Architectural Master Plan</div>
              <h3>{"Terrace Floor Plan • Layout of Wings A & B"}</h3>
              <p>Complete layout showing stage, yoga area, green gym stations, seating clusters, and walkways connecting both residential cores.</p>
            </div>
            <div className="elevation-img-wrap" data-lightbox="/projects/nandan-brochure/assets/images/terrace-floor-plan.webp">
              <img src="/projects/nandan-brochure/assets/images/terrace-floor-plan.webp" alt="Shree Nandan Terrace Floor Plan" className="elevation-full-img" width={1368} height={1944} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                {' '}Click to View High-Resolution Terrace Floor Plan{' '}
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-header">
            <div className="section-tag">{"Quality Materials & Fittings"}</div>
            <h2 className="section-title">26 Comprehensive Specifications from Brochure</h2>
            <p className="section-desc">{' '}Shree Nandan is executed with precision materials, branded sanitary ware, robust electrical protections, and ready-to-use fixtures for hassle-free living.{' '}</p>
          </div>
          <div className="specs-category-grid">
            <div className="spec-category-card">
              <div className="spec-cat-header">
                <div className="spec-cat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <h4>{"Structure & Masonry"}</h4>
              </div>
              <ul className="spec-list">
                <li>
                  <strong>Brick Work:</strong>
                  {' '}Done in natural red soil brick or Eco light blocks for superior thermal insulation.{' '}
                </li>
                <li>
                  <strong>Internal Painting:</strong>
                  {' '}Finished in smooth Tractor Emulsion for enduring elegance.{' '}
                </li>
                <li>
                  <strong>External Painting:</strong>
                  {' '}Asian Paints Apex Weather Protect high-performance exterior coating.{' '}
                </li>
                <li>
                  <strong>Doors:</strong>
                  {' '}All bedroom and main door shutters laminated on both sides with high quality.{' '}
                </li>
                <li>
                  <strong>Security Gate:</strong>
                  {' '}Good quality M.S. security gate provided for the main entrance door.{' '}
                </li>
                <li>
                  <strong>{"Door & Window Frames:"}</strong>
                  {' '}All toilets and windows designed with solid granite frames.{' '}
                </li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-header">
                <div className="spec-cat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
                  </svg>
                </div>
                <h4>{"Kitchen & Utility"}</h4>
              </div>
              <ul className="spec-list">
                <li>
                  <strong>Kitchen Platform:</strong>
                  {' '}L-shape or parallel granite kitchen platform with full height wall dado.{' '}
                </li>
                <li>
                  <strong>SS Kitchen Trolleys:</strong>
                  {' '}Stainless steel trolleys with dedicated crockery storage unit.{' '}
                </li>
                <li>
                  <strong>Dryer Stand:</strong>
                  {' '}Heavy-duty cloth dryer stand provided for each home in the utility area.{' '}
                </li>
                <li>
                  <strong>Water Purifier:</strong>
                  {' '}Aquaguard system installed and ready in every kitchen.{' '}
                </li>
                <li>
                  <strong>Top Terrace Sink:</strong>
                  {' '}Dedicated basin with water arrangement on terrace for get-togethers.{' '}
                </li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-header">
                <div className="spec-cat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 6h6m-3-3v6m-6 8h12a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2z" />
                  </svg>
                </div>
                <h4>{"Flooring & Sanitary"}</h4>
              </div>
              <ul className="spec-list">
                <li>
                  <strong>Flooring:</strong>
                  {' '}800 × 800 mm premium vitrified tiles of reputed brand across all rooms.{' '}
                </li>
                <li>
                  <strong>Toilet Wall Dado:</strong>
                  {' '}Full height ceramic designer wall dado in each bathroom.{' '}
                </li>
                <li>
                  <strong>Fittings:</strong>
                  {' '}Genuine Jaquar CP fittings for long-lasting durability.{' '}
                </li>
                <li>
                  <strong>Plumbing Material:</strong>
                  {' '}ISI marked high-grade PVC pipes and plumbing fixtures.{' '}
                </li>
                <li>
                  <strong>Hot Water Geyser:</strong>
                  {' '}Dedicated geyser system installed in every toilet.{' '}
                </li>
                <li>
                  <strong>Bath Accessories:</strong>
                  {' '}Mirror arrangement at wash basin area and full bathroom accessories.{' '}
                </li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-header">
                <div className="spec-cat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h4>{"Electrical, Elevators & Safety"}</h4>
              </div>
              <ul className="spec-list">
                <li>
                  <strong>Net Metering:</strong>
                  {' '}Solar net metering for common lighting — no common lighting electricity bill!{' '}
                </li>
                <li>
                  <strong>Inverter Provision:</strong>
                  {' '}Pre-wired conduit and cabling for full-home inverter backup.{' '}
                </li>
                <li>
                  <strong>A/C Conduit:</strong>
                  {' '}Pre-installed air conditioner electrical and drainage conduits.{' '}
                </li>
                <li>
                  <strong>Passenger Lift:</strong>
                  {' '}6-person automatic passenger lift with generator (Genset) backup.{' '}
                </li>
                <li>
                  <strong>Surveillance:</strong>
                  {' '}24/7 CCTV surveillance cameras covering entry, lobby, and parking.{' '}
                </li>
                <li>
                  <strong>Move-in Ready:</strong>
                  {' '}Full home enlightened with tube light sets, LED bulbs, ceiling fans, shoe rack, and curtain rods.{' '}
                </li>
                <li>
                  <strong>Common Amenities:</strong>
                  {' '}{"Entrance lobby safety gate, watchman room with toilet, separate nameplate & letter box, and common TATA Sky dish connection."}{' '}
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="special-amenities">
          <div className="section-header">
            <div className="section-tag">Curated Lifestyle</div>
            <h2 className="section-title">Special Project Amenities</h2>
            <p className="section-desc">{' '}Thoughtfully conceived to provide convenience, security, fitness, and family relaxation right at home.{' '}</p>
          </div>
          <div className="special-features-grid">
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div className="sfeat-name">Terrace Stage</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
              </div>
              <div className="sfeat-name">Yoga Deck</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 18h12" />
                  <path d="M6 14h12" />
                  <path d="M6 10h12" />
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                </svg>
              </div>
              <div className="sfeat-name">Green Gym</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                </svg>
              </div>
              <div className="sfeat-name">Sitting Space</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3h18v18H3z" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
              <div className="sfeat-name">Activity Area</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="sfeat-name">Security Cabin</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <div className="sfeat-name">CCTV Surveillance</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className="sfeat-name">Net Metering</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="12" y1="3" x2="12" y2="21" />
                </svg>
              </div>
              <div className="sfeat-name">Automatic Lift</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <div className="sfeat-name">Separate Parking</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                </svg>
              </div>
              <div className="sfeat-name">TATA Sky Dish</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className="sfeat-name">No Common Bill</div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-header">
            <div className="section-tag">Strategic Kathe Galli Address</div>
            <h2 className="section-title">{"Prime Kathe Galli Location & Connectivity"}</h2>
            <p className="section-desc">{' '}Situated near Trikoni Garden at Kathe Galli, Nashik. Offering rapid transit to premier schools, top multi-specialty hospitals, Dwarka Circle, Nashik-Pune Road, and Mumbai-Agra Highway.{' '}</p>
          </div>
          <div className="location-grid">
            <div className="location-map-wrap" data-lightbox="/projects/nandan-brochure/assets/images/location-map.webp">
              <img src="/projects/nandan-brochure/assets/images/location-map.webp" alt="Shree Nandan Location Plan" className="location-map-img" width={1368} height={1944} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                {' '}Click to Enlarge Location Plan{' '}
              </div>
            </div>
            <div className="connectivity-card">
              <h3>Nearby Landmarks from Brochure</h3>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Premier Schools & Colleges"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Ashoka Universal School</span>
                  {' '}
                  <span className="landmark-tag">Podar International School</span>
                  {' '}
                  <span className="landmark-tag">Ryan International School</span>
                  {' '}
                  <span className="landmark-tag">K. K. Wagh English School</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Healthcare & IT Hubs"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Ashoka Medicover Hospitals</span>
                  {' '}
                  <span className="landmark-tag">IT Park</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Shopping & Entertainment"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Inox Multiplex Cinema</span>
                  {' '}
                  <span className="landmark-tag">Metro Mall</span>
                  {' '}
                  <span className="landmark-tag">Quality Inn Regency</span>
                  {' '}
                  <span className="landmark-tag">Hotel Kamats</span>
                  {' '}
                  <span className="landmark-tag">Food Zone</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Arterial Roads & Transit"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Dwarka Circle</span>
                  {' '}
                  <span className="landmark-tag">Kathe Galli Signal</span>
                  {' '}
                  <span className="landmark-tag">Nashik - Pune Highway</span>
                  {' '}
                  <span className="landmark-tag">Mumbai - Agra Highway</span>
                  {' '}
                  <span className="landmark-tag">Pakhal Road</span>
                  {' '}
                  <span className="landmark-tag">Bhabha Nagar Road</span>
                  {' '}
                  <span className="landmark-tag">Bodhale Nagar Bus Stop</span>
                </div>
              </div>
              <div style={{ marginTop: "25px" }}>
                <button type="button" className="btn-primary-luxury" style={{ width: "100%", justifyContent: "center" }} data-open-enquiry="" data-enquiry-type="visit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {' '}
                  <span>Get Driving Directions</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="credentials">
          <div className="section-header">
            <div className="section-tag">Professional Stewardship</div>
            <h2 className="section-title">{"Project Consultants & Statutory Approvals"}</h2>
            <p className="section-desc">{' '}Shree Nandan is developed under verified MahaRERA certification, experienced engineering consultancy, and CRISIL rated construction stewardship.{' '}</p>
          </div>
          <div className="consultants-grid">
            <div className="consultant-card">
              <div className="consultant-role">Architect</div>
              <div className="consultant-name">Ar. Umesh Bagul</div>
              <div className="consultant-phone">Ph: 0253 - 2579667</div>
            </div>
            <div className="consultant-card">
              <div className="consultant-role">R.C.C. Designer</div>
              <div className="consultant-name">Er. Bhavesh Patel</div>
              <div className="consultant-phone">Ph: 0253 - 2311756</div>
            </div>
            <div className="consultant-card">
              <div className="consultant-role">Legal Advisor</div>
              <div className="consultant-name">Adv. Subodh Shah</div>
              <div className="consultant-phone">Ph: 0253 - 2312638</div>
            </div>
          </div>
          <div className="rera-box">
            <div className="rera-info">
              <h4>MahaRERA Registered Project</h4>
              <p>
                Official Verification Portal:{' '}
                <strong>maharera.mahaonline.gov.in</strong>
              </p>
            </div>
            <div className="rera-badge-display">{' '}Registration No. : P51600032910{' '}</div>
          </div>
          <div className="founder-story-card" style={{ marginTop: "35px" }}>
            <div className="founder-story-text">
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", marginBottom: "8px" }}>{"B. M. KALE Builders & Land Developers"}</h3>
              <p style={{ color: "var(--nd-charcoal)", fontSize: "0.95rem", marginBottom: "12px" }}>Since 1992 • Member of CREDAI Nashik Metro • CRISIL Rated Construction Company</p>
              <p style={{ fontSize: "0.92rem", color: "var(--nd-slate)", lineHeight: "1.6" }}>
                <strong>Head Office:</strong>
                {' '}101/102, 'Shreenath Enclave', Shreehari Kute Marg, Near Sandeep Hotel, Mumbai Naka, Nashik - 422 002.
                <br />
                <strong>Phones:</strong>
                {' '}0253 2310351 |{' '}
                <strong>Mobile:</strong>
                {' '}94224 74151 / 94225 14151
                <br />
                <strong>Site Address:</strong>
                {' '}Shree Nandan, Near Trikoni Garden, Kathe Galli, Nashik.
                <br />
                <strong>Email:</strong>
                {' '}shreeyog51@gmail.com{' '}
              </p>
              <div style={{ marginTop: "15px" }}>
                <Link to="/projects" className="btn-outline-luxury" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  {' '}
                  <span>Return to All Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="modal-overlay" id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-card">
          <button type="button" className="modal-close-btn" id="modalCloseBtn" aria-label="Close Modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3 className="modal-title" id="modalTitle">Inquire About Shree Nandan</h3>
          <p className="modal-subtitle">Connect directly with our luxury residential advisory team for unit availability, floor plans, and personalized site inspections.</p>
          <form className="enquiry-form" id="enquiryForm">
            <div className="form-group">
              <label htmlFor="clientName">Full Name *</label>
              <input type="text" id="clientName" required placeholder="e.g. Ramesh Kulkarni" />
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
              <label htmlFor="flatInterest">Preferred Unit Configuration</label>
              <select id="flatInterest">
                <option defaultValue="2 BHK (Wing A or Wing B)">2 BHK Luxurious Flat (Wing A or B)</option>
                <option defaultValue="3 BHK (Wing A or Wing B)">3 BHK Luxurious Flat (Wing A or B)</option>
                <option defaultValue="General Site Visit">Schedule a Personal Site Visit</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="clientMessage">Preferred Visit Date / Message</label>
              <textarea id="clientMessage" rows="3" placeholder="Tell us your questions or convenient date..."></textarea>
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

export default function ShreeNandan() {
  const ready = usePageSetup({
    title: "Shree Nandan | 2 & 3 BHK Luxurious Flats | Kathe Galli, Nashik | Shreeyog Builders",
    description: "Official interactive digital brochure for Shree Nandan, 2 & 3 BHK Luxurious Flats near Trikoni Garden, Kathe Galli, Nashik by Shreeyog Builders & Land Developers. MahaRERA No. P51600032910.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeNandanContent /> : null;
}

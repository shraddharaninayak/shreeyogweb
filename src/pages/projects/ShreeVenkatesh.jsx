import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-venkatesh.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-venkatesh.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeVenkateshContent() {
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
          <a href="#overview" className="sidebar-logo-card" title="Shree Venkatesh Park • Return to Overview">
            <img decoding="async" loading="lazy" src="/projects/venkatesh-brochure/assets/venkatesh-logo.webp" alt={"SHREE Venkatesh PARK - 2 & 3 BHK Luxurious Flats"} className="sidebar-logo-img" width={924} height={496} />
          </a>
          <div className="sidebar-location">Khode Nagar, Nashik</div>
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
              <a href="#conveniences" className="sidebar-nav__link">
                <span className="sidebar-nav__num">03</span>
                {' '}
                <span className="sidebar-nav__text">Smart Conveniences</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#floor-plans" className="sidebar-nav__link">
                <span className="sidebar-nav__num">04</span>
                {' '}
                <span className="sidebar-nav__text">Master Floor Plans</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#terrace" className="sidebar-nav__link">
                <span className="sidebar-nav__num">05</span>
                {' '}
                <span className="sidebar-nav__text">Rooftop Terrace Deck</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#specifications" className="sidebar-nav__link">
                <span className="sidebar-nav__num">06</span>
                {' '}
                <span className="sidebar-nav__text">29 Specifications</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#special-features" className="sidebar-nav__link">
                <span className="sidebar-nav__num">07</span>
                {' '}
                <span className="sidebar-nav__text">Special Features</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#location" className="sidebar-nav__link">
                <span className="sidebar-nav__num">08</span>
                {' '}
                <span className="sidebar-nav__text">{"Location & Landmarks"}</span>
              </a>
            </li>
            <li className="sidebar-nav__item">
              <a href="#credentials" className="sidebar-nav__link">
                <span className="sidebar-nav__num">09</span>
                {' '}
                <span className="sidebar-nav__text">{"Consultants & MahaRERA"}</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-actions">
          <a href="/projects/venkatesh-brochure/brochure.pdf" download="Shree-Venkatesh-Park-Brochure.pdf" className="sidebar-btn-download" title="Download Official PDF Brochure">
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
          <img decoding="async" loading="lazy" src="/projects/venkatesh-brochure/assets/venkatesh-logo.webp" alt="Shree Venkatesh Park" className="mobile-bar-logo" width={924} height={496} />
          <div className="mobile-bar-title">
            {' '}Venkatesh Park{' '}
            <span>{"2 & 3 BHK Luxurious Flats"}</span>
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
            <div className="hero-bg-container">
              <img src="/projects/venkatesh-brochure/assets/images/venkatesh-cover.webp" alt="Shree Venkatesh Park Grand Elevation" className="hero-bg-img" width={2880} height={2016} fetchPriority="high" />
              <div className="hero-gradient-overlay"></div>
            </div>
            <div className="hero-content">
              <div className="hero-badge-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                {' '}
                <span>{"2 & 3 BHK Luxurious Flats • Khode Nagar"}</span>
              </div>
              <h1 className="hero-title">
                {' '}Shree Venkatesh Park{' '}
                <span>Luxury You Truly Deserve</span>
              </h1>
              <p className="hero-tagline">{' '}Thoughtfully planned two-wing landmark residential enclave situated behind Ashoka Universal School on an expansive 18.00-metre wide road. Where smart convenience blends seamlessly with relaxed comfort.{' '}</p>
              <div className="hero-meta-row">
                <div className="hero-meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {' '}
                  <span>Behind Ashoka School, Near Aayappa Mandir, Khode Nagar</span>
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
                  <span>{"Wing A & Wing B • 18.00 M Road Frontage"}</span>
                </div>
                <div className="hero-meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  {' '}
                  <span>MahaRERA: P51600025353</span>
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
                <a href="/projects/venkatesh-brochure/brochure.pdf" download="Shree-Venkatesh-Park-Brochure.pdf" className="btn-secondary-luxury">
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
              <div className="stat-num">{"2 & 3 BHK"}</div>
              <div className="stat-label">Luxurious Homes</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">2 Wings</div>
              <div className="stat-label">{"Wing A & Wing B"}</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">18.00 M</div>
              <div className="stat-label">Wide Proposed Road</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">Rooftop</div>
              <div className="stat-label">Terrace Lifestyle Deck</div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="legacy">
          <div className="section-header">
            <div className="section-tag">{"Trust & Reputation Since 1992"}</div>
            <h2 className="section-title">{"Built on Rock-Solid Experience & Reliability"}</h2>
            <p className="section-desc">{' '}{"Shreeyog Builders & Developers (B. M. Kale Builders & Land Developers) was formed with a vision to change the face of property development in Nashik, maintaining unswerving commitment to architectural excellence."}{' '}</p>
          </div>
          <div className="legacy-grid">
            <div className="legacy-text">
              <p>
                {' '}With over{' '}
                <strong>28 years of rock-solid experience</strong>
                , Shreeyog Builders has built an unshakeable reputation creating landmark residential and commercial developments across Nashik's prime corridors: Mumbai Naka, Bhabha Nagar, Gangapur Road, Govind Nagar, Indira Nagar, Deepali Nagar, Kamathwada, Bodhale Nagar, Rane Nagar, and Rajiv Nagar.{' '}
              </p>
              <p>{' '}Our constant focus on meticulous planning, superior design, modern amenities, excellence in quality, and timely completion has made the Shreeyog name synonymous with reliability.{' '}</p>
              <div className="pillars-grid">
                <div className="pillar-card">
                  <div className="pillar-title">Quality Construction</div>
                  <div className="pillar-desc">Natural red soil brick or eco-light block masonry with robust RCC earthquake-resistant structure.</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Transparent Deals</div>
                  <div className="pillar-desc">Clear title, full legal scrutiny, CRISIL rating, and verified MahaRERA registration (P51600025353).</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Customer's Satisfaction</div>
                  <div className="pillar-desc">Enduring value creation, customer-centric planning, and post-possession peace of mind.</div>
                </div>
                <div className="pillar-card">
                  <div className="pillar-title">Social Awareness</div>
                  <div className="pillar-desc">Net metering solar power, separate flushing tanks to preserve NMC drinking water, and lush green open spaces.</div>
                </div>
              </div>
            </div>
            <div className="legacy-card-highlight">
              <span className="legacy-badge">Developer Philosophy</span>
              <div className="legacy-quote">{' '}“We always believe in creating a whole new way of comfort and luxury living. Understanding customer needs is what has driven us to create residential projects equipped with all lifestyle amenities that today's customer requires.”{' '}</div>
              <div className="legacy-cite">
                <strong>{"B. M. KALE Builders & Land Developers"}</strong>
                <br />
                {' '}Since 1992 • Nashik, Maharashtra{' '}
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="conveniences">
          <div className="section-header">
            <div className="section-tag">Thoughtful Living</div>
            <h2 className="section-title">Seamlessly Blending Casual Comfort with Smart Conveniences</h2>
            <p className="section-desc">{' '}At 'ShreeVenkatesh Park' we build it to perfection, seamlessly blending casual comfort with thoughtful and smart conveniences with all lifestyle amenities that today's customer requires.{' '}</p>
          </div>
          <div className="plan-display-grid">
            <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/elevation-render.webp">
              <img src="/projects/venkatesh-brochure/assets/images/elevation-render.webp" alt="Shree Venkatesh Park Perspective View" className="plan-img" width={1800} height={1900} loading="lazy" decoding="async" />
              <div className="zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                {' '}Click to Enlarge Architectural View{' '}
              </div>
            </div>
            <div className="plan-details-box">
              <h3>A Warm Sanctuary to Return To</h3>
              <p>{' '}Even the vastly-travelled would agree that there is nothing like the welcoming warmth of a home. No matter what your circumstances or identity outside, when you're home; all you need is oodles of comfort and pampering.{' '}</p>
              <p>{' '}No matter how much you achieve in life, there is nothing compared to a warm home to come back to. No matter what your dreams or ambitions, your mind shall always be at peace and your heart cozy only in your very own home.{' '}</p>
              <div style={{ marginTop: "25px" }}>
                <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                  <span>Book Site Inspection</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="floor-plans">
          <div className="section-header">
            <div className="section-tag">Architectural Blueprints</div>
            <h2 className="section-title">{"Master Floor Plans & Unit Dimensions"}</h2>
            <p className="section-desc">{' '}Inspect the complete layout of Shree Venkatesh Park: from the basement parking ramps and ground-floor commercial shops to the 1st through 6th floor typical residential layouts for Wing A and Wing B.{' '}</p>
          </div>
          <div className="plans-wrapper">
            <div className="plan-tabs">
              <button type="button" className="plan-tab-btn active" data-tab="tab-typical">Typical Floor Plan (1st–6th)</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-wing-a">{"Wing A (2 & 3 BHK)"}</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-wing-b">{"Wing B (2 & 3 BHK)"}</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-ground">Ground Floor Commercial</button>
              <button type="button" className="plan-tab-btn" data-tab="tab-basement">Basement Parking Plan</button>
            </div>
            <div className="plan-panel active" id="tab-typical">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/typical-floor-plan.webp">
                  <img src="/projects/venkatesh-brochure/assets/images/typical-floor-plan.webp" alt="Typical 1st to 6th Floor Plan" className="plan-img" width={2880} height={2016} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Full Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>Typical Floor Layout (1st to 6th)</h3>
                  <p>{"Two grand wings (Wing A & Wing B) separated by wide landscaped landings, independent elevator cores (2.0m x 2.0m), and dual staircases facing the 18.00m approach road."}</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Floor Feature</th>
                        <th>Specification</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Wings</td>
                        <td>{"Wing A & Wing B (Twin Core Layout)"}</td>
                      </tr>
                      <tr>
                        <td>Typologies</td>
                        <td>{"2 BHK & 3 BHK Luxurious Residences"}</td>
                      </tr>
                      <tr>
                        <td>Elevators</td>
                        <td>2 Automatic Elevators (2.0m x 2.0m) with Genset</td>
                      </tr>
                      <tr>
                        <td>Sit-Out Balconies</td>
                        <td>Private Sit-outs (10'0" x 6'0" / 5'5" x 10'0")</td>
                      </tr>
                      <tr>
                        <td>Road Width</td>
                        <td>18.00 Metres Wide Road Frontage</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="pricing">
                    <span>Request Unit Pricing</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-wing-a">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/unit-plan-wing-a.webp">
                  <img src="/projects/venkatesh-brochure/assets/images/unit-plan-wing-a.webp" alt="Wing A 2 and 3 BHK Unit Plan" className="plan-img" width={1450} height={2000} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Dimensions{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Wing A Residences (2 & 3 BHK)"}</h3>
                  <p>Features generous living spaces, dedicated dining alcoves, separate utility terraces, and attached master bedroom balconies.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Room Space</th>
                        <th>Clear Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td>15'0" x 10'0" / 10'0" x 16'0"</td>
                      </tr>
                      <tr>
                        <td>Private Sit-Out</td>
                        <td>10'0" x 6'0" / 5'5" x 10'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen / Dining</td>
                        <td>8'6" x 15'0" with Utility 8'6" x 4'3"</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td>12'6" x 10'0" (Toilet 7'0" x 4'5")</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>10'2" x 10'0" / 10'0" x 12'0"</td>
                      </tr>
                      <tr>
                        <td>Common Bath / Toilet</td>
                        <td>7'0" x 4'0" / 4'0" x 6'8" Full Dado</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Book a Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-wing-b">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/unit-plan-wing-b.webp">
                  <img src="/projects/venkatesh-brochure/assets/images/unit-plan-wing-b.webp" alt="Wing B 2 and 3 BHK Unit Plan" className="plan-img" width={1480} height={2000} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Dimensions{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Wing B Residences (2 & 3 BHK)"}</h3>
                  <p>Designed with three-sided natural light and ventilation, wide sit-outs overlooking landscaped grounds, and modern ergonomic kitchens.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Room Space</th>
                        <th>Clear Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Living Room</td>
                        <td>15'0" x 10'0" / 10'0" x 16'0"</td>
                      </tr>
                      <tr>
                        <td>Sit-Out Balcony</td>
                        <td>5'5" x 10'0" / 10'0" x 6'0"</td>
                      </tr>
                      <tr>
                        <td>Kitchen / Dining</td>
                        <td>12'0" x 8'3" (Utility 4'2" x 8'3")</td>
                      </tr>
                      <tr>
                        <td>Master Bedroom</td>
                        <td>13'0" x 10'0" (Toilet 7'0" x 4'6")</td>
                      </tr>
                      <tr>
                        <td>Bedroom 2</td>
                        <td>12'0" x 10'0" (Balcony 4'0" x 6'6")</td>
                      </tr>
                      <tr>
                        <td>Flooring</td>
                        <td>800mm x 800mm Vitrified Tiles</td>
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
                <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/ground-floor-plan.webp">
                  <img src="/projects/venkatesh-brochure/assets/images/ground-floor-plan.webp" alt={"Ground Floor Commercial Shops & Entry Plan"} className="plan-img" width={1530} height={2000} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Commercial Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Ground Floor Commercial & Access"}</h3>
                  <p>Front-facing commercial showroom spaces (Shops S-1 to S-8) on the 18.00m road, wide vehicle driveway, watchman cabin, and gated residential entry.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Commercial Unit</th>
                        <th>Dimensions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{"Shops S-1 & S-8"}</td>
                        <td>10'0" x 22'3" (Road Facing)</td>
                      </tr>
                      <tr>
                        <td>Shops S-2, S-4, S-5, S-7</td>
                        <td>10'2" x 23'7"</td>
                      </tr>
                      <tr>
                        <td>{"Shops S-3 & S-6"}</td>
                        <td>8'6" x 17'2"</td>
                      </tr>
                      <tr>
                        <td>Watchman's Room</td>
                        <td>8'0" x 10'0" with Attached Toilet (4'0" x 6'8")</td>
                      </tr>
                      <tr>
                        <td>Elevator Landings</td>
                        <td>2 Dual Elevators (2.0m x 2.0m)</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="pricing">
                    <span>Inquire About Commercial / Residential</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="plan-panel" id="tab-basement">
              <div className="plan-display-grid">
                <div className="plan-image-box" data-lightbox="/projects/venkatesh-brochure/assets/images/basement-floor-plan.webp">
                  <img src="/projects/venkatesh-brochure/assets/images/basement-floor-plan.webp" alt="Basement Parking Layout" className="plan-img" width={1450} height={2000} loading="lazy" decoding="async" />
                  <div className="zoom-hint">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    {' '}Click to Enlarge Basement Plan{' '}
                  </div>
                </div>
                <div className="plan-details-box">
                  <h3>{"Basement Parking & Utilities"}</h3>
                  <p>Comprehensive underground parking bays with wide two-way ramp, dedicated generator backup room (G.SET), and direct elevator connectivity to all residential floors.</p>
                  <table className="room-schedule-table">
                    <thead>
                      <tr>
                        <th>Facility</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Vehicular Access</td>
                        <td>Wide Two-Way Ramp Up / Down</td>
                      </tr>
                      <tr>
                        <td>Power Backup</td>
                        <td>{"Generator Set (G.SET) for Elevators & Pumps"}</td>
                      </tr>
                      <tr>
                        <td>Elevator Access</td>
                        <td>{"Direct Basement Core Access for Wing A & B"}</td>
                      </tr>
                      <tr>
                        <td>Security</td>
                        <td>{"CCTV Monitoring & Well-Lit Driveways"}</td>
                      </tr>
                    </tbody>
                  </table>
                  <button type="button" className="btn-primary-luxury" data-open-enquiry="" data-enquiry-type="visit">
                    <span>Book a Site Inspection</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="terrace">
          <div className="section-header">
            <div className="section-tag">Open Air Indulgence</div>
            <h2 className="section-title">{"Rooftop Terrace Floor View & Lifestyle Amenities"}</h2>
            <p className="section-desc">{' '}The rooftop of Shree Venkatesh Park is conceived as an elevated leisure retreat with panoramic vistas of Nashik, featuring dedicated zones for health, athletics, and social gatherings.{' '}</p>
          </div>
          <div className="terrace-grid">
            <div className="terrace-visual" data-lightbox="/projects/venkatesh-brochure/assets/images/terrace-lifestyle-render.webp">
              <img src="/projects/venkatesh-brochure/assets/images/terrace-lifestyle-render.webp" alt="Shree Venkatesh Park Rooftop Terrace View" className="terrace-img" width={2800} height={1750} loading="lazy" decoding="async" />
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
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Pergola & Gazebo Sitting Space"}</h4>
                  <p>Comfortable shaded seating cabanas designed for family chats, reading, and evening social interactions.</p>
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
                  <h4>Outdoor Green Gym</h4>
                  <p>Open-air workout and fitness apparatus placed under fresh morning breezes for healthy daily exercise.</p>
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
                  <h4>{"Yoga Space & Paved Walkway"}</h4>
                  <p>East-facing peaceful yoga area surrounded by decorative flower beds and continuous perimeter walking tracks.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M4.93 4.93l4.24 4.24" />
                    <path d="M14.83 14.83l4.24 4.24" />
                    <path d="M14.83 9.17l4.24-4.24" />
                    <path d="M4.93 19.07l4.24-4.24" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>Basketball Practice Ring</h4>
                  <p>Dedicated rooftop basketball hoop for active teenagers and sports enthusiasts to enjoy casual shoots.</p>
                </div>
              </div>
              <div className="terrace-fcard">
                <div className="tf-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="tf-info">
                  <h4>{"Party Wash Basin & Water Arrangement"}</h4>
                  <p>Dedicated plumbing and wash basin setup on the top terrace for small family parties and festive gatherings.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="specifications">
          <div className="section-header">
            <div className="section-tag">Uncompromising Craftsmanship</div>
            <h2 className="section-title">29 Authentic Technical Specifications</h2>
            <p className="section-desc">{' '}Every component at Shree Venkatesh Park has been engineered for enduring durability, hassle-free maintenance, and premium lifestyle convenience.{' '}</p>
          </div>
          <div className="specs-container">
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </svg>
                </div>
                {' '}{"Structure & Flooring"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Brick work done in natural red soil brick or Eco light blocks.</li>
                <li className="spec-item">Flooring 800mm x 800mm vitrified tiles of well known brand.</li>
                <li className="spec-item">Internal colouring with Asian Paints Tractor Emulsion.</li>
                <li className="spec-item">External paint with Asian Paints Apex weather protect.</li>
                <li className="spec-item">Entrance lobby with safety gate.</li>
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
                <li className="spec-item">L shape or parallel granite kitchen platform with full dado.</li>
                <li className="spec-item">Kitchen trolley in SS (Stainless Steel) make.</li>
                <li className="spec-item">Aquaguard water purifier included in kitchen.</li>
                <li className="spec-item">Dedicated cloth dryer stand provided for each home.</li>
                <li className="spec-item">{"Separate washing & utility terrace area."}</li>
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
                <li className="spec-item">Each toilet provided with full height glazed ceramic dado.</li>
                <li className="spec-item">Geyser system installed in every toilet.</li>
                <li className="spec-item">ISI mark PVC plumbing material and Jaquar fittings.</li>
                <li className="spec-item">All toilets and windows framed with polished granite.</li>
                <li className="spec-item">Mirror arrangement on basin area with bath accessories for each flat.</li>
                <li className="spec-item">Separate overhead water tank for flushing to preserve NMC drinking water.</li>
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
                {' '}{"Doors, Windows & Security"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Good quality of M.S. security gate for main entrance door.</li>
                <li className="spec-item">All door shutters of bedroom and main door are laminated on both sides.</li>
                <li className="spec-item">3 Track anodised sliding windows with mosquito net.</li>
                <li className="spec-item">CCTV surveillance across all strategic building zones.</li>
                <li className="spec-item">Watchman room with attached toilet.</li>
              </ul>
            </div>
            <div className="spec-category-card">
              <div className="spec-cat-title">
                <div className="spec-cat-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                {' '}{"Electrical & Move-In Setup"}{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Provision for inverter wiring for the entire home.</li>
                <li className="spec-item">{"Provision for A/C copper piping & electrical conduit."}</li>
                <li className="spec-item">Provision of decorative false ceiling in living hall.</li>
                <li className="spec-item">Entire home enlightened with tube light set, designer bulbs, fan, shoe rack, etc.</li>
                <li className="spec-item">Curtain rods with curtains provided for entire home.</li>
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
                  </svg>
                </div>
                {' '}Building Infrastructure{' '}
              </div>
              <ul className="spec-list">
                <li className="spec-item">Automatic 6 person lift with dedicated genset power backup.</li>
                <li className="spec-item">Net metering for common light (zero common electricity bill).</li>
                <li className="spec-item">Separate allocated car parking for each residence.</li>
                <li className="spec-item">Separate personalized letter box and nameplate for each home.</li>
                <li className="spec-item">Common Tata Sky satellite connection for the building.</li>
                <li className="spec-item">Top terrace with wash basin and water arrangement for gatherings.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="special-features">
          <div className="section-header">
            <div className="section-tag">Distinctive Amenities</div>
            <h2 className="section-title">Special Features at Shree Venkatesh Park</h2>
            <p className="section-desc">{' '}Highlighted amenities featured in the official brochure designed to enrich every resident's everyday wellbeing.{' '}</p>
          </div>
          <div className="special-features-grid">
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 20V10" />
                  <path d="M12 20V4" />
                  <path d="M6 20v-6" />
                </svg>
              </div>
              <div className="sfeat-name">Green Gym</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a10 10 0 0 0-10 10c0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </div>
              <div className="sfeat-name">Green Lawn</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M4.93 4.93l4.24 4.24" />
                  <path d="M14.83 14.83l4.24 4.24" />
                  <path d="M14.83 9.17l4.24-4.24" />
                  <path d="M4.93 19.07l4.24-4.24" />
                </svg>
              </div>
              <div className="sfeat-name">Basketball Ring</div>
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
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div className="sfeat-name">Gazebo</div>
            </div>
            <div className="sfeat-card">
              <div className="sfeat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="sfeat-name">Flower Bed</div>
            </div>
          </div>
        </section>
        <section className="brochure-section" id="location">
          <div className="section-header">
            <div className="section-tag">Convenient Khode Nagar Address</div>
            <h2 className="section-title">{"Prime Location & Nearby Educational Hubs"}</h2>
            <p className="section-desc">{' '}Situated behind Ashoka Universal School and near Aayappa Mandir in Khode Nagar. Offering instantaneous reach to premier schools, top hospitals, entertainment hubs, and the Nashik-Pune expressway.{' '}</p>
          </div>
          <div className="location-grid">
            <div className="location-map-wrap" data-lightbox="/projects/venkatesh-brochure/assets/images/khode-nagar-location-map.webp">
              <img src="/projects/venkatesh-brochure/assets/images/khode-nagar-location-map.webp" alt="Shree Venkatesh Park Location Plan" className="location-map-img" width={2880} height={1986} loading="lazy" decoding="async" />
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
                <div className="landmark-group-title">Premier Schools</div>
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
                  <span className="landmark-tag">Local Market</span>
                  {' '}
                  <span className="landmark-tag">Quality Inn Regency</span>
                  {' '}
                  <span className="landmark-tag">Hotel Kamats</span>
                </div>
              </div>
              <div className="landmark-group">
                <div className="landmark-group-title">{"Arterial Roads & Transit"}</div>
                <div className="landmark-tags">
                  <span className="landmark-tag">Nashik - Pune Road</span>
                  {' '}
                  <span className="landmark-tag">Ashoka Marg</span>
                  {' '}
                  <span className="landmark-tag">Wadala Road</span>
                  {' '}
                  <span className="landmark-tag">Pakhal Road</span>
                  {' '}
                  <span className="landmark-tag">Kathe Galli Signal</span>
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
            <div className="section-tag">Professional Excellence</div>
            <h2 className="section-title">{"Project Consultants & Statutory Approvals"}</h2>
            <p className="section-desc">{' '}Shree Venkatesh Park is developed under experienced engineering stewardship with verified MahaRERA certification, CRISIL ratings, and CREDAI affiliation.{' '}</p>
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
            <div className="rera-badge-display">{' '}Registration No. : P51600025353{' '}</div>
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
          <h3 className="modal-title" id="modalTitle">Inquire About Shree Venkatesh Park</h3>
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
                <option defaultValue="Commercial Shop">Ground Floor Commercial Shop (S-1 to S-8)</option>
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

export default function ShreeVenkatesh() {
  const ready = usePageSetup({
    title: "Shree Venkatesh Park | 2 & 3 BHK Luxurious Flats | Khode Nagar, Nashik | Shreeyog Builders",
    description: "Official interactive digital brochure for Shree Venkatesh Park, 2 & 3 BHK Luxurious Flats behind Ashoka School, Near Aayappa Mandir, Khode Nagar, Nashik by Shreeyog Builders & Developers. MahaRERA No. P51600025353.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeVenkateshContent /> : null;
}

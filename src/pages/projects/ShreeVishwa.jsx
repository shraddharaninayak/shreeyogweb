import { Link } from 'react-router-dom';
import ProjectTopLinks from '../../components/ProjectTopLinks';
import css from '../../styles/projects/shree-vishwa.css?url';
import usePageSetup from '../../hooks/usePageSetup.js';
import useBrochureBehavior from '../../hooks/useBrochureBehavior.js';
import legacyInit from './behavior/shree-vishwa.js';

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..800;1,400..600&family=Manrope:wght@300..700&display=swap";

function ShreeVishwaContent() {
  const ref = useBrochureBehavior(legacyInit);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <header className="brochure-mobile-header" id="mobileHeader">
        <button type="button" className="mobile-menu-btn" id="sidebarToggle" aria-label="Open Navigation Menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="mobile-header-brand">Shree Vishwa</div>
        <ProjectTopLinks />
        <div className="mobile-header-actions">
          <a href="/projects/vishwa-brochure/brochure.pdf" download="Shree-Vishwa-Brochure.pdf" className="mobile-header-btn" title="Download Brochure">
            <span>PDF</span>
          </a>
          <button type="button" className="mobile-header-btn" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vishwa">
            <span>Visit</span>
          </button>
        </div>
      </header>
      <div className="sidebar-backdrop" id="sidebarBackdrop"></div>
      <div className="brochure-page">
        <aside className="brochure-sidebar" id="brochureSidebar" aria-label="Project Brochure Navigation">
          <button type="button" className="sidebar-close-btn" id="sidebarClose" aria-label="Close Navigation Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="sidebar-branding">
            <a href="#overview" className="sidebar-logo-card" title="Shree Vishwa — Return to Overview">
              <img decoding="async" loading="lazy" src="/projects/vishwa-brochure/assets/shree-vishwa-logo.webp" alt={"Shree Vishwa 2 & 3 BHK Premium Residency"} className="sidebar-logo-img" width={988} height={488} />
            </a>
            <div className="sidebar-location">Bodhale Nagar, Nashik</div>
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
                  <span className="sidebar-nav__text">{"Legacy & City"}</span>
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
                <a href="#interiors" className="sidebar-nav__link">
                  <span className="sidebar-nav__num">04</span>
                  {' '}
                  <span className="sidebar-nav__text">Living Spaces</span>
                </a>
              </li>
              <li className="sidebar-nav__item">
                <a href="#amenities" className="sidebar-nav__link">
                  <span className="sidebar-nav__num">05</span>
                  {' '}
                  <span className="sidebar-nav__text">Campus Amenities</span>
                </a>
              </li>
              <li className="sidebar-nav__item">
                <a href="#ground-plan" className="sidebar-nav__link">
                  <span className="sidebar-nav__num">06</span>
                  {' '}
                  <span className="sidebar-nav__text">Ground Floor Plan</span>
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
                <a href="#typical-plan" className="sidebar-nav__link">
                  <span className="sidebar-nav__num">08</span>
                  {' '}
                  <span className="sidebar-nav__text">Typical Floor Plan</span>
                </a>
              </li>
              <li className="sidebar-nav__item">
                <a href="#unit-plans" className="sidebar-nav__link">
                  <span className="sidebar-nav__num">09</span>
                  {' '}
                  <span className="sidebar-nav__text">{"Unit Plans (2 & 3 BHK)"}</span>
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
                  <span className="sidebar-nav__text">Regulatory Compliance</span>
                </a>
              </li>
            </ul>
          </nav>
          <div className="sidebar-footer">
            <Link to="/" className="sidebar-btn-return">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3 11l9-8 9 8M5 10v10h14V10" />
              </svg>
              {' '}
              <span>Home</span>
            </Link>
            <Link to="/projects" className="sidebar-btn-return" title="Return to Projects Catalog">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {' '}
              <span>All Projects</span>
            </Link>
            <div className="sidebar-actions">
              <a href="/projects/vishwa-brochure/brochure.pdf" download="Shree-Vishwa-Brochure.pdf" className="sidebar-action-btn sidebar-action-btn--outline" title="Download Original PDF Brochure">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {' '}
                <span>Download PDF</span>
              </a>
              <button type="button" className="sidebar-action-btn sidebar-action-btn--primary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vishwa">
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
        <main className="brochure-main-area">
          <header className="brochure-header" id="brochureHeader">
            <div className="header-meta-left">
              <ProjectTopLinks />
              <Link to="/projects" className="header-back-link">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                {' '}
                <span>Back to Projects</span>
              </Link>
              <div className="header-rera-badge">
                <span>MahaRERA:</span>
                {' '}
                <strong>P51600008780</strong>
              </div>
            </div>
            <div className="header-actions-right">
              <a href="/projects/vishwa-brochure/brochure.pdf" download="Shree-Vishwa-Brochure.pdf" className="btn-header-action btn-header-action--download">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {' '}
                <span>Download Brochure (PDF)</span>
              </a>
              <button type="button" className="btn-header-action btn-header-action--visit" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vishwa">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {' '}
                <span>Book Site Visit</span>
              </button>
            </div>
          </header>
          <section className="hero-vishwa" id="overview">
            <div className="hero-grid">
              <div className="hero-content">
                <div className="hero-content__pill">
                  <span className="hero-content__pill-dot"></span>
                  {' '}
                  <span className="hero-content__pill-text">Delivered Landmark • Bodhale Nagar</span>
                </div>
                <h1 className="hero-headline">
                  {' '}Real Lifestyle with{' '}
                  <em>Real Luxury...</em>
                </h1>
                <p className="hero-tagline">
                  {' '}Welcome to{' '}
                  <strong>Shree Vishwa</strong>
                  {", a prestigious 11-storey residential enclave offering thoughtfully planned 2 & 3 BHK premium residences. Experience the optimum utility of space, pure comfort, and privacy engineered with Vastu Shastra compliance."}{' '}
                </p>
                <div className="hero-actions">
                  <a href="/projects/vishwa-brochure/brochure.pdf" download="Shree-Vishwa-Brochure.pdf" className="hero-btn hero-btn--primary">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {' '}
                    <span>Download Brochure</span>
                  </a>
                  <button type="button" className="hero-btn hero-btn--secondary" data-open-enquiry="" data-enquiry-type="visit" data-project-name="Shree Vishwa">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {' '}
                    <span>Schedule Visit</span>
                  </button>
                </div>
                <div className="hero-metrics">
                  <div className="metric-item">
                    <div className="metric-val">11</div>
                    <div className="metric-label">Storeys Architecture</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-val">{"2 & 3"}</div>
                    <div className="metric-label">BHK Premium Residences</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-val">25+</div>
                    <div className="metric-label">Years Builder Reputation</div>
                  </div>
                </div>
              </div>
              <div className="hero-media-card">
                <img src="/projects/vishwa-brochure/assets/images/street-elevation.webp" alt="Shree Vishwa Grand Architectural Elevation" className="hero-media-img" width={2540} height={1728} fetchPriority="high" />
                <div className="hero-media-badge">Architectural Elevation • Bodhale Nagar</div>
              </div>
            </div>
          </section>
          <section className="brochure-section brochure-section--alt" id="legacy">
            <div className="brochure-section-inner">
              <div className="legacy-grid">
                <div className="legacy-text">
                  <div className="section-label">{"Vision & Heritage"}</div>
                  <h2 className="section-title">A City with Spirituality.. Cool Climate.. Becoming a Smart City.</h2>
                  <p>{' '}Nashik in the modern age has transformed dynamically across agriculture, industrialisation, construction, and education to mark its presence on the international map. The city boasts abundant water, round-the-clock power, and superior arterial roads to effortlessly handle rising transit.{' '}</p>
                  <p>{' '}With its cozy, pleasant climate and lush green landscape, Nashik stands as one of India's most sacred and culturally profound destinations — situated merely 185 km from Mumbai, 200 km from Pune, and 80 km from the sacred shrine of Shri Saibaba's Shirdi. Known as Maharashtra's fastest-developing city and 'Tomorrow’s Metro', business leaders and homeowners alike are choosing Nashik for enduring lifestyle excellence.{' '}</p>
                  <div className="legacy-highlight-box">
                    <p>{' '}{"“Shreeyog Builders & Developers was established with a singular vision: to redefine property development in Nashik. With over 25 years of concrete expertise across Indira Nagar, Gangapur Road, Govind Nagar, Deepali Nagar, Bhabha Nagar, Bodhale Nagar & Rajiv Nagar, our landmarks stand for quality, transparency, and enduring trust.”"}{' '}</p>
                  </div>
                </div>
                <div className="legacy-image-frame">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/godaghat-sunset.webp" alt="Nashik Godaghat Cultural Heritage Sunset" loading="lazy" width={2682} height={1728} />
                  <div className="legacy-image-caption">Nashik Godaghat • Cultural Heart of the City</div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section" id="architecture">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">{"Master Planning & Aerial Splendor"}</div>
                <h2 className="section-title">A Real Lifestyle with Real Luxury...</h2>
                <p className="section-lead">{' '}Surrounded by the salubrious environs of Nashik, Shree Vishwa is situated just minutes from the Nashik-Pune Highway, placing top schools, colleges, premier medical hubs, and shopping destinations right at your doorstep.{' '}</p>
              </div>
              <div className="arch-grid">
                <div className="arch-card">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/aerial-elevation.webp" alt="Shree Vishwa Aerial 3D Render" loading="lazy" width={2610} height={1728} />
                </div>
                <div className="arch-content">
                  <p style={{ fontSize: "1.05rem", lineHeight: "1.8", color: "var(--nk-slate)", marginBottom: "1.5rem" }}>
                    {' '}Experience uniqueness that is planned to accommodate every family member. Every individual residence is sculpted to optimize functional utility, spacious privacy, and natural illumination, adhering strictly to the ancient science of{' '}
                    <strong>Vastu Shastra</strong>
                    .{' '}
                  </p>
                  <p style={{ fontSize: "1.05rem", lineHeight: "1.8", color: "var(--nk-slate)", marginBottom: "2rem" }}>{' '}Mindfully integrated with sustainable infrastructure standards, the project features eco-conscious systems including Rain Water Harvesting, advanced Lightning Arresters, and specialized multi-floor Garbage Chutes.{' '}</p>
                  <div className="arch-features-list">
                    <div className="arch-feature-item">
                      <div className="arch-feature-title">Vastu Compliant</div>
                      <div className="arch-feature-desc">Scientific orientation promoting peace, harmony, and positive energy flow.</div>
                    </div>
                    <div className="arch-feature-item">
                      <div className="arch-feature-title">Eco Infrastructure</div>
                      <div className="arch-feature-desc">Integrated Rain Water Harvesting conserving precious groundwater reserves.</div>
                    </div>
                    <div className="arch-feature-item">
                      <div className="arch-feature-title">Lightning Arrester</div>
                      <div className="arch-feature-desc">Comprehensive electrical safety grounding protecting all 11 storeys.</div>
                    </div>
                    <div className="arch-feature-item">
                      <div className="arch-feature-title">Garbage Chutes</div>
                      <div className="arch-feature-desc">Hygienic multi-tier waste management chutes on each residential floor.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section brochure-section--alt" id="interiors">
            <div className="brochure-section-inner">
              <div className="interior-showcase">
                <div className="interior-media">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/living-interior.webp" alt="Shree Vishwa Luxurious Living Room Interior" loading="lazy" width={2752} height={1728} />
                </div>
                <div className="interior-details">
                  <div className="section-label">Refined Living Environments</div>
                  <h2 className="section-title">Your Home. Truly Your Haven of Tranquility.</h2>
                  <p style={{ fontSize: "1.05rem", lineHeight: "1.8", color: "var(--nk-slate)", marginBottom: "1.8rem" }}>{' '}Most people define a 'home' as their refuge from the stresses of the outer world — a serene sanctuary away from the city's hustle and bustle where you spend precious moments doing what you cherish. At Shree Vishwa, grand experiences are delivered in the warmest proportions.{' '}</p>
                  <div className="interior-features-grid">
                    <div className="interior-feat">
                      <div className="interior-feat-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="interior-feat-text">
                        <h4>{"Generous Living & Dining Proportions"}</h4>
                        <p>Open 14'0" × 15'0" living zones seamlessly expanding into dedicated sit-outs and fresh air balconies.</p>
                      </div>
                    </div>
                    <div className="interior-feat">
                      <div className="interior-feat-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="interior-feat-text">
                        <h4>Ergonomic Culinary Kitchens</h4>
                        <p>Granite L-shape or twin platform service counters with stainless steel sink and full-height glazed wall dado.</p>
                      </div>
                    </div>
                    <div className="interior-feat">
                      <div className="interior-feat-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="interior-feat-text">
                        <h4>Master Suite Privacy</h4>
                        <p>Well-zoned master and secondary bedrooms featuring concealed plumbing, wall mixers, and designer sanitaryware.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section" id="amenities">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">{"Enriched Recreation & Leisure"}</div>
                <h2 className="section-title">A Most Modern Lifestyle.. with Amenities That's Truly Elegant.</h2>
                <p className="section-lead">{' '}A home encircled by ardent beauty. At Shree Vishwa, you'll add profound meaning to life by indulging in exclusive recreations — whether enjoying a quiet moment alone in the landscaped garden or engaging in vibrant campus sports.{' '}</p>
              </div>
              <div className="amenities-master-grid">
                <div className="amenities-large-card">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/garden-campus.webp" alt={"Shree Vishwa Garden Campus & Play Courts"} loading="lazy" width={2681} height={1728} />
                </div>
                <div className="amenities-photo-strip">
                  <div className="amenity-photo-card">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/sitting-space.webp" alt="Illuminated Garden Sitting Space" loading="lazy" width={635} height={328} />
                    <div className="amenity-photo-title">Sitting Space</div>
                  </div>
                  <div className="amenity-photo-card">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/lawn.webp" alt="Manicured Green Lawn" loading="lazy" width={635} height={311} />
                    <div className="amenity-photo-title">Manicured Lawn</div>
                  </div>
                  <div className="amenity-photo-card">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/stage.webp" alt={"Amphitheater & Cultural Stage"} loading="lazy" width={635} height={311} />
                    <div className="amenity-photo-title">Amphitheater Stage</div>
                  </div>
                </div>
              </div>
              <div className="amenities-checklist-grid">
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Landscaped Garden</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Illuminated Sitting Space</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Lush Party Lawn</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Community Stage</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Outdoor Green Gym</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Children's Play Equipment</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Multipurpose Court</div>
                </div>
                <div className="amenity-check-card">
                  <div className="amenity-check-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="amenity-check-title">Practice Net Cricket</div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section brochure-section--alt" id="ground-plan">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">{"Site Planning & Circulation"}</div>
                <h2 className="section-title">A Dream Lifestyle with Comprehensive Facilities</h2>
                <p className="section-lead">{' '}The ground floor layout integrates seamless dual entrance lobbies for Wing A and Wing B, covered vehicular bays, dedicated parking for each flat, an STP plant, and immediate connectivity to the 18.00-meter wide municipal roadway.{' '}</p>
              </div>
              <div className="ground-plan-wrapper">
                <div className="ground-photos-col">
                  <div className="ground-photo-item">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/children-play.webp" alt="Children's Play Area" loading="lazy" width={635} height={328} />
                    <div className="amenity-photo-title">Children's Play Area</div>
                  </div>
                  <div className="ground-photo-item">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/multipurpose-court.webp" alt="Multipurpose Court" loading="lazy" width={635} height={311} />
                    <div className="amenity-photo-title">Multipurpose Sports Court</div>
                  </div>
                  <div className="ground-photo-item">
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/amenities/net-cricket.webp" alt="Net Cricket Facility" loading="lazy" width={635} height={311} />
                    <div className="amenity-photo-title">Net Cricket Enclosure</div>
                  </div>
                </div>
                <div className="ground-blueprint-card">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/ground-floorplan.webp" alt="Shree Vishwa Ground Floor Master Plan" data-zoom-img="/projects/vishwa-brochure/assets/images/ground-floorplan.webp" data-zoom-caption={"Ground Floor Layout Plan • 18.00m Wide Road Access, Dual Lobbies & Amenities • Shree Vishwa"} loading="lazy" width={2399} height={1589} />
                  <div className="blueprint-zoom-hint" data-zoom-img="/projects/vishwa-brochure/assets/images/ground-floorplan.webp" data-zoom-caption="Ground Floor Layout Plan • Shree Vishwa">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click Blueprint to Enlarge Full Resolution</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section" id="specifications">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">{"Civil & Finishing Standards"}</div>
                <h2 className="section-title">{"Amenities & Technical Specifications"}</h2>
                <p className="section-lead">{' '}Every detail is executed using the highest engineering standards, reputable branded materials, and stringent quality control protocols.{' '}</p>
              </div>
              <div className="specs-two-col">
                <div className="specs-media-frame">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/street-elevation.webp" alt="Shree Vishwa Street Level View" loading="lazy" width={2540} height={1728} />
                </div>
                <div className="specs-list">
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="4" width="16" height="16" rx="2" />
                        <line x1="9" y1="9" x2="15" y2="15" />
                        <line x1="15" y1="9" x2="9" y2="15" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>R.C.C. Structure</h4>
                      <p>Earthquake resistant R.C.C. frame structure engineered for supreme seismic durability.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="1" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="3" y1="15" x2="21" y2="15" />
                        <line x1="9" y1="3" x2="9" y2="21" />
                        <line x1="15" y1="3" x2="15" y2="21" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Brick Work & Masonry"}</h4>
                      <p>External walls 6" thick masonry and internal dividing walls 4.5" thick brick work.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Plaster & Paint"}</h4>
                      <p>Double coat external plaster with semi Acrylic paint; Neeru finish internal plaster with ASIAN Oil Bound Distemper.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>Flooring</h4>
                      <p>Premium 2' × 2' Vitrified flooring (Johnson or equivalent branded) throughout the entire apartment.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>Kitchen Platform</h4>
                      <p>{"Granite L-shape counter or Granite kitchen & service platform (G20) with stainless steel sink & full glazed tile dado."}</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <line x1="12" y1="3" x2="12" y2="21" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Windows & Grills"}</h4>
                      <p>{"3-track powder coated aluminium sliding windows with mosquito net, protective M.S. safety grills & marble sill framing."}</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Doors & Fittings"}</h4>
                      <p>Main entrance door with brass fittings and security night latch; waterproof flush doors with both-side laminates for internal rooms.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v8M8 12h8" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Bath, Toilet & Plumbing"}</h4>
                      <p>{"Full height glazed wall tiles; laminate shutters with granite frames; concealed plumbing with branded C.P. fittings & wall mixer."}</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Electrification & Parking"}</h4>
                      <p>Concealed fire-resistant electrical wiring throughout; separate designated parking bay reserved for each flat.</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                    <div className="spec-details">
                      <h4>{"Communication & Water Supply"}</h4>
                      <p>{"Telephone & cable TV points in living zone; round-the-clock water supply from Municipal Corporation & borewell backup."}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section brochure-section--alt" id="typical-plan">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">Master Architectural Layout</div>
                <h2 className="section-title">Typical Floor Plan (First to Eleventh Floor)</h2>
                <p className="section-lead">{' '}A masterfully engineered 11-storey floor plate comprising dual residential wings (A' Wing and B' Wing), twin high-speed passenger elevators (1.90m × 1.90m), central stairways, integrated garbage chutes, electrical and fire duct shafts.{' '}</p>
              </div>
              <div className="blueprint-master-card">
                <img decoding="async" src="/projects/vishwa-brochure/assets/images/typical-floorplan.webp" alt="Shree Vishwa Typical Floor Plan (1st to 11th Floor)" data-zoom-img="/projects/vishwa-brochure/assets/images/typical-floorplan.webp" data-zoom-caption={"Typical Floor Plan (1st to 11th Floor) • Wing A & Wing B • Shree Vishwa"} loading="lazy" width={2880} height={1145} />
                <div className="blueprint-zoom-hint" data-zoom-img="/projects/vishwa-brochure/assets/images/typical-floorplan.webp" data-zoom-caption="Typical Floor Plan (1st to 11th Floor) • Shree Vishwa">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  {' '}
                  <span>Click Blueprint to Enlarge Full Resolution</span>
                </div>
                <div className="blueprint-legend-strip">
                  <div className="legend-item">
                    <span className="legend-dot legend-dot--a"></span>
                    {' '}
                    <span>Wing A: Flats 101 to 1104</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot legend-dot--b"></span>
                    {' '}
                    <span>Wing B: Flats 101 to 1104</span>
                  </div>
                  <div className="legend-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 19 21 12 17 5 21 12 2" />
                    </svg>
                    {' '}
                    <span>Vastu Compliant Orientations</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section" id="unit-plans">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">{"Spatial Precision & 3D Models"}</div>
                <h2 className="section-title">{"Unit Plans & 3D Axonometric Views"}</h2>
                <p className="section-lead">{' '}Inspect the exact architectural room dimensions, sit-out proportions, and isometric 3D perspectives for both 2 BHK and 3 BHK residential configurations.{' '}</p>
              </div>
              <div className="plan-tabs-bar">
                <button type="button" className="plan-tab-btn active" data-plan="2bhk">2 BHK Residence</button>
                <button type="button" className="plan-tab-btn" data-plan="3bhk">3 BHK Residence</button>
              </div>
              <div className="plan-panel active" id="plan-2bhk">
                <div className="unit-showcase-grid">
                  <div className="unit-card">
                    <h4>3D Axonometric View — 2 BHK</h4>
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/axonometric-2bhk.webp" alt="3D Axonometric Model 2 BHK Flat" data-zoom-img="/projects/vishwa-brochure/assets/images/axonometric-2bhk.webp" data-zoom-caption="3D Axonometric Cutaway Model • 2 BHK Residence • Shree Vishwa" loading="lazy" width={1659} height={985} />
                  </div>
                  <div className="unit-card">
                    <h4>Unit Architectural Plan — Flat A-104 to 1104</h4>
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/unitplan-2bhk.webp" alt="2 BHK Unit Architectural Plan" data-zoom-img="/projects/vishwa-brochure/assets/images/unitplan-2bhk.webp" data-zoom-caption="2 BHK Unit Plan • Flat A-104 to 1104 • Shree Vishwa" loading="lazy" width={706} height={570} />
                    <table className="unit-specs-table">
                      <thead>
                        <tr>
                          <th>Space / Room</th>
                          <th>Dimensions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{"Living & Dining Zone"}</td>
                          <td>14'0" × 15'0" (4.25m × 4.55m)</td>
                        </tr>
                        <tr>
                          <td>Master Bedroom</td>
                          <td>12'0" × 10'0" (3.65m × 3.05m)</td>
                        </tr>
                        <tr>
                          <td>Bedroom 2</td>
                          <td>10'0" × 10'10" (3.05m × 3.30m)</td>
                        </tr>
                        <tr>
                          <td>Modular Kitchen</td>
                          <td>8'6" × 11'6" (2.60m × 3.50m)</td>
                        </tr>
                        <tr>
                          <td>Private Sit-out</td>
                          <td>10'0" × 5'0" (3.05m × 1.50m)</td>
                        </tr>
                        <tr>
                          <td>En-Suite Toilets (Dual)</td>
                          <td>{"4'0\" × 6'2\" & 7'0\" × 4'9\""}</td>
                        </tr>
                        <tr>
                          <td>Utility Wash Area</td>
                          <td>4'0" × 6'2" (1.20m × 1.85m)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="plan-panel" id="plan-3bhk">
                <div className="unit-showcase-grid">
                  <div className="unit-card">
                    <h4>3D Axonometric View — 3 BHK</h4>
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/axonometric-3bhk.webp" alt="3D Axonometric Model 3 BHK Flat" data-zoom-img="/projects/vishwa-brochure/assets/images/axonometric-3bhk.webp" data-zoom-caption="3D Axonometric Cutaway Model • 3 BHK Residence • Shree Vishwa" loading="lazy" width={1517} height={898} />
                  </div>
                  <div className="unit-card">
                    <h4>Unit Architectural Plan — Flat A-101 to 1101</h4>
                    <img decoding="async" src="/projects/vishwa-brochure/assets/images/unitplan-3bhk.webp" alt="3 BHK Unit Architectural Plan" data-zoom-img="/projects/vishwa-brochure/assets/images/unitplan-3bhk.webp" data-zoom-caption="3 BHK Unit Plan • Flat A-101 to 1101 • Shree Vishwa" loading="lazy" width={846} height={570} />
                    <table className="unit-specs-table">
                      <thead>
                        <tr>
                          <th>Space / Room</th>
                          <th>Dimensions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{"Grand Living & Dining"}</td>
                          <td>14'0" × 15'0" (4.25m × 4.55m)</td>
                        </tr>
                        <tr>
                          <td>Master Suite</td>
                          <td>11'10" × 10'2" (3.60m × 3.10m)</td>
                        </tr>
                        <tr>
                          <td>Bedroom 2</td>
                          <td>10'0" × 12'0" (3.05m × 3.65m)</td>
                        </tr>
                        <tr>
                          <td>Bedroom 3</td>
                          <td>9'0" × 11'0" (2.75m × 3.00m)</td>
                        </tr>
                        <tr>
                          <td>Kitchen</td>
                          <td>8'3" × 10'4" (2.50m × 3.15m)</td>
                        </tr>
                        <tr>
                          <td>Utility Balcony</td>
                          <td>8'3" × 3'6" (2.50m × 1.05m)</td>
                        </tr>
                        <tr>
                          <td>Main Balcony</td>
                          <td>10'0" × 5'0" (3.05m × 1.50m)</td>
                        </tr>
                        <tr>
                          <td>Bed Balcony</td>
                          <td>4'0" × 10'2" (1.20m × 3.10m)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="brochure-section brochure-section--alt" id="location">
            <div className="brochure-section-inner">
              <div className="section-header">
                <div className="section-label">Prime Strategic Environs</div>
                <h2 className="section-title">Your an Ideal Heaven.</h2>
                <p className="section-lead">{' '}Situated right behind Tirupati Petrol Pump in RTO Colony off Tapovan Road, Shree Vishwa combines tranquil residential seclusion with instant arterial connectivity to the Nashik-Pune Highway.{' '}</p>
              </div>
              <div className="location-grid">
                <div className="location-map-card">
                  <img decoding="async" src="/projects/vishwa-brochure/assets/images/location-map.webp" alt="Shree Vishwa Strategic Location Plan Map" data-zoom-img="/projects/vishwa-brochure/assets/images/location-map.webp" data-zoom-caption="Location Plan Map • Bodhale Nagar, Tapovan Road • Shree Vishwa" loading="lazy" width={1658} height={1555} />
                  <div className="blueprint-zoom-hint" data-zoom-img="/projects/vishwa-brochure/assets/images/location-map.webp" data-zoom-caption="Location Plan Map • Shree Vishwa">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    {' '}
                    <span>Click Map to Enlarge</span>
                  </div>
                </div>
                <div className="location-info-col">
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--nk-teal-deep)", margin: "0 0 1rem" }}>{' '}{"Key Landmarks & Distances"}{' '}</h3>
                  <div className="landmarks-directory">
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Opp. Sai Baba Mandir</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Behind Tirupati Petrol Pump</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Podar International School</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Ashoka Universal School</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Nashik - Pune Highway</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">Bodhale Nagar Bus Stop</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">{"INOX Cinema & Mall"}</span>
                    </div>
                    <div className="landmark-item">
                      <span className="landmark-dot"></span>
                      {' '}
                      <span className="landmark-name">{"Hotel Kamats & Woodlands"}</span>
                    </div>
                  </div>
                  <div className="site-address-box">
                    <h4>Official Site Address</h4>
                    <p>
                      <strong>Shree Vishwa</strong>
                      <br />
                      {' '}Behind Tirupati Petrol Pump, RTO Colony,
                      <br />
                      {' '}Opp. Sai Baba Mandir, Bodhale Nagar,
                      <br />
                      {' '}Nashik - Pune Highway, Nashik - 422 011.{' '}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="credentials-section" id="credentials">
            <div className="credentials-container">
              <div className="rera-master-card">
                <div className="rera-meta-text">
                  <div className="rera-title">Maharashtra Real Estate Regulatory Authority</div>
                  <div className="rera-number">MahaRERA: P51600008780</div>
                  <p className="rera-subtext">
                    {' '}Project registered under MahaRERA as{' '}
                    <strong>SHREEVISHWA</strong>
                    . Project details and verified documents are available on the official website:{' '}
                    <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">maharera.mahaonline.gov.in</a>
                  </p>
                </div>
                <div className="rera-action">
                  <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn--secondary" style={{ borderColor: "rgba(255,255,255,0.4)" }}>
                    <span>Verify on MahaRERA</span>
                    {' '}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="consultants-grid">
                <div className="consultant-card">
                  <div className="consultant-role">Architect</div>
                  <div className="consultant-name">Ar. Umesh Bagul</div>
                  <div className="consultant-phone">Ph: 0253 - 2579667</div>
                </div>
                <div className="consultant-card">
                  <div className="consultant-role">R.C.C. Designer</div>
                  <div className="consultant-name">Er. Prasanna Bhore</div>
                  <div className="consultant-phone">Ph: 0253 - 313180</div>
                </div>
                <div className="consultant-card">
                  <div className="consultant-role">Legal Advisor</div>
                  <div className="consultant-name">Adv. Subodh Shah</div>
                  <div className="consultant-phone">Ph: 0253 - 2312638</div>
                </div>
              </div>
              <div className="council-strip">
                <div className="council-badges-list">
                  <span className="council-badge">ACCE (India) Member</span>
                  {' '}
                  <span className="council-badge">BAI Nashik Centre</span>
                  {' '}
                  <span className="council-badge">{"Architects & Engineers Assoc."}</span>
                  {' '}
                  <span className="council-badge">CRISIL Rated</span>
                  {' '}
                  <span className="council-badge">CREDAI Nashik</span>
                </div>
                <div className="developer-contact-inline">
                  {' '}Developed by{' '}
                  <strong>{"KALE B. M. || Shreeyog || Builders & Land Developers"}</strong>
                  {' '}• 101/102, Shreenath Enclave, Mumbai Naka, Nashik •{' '}
                  <strong>9422514151 / 9422454499</strong>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <div className="brochure-lightbox" id="brochureLightbox" aria-hidden="true" role="dialog">
        <div className="lightbox-content-wrap">
          <button type="button" className="lightbox-close-btn" id="lightboxCloseBtn" aria-label="Close Lightbox">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img src="" alt="Architectural Plan View" id="lightboxImg" className="lightbox-img" />
          <div className="lightbox-caption" id="lightboxCaption">Architectural Floor Plan</div>
        </div>
      </div>
      <div className="enquiry-modal" id="enquiryModal" aria-hidden="true" role="dialog">
        <div className="enquiry-modal__backdrop" id="modalBackdrop"></div>
        <div className="enquiry-modal__box">
          <button type="button" className="enquiry-modal__close" id="modalClose" aria-label="Close Modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="enquiry-modal__header">
            <img decoding="async" loading="lazy" src="/projects/vishwa-brochure/assets/shree-vishwa-logo.webp" alt="Shree Vishwa" className="enquiry-modal__logo" width={988} height={488} />
            <h3 className="enquiry-modal__title">Shree Vishwa</h3>
            <p className="enquiry-modal__subtitle">{"2 & 3 BHK Premium Residency • Bodhale Nagar, Nashik"}</p>
          </div>
          <div className="enquiry-modal__tabs">
            <button type="button" className="enquiry-modal__tab enquiry-modal__tab--active" id="tabSiteVisit">Book Site Visit</button>
            <button type="button" className="enquiry-modal__tab" id="tabEnquiry">General Enquiry</button>
          </div>
          <form id="enquiryForm" novalidate="">
            <input type="hidden" id="enquiryTypeInput" defaultValue="Book a Site Visit" />
            <input type="hidden" id="leadProject" defaultValue="Shree Vishwa" />
            <div className="form-group">
              <label htmlFor="leadName" className="form-label">Full Name *</label>
              <input type="text" id="leadName" className="form-input" placeholder="e.g. Rahul Sharma" required />
              <div className="form-error" id="nameError"></div>
            </div>
            <div className="form-group">
              <label htmlFor="leadPhone" className="form-label">Phone Number *</label>
              <input type="tel" id="leadPhone" className="form-input" placeholder="e.g. 98235 XXXXX" required />
              <div className="form-error" id="phoneError"></div>
            </div>
            <div className="form-group" id="visitDateGroup">
              <label htmlFor="leadDate" className="form-label">Preferred Date of Visit</label>
              <input type="date" id="leadDate" className="form-input" />
            </div>
            <div className="form-group">
              <label htmlFor="leadConfiguration" className="form-label">Interested Configuration</label>
              <select id="leadConfiguration" className="form-select">
                <option defaultValue="2 BHK">2 BHK Premium Residence</option>
                <option defaultValue="3 BHK">3 BHK Luxury Residence</option>
                <option defaultValue="Both">Interested in Both Options</option>
              </select>
            </div>
            <button type="submit" className="btn-submit-enquiry" id="submitEnquiryBtn">
              <span>Confirm Site Visit</span>
            </button>
            <div className="enquiry-success-msg" id="enquirySuccess">{' '}Thank you! Our sales concierge has received your request and will contact you shortly.{' '}</div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ShreeVishwa() {
  const ready = usePageSetup({
    title: "Shree Vishwa — 2 & 3 BHK Premium Residency | Shreeyog Builders",
    description: "Explore Shree Vishwa by Shreeyog Builders — 2 & 3 BHK Premium Residential Landmarks in Bodhale Nagar, Nashik. Interactive Digital Brochure, Floor Plans, Specifications & MahaRERA P51600008780.",
    bodyClass: "",
    stylesheets: [FONTS, css],
  });
  return ready ? <ShreeVishwaContent /> : null;
}

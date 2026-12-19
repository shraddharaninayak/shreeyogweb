import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import MenuOverlay from '../components/MenuOverlay.jsx';
import EnquiryModal from '../components/EnquiryModal.jsx';
import Footer from '../components/Footer.jsx';
import projectsCss from '../styles/projects.css?url';
import { PROJECTS_ENQUIRY } from '../data/enquiryConfigs.js';
import useEnquiryModal from '../hooks/useEnquiryModal.js';
import useMenu from '../hooks/useMenu.js';
import useNavScroll from '../hooks/useNavScroll.js';
import { FONTS_STANDARD } from '../data/fonts.js';
import usePageSetup from '../hooks/usePageSetup.js';
import useSiteLinks from '../hooks/useSiteLinks.js';

/** Which catalog tab to show, from the URL (/projects/ongoing, ?tab=completed, #ongoing …). */
function categoryFromLocation({ pathname, search, hash }) {
  const params = new URLSearchParams(search);
  const h = hash.toLowerCase();
  const path = pathname.toLowerCase();
  if (params.get('tab') === 'ongoing' || params.get('filter') === 'ongoing' || h === '#ongoing' || path.includes('/ongoing')) return 'ongoing';
  if (params.get('tab') === 'completed' || params.get('filter') === 'completed' || h === '#completed' || path.includes('/completed')) return 'completed';
  return 'highlighted';
}

function ProjectsContent() {
  const location = useLocation();
  const [category, setCategory] = useState(() => categoryFromLocation(location));
  useEffect(() => { setCategory(categoryFromLocation(location)); }, [location]);

  const menu = useMenu();
  const nav = useNavScroll({ heroSelector: '.projects-hero', scrolledAt: 25, blocked: menu.open });
  const enquiry = useEnquiryModal(PROJECTS_ENQUIRY);
  useSiteLinks({ onEnquire: enquiry.open, closeMenu: menu.closeMenu });

  // Card behaviour: "Enquire" buttons open the popup pre-selecting the project;
  // clicking a card's image area opens its brochure page.
  const onMainClick = (e) => {
    const enquireBtn = e.target.closest('.project-card__btn-enquire, .project-card__enquire-btn');
    if (enquireBtn) {
      e.preventDefault();
      enquiry.open('enquiry', enquireBtn.dataset.projectName);
      return;
    }
    const visual = e.target.closest('.project-card__visual');
    if (visual && !e.target.closest('button') && !e.target.closest('a')) {
      const href = visual.closest('.project-card')?.querySelector('.project-card__btn-explore')?.getAttribute('href');
      if (href && href !== 'javascript:void(0)') window.location.href = href;
    }
  };

  return (
    <>
      <Nav className={nav.className} onMenu={menu.openMenu} />
    <main className="projects-page__main" onClick={onMainClick}>
      <section className="projects-hero" id="hero">
        <div className="projects-hero__container">
          <div className="projects-hero__content">
            <div className="projects-hero__eyebrow">
              <span>
                OUR PROJECTS
              </span>
              <span className="projects-hero__eyebrow-line"></span>
            </div>
            <h1 className="projects-hero__heading">
              Spaces That
              <br />
              {' '}
              <em>
                Define Nashik
              </em>
            </h1>
            <p className="projects-hero__subtext">
              A portfolio of thoughtfully crafted residential landmarks built with quality, trust, and a vision for better living.
            </p>
          </div>
          <div className="projects-hero__visual">
            <div className="projects-hero__img-wrap">
              <img alt="Shreeyog luxury architecture development illuminated at evening" className="projects-hero__img" src="/images/projects-hero-night.webp" width={1344} height={756} fetchPriority="high" />
            </div>
            <div aria-hidden="true" className="projects-hero__overlay"></div>
          </div>
        </div>
      </section>
      <section className="projects-filter-section" id="filterSection">
        <div aria-label="Project categories" className="projects-filter-bar" role="tablist">
          <button aria-selected={category === 'highlighted'} className={`projects-filter-tab projects__tab${category === 'highlighted' ? ' projects-filter-tab--active projects__tab--active' : ''}`} onClick={() => setCategory('highlighted')} data-category="highlighted" id="tabHighlightedProjects" role="tab" type="button">
            <svg className="projects-filter-tab__icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24">
              <path d="M3 21h18M6 21V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v14M12 21V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v18M18 21v-8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v8"></path>
            </svg>
            <span>
              Highlighted Projects
            </span>
          </button>
          <span aria-hidden="true" className="projects-filter-divider">
            |
          </span>
          <button aria-selected={category === 'ongoing'} className={`projects-filter-tab projects__tab${category === 'ongoing' ? ' projects-filter-tab--active projects__tab--active' : ''}`} onClick={() => setCategory('ongoing')} data-category="ongoing" id="tabOngoingProjects" role="tab" type="button">
            <svg className="projects-filter-tab__icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24">
              <path d="M4 21h16M7 21V5M7 5l14-2M7 5L2 6M17 4v5M17 9l-2 2h4l-2-2"></path>
            </svg>
            <span>
              Ongoing Projects
            </span>
          </button>
          <span aria-hidden="true" className="projects-filter-divider">
            |
          </span>
          <button aria-selected={category === 'completed'} className={`projects-filter-tab projects__tab${category === 'completed' ? ' projects-filter-tab--active projects__tab--active' : ''}`} onClick={() => setCategory('completed')} data-category="completed" id="tabCompletedProjects" role="tab" type="button">
            <svg className="projects-filter-tab__icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24">
              <path d="M3 21h18M5 21V9l6-4 6 4v12M9 21v-6h6v6"></path>
            </svg>
            <span>
              Completed Projects
            </span>
          </button>
        </div>
      </section>
      <div className="projects-catalog-section" id="projectsContentWrap">
        <div className="projects-catalog" id="highlightedProjectsCatalog" style={{ display: category === 'highlighted' ? 'block' : 'none', opacity: category === 'highlighted' ? 1 : 0 }}>
          <div className="projects-grid">
            <article className="project-card" data-project-id="shree-bramhand">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Bramhand — Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-bramhand.jpg" width={700} height={647} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Bramhand Logo" className="project-card__logo-img" src="/images/projects/logos/shree-bramhand-logo.webp" width={991} height={479} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Bodhale Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-bramhand">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Bramhand" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-vishwa">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Vishwa — Premium Residency by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-vishwa.jpg" width={1125} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Vishwa Logo" className="project-card__logo-img" src="/images/projects/logos/shree-vishwa-logo.webp" width={988} height={488} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK | Premium Residency
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-vishwa">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Vishwa" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-safalya">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Safalya — Live Ultra, Live Opulent by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-safalya.jpg" width={899} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Safalya Logo" className="project-card__logo-img" src="/images/projects/logos/shree-safalya-logo.webp" width={755} height={463} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Live Ultra, Live Opulent
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Karmyogi Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-safalya">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Safalya" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-nath-enclave">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Nath Enclave — Completed Commercial Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-nath-enclave.jpg" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 48% !important", padding: "0 !important", display: "block !important" }} width={787} height={656} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Nath Enclave Logo" className="project-card__logo-img" src="/images/projects/logos/shree-nath-enclave-logo.webp" width={180} height={128} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Premium Commercial & Office Spaces
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-nath-enclave">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Nath Enclave" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-samruddhi-park">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Samruddhi Park — Premium Homes by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-samruddhi-park.webp" width={1200} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Samruddhi Park Logo" className="project-card__logo-img" src="/images/projects/logos/shree-samruddhi-park-logo.webp" width={799} height={360} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 BHK & 3 BHK Premium Homes
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/samruddhi-park">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Samruddhi Park" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-venkatesh">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Venkatesh Park — Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-venkatesh.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Venkatesh Park Logo" className="project-card__logo-img" src="/images/projects/logos/shree-venkatesh-logo.webp" width={921} height={492} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Khode Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-venkatesh">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Venkatesh Park" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="projects-catalog" id="ongoingProjectsCatalog" style={{ display: category === 'ongoing' ? 'block' : 'none', opacity: category === 'ongoing' ? 1 : 0 }}>
          <div className="projects-grid">
            <article className="project-card" data-project-id="shree-safalya">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Safalya — Live Ultra, Live Opulent by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-safalya.jpg" width={899} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Safalya Logo" className="project-card__logo-img" src="/images/projects/logos/shree-safalya-logo.webp" width={755} height={463} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Live Ultra, Live Opulent
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Karmyogi Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-safalya">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Safalya" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-pandurang">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Pandurang — Modern Family Living by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-pandurang.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Pandurang Logo" className="project-card__logo-img" src="/images/projects/logos/shree-pandurang-logo.webp" width={821} height={325} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Modern Family Living
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-pandurang">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Pandurang" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-nandan">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Nandan — Contemporary Homes by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-nandan.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Nandan Logo" className="project-card__logo-img" src="/images/projects/logos/shree-nandan-logo.webp" width={956} height={426} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Contemporary Homes
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-nandan">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Nandan" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-venkatesh">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Venkatesh Park — Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-venkatesh.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Venkatesh Park Logo" className="project-card__logo-img" src="/images/projects/logos/shree-venkatesh-logo.webp" width={921} height={492} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Khode Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-venkatesh">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Venkatesh Park" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-malhar">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Malhar — Luxurious Living by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-malhar.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Malhar Logo" className="project-card__logo-img" src="/images/projects/logos/shree-malhar-logo.webp" width={867} height={482} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Luxurious Living
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      ONGOING
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-malhar">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Malhar" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="projects-catalog" id="projectsCatalog" style={{ display: category === 'completed' ? 'block' : 'none', opacity: category === 'completed' ? 1 : 0 }}>
          <div className="projects-grid">
            <article className="project-card" data-project-id="shree-vishwa">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Vishwa — Premium Residency by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-vishwa.jpg" width={1125} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Vishwa Logo" className="project-card__logo-img" src="/images/projects/logos/shree-vishwa-logo.webp" width={988} height={488} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK | Premium Residency
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-vishwa">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Vishwa" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-samruddhi-park">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Samruddhi Park — Premium Homes by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-samruddhi-park.webp" width={1200} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Samruddhi Park Logo" className="project-card__logo-img" src="/images/projects/logos/shree-samruddhi-park-logo.webp" width={799} height={360} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 BHK & 3 BHK Premium Homes
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/samruddhi-park">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Samruddhi Park" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-neelkanth">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Neelkanth — Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-neelkanth.webp" width={700} height={653} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Neelkanth Logo" className="project-card__logo-img" src="/images/projects/logos/shree-neelkanth-logo.webp" width={821} height={319} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Residential Landmark
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-neelkanth">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Neelkanth" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-padma">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Padma — Completed Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-padma.jpg?v=2" />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Padma Logo" className="project-card__logo-img" src="/images/projects/logos/shree-padma-logo.webp?v=2" width={1380} height={740} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Completed Residential Landmark
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-padma">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Padma" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-anant">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Anant — Residential Living by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-anant.jpg" width={2440} height={1912} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Anant Logo" className="project-card__logo-img" src="/images/projects/logos/shree-anant-logo.webp" width={932} height={509} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Residential Living
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-anant">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Anant" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-niwas">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Niwas — Premium Residences by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-niwas.jpg" width={1057} height={920} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Niwas Logo" className="project-card__logo-img" src="/images/projects/logos/shree-niwas-logo.webp" width={831} height={383} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Premium Residences
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-niwas">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Niwas" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-nath-enclave">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Nath Enclave — Completed Commercial Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-nath-enclave.jpg" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 48% !important", padding: "0 !important", display: "block !important" }} width={787} height={656} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Nath Enclave Logo" className="project-card__logo-img" src="/images/projects/logos/shree-nath-enclave-logo.webp" width={180} height={128} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Premium Commercial & Office Spaces
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-nath-enclave">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Nath Enclave" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-navshakti">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Navashakti — Completed Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-navshakti.jpg" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={711} height={493} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Navashakti Logo" className="project-card__logo-img" src="/images/projects/logos/shree-navshakti-logo.webp" width={1271} height={679} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Bhabha Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-navashakti">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Navashakti" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-kala">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Kala Apartment — Completed Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-kala.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={2880} height={1625} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Kala Logo" className="project-card__logo-img" src="/images/projects/logos/shree-kala-logo.webp" width={694} height={535} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Rane Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-kala">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Kala" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-nakshatra">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Nakshatra Apartment — Completed Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-nakshatra.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 25% !important", padding: "0 !important", display: "block !important" }} width={999} height={636} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Nakshatra Logo" className="project-card__logo-img" src="/images/projects/logos/shree-nakshatra-logo.webp" width={843} height={318} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 BHK Premium Apartments
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Takali Road, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-nakshatra">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Nakshatra" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-vrundavan">
              <div className="project-card__media" style={{ background: "#1A1F26 !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Vrundavan — Completed 2 & 3 BHK Premium Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-vrundavan.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 25% !important", padding: "0 !important", display: "block !important" }} width={1024} height={592} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Vrundavan Logo" className="project-card__logo-img" src="/images/projects/logos/shree-vrundavan-logo.webp" width={707} height={455} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Premium Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Indira Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-vrundavan">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Vrundavan" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-vithal-park">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Vithal Park — Completed 2 & 3 BHK Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-vithal-park.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 25% !important", padding: "0 !important", display: "block !important" }} width={1024} height={575} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Vithal Park Logo" className="project-card__logo-img" src="/images/projects/logos/shree-vithal-park-logo.webp" width={942} height={314} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Indira Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-vithal-park">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Vithal Park" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-shakuntal">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Shakuntal — Completed 1 & 2 BHK Premium Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-shakuntal.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 25% !important", padding: "0 !important", display: "block !important" }} width={868} height={647} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Shakuntal Logo" className="project-card__logo-img" src="/images/projects/logos/shree-shakuntal-logo.webp" width={985} height={655} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    1 & 2 BHK Premium Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Indira Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-shakuntal">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Shakuntal" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-niketan">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Niketan — Completed 2 BHK Luxury Homes & Shops by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-niketan.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 25% !important", padding: "0 !important", display: "block !important" }} width={1024} height={611} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Niketan Logo" className="project-card__logo-img" src="/images/projects/logos/shree-niketan-logo.webp" width={770} height={321} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 BHK Luxury Homes & Shops
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Kamatwada, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-niketan">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Niketan" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-chintamani">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Chintamani — Completed 2 & 3 BHK Apartments by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-chintamani.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={1024} height={714} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Chintamani Logo" className="project-card__logo-img" src="/images/projects/logos/shree-chintamani-logo.webp" width={865} height={325} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Apartments
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Gangapur Road, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-chintamani">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Chintamani" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-samarth">
              <div className="project-card__media" style={{ background: "#EDE7DC !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Samarth — Completed 2 & 3 BHK Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-samarth.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={1024} height={462} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Samarth Logo" className="project-card__logo-img" src="/images/projects/logos/shree-samarth-logo.webp" width={876} height={458} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Indira Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-samarth">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Samarth" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-vinayak">
              <div className="project-card__media" style={{ background: "#E8EBE4 !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Vinayak — Completed 2 & 3 BHK Premium Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-vinayak.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={2880} height={1627} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Vinayak Logo" className="project-card__logo-img" src="/images/projects/logos/shree-vinayak-logo.webp" width={868} height={469} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Premium Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Indira Nagar, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-vinayak">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Vinayak" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-nisarg">
              <div className="project-card__media" style={{ background: "#E8EBE4 !important", padding: "0 !important" }}>
                <img decoding="async" alt="Shree Nisarg — Completed 2 & 3 BHK Luxurious Flats by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-nisarg.webp" style={{ width: "100% !important", height: "100% !important", objectFit: "cover !important", objectPosition: "center 30% !important", padding: "0 !important", display: "block !important" }} width={2880} height={1615} />
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Nisarg Logo" className="project-card__logo-img" src="/images/projects/logos/shree-nisarg-logo.webp" width={964} height={466} />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    2 & 3 BHK Luxurious Flats
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Gangapur Road, Nashik "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <a className="project-card__btn-explore" href="/projects/shree-nisarg">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </a>
                  <button className="project-card__btn-enquire" data-project-name="Shree Nisarg" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
            <article className="project-card" data-project-id="shree-swarup">
              <div className="project-card__media">
                <img decoding="async" alt="Shree Swarup — Completed Residential Landmark by Shreeyog Builders" className="project-card__img" loading="lazy" src="/images/projects/shree-swarup.webp" width={1200} height={900} />
                <div aria-hidden="true" className="project-card__logo-scrim"></div>
                <div className="project-card__logo-badge">
                  <img decoding="async" loading="lazy" alt="Shree Swarup Logo" className="project-card__logo-img" src="/images/projects/logos/shree-swarup-logo.svg" />
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__details">
                  <h3 className="project-card__config">
                    Completed Residential Landmark
                  </h3>
                  <div className="project-card__meta-row">
                    <span className="project-card__location">
                      <svg fill="none" height="13" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                      </svg>
                      {" Nashik, Maharashtra "}
                    </span>
                    <span className="project-card__meta-divider">
                      |
                    </span>
                    <span className="project-card__status-pill">
                      COMPLETED
                    </span>
                  </div>
                </div>
                <div className="project-card__actions">
                  <button className="project-card__btn-explore project-card__enquire-btn" data-project-name="Shree Swarup" type="button">
                    <span>
                      EXPLORE PROJECT
                    </span>
                    <span className="btn-arrow">
                      →
                    </span>
                  </button>
                  <button className="project-card__btn-enquire" data-project-name="Shree Swarup" type="button">
                    <span>
                      ENQUIRE NOW
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
    <section className="about-final-cta" id="cta">
      <div aria-hidden="true" className="about-final-cta__top-wave">
        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1440 64">
          <path d="M0,0 L1440,0 L1440,22 C1260,10 1080,44 860,50 C600,56 420,16 240,14 C130,13 50,28 0,38 Z" fill="#F2EAE0"></path>
        </svg>
      </div>
      <div aria-hidden="true" className="about-final-cta__mountain-layer"></div>
      <div className="about-final-cta__container">
        <div className="about-final-cta__content">
          <h2 className="about-final-cta__heading">
            Build Your Future with Shreeyog
          </h2>
          <p className="about-final-cta__subtext">
            Discover thoughtfully designed homes and spaces built for lasting value.
          </p>
        </div>
        <div className="about-final-cta__action">
          <a className="about-final-cta__btn" href="#contact" data-open-enquiry="enquiry">
            <span>
              CONTACT US
            </span>
            <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
              <line x1="7" x2="17" y1="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </section>
      <Footer />
      <MenuOverlay open={menu.open} onClose={menu.closeMenu} onEnquire={enquiry.open} />
      <EnquiryModal modal={enquiry} selectRequired>
            <option value="">
              Select a Project
            </option>
            <optgroup label="Upcoming & Ongoing Developments">
              <option value="Shree Safalya">
                Shree Safalya (Ongoing)
              </option>
              <option value="Shree Pandurang">
                Shree Pandurang (Ongoing)
              </option>
              <option value="Shree Bramhand">
                Shree Bramhand (Ongoing)
              </option>
              <option value="Shree Nandan">
                Shree Nandan (Ongoing)
              </option>
              <option value="Shree Venkatesh Park">
                Shree Venkatesh Park (Ongoing)
              </option>
              <option value="Shree Malhar">
                Shree Malhar (Ongoing)
              </option>
            </optgroup>
            <optgroup label="Completed Landmarks">
              <option value="Shree Vishwa">
                Shree Vishwa (Delivered)
              </option>
              <option value="Shree Samruddhi Park">
                Shree Samruddhi Park (Delivered)
              </option>
              <option value="Shree Neelkanth">
                Shree Neelkanth (Delivered)
              </option>
              <option value="Shree Padma">
                Shree Padma (Delivered)
              </option>
              <option value="Shree Anant">
                Shree Anant (Delivered)
              </option>
              <option value="Shree Niwas">
                Shree Niwas (Delivered)
              </option>
              <option value="ShreeNath Enclave">
                ShreeNath Enclave (Delivered)
              </option>
              <option value="Shree Navshakti">
                Shree Navshakti (Delivered)
              </option>
              <option value="Shree Kala">
                Shree Kala (Delivered)
              </option>
              <option value="Shree Shakuntal">
                Shree Shakuntal (Delivered)
              </option>
              <option value="Shree Niketan">
                Shree Niketan (Delivered)
              </option>
              <option value="Shree Chintamani">
                Shree Chintamani (Delivered)
              </option>
              <option value="Shree Samarth">
                Shree Samarth (Delivered)
              </option>
              <option value="Shree Vinayak">
                Shree Vinayak (Delivered)
              </option>
              <option value="Shree Nisarg">
                Shree Nisarg (Delivered)
              </option>
              <option value="Shree Swarup">
                Shree Swarup (Delivered)
              </option>
            </optgroup>
      </EnquiryModal>
    </>
  );
}

export default function Projects() {
  const ready = usePageSetup({
    title: 'Our Portfolio — Completed & Ongoing Projects | Shreeyog Builders',
    description: 'Explore residential developments by Shreeyog Builders and Land Developers in Nashik. Discover completed landmarks built on trust and upcoming communities.',
    bodyClass: 'projects-page',
    stylesheets: [FONTS_STANDARD, projectsCss],
  });
  return ready ? <ProjectsContent /> : null;
}

import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import MenuOverlay from '../components/MenuOverlay.jsx';
import EnquiryModal from '../components/EnquiryModal.jsx';
import Footer from '../components/Footer.jsx';
import aboutCss from '../styles/about.css?url';
import { ABOUT_ENQUIRY } from '../data/enquiryConfigs.js';
import useEnquiryModal from '../hooks/useEnquiryModal.js';
import useMenu from '../hooks/useMenu.js';
import useNavScroll from '../hooks/useNavScroll.js';
import { FONTS_STANDARD, FONTS_WITH_600 } from '../data/fonts.js';
import usePageSetup from '../hooks/usePageSetup.js';
import useReveal from '../hooks/useReveal.js';
import useSiteLinks from '../hooks/useSiteLinks.js';

const REVEAL_OPTIONS = { rootMargin: '0px 0px -8% 0px', threshold: 0.12 };

function AboutContent() {
  const menu = useMenu();
  const nav = useNavScroll({ heroSelector: '.about-hero', scrolledAt: 25, blocked: menu.open });
  const enquiry = useEnquiryModal(ABOUT_ENQUIRY);

  useReveal('active', REVEAL_OPTIONS, { skipWhenReducedMotion: true });
  useSiteLinks({ onEnquire: enquiry.open, closeMenu: menu.closeMenu });

  return (
    <>
      <Nav className={nav.className} onMenu={menu.openMenu} />
    <section className="about-hero" id="hero">
      <div className="about-hero__visual reveal reveal-delay-1">
        <div className="about-hero__img-wrap">
          <img alt="Shreeyog Builders modern architectural development" className="about-hero__img" src="/images/about-hero-frame.webp" width={1280} height={720} fetchPriority="high" />
          <div className="about-hero__overlay" aria-hidden="true"></div>
        </div>
      </div>
      <div className="about-hero__container">
        <div className="about-hero__content reveal">
          <div className="editorial-eyebrow">
            <span>
              ABOUT SHREEYOG
            </span>
            <span className="editorial-eyebrow__line"></span>
          </div>
          <h1 className="about-hero__heading">
            Building Spaces.
            <br />
            {" Creating "}
            <em className="accent-serif">
              Legacies.
            </em>
          </h1>
          <p className="about-hero__subtext">
            RESIDENTIAL & COMMERCIAL DEVELOPMENT
          </p>
          <div className="about-hero__accent-rule"></div>
        </div>
      </div>
    </section>
    <section className="about-story" id="story">
      <div className="about-story__container">
        <div className="about-story__content reveal reveal-delay-1">
          <div className="editorial-eyebrow">
            <span>
              OUR STORY
            </span>
            <span className="editorial-eyebrow__line"></span>
          </div>
          <h2 className="about-story__heading">
            Shreeyog Builders:
            <br />
            {" Quality Real Estate"}
            <br />
            {" Development "}
            <em className="accent-serif">
              Since 1992
            </em>
          </h2>
          <p className="about-story__paragraph">
            Founded in 1992 by B. M. Kale, Shreeyog Builders has established itself as a real estate developer in Nashik. Over three decades of experience, we have focused on delivering thoughtfully planned, carefully constructed residential and commercial spaces that add lasting value to communities.
          </p>
          <div className="about-story__action">
            <a className="editorial-arrow-btn" href="#journey">
              <span className="editorial-arrow-btn__circle">
                <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
              <span className="editorial-arrow-btn__text">
                OUR LEGACY
              </span>
            </a>
          </div>
          <div aria-hidden="true" className="about-story__sketch">
            <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.85" viewBox="0 0 380 200">
              <line opacity="0.45" x1="10" x2="370" y1="180" y2="180"></line>
              <polygon points="120,70 190,40 260,70 260,180 120,180"></polygon>
              <line x1="120" x2="260" y1="70" y2="70"></line>
              <line x1="105" x2="190" y1="74" y2="36"></line>
              <line x1="190" x2="275" y1="36" y2="74"></line>
              <rect height="30" width="40" x="140" y="85"></rect>
              <line x1="160" x2="160" y1="85" y2="115"></line>
              <rect height="30" width="40" x="200" y="85"></rect>
              <line x1="220" x2="220" y1="85" y2="115"></line>
              <line x1="135" x2="245" y1="120" y2="120"></line>
              <line x1="135" x2="245" y1="126" y2="126"></line>
              <rect height="45" width="50" x="165" y="135"></rect>
              <line x1="190" x2="190" y1="135" y2="180"></line>
              <polygon points="40,110 120,110 120,180 40,180"></polygon>
              <rect height="35" width="45" x="55" y="125"></rect>
              <line x1="77" x2="77" y1="125" y2="160"></line>
              <polygon points="260,105 340,105 340,180 260,180"></polygon>
              <line x1="260" x2="345" y1="95" y2="95"></line>
              <line x1="275" x2="275" y1="95" y2="105"></line>
              <line x1="295" x2="295" y1="95" y2="105"></line>
              <line x1="315" x2="315" y1="95" y2="105"></line>
              <line x1="335" x2="335" y1="95" y2="105"></line>
              <rect height="55" width="50" x="275" y="125"></rect>
              <line x1="275" x2="325" y1="140" y2="140"></line>
              <line x1="275" x2="325" y1="155" y2="155"></line>
              <line x1="275" x2="325" y1="170" y2="170"></line>
              <path d="M335,155 c5,-15 15,-25 25,-22 c8,2 12,10 22,10" opacity="0.6" strokeDasharray="2 3"></path>
              <path d="M25 155c-5-18-18-22-22-12-3 8 2 20 12 24" opacity="0.6" strokeDasharray="2 3"></path>
            </svg>
          </div>
        </div>
        <div className="about-story__visual reveal">
          <div className="about-story__arch-wrapper">
            <div className="about-story__arch-echo"></div>
            <div className="about-story__arch-frame">
              <img decoding="async" alt="Shreeyog residential architectural craft" className="about-story__arch-img" loading="lazy" src="/images/about-story-frame.webp" width={540} height={720} />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="about-journey" id="journey">
      <div aria-hidden="true" className="about-journey__waves">
        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1440 520">
          <path d="M-60,340 C280,240 620,380 980,290 C1180,240 1340,250 1500,270 L1500,520 L-60,520 Z" fill="rgba(238, 228, 215, 0.45)"></path>
          <path d="M-60,400 C240,330 520,430 880,350 C1140,290 1320,330 1500,360 L1500,520 L-60,520 Z" fill="rgba(230, 218, 202, 0.38)"></path>
          <path d="M-60,460 C320,410 680,470 1020,410 C1220,370 1360,410 1500,430 L1500,520 L-60,520 Z" fill="rgba(222, 208, 190, 0.3)"></path>
        </svg>
      </div>
      <div aria-hidden="true" className="about-journey__leaf-bl"></div>
      <div aria-hidden="true" className="about-journey__sketch-br">
        <img alt="" src="/images/about-journey-building-sketch.webp" width={284} height={211} loading="lazy" decoding="async" />
      </div>
      <div className="about-journey__container reveal">
        <div className="about-journey__visual">
          <div className="about-journey__arch-wrapper">
            <div className="about-journey__arch-frame">
              <img decoding="async" alt="Serene luxury terrace overlooking sunny green landscapes" className="about-journey__arch-img" loading="lazy" src="/images/about-journey-frame.webp" width={560} height={720} />
            </div>
            <div aria-hidden="true" className="about-journey__arch-echo"></div>
          </div>
        </div>
        <div className="about-journey__content">
          <div className="editorial-eyebrow">
            <span>
              OUR JOURNEY SINCE 1992
            </span>
            <span className="editorial-eyebrow__line"></span>
          </div>
          <h2 className="about-journey__heading">
            Three Decades of Building Trust
          </h2>
          <div className="about-journey__timeline">
            <div aria-hidden="true" className="about-journey__curve-wrap">
              <svg className="about-journey__curve-svg" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 110">
                <path d="M 120,63 C 140,64 150,65 160,65 C 280,74 380,78 500,72 C 640,66 740,40 840,26 C 865,22 885,20 900,19" stroke="#C49A6C" strokeLinecap="round" strokeWidth="1.6"></path>
                <circle cx="160" cy="65" fill="#FAF7F2" r="8.5" stroke="#A87E4C" strokeWidth="2.2"></circle>
                <circle cx="500" cy="72" fill="#FAF7F2" r="8.5" stroke="#A87E4C" strokeWidth="2.2"></circle>
                <circle cx="840" cy="26" fill="rgba(229, 169, 98, 0.24)" r="16"></circle>
                <circle cx="840" cy="26" fill="#684832" r="8.5"></circle>
              </svg>
            </div>
            <div className="about-journey__milestones">
              <div className="about-journey__milestone about-journey__milestone--1">
                <div className="about-journey__marker">
                  <span className="about-journey__node about-journey__node--hollow"></span>
                </div>
                <div className="about-journey__meta">
                  <span className="about-journey__year">
                    1992 – 2005
                  </span>
                  <div className="about-journey__divider"></div>
                  <h3 className="about-journey__title">
                    Foundation &
                    <br />
                    Residential Excellence
                  </h3>
                </div>
              </div>
              <div className="about-journey__milestone about-journey__milestone--2">
                <div className="about-journey__marker">
                  <span className="about-journey__node about-journey__node--hollow"></span>
                </div>
                <div className="about-journey__meta">
                  <span className="about-journey__year">
                    2005 – 2018
                  </span>
                  <div className="about-journey__divider"></div>
                  <h3 className="about-journey__title">
                    Commercial
                    <br />
                    Expansion &
                    <br />
                    Modern Apartments
                  </h3>
                </div>
              </div>
              <div className="about-journey__milestone about-journey__milestone--3 about-journey__milestone--active">
                <div className="about-journey__marker">
                  <span className="about-journey__node about-journey__node--solid"></span>
                </div>
                <div className="about-journey__meta">
                  <span className="about-journey__year about-journey__year--active">
                    2018 – Present
                  </span>
                  <div className="about-journey__divider"></div>
                  <h3 className="about-journey__title">
                    Contemporary
                    <br />
                    Architecture &
                    <br />
                    Modern Living
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="about-portfolio" id="portfolio">
      <div className="about-portfolio__container reveal">
        <div className="about-portfolio__visual">
          <div className="about-portfolio__frame-wrapper">
            <div className="about-portfolio__frame-echo"></div>
            <div className="about-portfolio__frame">
              <img decoding="async" alt="Shreeyog luxury residential projects" className="about-portfolio__img" loading="lazy" src="/images/about-portfolio-frame.webp" width={1280} height={720} />
            </div>
          </div>
        </div>
        <div className="about-portfolio__content reveal reveal-delay-1">
          <p className="about-portfolio__eyebrow">
            PORTFOLIO TRANSITION
          </p>
          <h2 className="about-portfolio__heading">
            Spaces That Reflect Our Vision
          </h2>
          <p className="about-portfolio__desc">
            Explore Shreeyog's residential developments and discover spaces shaped by thoughtful planning and quality.
          </p>
          <div className="about-portfolio__action">
            <Link className="editorial-arrow-btn" to="/projects">
              <span className="editorial-arrow-btn__circle">
                <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
              <span className="editorial-arrow-btn__text">
                EXPLORE PROJECTS
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="about-portfolio__leaf-shadow"></div>
    </section>
    <section className="about-final-cta" id="cta">
      <div aria-hidden="true" className="about-final-cta__top-wave">
        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1440 64">
          <path d="M0,0 L1440,0 L1440,22 C1260,10 1080,44 860,50 C600,56 420,16 240,14 C130,13 50,28 0,38 Z" fill="#FAF7F2"></path>
        </svg>
      </div>
      <div aria-hidden="true" className="about-final-cta__mountain-layer"></div>
      <div className="about-final-cta__container reveal">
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
      <MenuOverlay open={menu.open} onClose={menu.closeMenu} onEnquire={enquiry.open} showEnquire={false} />
      <EnquiryModal modal={enquiry}>
            <option value="Shri Venkatesh">
              Shri Venkatesh (2 & 3 BHK)
            </option>
            <option value="Shri Brahmand">
              Shri Brahmand
            </option>
            <option value="Shri Neelkanth">
              Shri Neelkanth
            </option>
            <option value="Shri Nandan">
              Shri Nandan
            </option>
            <option value="Shri Malhar">
              Shri Malhar
            </option>
            <option value="Shri Murlidhar Park">
              Shri Murlidhar Park
            </option>
            <option value="Shri Pandurang">
              Shri Pandurang
            </option>
            <option value="All Projects">
              All Ongoing Projects
            </option>
      </EnquiryModal>
    </>
  );
}

export default function About() {
  const ready = usePageSetup({
    title: 'About Shreeyog Builders — Three Decades of Building Trust',
    description: 'Founded in 1992 by B. M. Kale, Shreeyog Builders delivers premium residential and commercial spaces in Nashik with thoughtful planning, quality construction, and lasting value.',
    bodyClass: 'about-page js-reveal',
    stylesheets: [FONTS_WITH_600, aboutCss],
  });
  return ready ? <AboutContent /> : null;
}

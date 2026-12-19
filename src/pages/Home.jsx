import { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import MenuOverlay from '../components/MenuOverlay.jsx';
import EnquiryModal from '../components/EnquiryModal.jsx';
import Footer from '../components/Footer.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { HOME_ENQUIRY } from '../data/enquiryConfigs.js';
import useEnquiryModal from '../hooks/useEnquiryModal.js';
import useHomeEffects from '../hooks/useHomeEffects.js';
import useMenu from '../hooks/useMenu.js';
import useNavScroll from '../hooks/useNavScroll.js';
import { FONTS_STANDARD, FONTS_WITH_600 } from '../data/fonts.js';
import usePageSetup from '../hooks/usePageSetup.js';
import useReveal from '../hooks/useReveal.js';
import useSiteLinks from '../hooks/useSiteLinks.js';

const REVEAL_OPTIONS = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

function HomeContent() {
  const menu = useMenu();
  const nav = useNavScroll({ heroSelector: '.hero', hideOnceOverHero: true, scrolledAt: 30, initialScrolled: false, blocked: menu.open });
  const enquiry = useEnquiryModal(HOME_ENQUIRY);

  useHomeEffects();
  useReveal('visible', REVEAL_OPTIONS);
  useSiteLinks({ onEnquire: enquiry.open, closeMenu: menu.closeMenu });

  return (
    <>
      <Nav className={nav.className} onMenu={menu.openMenu} />
    <section className="hero" id="home">
      <div className="hero__bg">
        <video className="hero__video" id="heroVideo" autoPlay muted loop playsInline poster="/images/hero-video-poster.jpg?v=2" preload="auto" aria-hidden="true">
          <source src="/images/hero-video.webm?v=2" type="video/webm" />
          <source src="/images/hero-video.mp4?v=2" type="video/mp4" />
          <img decoding="async" loading="lazy" src="/images/hero-video-poster.jpg?v=2" alt="Shreeyog Builders residential landmark" className="hero__fallback-img" width={1920} height={1080} />
        </video>
        <div className="hero__overlay"></div>
      </div>
      <div className="hero__content">
        <h1 className="hero__heading">
          Building Dreams.
          <br />
          {' '}
          <em>
            Creating Landmarks.
          </em>
        </h1>
        <p className="hero__subtext">
          Discover thoughtfully designed spaces, quality construction, and properties built around your aspirations.
        </p>
        <div className="hero__cta-group">
          <Link to="/projects" className="hero__btn hero__btn--primary">
            <span>
              Explore Projects
            </span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
          <button type="button" className="hero__btn hero__btn--secondary" id="bookVisitBtn" onClick={() => enquiry.open('visit')}>
            <span>
              Book a Site Visit
            </span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </button>
        </div>
      </div>
      <div className="hero__bottom">
        <div className="hero__location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>
            NASHIK, MAHARASHTRA
          </span>
        </div>
        <a href="#about" className="hero__scroll-indicator" aria-label="Scroll to explore">
          <span className="hero__scroll-label">
            SCROLL TO EXPLORE
          </span>
          <div className="hero__scroll-line"></div>
        </a>
        <div className="hero__social">
          <a href="https://www.facebook.com/profile.php?id=100064135355593" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            FB
          </a>
          <a href="https://www.instagram.com/shreeyogbuilderslanddevelopers" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            IG
          </a>
          <a href="https://www.youtube.com/@Shreeyogbuilders" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            YT
          </a>
        </div>
      </div>
    </section>
    <section className="intro" id="about">
      <div className="intro__backdrop" aria-hidden="true">
        <picture>
          <source srcSet="/images/about-golden-hour.webp" type="image/webp" />
          <img decoding="async" src="/images/about-golden-hour.jpg" alt="Shreeyog Builders Architectural Residential Tower Nashik" className="intro__backdrop-img" loading="lazy" width="1024" height="512" />
        </picture>
        <div className="intro__backdrop-vignette" aria-hidden="true"></div>
      </div>
      <div className="intro__container">
        <div className="intro__content">
          <p className="intro__label reveal">
            <span className="intro__label-text">
              ABOUT SHREEYOG
            </span>
            <span className="intro__label-line" aria-hidden="true"></span>
          </p>
          <h2 className="intro__heading reveal reveal-delay-1" aria-label="Shreeyog Builders' approach is simple: Create thoughtful spaces, build with quality, and shape places that stand the test of time.">
            <span className="intro__drop-cap" aria-hidden="true">
              S
            </span>
            hreeyog Builders'
            <br className="desktop-br" />
            {" approach is simple:"}
            <br className="desktop-br" />
            {" Create thoughtful spaces, build with quality,"}
            <br className="desktop-br" />
            {" and shape places that stand the test of time."}
          </h2>
          <p className="intro__body reveal reveal-delay-2">
            Shreeyog Builders is a Nashik-based real estate developer creating residential and commercial spaces with a focus on quality, thoughtful planning and lasting value. Since 1992, we have been creating vibrant living spaces designed around the evolving needs of modern communities.
          </p>
          <Link to="/about" className="intro__cta reveal reveal-delay-3" aria-label="Learn more about Shreeyog Builders">
            <span className="intro__cta-circle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
            <span className="intro__cta-text">
              LEARN MORE
            </span>
          </Link>
        </div>
        <div className="intro__mobile-visual reveal reveal-delay-2" aria-hidden="true">
          <picture>
            <source srcSet="/images/about-mobile-arch@2x.webp" type="image/webp" />
            <img decoding="async" src="/images/about-mobile-arch.jpg" alt="Shreeyog Architectural Residential Tower Nashik" className="intro__mobile-img" loading="lazy" width="565" height="509" />
          </picture>
        </div>
      </div>
    </section>
    <section className="statement">
      <div className="statement__bg">
        <img decoding="async" src="/images/statement-interior-frame.webp" alt="Luxury residential living and dining interior" className="statement__img" loading="lazy" width={1280} height={720} />
        <div className="statement__overlay"></div>
      </div>
      <div className="statement__decor" aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"></rect>
          <rect x="64" y="8" width="48" height="48" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"></rect>
          <rect x="8" y="64" width="48" height="48" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"></rect>
          <rect x="64" y="64" width="48" height="48" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"></rect>
        </svg>
      </div>
      <div className="statement__content">
        <h2 className="statement__heading">
          <span className="statement__heading-line statement__heading-line--1">
            The complete living experience,
          </span>
          <em className="statement__heading-line statement__heading-line--2">
            designed around you.
          </em>
        </h2>
      </div>
      <div className="statement__inset">
        <img decoding="async" src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=80" alt="Interior detail" loading="lazy" />
      </div>
    </section>
    <section className="services projects-carousel-section" id="services">
      <div className="projects-carousel__container">
        <div className="projects-carousel__header reveal">
          <div className="projects-carousel__header-main">
            <p className="projects-carousel__eyebrow">
              OUR SIGNATURE DEVELOPMENTS
            </p>
            <h2 className="projects-carousel__heading">
              Spaces That Inspire.
              <br />
              <em>Landmarks That Last.</em>
            </h2>
          </div>
          <div className="projects-carousel__header-aside">
            <p className="projects-carousel__sub-eyebrow">
              THOUGHTFULLY DESIGNED. BUILT ON TRUST.
            </p>
            <p className="projects-carousel__description">
              Discover thoughtfully designed homes built with quality, care and a vision for better living.
            </p>
          </div>
        </div>
        <div className="projects-carousel__viewport" id="projectsCarouselViewport">
          <div className="projects-carousel__track" id="projectsCarouselTrack">
            <div className="projects-carousel__group">
              <a href="/projects/shree-bramhand" className="projects-carousel__card" aria-label="Explore Shree Bramhand">
                <img decoding="async" src="/images/projects/shree-bramhand.jpg" alt="Shree Bramhand" className="projects-carousel__card-img" loading="lazy" width={700} height={647} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-bramhand-logo.webp" alt="Shree Bramhand logo" className="projects-carousel__logo" loading="lazy" width={991} height={479} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Bramhand
                </h3>
              </a>
              <a href="/projects/shree-vishwa" className="projects-carousel__card" aria-label="Explore Shree Vishwa">
                <img decoding="async" src="/images/projects/shree-vishwa.jpg" alt="Shree Vishwa" className="projects-carousel__card-img" loading="lazy" width={1125} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-vishwa-logo.webp" alt="Shree Vishwa logo" className="projects-carousel__logo" loading="lazy" width={988} height={488} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Vishwa
                </h3>
              </a>
              <a href="/projects/shree-safalya" className="projects-carousel__card" aria-label="Explore Shree Safalya">
                <img decoding="async" src="/images/projects/shree-safalya.jpg" alt="Shree Safalya" className="projects-carousel__card-img" loading="lazy" width={899} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-safalya-logo.webp" alt="Shree Safalya logo" className="projects-carousel__logo" loading="lazy" width={755} height={463} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Safalya
                </h3>
              </a>
              <a href="/projects/samruddhi-park" className="projects-carousel__card" aria-label="Explore Shree Samruddhi">
                <img decoding="async" src="/images/projects/shree-samruddhi-park.webp" alt="Shree Samruddhi" className="projects-carousel__card-img" loading="lazy" width={1200} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-samruddhi-park-logo.webp" alt="Shree Samruddhi logo" className="projects-carousel__logo" loading="lazy" width={799} height={360} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Samruddhi
                </h3>
              </a>
              <a href="/projects/shree-venkatesh" className="projects-carousel__card" aria-label="Explore Shree Venkatesh">
                <img decoding="async" src="/images/projects/shree-venkatesh.webp" alt="Shree Venkatesh" className="projects-carousel__card-img" loading="lazy" width={700} height={653} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-venkatesh-logo.webp" alt="Shree Venkatesh logo" className="projects-carousel__logo" loading="lazy" width={921} height={492} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Venkatesh
                </h3>
              </a>
              <a href="/projects/shree-bramhand" className="projects-carousel__card" aria-label="Explore Shree Bramhand">
                <img decoding="async" src="/images/projects/shree-bramhand.jpg" alt="Shree Bramhand" className="projects-carousel__card-img" loading="lazy" width={700} height={647} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-bramhand-logo.webp" alt="Shree Bramhand logo" className="projects-carousel__logo" loading="lazy" width={991} height={479} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Bramhand
                </h3>
              </a>
              <a href="/projects/shree-vishwa" className="projects-carousel__card" aria-label="Explore Shree Vishwa">
                <img decoding="async" src="/images/projects/shree-vishwa.jpg" alt="Shree Vishwa" className="projects-carousel__card-img" loading="lazy" width={1125} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-vishwa-logo.webp" alt="Shree Vishwa logo" className="projects-carousel__logo" loading="lazy" width={988} height={488} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Vishwa
                </h3>
              </a>
              <a href="/projects/shree-safalya" className="projects-carousel__card" aria-label="Explore Shree Safalya">
                <img decoding="async" src="/images/projects/shree-safalya.jpg" alt="Shree Safalya" className="projects-carousel__card-img" loading="lazy" width={899} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-safalya-logo.webp" alt="Shree Safalya logo" className="projects-carousel__logo" loading="lazy" width={755} height={463} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Safalya
                </h3>
              </a>
              <a href="/projects/samruddhi-park" className="projects-carousel__card" aria-label="Explore Shree Samruddhi">
                <img decoding="async" src="/images/projects/shree-samruddhi-park.webp" alt="Shree Samruddhi" className="projects-carousel__card-img" loading="lazy" width={1200} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-samruddhi-park-logo.webp" alt="Shree Samruddhi logo" className="projects-carousel__logo" loading="lazy" width={799} height={360} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Samruddhi
                </h3>
              </a>
              <a href="/projects/shree-venkatesh" className="projects-carousel__card" aria-label="Explore Shree Venkatesh">
                <img decoding="async" src="/images/projects/shree-venkatesh.webp" alt="Shree Venkatesh" className="projects-carousel__card-img" loading="lazy" width={700} height={653} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-venkatesh-logo.webp" alt="Shree Venkatesh logo" className="projects-carousel__logo" loading="lazy" width={921} height={492} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Venkatesh
                </h3>
              </a>
            </div>
            <div className="projects-carousel__group" aria-hidden="true">
              <a href="/projects/shree-bramhand" className="projects-carousel__card" aria-label="Explore Shree Bramhand">
                <img decoding="async" src="/images/projects/shree-bramhand.jpg" alt="Shree Bramhand" className="projects-carousel__card-img" loading="lazy" width={700} height={647} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-bramhand-logo.webp" alt="Shree Bramhand logo" className="projects-carousel__logo" loading="lazy" width={991} height={479} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Bramhand
                </h3>
              </a>
              <a href="/projects/shree-vishwa" className="projects-carousel__card" aria-label="Explore Shree Vishwa">
                <img decoding="async" src="/images/projects/shree-vishwa.jpg" alt="Shree Vishwa" className="projects-carousel__card-img" loading="lazy" width={1125} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-vishwa-logo.webp" alt="Shree Vishwa logo" className="projects-carousel__logo" loading="lazy" width={988} height={488} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Vishwa
                </h3>
              </a>
              <a href="/projects/shree-safalya" className="projects-carousel__card" aria-label="Explore Shree Safalya">
                <img decoding="async" src="/images/projects/shree-safalya.jpg" alt="Shree Safalya" className="projects-carousel__card-img" loading="lazy" width={899} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-safalya-logo.webp" alt="Shree Safalya logo" className="projects-carousel__logo" loading="lazy" width={755} height={463} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Safalya
                </h3>
              </a>
              <a href="/projects/samruddhi-park" className="projects-carousel__card" aria-label="Explore Shree Samruddhi">
                <img decoding="async" src="/images/projects/shree-samruddhi-park.webp" alt="Shree Samruddhi" className="projects-carousel__card-img" loading="lazy" width={1200} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-samruddhi-park-logo.webp" alt="Shree Samruddhi logo" className="projects-carousel__logo" loading="lazy" width={799} height={360} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Samruddhi
                </h3>
              </a>
              <a href="/projects/shree-venkatesh" className="projects-carousel__card" aria-label="Explore Shree Venkatesh">
                <img decoding="async" src="/images/projects/shree-venkatesh.webp" alt="Shree Venkatesh" className="projects-carousel__card-img" loading="lazy" width={700} height={653} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-venkatesh-logo.webp" alt="Shree Venkatesh logo" className="projects-carousel__logo" loading="lazy" width={921} height={492} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Venkatesh
                </h3>
              </a>
              <a href="/projects/shree-bramhand" className="projects-carousel__card" aria-label="Explore Shree Bramhand">
                <img decoding="async" src="/images/projects/shree-bramhand.jpg" alt="Shree Bramhand" className="projects-carousel__card-img" loading="lazy" width={700} height={647} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-bramhand-logo.webp" alt="Shree Bramhand logo" className="projects-carousel__logo" loading="lazy" width={991} height={479} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Bramhand
                </h3>
              </a>
              <a href="/projects/shree-vishwa" className="projects-carousel__card" aria-label="Explore Shree Vishwa">
                <img decoding="async" src="/images/projects/shree-vishwa.jpg" alt="Shree Vishwa" className="projects-carousel__card-img" loading="lazy" width={1125} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-vishwa-logo.webp" alt="Shree Vishwa logo" className="projects-carousel__logo" loading="lazy" width={988} height={488} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Vishwa
                </h3>
              </a>
              <a href="/projects/shree-safalya" className="projects-carousel__card" aria-label="Explore Shree Safalya">
                <img decoding="async" src="/images/projects/shree-safalya.jpg" alt="Shree Safalya" className="projects-carousel__card-img" loading="lazy" width={899} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-safalya-logo.webp" alt="Shree Safalya logo" className="projects-carousel__logo" loading="lazy" width={755} height={463} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Safalya
                </h3>
              </a>
              <a href="/projects/samruddhi-park" className="projects-carousel__card" aria-label="Explore Shree Samruddhi">
                <img decoding="async" src="/images/projects/shree-samruddhi-park.webp" alt="Shree Samruddhi" className="projects-carousel__card-img" loading="lazy" width={1200} height={900} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-samruddhi-park-logo.webp" alt="Shree Samruddhi logo" className="projects-carousel__logo" loading="lazy" width={799} height={360} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Samruddhi
                </h3>
              </a>
              <a href="/projects/shree-venkatesh" className="projects-carousel__card" aria-label="Explore Shree Venkatesh">
                <img decoding="async" src="/images/projects/shree-venkatesh.webp" alt="Shree Venkatesh" className="projects-carousel__card-img" loading="lazy" width={700} height={653} />
                <div className="projects-carousel__scrim-top" aria-hidden="true"></div>
                <div className="projects-carousel__scrim-bottom" aria-hidden="true"></div>
                <div className="projects-carousel__logo-wrap">
                  <img decoding="async" src="/images/projects/logos/shree-venkatesh-logo.webp" alt="Shree Venkatesh logo" className="projects-carousel__logo" loading="lazy" width={921} height={492} />
                </div>
                <h3 className="projects-carousel__title">
                  Shree Venkatesh
                </h3>
              </a>
            </div>
          </div>
        </div>
        <div className="projects-carousel__cta-wrap reveal">
          <Link to="/projects" className="projects-carousel__cta-btn">
            <span>
              EXPLORE PROJECTS
            </span>
          </Link>
        </div>
      </div>
    </section>
      <Testimonials />
    <section className="awards" id="awards">
      <svg className="awards__shadow-canvas" viewBox="0 0 1200 400" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <filter id="awards-shadow-blur-tl" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9"></feGaussianBlur>
          </filter>
          <filter id="awards-shadow-blur-tr" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9"></feGaussianBlur>
          </filter>
        </defs>
        <g filter="url(#awards-shadow-blur-tl)" fill="#594638" opacity="0.13">
          <path d="M-20 -10 Q 60 40 190 95" stroke="#594638" strokeWidth="4" fill="none"></path>
          <path d="M40 30 Q 110 70 160 125" stroke="#594638" strokeWidth="3" fill="none"></path>
          <ellipse cx="45" cy="18" rx="30" ry="13" transform="rotate(32 45 18)"></ellipse>
          <ellipse cx="82" cy="40" rx="34" ry="15" transform="rotate(28 82 40)"></ellipse>
          <ellipse cx="120" cy="58" rx="32" ry="14" transform="rotate(22 120 58)"></ellipse>
          <ellipse cx="158" cy="80" rx="28" ry="12" transform="rotate(35 158 80)"></ellipse>
          <ellipse cx="192" cy="102" rx="24" ry="10" transform="rotate(30 192 102)"></ellipse>
          <ellipse cx="32" cy="45" rx="25" ry="11" transform="rotate(55 32 45)"></ellipse>
          <ellipse cx="68" cy="70" rx="28" ry="12" transform="rotate(48 68 70)"></ellipse>
          <ellipse cx="102" cy="92" rx="30" ry="13" transform="rotate(42 102 92)"></ellipse>
          <ellipse cx="140" cy="120" rx="26" ry="11" transform="rotate(38 140 120)"></ellipse>
          <ellipse cx="170" cy="136" rx="22" ry="9" transform="rotate(45 170 136)"></ellipse>
          <circle cx="10" cy="10" r="50" opacity="0.6"></circle>
          <circle cx="75" cy="28" r="38" opacity="0.5"></circle>
        </g>
        <g filter="url(#awards-shadow-blur-tr)" fill="#594638" opacity="0.13">
          <path d="M1220 -10 Q 1140 40 1010 95" stroke="#594638" strokeWidth="4" fill="none"></path>
          <path d="M1160 30 Q 1090 70 1040 125" stroke="#594638" strokeWidth="3" fill="none"></path>
          <ellipse cx="1155" cy="18" rx="30" ry="13" transform="rotate(-32 1155 18)"></ellipse>
          <ellipse cx="1118" cy="40" rx="34" ry="15" transform="rotate(-28 1118 40)"></ellipse>
          <ellipse cx="1080" cy="58" rx="32" ry="14" transform="rotate(-22 1080 58)"></ellipse>
          <ellipse cx="1042" cy="80" rx="28" ry="12" transform="rotate(-35 1042 80)"></ellipse>
          <ellipse cx="1008" cy="102" rx="24" ry="10" transform="rotate(-30 1008 102)"></ellipse>
          <ellipse cx="1168" cy="45" rx="25" ry="11" transform="rotate(-55 1168 45)"></ellipse>
          <ellipse cx="1132" cy="70" rx="28" ry="12" transform="rotate(-48 1132 70)"></ellipse>
          <ellipse cx="1098" cy="92" rx="30" ry="13" transform="rotate(-42 1098 92)"></ellipse>
          <ellipse cx="1060" cy="120" rx="26" ry="11" transform="rotate(-38 1060 120)"></ellipse>
          <ellipse cx="1030" cy="136" rx="22" ry="9" transform="rotate(-45 1030 136)"></ellipse>
          <circle cx="1190" cy="10" r="50" opacity="0.6"></circle>
          <circle cx="1125" cy="28" r="38" opacity="0.5"></circle>
        </g>
      </svg>
      <div className="awards__inner">
        <div className="awards__header reveal">
          <p className="awards__label">
            <span className="awards__label-line" aria-hidden="true"></span>
            <span className="awards__label-text">
              OUR ACHIEVEMENTS
            </span>
            <span className="awards__label-line" aria-hidden="true"></span>
          </p>
          <h2 className="awards__heading">
            {"Awards & "}
            <em>
              Certifications
            </em>
          </h2>
          <p className="awards__subtext">
            Recognizing our commitment to quality, thoughtful development, and excellence in construction.
          </p>
        </div>
        <div className="awards__gallery">
          <article className="award-card reveal">
            <div className="award-card__frame">
              <div className="award-card__media">
                <img decoding="async" src="/images/builders-day-award-2015.jpg" alt="Shreeyog Builders receiving recognition at the Builders Day celebration in 2015." className="award-card__img award-card__img--photo" loading="lazy" width="720" height="405" />
              </div>
            </div>
            <div className="award-card__info">
              <div className="award-card__icon-col" aria-hidden="true">
                <svg className="award-card__icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 48C11 40 10 28 14 18" stroke="#B99568" strokeWidth="1.8" strokeLinecap="round"></path>
                  <path d="M12 43C9 41 8 37 10 35C12 37 13 41 12 43Z" fill="#B99568"></path>
                  <path d="M10 34C7 32 6 28 8 26C10 28 11 32 10 34Z" fill="#B99568"></path>
                  <path d="M10 25C8 23 8 19 10 17C12 19 12 23 10 25Z" fill="#B99568"></path>
                  <path d="M13 18C12 15 13 11 15 10C16 12 16 16 13 18Z" fill="#B99568"></path>
                  <path d="M16 48C18 46 22 47 23 49C21 50 17 50 16 48Z" fill="#B99568"></path>
                  <path d="M13 39C15 37 19 38 20 40C18 41 14 41 13 39Z" fill="#B99568"></path>
                  <path d="M12 30C14 28 18 29 19 31C17 32 13 32 12 30Z" fill="#B99568"></path>
                  <path d="M13 21C15 19 19 20 20 22C18 23 14 23 13 21Z" fill="#B99568"></path>
                  <path d="M48 48C53 40 54 28 50 18" stroke="#B99568" strokeWidth="1.8" strokeLinecap="round"></path>
                  <path d="M52 43C55 41 56 37 54 35C52 37 51 41 52 43Z" fill="#B99568"></path>
                  <path d="M54 34C57 32 58 28 56 26C54 28 53 32 54 34Z" fill="#B99568"></path>
                  <path d="M54 25C56 23 56 19 54 17C52 19 52 23 54 25Z" fill="#B99568"></path>
                  <path d="M51 18C52 15 51 11 49 10C48 12 48 16 51 18Z" fill="#B99568"></path>
                  <path d="M48 48C46 46 42 47 41 49C43 50 47 50 48 48Z" fill="#B99568"></path>
                  <path d="M51 39C49 37 45 38 44 40C46 41 50 41 51 39Z" fill="#B99568"></path>
                  <path d="M52 30C50 28 46 29 45 31C47 32 51 32 52 30Z" fill="#B99568"></path>
                  <path d="M51 21C49 19 45 20 44 22C46 23 50 23 51 21Z" fill="#B99568"></path>
                  <path d="M25 18H39V29C39 33 36 36 32 36C28 36 25 33 25 29V18Z" stroke="#B99568" strokeWidth="1.8" fill="#B99568" fillOpacity="0.15"></path>
                  <path d="M25 21H21C19.5 21 18.5 22.5 19 24C19.8 26.5 22 28 25 28.5" stroke="#B99568" strokeWidth="1.6" strokeLinecap="round"></path>
                  <path d="M39 21H43C44.5 21 45.5 22.5 45 24C44.2 26.5 42 28 39 28.5" stroke="#B99568" strokeWidth="1.6" strokeLinecap="round"></path>
                  <path d="M32 36V43" stroke="#B99568" strokeWidth="2" strokeLinecap="round"></path>
                  <path d="M26 43H38" stroke="#B99568" strokeWidth="2" strokeLinecap="round"></path>
                  <path d="M24 47H40" stroke="#B99568" strokeWidth="2.2" strokeLinecap="round"></path>
                </svg>
              </div>
              <div className="award-card__divider" aria-hidden="true"></div>
              <div className="award-card__text-col">
                <span className="award-card__badge">
                  INDUSTRY RECOGNITION
                </span>
                <h3 className="award-card__title">
                  Builders Day Recognition | 2015
                </h3>
                <p className="award-card__desc">
                  Awarded at the Builders Association of India, Nashik Centre's Builders Day celebration in 2015, recognizing architectural contribution and quality construction.
                </p>
              </div>
            </div>
            <div className="award-card__corner" aria-hidden="true"></div>
          </article>
          <article className="award-card reveal reveal-delay-1">
            <div className="award-card__frame">
              <div className="award-card__media">
                <img decoding="async" src="/images/shreesankalp-best-building-certificate.webp" alt="Certificate recognizing Shreesankalp Apartment as Best Building of the Year 2013–15." className="award-card__img award-card__img--cert" loading="lazy" width="720" height="405" />
              </div>
            </div>
            <div className="award-card__info">
              <div className="award-card__icon-col" aria-hidden="true">
                <svg className="award-card__icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 48C11 40 10 28 14 18" stroke="#B99568" strokeWidth="1.8" strokeLinecap="round"></path>
                  <path d="M12 43C9 41 8 37 10 35C12 37 13 41 12 43Z" fill="#B99568"></path>
                  <path d="M10 34C7 32 6 28 8 26C10 28 11 32 10 34Z" fill="#B99568"></path>
                  <path d="M10 25C8 23 8 19 10 17C12 19 12 23 10 25Z" fill="#B99568"></path>
                  <path d="M13 18C12 15 13 11 15 10C16 12 16 16 13 18Z" fill="#B99568"></path>
                  <path d="M16 48C18 46 22 47 23 49C21 50 17 50 16 48Z" fill="#B99568"></path>
                  <path d="M13 39C15 37 19 38 20 40C18 41 14 41 13 39Z" fill="#B99568"></path>
                  <path d="M12 30C14 28 18 29 19 31C17 32 13 32 12 30Z" fill="#B99568"></path>
                  <path d="M13 21C15 19 19 20 20 22C18 23 14 23 13 21Z" fill="#B99568"></path>
                  <path d="M48 48C53 40 54 28 50 18" stroke="#B99568" strokeWidth="1.8" strokeLinecap="round"></path>
                  <path d="M52 43C55 41 56 37 54 35C52 37 51 41 52 43Z" fill="#B99568"></path>
                  <path d="M54 34C57 32 58 28 56 26C54 28 53 32 54 34Z" fill="#B99568"></path>
                  <path d="M54 25C56 23 56 19 54 17C52 19 52 23 54 25Z" fill="#B99568"></path>
                  <path d="M51 18C52 15 51 11 49 10C48 12 48 16 51 18Z" fill="#B99568"></path>
                  <path d="M48 48C46 46 42 47 41 49C43 50 47 50 48 48Z" fill="#B99568"></path>
                  <path d="M51 39C49 37 45 38 44 40C46 41 50 41 51 39Z" fill="#B99568"></path>
                  <path d="M52 30C50 28 46 29 45 31C47 32 51 32 52 30Z" fill="#B99568"></path>
                  <path d="M51 21C49 19 45 20 44 22C46 23 50 23 51 21Z" fill="#B99568"></path>
                  <circle cx="32" cy="27" r="10" stroke="#B99568" strokeWidth="1.8" fill="#B99568" fillOpacity="0.15"></circle>
                  <path d="M32 20.5L33.9 24.3L38 24.9L35.1 27.7L35.8 31.8L32 29.8L28.2 31.8L28.9 27.7L26 24.9L30.1 24.3L32 20.5Z" fill="#B99568"></path>
                  <path d="M28 35L25 46L29 44L32 46L30 36" fill="#B99568" fillOpacity="0.7"></path>
                  <path d="M34 36L32 46L35 44L39 46L36 35" fill="#B99568" fillOpacity="0.85"></path>
                </svg>
              </div>
              <div className="award-card__divider" aria-hidden="true"></div>
              <div className="award-card__text-col">
                <span className="award-card__badge">
                  EXCELLENCE CITATION
                </span>
                <h3 className="award-card__title">
                  Best Building of the Year | 2013–15
                </h3>
                <p className="award-card__desc">
                  Certificate recognizing Shreesankalp Apartment, built by Shreeyog Builders, as "Best Building of the Year 2013-15" in the "Residential Stand Alone" category.
                </p>
              </div>
            </div>
            <div className="award-card__corner" aria-hidden="true"></div>
          </article>
        </div>
      </div>
    </section>
    <section className="cta" id="contact">
      <div className="cta__bg">
        <img decoding="async" src="/images/cta-interior-frame.webp" alt="Luxury residential living room interior" className="cta__img" loading="lazy" width={1280} height={720} />
        <div className="cta__overlay"></div>
      </div>
      <div className="cta__content reveal">
        <p className="section-label section-label--light">
          GET STARTED
        </p>
        <h2 className="cta__heading">
          Let's create spaces
          <br />
          {' '}
          <em>
            that inspire.
          </em>
        </h2>
        <a href="#contact" className="cta__btn" data-open-enquiry="enquiry">
          GET IN TOUCH
        </a>
      </div>
    </section>
      <Footer />
      <MenuOverlay open={menu.open} onClose={menu.closeMenu} onEnquire={enquiry.open} />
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

export default function Home() {
  const ready = usePageSetup({ title: 'Shreeyog Builders — Spaces Designed to Inspire', stylesheets: [FONTS_STANDARD] });
  return ready ? <HomeContent /> : null;
}

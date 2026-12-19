import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import MenuOverlay from '../components/MenuOverlay.jsx';
import EnquiryModal from '../components/EnquiryModal.jsx';
import Footer from '../components/Footer.jsx';
import { GALLERY_ITEMS } from '../data/galleryData.js';
import { GALLERY_ENQUIRY } from '../data/enquiryConfigs.js';
import useBodyScrollLock from '../hooks/useBodyScrollLock.js';
import useEnquiryModal from '../hooks/useEnquiryModal.js';
import useEscapeKey from '../hooks/useEscapeKey.js';
import useMenu from '../hooks/useMenu.js';
import useNavScroll from '../hooks/useNavScroll.js';
import { FONTS_STANDARD } from '../data/fonts.js';
import usePageSetup from '../hooks/usePageSetup.js';
import useScrollEffect from '../hooks/useScrollEffect.js';
import useSiteLinks from '../hooks/useSiteLinks.js';

const TABS = [
  { category: 'all', label: ' All ' },
  { category: 'projects', label: ' Projects ' },
  { category: 'construction', label: ' Construction ' },
  { category: 'events', label: ' Events & Achievements ' },
];

const EMPTY_DESC = "We're preparing a collection of project photographs and special moments from the Shreeyog journey. Check back soon to explore our gallery.";

function GalleryContent() {
  const [category, setCategory] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const bgTextRef = useRef(null);

  const menu = useMenu();
  const nav = useNavScroll({ scrolledAt: 30, blocked: menu.open || !!lightboxItem });
  const enquiry = useEnquiryModal(GALLERY_ENQUIRY);
  useSiteLinks({ onEnquire: enquiry.open, closeMenu: menu.closeMenu });

  const closeLightbox = useCallback(() => setLightboxItem(null), []);
  useEscapeKey(closeLightbox);
  useBodyScrollLock(!!lightboxItem);

  // Large "GALLERY" watermark slides in as the hero scrolls into view.
  const updateBgText = useCallback(() => {
    const bgText = bgTextRef.current;
    const hero = document.querySelector('.gallery-hero');
    if (!bgText || !hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bgText.style.transform = '';
      return;
    }
    const rect = hero.getBoundingClientRect();
    const wh = window.innerHeight;
    const t = Math.max(0, Math.min(1, (wh - rect.top) / (wh * 0.75)));
    const eased = 1 - Math.pow(1 - t, 3);
    bgText.style.transform = `translateX(${(eased - 1) * 80 * (window.innerWidth / 100)}px)`;
  }, []);
  useScrollEffect(updateBgText);

  const filtered = useMemo(
    () => (category === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((it) => it.category === category)),
    [category],
  );
  const placeholderDesc = GALLERY_ITEMS.length === 0
    ? EMPTY_DESC
    : `No photographs currently under the ${category} category. Please check back soon for updates.`;
  const empty = filtered.length === 0;

  return (
    <>
      <Nav className={nav.className} onMenu={menu.openMenu} />
      <main className="gallery-page__main">
        <section className="gallery-hero" id="galleryHero">
          <div className="gallery__bg-text" aria-hidden="true" ref={bgTextRef}>
            GALLERY
          </div>
          <div className="gallery__inner">
            <div className="gallery__header">
              <p className="section-label">
                OUR GALLERY
              </p>
              <h1 className="gallery__heading">
                {"A Closer Look at "}
                <em>
                  Shreeyog
                </em>
              </h1>
              <p className="gallery__subtext">
                Explore the spaces, milestones, and moments that reflect our journey in building meaningful places.
              </p>
              <div className="gallery__tabs" role="tablist" aria-label="Gallery categories">
                {TABS.map((tab) => (
                  <button key={tab.category} type="button" className={`gallery__tab${category === tab.category ? ' gallery__tab--active' : ''}`} role="tab" aria-selected={category === tab.category} data-category={tab.category} onClick={() => setCategory(tab.category)}>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="gallery__placeholder" id="galleryPlaceholder" style={{ display: empty ? 'flex' : 'none', opacity: 1 }}>
              <div className="gallery__placeholder-card">
                <div className="gallery__placeholder-icon" aria-hidden="true">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <span className="gallery__placeholder-badge">
                  CURATING MOMENTS
                </span>
                <h2 className="gallery__placeholder-title">
                  Our Gallery Is Taking Shape
                </h2>
                <p className="gallery__placeholder-desc" id="galleryPlaceholderDesc">
                  {placeholderDesc}
                </p>
                <Link to="/projects" className="gallery__placeholder-btn">
                  <span>
                    Explore Delivered Projects
                  </span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="gallery-grid" id="galleryGrid" style={{ display: empty ? 'none' : 'grid' }}>
              {filtered.map((item) => (
                <article
                  key={item.image}
                  className={`gallery-item ${item.aspect === 'portrait' ? 'gallery-item--portrait' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={item.title || 'Gallery Photograph'}
                  onClick={() => setLightboxItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxItem(item);
                    }
                  }}
                >
                  <div className="gallery-item__media">
                    <img decoding="async" src={item.image} alt={item.title || 'Shreeyog Builders Photograph'} className="gallery-item__img" loading="lazy" />
                  </div>
                  <div className="gallery-item__content">
                    <span className="gallery-item__badge">{(item.category || '').toUpperCase()}</span>
                    <h3 className="gallery-item__title">{item.title || ''}</h3>
                    {item.caption && <p className="gallery-item__desc">{item.caption}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <div
        className={`gallery-lightbox${lightboxItem ? ' open' : ''}`}
        id="galleryLightbox"
        aria-hidden={!lightboxItem}
        role="dialog"
        onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}
      >
        <div className="gallery-lightbox__dialog">
          <button type="button" className="gallery-lightbox__close" id="lightboxClose" aria-label="Close preview" onClick={closeLightbox}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <img src={lightboxItem ? lightboxItem.image : '/'} alt={lightboxItem ? lightboxItem.title || '' : ''} className="gallery-lightbox__img" id="lightboxImg" />
          <div className="gallery-lightbox__caption">
            <h3 className="gallery-lightbox__title" id="lightboxTitle">{lightboxItem ? lightboxItem.title || '' : ''}</h3>
            <p className="gallery-lightbox__desc" id="lightboxDesc">{lightboxItem ? lightboxItem.caption || lightboxItem.projectName || '' : ''}</p>
          </div>
        </div>
      </div>
      <Footer id="contact" />
      <MenuOverlay open={menu.open} onClose={menu.closeMenu} onEnquire={enquiry.open} variant="gallery" />
      <EnquiryModal modal={enquiry}>
            <option value="General Information">
              General Portfolio Information
            </option>
            <option value="ShreeVishwa">
              ShreeVishwa
            </option>
            <option value="ShreeSamruddhi Park">
              ShreeSamruddhi Park
            </option>
            <option value="ShreeNeelkanth">
              ShreeNeelkanth
            </option>
            <option value="ShreePadma">
              ShreePadma
            </option>
            <option value="ShreeAnant">
              ShreeAnant
            </option>
            <option value="ShreeNiwas">
              ShreeNiwas
            </option>
            <option value="ShreeNath Enclave">
              ShreeNath Enclave
            </option>
            <option value="ShreeNavshakti">
              ShreeNavshakti
            </option>
            <option value="ShreeSwarup">
              ShreeSwarup
            </option>
            <option value="Upcoming Launches">
              Upcoming Launches
            </option>
      </EnquiryModal>
    </>
  );
}

export default function Gallery() {
  const ready = usePageSetup({
    title: 'Our Gallery — Photographs & Moments | Shreeyog Builders',
    description: 'Explore photographs, construction milestones, and moments that reflect our journey in building thoughtful residential spaces across Nashik.',
    bodyClass: 'gallery-page',
    stylesheets: [FONTS_STANDARD],
  });
  return ready ? <GalleryContent /> : null;
}

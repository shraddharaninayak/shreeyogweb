import { Link } from 'react-router-dom';

const PHONE_ICON = 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z';

/**
 * Full-screen mobile menu. Three of the four pages share one layout; the
 * gallery page used a different arrangement (`variant="gallery"`).
 *  showEnquire  render the "Enquire Now" button (all pages except About)
 */
export default function MenuOverlay({ open, onClose, onEnquire, variant = 'default', showEnquire = true }) {
  const links = (
    <nav className="menu-overlay__nav" aria-label="Website navigation">
      <Link to="/#home" className="menu-overlay__link" onClick={onClose}>Home</Link>
      <Link to="/about" className="menu-overlay__link" onClick={onClose}>About</Link>
      <Link to="/projects" className="menu-overlay__link" onClick={onClose}>Projects</Link>
      <Link to="/#contact" className="menu-overlay__link" onClick={onClose}>Contact</Link>
    </nav>
  );

  const actions = (
    <div className="menu-overlay__actions">
      {showEnquire && (
        <button type="button" className="menu-overlay__enquire-btn" id="mobileEnquireBtn" onClick={() => { onClose(); onEnquire('enquiry'); }}>
          Enquire Now
        </button>
      )}
      <a href="tel:+919823534751" className="menu-overlay__footer-contact">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d={PHONE_ICON}></path>
        </svg>
        {' +91 98235 34751 '}
      </a>
    </div>
  );

  if (variant === 'gallery') {
    return (
      <div className={`menu-overlay${open ? ' open' : ''}`} id="menuOverlay" aria-hidden={!open}>
        <Link to="/#home" className="menu-overlay__logo" aria-label="Shreeyog Builders — Home" onClick={onClose}>
          <img src="/images/shreeyog-logo.webp" alt="Shreeyog Builders" width="130" loading="lazy" decoding="async" />
        </Link>
        <button className="menu-overlay__close" id="menuClose" aria-label="Close menu" onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          <span></span>
          <span></span>
        </button>
        <div className="menu-overlay__body">
          {links}
          <div className="menu-overlay__actions">
            <button type="button" className="menu-overlay__enquire-btn" id="mobileEnquireBtn" onClick={() => { onClose(); onEnquire('enquiry'); }}>
              Enquire Now
            </button>
            <a href="tel:+919823534751" className="menu-overlay__footer-contact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={PHONE_ICON}></path>
              </svg>
              <span>+91 98235 34751</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`menu-overlay${open ? ' open' : ''}`} id="menuOverlay" aria-hidden={!open}>
      <div className="menu-overlay__header">
        <Link to="/#home" className="menu-overlay__logo" aria-label="Shreeyog Builders — Home" onClick={onClose}>
          <img src="/images/shreeyog-logo.webp" alt="Shreeyog Builders" width="125" loading="lazy" decoding="async" />
        </Link>
        <button className="menu-overlay__close" id="menuClose" aria-label="Close menu" onClick={onClose}>
          <span></span>
          <span></span>
        </button>
      </div>
      {links}
      {actions}
    </div>
  );
}

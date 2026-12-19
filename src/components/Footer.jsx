import { Link } from 'react-router-dom';

export default function Footer({ id }) {
  return (
  <footer className="footer" id={id}>
    <div className="footer__inner">
      <div className="footer__brand">
        <Link to="/#home" className="footer__logo-link" aria-label="Shreeyog Builders — Home">
          <img decoding="async" src="/images/shreeyog-logo-light.webp" alt="Shreeyog Builders" className="footer__logo" width="165" loading="lazy" />
        </Link>
        <p className="footer__tagline">
          Thoughtfully Designed. Beautifully Built.
        </p>
        <div className="footer__social" aria-label="Social media profiles">
          <a href="https://www.facebook.com/profile.php?id=100064135355593" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Visit Shreeyog Builders on Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a href="https://www.instagram.com/shreeyogbuilderslanddevelopers" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Visit Shreeyog Builders on Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="https://www.youtube.com/@Shreeyogbuilders" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Visit Shreeyog Builders on YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
            </svg>
          </a>
        </div>
      </div>
      <nav className="footer__nav" aria-label="Footer navigation">
        <h3 className="footer__heading">
          Explore
        </h3>
        <Link to="/#home">
          Home
        </Link>
        <Link to="/about">
          About
        </Link>
        <Link to="/projects">
          Projects
        </Link>
        <Link to="/#contact" data-open-enquiry="enquiry">
          Contact
        </Link>
      </nav>
      <div className="footer__contact" aria-label="Contact details">
        <h3 className="footer__heading">
          Connect
        </h3>
        <a href="tel:+919422514151" className="footer__contact-item">
          <span className="footer__contact-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"></path>
            </svg>
          </span>
          <span>
            +91 9422514151
          </span>
        </a>
        <a href="mailto:hello@shreeyogbuilders.com" className="footer__contact-item">
          <span className="footer__contact-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </span>
          <span>
            hello@shreeyogbuilders.com
          </span>
        </a>
        <div className="footer__contact-item">
          <span className="footer__contact-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </span>
          <span>
            Nashik, Maharashtra
          </span>
        </div>
      </div>
    </div>
    <div className="footer__bottom">
      <p className="footer__copy">
        © 2026 Shreeyog Builders Pvt. Ltd. All rights reserved.
      </p>
      <Link to="/#contact" data-open-enquiry="enquiry" className="footer__enquire">
        Enquire Now
      </Link>
    </div>
  </footer>
  );
}

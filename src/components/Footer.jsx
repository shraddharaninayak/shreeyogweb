import { useState } from 'react';
import { Link } from 'react-router-dom';

const PROJECTS = [
  ['shree-kala', 'Shree Kala'], ['shree-anant', 'Shree Anant'], ['shree-bramhand', 'Shree Bramhand'],
  ['shree-chintamani', 'Shree Chintamani'], ['shree-malhar', 'Shree Malhar'], ['shree-nakshatra', 'Shree Nakshatra'],
  ['shree-nandan', 'Shree Nandan'], ['shree-nath-enclave', 'Shree Nath Enclave'], ['shree-navashakti', 'Shree Navashakti'],
  ['shree-neelkanth', 'Shree Neelkanth'], ['shree-niketan', 'Shree Niketan'], ['shree-nisarg', 'Shree Nisarg'],
  ['shree-niwas', 'Shree Niwas'], ['shree-padma', 'Shree Padma'], ['shree-pandurang', 'Shree Pandurang'],
  ['shree-safalya', 'Shree Safalya'], ['samruddhi-park', 'Samruddhi Park'], ['shree-samarth', 'Shree Samarth'],
  ['shree-shakuntal', 'Shree Shakuntal'], ['shree-venkatesh', 'Shree Venkatesh'], ['shree-vinayak', 'Shree Vinayak'],
  ['shree-vishwa', 'Shree Vishwa'], ['shree-vithal-park', 'Shree Vithal Park'], ['shree-vrundavan', 'Shree Vrundavan'],
];

const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=100064135355593', <path key="f" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />],
  ['Instagram', 'https://www.instagram.com/shreeyogbuilderslanddevelopers', <g key="i"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></g>],
  ['YouTube', 'https://www.youtube.com/@Shreeyogbuilders', <g key="y"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></g>],
];

// Collapsed list ends at Shree Niketan.
const PREVIEW_COUNT = PROJECTS.findIndex(([slug]) => slug === 'shree-niketan') + 1;

function Icon({ children }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
  );
}

export default function Footer({ id }) {
  const [showAll, setShowAll] = useState(false);
  return (
    <footer className="footer" id={id}>
      <div className="footer__cta">
        <div className="footer__cta-inner">
          <p className="footer__cta-eyebrow">Trusted since 1992</p>
          <h2 className="footer__cta-title">Thoughtfully designed. <em>Beautifully built.</em></h2>
          <div className="footer__cta-actions">
            <Link to="/#contact" data-open-enquiry="enquiry" className="footer__btn footer__btn--solid">Enquire Now</Link>
            <a href="tel:+919422514151" className="footer__btn footer__btn--line">+91 9422514151</a>
          </div>
        </div>
      </div>

      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/#home" className="footer__logo-link" aria-label="Shreeyog Builders — Home">
            <img decoding="async" src="/images/shreeyog-logo-light.webp" alt="Shreeyog Builders" className="footer__logo" width="190" loading="lazy" />
          </Link>
          <p className="footer__tagline">Thoughtfully Designed. Beautifully Built.</p>
          <div className="footer__social" aria-label="Social media profiles">
            {SOCIAL.map(([name, href, icon]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label={`Visit Shreeyog Builders on ${name}`}>
                <Icon>{icon}</Icon>
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <h3 className="footer__heading">Explore</h3>
          <Link to="/#home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/#contact" data-open-enquiry="enquiry">Contact</Link>
        </nav>

        <nav className="footer__nav footer__nav--projects" aria-label="Our projects">
          <h3 className="footer__heading">Our Projects</h3>
          <div className="footer__projects" id="footer-projects">
            {(showAll ? PROJECTS : PROJECTS.slice(0, PREVIEW_COUNT)).map(([slug, name]) => (
              <Link key={slug} to={`/projects/${slug}`}>{name}</Link>
            ))}
          </div>
          <button type="button" className="footer__more" aria-expanded={showAll} aria-controls="footer-projects" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'See less' : 'See more'}
          </button>
        </nav>

        <div className="footer__contact" aria-label="Contact details">
          <h3 className="footer__heading">Connect</h3>
          <a href="tel:+919422514151" className="footer__contact-item">
            <span className="footer__contact-icon"><Icon><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></Icon></span>
            <span>+91 9422514151</span>
          </a>
          <a href="mailto:hello@shreeyogbuilders.com" className="footer__contact-item">
            <span className="footer__contact-icon"><Icon><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></Icon></span>
            <span>hello@shreeyogbuilders.com</span>
          </a>
          <div className="footer__contact-item">
            <span className="footer__contact-icon"><Icon><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></Icon></span>
            <span>Nashik, Maharashtra</span>
          </div>
        </div>
      </div>

      <div className="footer__mark" aria-hidden="true">Shreeyog</div>

      <div className="footer__bottom">
        <p className="footer__copy">© 2026 Shreeyog Builders Pvt. Ltd. All rights reserved. <span aria-hidden="true">|</span> Designed &amp; Developed by <a className="footer__credit" href="https://www.thebootstack.io/" target="_blank" rel="noopener noreferrer">Bootstack</a></p>
        <a href="#top" className="footer__top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}

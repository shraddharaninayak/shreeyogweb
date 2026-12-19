import { Link, NavLink } from 'react-router-dom';

export default function Nav({ className, onMenu, onContact }) {
  return (
    <nav className={className} id="mainNav">
      <div className="nav__left">
        <button className="nav__menu-btn" id="menuOpen" aria-label="Open menu" onClick={onMenu}>
          <span className="nav__menu-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="nav__menu-label">
            MENU
          </span>
        </button>
      </div>
      <div className="nav__center">
        <Link to="/#home" className="nav__logo" aria-label="Shreeyog Builders — Home">
          <img src={className?.includes('nav--over-light') ? '/images/shreeyog-logo.webp' : '/images/shreeyog-logo-light.webp'} alt="Shreeyog Builders" className="nav__logo-img" width="145" />
        </Link>
      </div>
      <ul className="nav__desktop-menu" aria-label="Website navigation">
        <li><Link to="/#home" className="nav__desktop-link">Home</Link></li>
        <li><NavLink to="/about" className={({ isActive }) => `nav__desktop-link${isActive ? ' nav__desktop-link--active' : ''}`}>About</NavLink></li>
        <li><NavLink to="/projects" className={({ isActive }) => `nav__desktop-link${isActive ? ' nav__desktop-link--active' : ''}`}>Projects</NavLink></li>
      </ul>
      <div className="nav__right">
        <button type="button" className="nav__contact-btn" data-open-enquiry="enquiry" aria-label="Contact Us" onClick={onContact}>
          <span>
            CONTACT US
          </span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </button>
      </div>
    </nav>
  );
}

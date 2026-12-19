import { Link } from 'react-router-dom';
import '../styles/project-links.css';

export default function ProjectTopLinks({ variant } = {}) {
  const cls = variant === 'sidebar' ? 'pj-links pj-links--sidebar' : 'pj-links';
  return (
    <nav className={cls} aria-label="Site navigation">
      <Link to="/" className="pj-links__logo" aria-label="Shreeyog Builders — Home">
        <img src="/images/shreeyog-logo.webp" height="34" alt="Shreeyog Builders — Home" style={{ height: 34, width: 'auto' }} />
      </Link>
      <Link to="/" className="pj-links__link pj-links__link--home">
        <svg className="pj-links__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 11l9-8 9 8M5 10v10h14V10" />
        </svg>
        <span className="pj-links__label">Home</span>
      </Link>
      <Link to="/about" className="pj-links__link pj-links__link--about">
        <span className="pj-links__label">About</span>
      </Link>
      <Link to="/projects" className="pj-links__link pj-links__link--projects">
        <span>Projects</span>
      </Link>
    </nav>
  );
}

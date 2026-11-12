const fs = require('fs');

const footerTemplate = (isSubpage = false) => {
  const homeLink = isSubpage ? 'index.html#home' : '#home';
  const aboutLink = isSubpage ? 'about.html' : '#about';
  const projectsLink = isSubpage ? 'projects.html' : '#projects';
  const contactLink = isSubpage ? 'index.html#contact' : '#contact';
  const backToTopLink = isSubpage ? '#top' : '#home';

  return `  <!-- ======================================================
       FOOTER
       Clean, minimal white footer: 3 columns (Brand, Quick Navigation, Contact & Office)
       per approved reference design.
  ====================================================== -->
  <footer class="footer" id="contact">
    <div class="container footer__container">
      <div class="footer__grid">

        <!-- Column 1: Brand -->
        <div class="footer__col footer__col--brand">
          <a href="${homeLink}" class="footer__logo-wrap" aria-label="Shreeyog Builders — Home">
            <img
              src="images/shreeyog-logo.png"
              alt="Shreeyog Builders"
              class="footer__logo"
              width="150"
              loading="lazy"
            />
          </a>
          <p class="footer__tagline">Thoughtfully Designed. Beautifully Built.</p>
          <div class="footer__social" aria-label="Social media profiles">
            <a
              href="https://www.facebook.com/profile.php?id=100064135355593"
              target="_blank"
              rel="noopener noreferrer"
              class="footer__social-link"
              aria-label="Visit Shreeyog Builders on Facebook"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/shreeyogbuilderslanddevelopers"
              target="_blank"
              rel="noopener noreferrer"
              class="footer__social-link"
              aria-label="Visit Shreeyog Builders on Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@Shreeyogbuilders"
              target="_blank"
              rel="noopener noreferrer"
              class="footer__social-link"
              aria-label="Visit Shreeyog Builders on YouTube"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Column 2: Quick Navigation -->
        <div class="footer__col footer__col--nav">
          <h4 class="footer__heading">Quick Navigation</h4>
          <span class="footer__heading-line" aria-hidden="true"></span>
          <ul class="footer__links">
            <li><a href="${homeLink}">Home</a></li>
            <li><a href="${aboutLink}">About Us</a></li>
            <li><a href="${projectsLink}">Projects</a></li>
            <li><a href="${contactLink}">Contact</a></li>
          </ul>
        </div>

        <!-- Column 3: Contact & Office -->
        <div class="footer__col footer__col--contact">
          <h4 class="footer__heading">Contact &amp; Office</h4>
          <span class="footer__heading-line" aria-hidden="true"></span>
          <ul class="footer__contact-list">
            <li>
              <div class="footer__contact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <span class="footer__contact-text">Nashik, Maharashtra, India</span>
            </li>
            <li>
              <div class="footer__contact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <a href="tel:+919823534751" class="footer__contact-link">+91 98235 34751</a>
            </li>
            <li>
              <div class="footer__contact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <a href="mailto:hello@shreeyogbuilders.com" class="footer__contact-link">hello@shreeyogbuilders.com</a>
            </li>
          </ul>
        </div>

      </div>

      <!-- Bottom Section -->
      <div class="footer__bottom">
        <p class="footer__copy">&copy; 2026 Shreeyog Builders Pvt. Ltd. All rights reserved.</p>
        <a href="${backToTopLink}" class="footer__back-to-top" aria-label="Back to top of page">
          <span>BACK TO TOP</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </a>
      </div>
    </div>
  </footer>`;
};

// 1. Process about.html
let aboutHtml = fs.readFileSync('about.html', 'utf8');
aboutHtml = aboutHtml.replace(/<footer class="footer"[\s\S]*?<\/footer>/, footerTemplate(true));
aboutHtml = aboutHtml.replace(/<a class="menu-overlay__link" href="index\.html#services">Services<\/a>\r?\n?/, '');
fs.writeFileSync('about.html', aboutHtml);
console.log('about.html updated');

// 2. Process projects.html
let projHtml = fs.readFileSync('projects.html', 'utf8');
projHtml = projHtml.replace(/<footer class="footer"[\s\S]*?<\/footer>/, footerTemplate(true));
projHtml = projHtml.replace(/<a class="menu-overlay__link" href="index\.html#services">Services<\/a>\r?\n?/, '');
fs.writeFileSync('projects.html', projHtml);
console.log('projects.html updated');

// 3. Process gallery.html
let galHtml = fs.readFileSync('gallery.html', 'utf8');
galHtml = galHtml.replace(/<footer class="footer"[\s\S]*?<\/footer>/, footerTemplate(true));
galHtml = galHtml.replace(/<a class="menu-overlay__link" href="index\.html#services">Services<\/a>\r?\n?/, '');
fs.writeFileSync('gallery.html', galHtml);
console.log('gallery.html updated');

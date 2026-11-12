const fs = require('fs');

// 1. Update projects.html
let projHtml = fs.readFileSync('projects.html', 'utf8');
const projMenuRegex = /<div aria-hidden="true" class="menu-overlay" id="menuOverlay">[\s\S]*?<\/div>\s*<\/div>/;

const newMenuHtml = `<div aria-hidden="true" class="menu-overlay" id="menuOverlay">
  <!-- Top Center Logo -->
  <a aria-label="Shreeyog Builders — Home" class="menu-overlay__logo" href="index.html#home">
    <img alt="Shreeyog Builders" src="images/shreeyog-logo.png" width="130"/>
  </a>

  <!-- Top Right Close Button -->
  <button aria-label="Close menu" class="menu-overlay__close" id="menuClose">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
    <span></span>
    <span></span>
  </button>

  <!-- Center Content: Vertically Stacked -->
  <div class="menu-overlay__body">
    <nav aria-label="Website navigation" class="menu-overlay__nav">
      <a class="menu-overlay__link" href="index.html#home">Home</a>
      <a class="menu-overlay__link" href="about.html">About</a>
      <a class="menu-overlay__link" href="projects.html">Projects</a>
      <a class="menu-overlay__link" href="index.html#services">Services</a>
      <a class="menu-overlay__link" href="index.html#contact">Contact</a>
    </nav>

    <div class="menu-overlay__actions">
      <button class="menu-overlay__enquire-btn" id="mobileEnquireBtn" type="button">
        Enquire Now
      </button>
      <a class="menu-overlay__footer-contact" href="tel:+919823534751">
        <svg fill="none" height="14" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewbox="0 0 24 24" width="14"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"></path></svg>
        <span>+91 98235 34751</span>
      </a>
    </div>
  </div>
</div>`;

if (projMenuRegex.test(projHtml)) {
  projHtml = projHtml.replace(projMenuRegex, newMenuHtml);
  fs.writeFileSync('projects.html', projHtml);
  console.log('Updated projects.html menu successfully');
} else {
  console.log('projects.html regex did not match');
}

// 2. Update gallery.html
let galHtml = fs.readFileSync('gallery.html', 'utf8');
const galMenuRegex = /<div class="menu-overlay" id="menuOverlay" aria-hidden="true">[\s\S]*?<\/div>\s*<\/div>/;
const galNewMenu = `<div class="menu-overlay" id="menuOverlay" aria-hidden="true">
  <!-- Top Center Logo -->
  <a aria-label="Shreeyog Builders — Home" class="menu-overlay__logo" href="index.html#home">
    <img alt="Shreeyog Builders" src="images/shreeyog-logo.png" width="130"/>
  </a>

  <!-- Top Right Close Button -->
  <button aria-label="Close menu" class="menu-overlay__close" id="menuClose">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
    <span></span>
    <span></span>
  </button>

  <!-- Center Content: Vertically Stacked -->
  <div class="menu-overlay__body">
    <nav aria-label="Website navigation" class="menu-overlay__nav">
      <a class="menu-overlay__link" href="index.html#home">Home</a>
      <a class="menu-overlay__link" href="about.html">About</a>
      <a class="menu-overlay__link" href="projects.html">Projects</a>
      <a class="menu-overlay__link" href="index.html#services">Services</a>
      <a class="menu-overlay__link" href="index.html#contact">Contact</a>
    </nav>

    <div class="menu-overlay__actions">
      <button class="menu-overlay__enquire-btn" id="mobileEnquireBtn" type="button">
        Enquire Now
      </button>
      <a class="menu-overlay__footer-contact" href="tel:+919823534751">
        <svg fill="none" height="14" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewbox="0 0 24 24" width="14"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"></path></svg>
        <span>+91 98235 34751</span>
      </a>
    </div>
  </div>
</div>`;

if (galMenuRegex.test(galHtml)) {
  galHtml = galHtml.replace(galMenuRegex, galNewMenu);
  fs.writeFileSync('gallery.html', galHtml);
  console.log('Updated gallery.html menu successfully');
} else {
  console.log('gallery.html regex did not match');
}

const fs = require('fs');

let html = fs.readFileSync('projects.html', 'utf8');

// 1. Hero replacement
const oldHero = `<section class="projects-hero" id="hero">
<div class="projects-hero__container">
<!-- Left: Text Content -->
<div class="projects-hero__content">
<div class="projects-hero__eyebrow">
<span>OUR PROJECTS</span>
<span class="projects-hero__eyebrow-line"></span>
</div>
<h1 class="projects-hero__heading">
            Spaces That<br/>
<em>Define Nashik</em>
</h1>
<p class="projects-hero__subtext">
            A portfolio of thoughtfully crafted residential landmarks built with quality, trust, and a vision for better living.
          </p>
</div>
<!-- Right: Architectural Imagery with Soft Edge Blend -->
<div class="projects-hero__visual">
<div class="projects-hero__img-wrap">
<img alt="Shreeyog luxury architecture development" class="projects-hero__img" src="images/about-hero-clean.jpg"/>
<div class="projects-hero__gradient-blend"></div>
</div>
<!-- Hanging Leaves Ambient Accent -->
<img alt="" aria-hidden="true" class="projects-hero__hanging-leaves" src="images/about-hanging-leaves.png"/>
</div>
</div>
</section>`;

const newHero = `<section class="projects-hero" id="hero">
<!-- Top-Left Botanical Floral Branch -->
<div aria-hidden="true" class="projects-hero__floral projects-hero__floral--tl">
  <img alt="" class="projects-hero__floral-img" loading="lazy" src="images/services-flower-tl.png"/>
</div>

<!-- Floating Petals Across Sky -->
<div aria-hidden="true" class="projects-hero__petals">
  <span class="projects-petal projects-petal--1"></span>
  <span class="projects-petal projects-petal--2"></span>
  <span class="projects-petal projects-petal--3"></span>
  <span class="projects-petal projects-petal--4"></span>
  <span class="projects-petal projects-petal--5"></span>
</div>

<div class="projects-hero__container">
<!-- Left: Text Content -->
<div class="projects-hero__content">
  <div class="editorial-eyebrow">
    <span class="editorial-eyebrow__line"></span>
    <span>OUR PROJECTS</span>
    <span class="editorial-eyebrow__line"></span>
  </div>
  <h1 class="projects-hero__heading">
    Spaces That<br/>
    <em class="accent-serif">Define Nashik</em>
  </h1>
  <p class="projects-hero__subtext">
    A portfolio of thoughtfully crafted residential landmarks built with quality, trust, and a vision for better living.
  </p>
  <div class="projects-hero__badge">
    <span class="projects-hero__badge-dot"></span>
    <span>Curated Developments Across Prime Locations</span>
  </div>
</div>
<!-- Right: Architectural Imagery Seamlessly Blended -->
<div class="projects-hero__visual">
  <div class="projects-hero__img-wrap">
    <img alt="Shreeyog luxury architecture development" class="projects-hero__img" src="images/about-hero-building-wide.png"/>
  </div>
</div>
</div>

<!-- Bottom Smooth Flowing Waves into Filter & Catalog Section -->
<div aria-hidden="true" class="projects-section-wave projects-hero__wave">
  <svg fill="none" preserveaspectratio="none" viewbox="0 0 1440 70">
    <path d="M0,45 C280,15 560,65 860,45 C1120,25 1320,55 1440,45 L1440,70 L0,70 Z" fill="rgba(245, 182, 158, 0.45)"></path>
    <path d="M0,25 C380,65 720,10 1060,45 C1240,65 1370,35 1440,30 L1440,70 L0,70 Z" fill="rgba(233, 232, 248, 0.85)"></path>
    <path d="M0,50 C320,30 680,68 1040,40 C1260,20 1380,48 1440,45 L1440,70 L0,70 Z" fill="#E9E8F8"></path>
  </svg>
</div>
</section>`;

// 2. Filter tabs with count badges
const oldFilters = `<div aria-label="Project categories" class="projects-filter-bar" role="tablist">
<!-- Tab 1: Highlighted Projects -->
<button aria-selected="true" class="projects-filter-tab projects-filter-tab--active projects__tab projects__tab--active" data-category="highlighted" id="tabHighlightedProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M3 21h18M6 21V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v14M12 21V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v18M18 21v-8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v8"></path>
</svg>
<span>Highlighted Projects</span>
</button>
<span aria-hidden="true" class="projects-filter-divider">|</span>
<!-- Tab 2: Completed Projects -->
<button aria-selected="false" class="projects-filter-tab projects__tab" data-category="completed" id="tabCompletedProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M3 21h18M5 21V9l6-4 6 4v12M9 21v-6h6v6"></path>
</svg>
<span>Completed Projects</span>
</button>
<span aria-hidden="true" class="projects-filter-divider">|</span>
<!-- Tab 3: Ongoing Projects -->
<button aria-selected="false" class="projects-filter-tab projects__tab" data-category="ongoing" id="tabOngoingProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M4 21h16M7 21V5M7 5l14-2M7 5L2 6M17 4v5M17 9l-2 2h4l-2-2"></path>
</svg>
<span>Ongoing Projects</span>
</button>
</div>`;

const newFilters = `<div aria-label="Project categories" class="projects-filter-bar" role="tablist">
<!-- Tab 1: Highlighted Projects -->
<button aria-selected="true" class="projects-filter-tab projects-filter-tab--active projects__tab projects__tab--active" data-category="highlighted" id="tabHighlightedProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M3 21h18M6 21V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v14M12 21V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v18M18 21v-8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v8"></path>
</svg>
<span>Highlighted Projects</span>
<span class="projects-filter-tab__count">6</span>
</button>
<span aria-hidden="true" class="projects-filter-divider">|</span>
<!-- Tab 2: Completed Projects -->
<button aria-selected="false" class="projects-filter-tab projects__tab" data-category="completed" id="tabCompletedProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M3 21h18M5 21V9l6-4 6 4v12M9 21v-6h6v6"></path>
</svg>
<span>Completed Projects</span>
<span class="projects-filter-tab__count">9</span>
</button>
<span aria-hidden="true" class="projects-filter-divider">|</span>
<!-- Tab 3: Ongoing Projects -->
<button aria-selected="false" class="projects-filter-tab projects__tab" data-category="ongoing" id="tabOngoingProjects" role="tab" type="button">
<svg class="projects-filter-tab__icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24">
<path d="M4 21h16M7 21V5M7 5l14-2M7 5L2 6M17 4v5M17 9l-2 2h4l-2-2"></path>
</svg>
<span>Ongoing Projects</span>
<span class="projects-filter-tab__count">6</span>
</button>
</div>`;

// 3. Catalog ambient floral accents
const oldCatalogWrap = `<div class="projects-catalog-section" id="projectsContentWrap">
<div class="projects-catalog" id="highlightedProjectsCatalog">`;

const newCatalogWrap = `<div class="projects-catalog-section" id="projectsContentWrap">
<!-- Ambient Flowing Floral Accents (Naturally blended, zero box edges) -->
<div aria-hidden="true" class="projects-catalog__floral projects-catalog__floral--tr">
  <img alt="" class="projects-catalog__floral-img" loading="lazy" src="images/about-branch-tr-clean.png"/>
</div>
<div aria-hidden="true" class="projects-catalog__floral projects-catalog__floral--bl">
  <img alt="" class="projects-catalog__floral-img" loading="lazy" src="images/services-flower-br-clean.png"/>
</div>
<div aria-hidden="true" class="projects-catalog__petals">
  <span class="projects-petal projects-petal--2"></span>
  <span class="projects-petal projects-petal--4"></span>
</div>
<div class="projects-catalog" id="highlightedProjectsCatalog">`;

// 4. Bottom wave before </main>
const oldBottom = `</div>
</div>
</div>
</main>`;

const newBottom = `</div>
</div>
</div>
<!-- Bottom Smooth Wave Transition into White Footer -->
<div aria-hidden="true" class="projects-bottom-wave">
  <svg fill="none" preserveaspectratio="none" viewbox="0 0 1440 60">
    <path d="M0,28 C320,55 640,10 960,38 C1180,55 1340,26 1440,16 L1440,60 L0,60 Z" fill="#FFFFFF"></path>
  </svg>
</div>
</main>`;

// Perform replacements using normalized line breaks
const norm = (s) => s.replace(/\r\n/g, '\n');
html = norm(html);

let changed = 0;
if (html.includes(norm(oldHero))) {
  html = html.replace(norm(oldHero), norm(newHero));
  changed++;
  console.log('1. Hero updated');
} else {
  console.log('1. Hero NOT found');
}

if (html.includes(norm(oldFilters))) {
  html = html.replace(norm(oldFilters), norm(newFilters));
  changed++;
  console.log('2. Filters updated');
} else {
  console.log('2. Filters NOT found');
}

if (html.includes(norm(oldCatalogWrap))) {
  html = html.replace(norm(oldCatalogWrap), norm(newCatalogWrap));
  changed++;
  console.log('3. Catalog wrapper updated');
} else {
  console.log('3. Catalog wrapper NOT found');
}

if (html.includes(norm(oldBottom))) {
  html = html.replace(norm(oldBottom), norm(newBottom));
  changed++;
  console.log('4. Bottom wave updated');
} else {
  console.log('4. Bottom wave NOT found');
}

fs.writeFileSync('projects.html', html, 'utf8');
console.log('Total sections successfully updated:', changed);

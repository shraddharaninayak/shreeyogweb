const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

function captureSection(id, filename, width = 1280, height = 900) {
  const out = `${brainDir}\\${filename}`;
  const isolateCss = `<style>
    body > * { display: none !important; }
    body > #${id} { display: block !important; width: 100% !important; }
    #mainNav { display: block !important; }
  </style>`;
  const html = fs.readFileSync('about.html', 'utf8').replace('</head>', isolateCss + '</head>');
  const tempFile = `temp-${id}.html`;
  fs.writeFileSync(tempFile, html);

  console.log(`Capturing ${id}...`);
  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--virtual-time-budget=2000',
    `--window-size=${width},${height}`,
    `--screenshot=${out}`,
    `file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${tempFile}`
  ]);
  console.log(`${id} done, size:`, fs.statSync(out).size);
  fs.unlinkSync(tempFile);
}

// 1. Hero
captureSection('hero', 'about-sec-hero.png', 1280, 800);

// 2. Story
captureSection('story', 'about-sec-story.png', 1280, 850);

// 3. Journey
captureSection('journey', 'about-sec-journey.png', 1280, 850);

// 4. Portfolio
captureSection('portfolio', 'about-sec-portfolio.png', 1280, 750);

// 5. CTA + Footer
const ctaFootOut = `${brainDir}\\about-sec-cta-footer.png`;
const ctaFootCss = `<style>
  body > * { display: none !important; }
  body > #cta, body > #contact { display: block !important; width: 100% !important; }
</style>`;
const htmlCta = fs.readFileSync('about.html', 'utf8').replace('</head>', ctaFootCss + '</head>');
fs.writeFileSync('temp-cta-foot.html', htmlCta);
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1280,950',
  `--screenshot=${ctaFootOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-cta-foot.html'
]);
console.log('CTA+Footer done, size:', fs.statSync(ctaFootOut).size);
fs.unlinkSync('temp-cta-foot.html');

// 6. Mobile Full Scroll
const mobFullOut = `${brainDir}\\about-sec-mobile.png`;
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=400,2400',
  `--screenshot=${mobFullOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Mobile done, size:', fs.statSync(mobFullOut).size);

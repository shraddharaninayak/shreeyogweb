const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\0d4461fe-cfcf-496f-b422-ab6cdbad4093';

// Helper HTML to capture scrolled state easily
function makeScrolledHtml(origFile, tempName) {
  const orig = fs.readFileSync(origFile, 'utf8');
  // Inject script to add .scrolled class immediately
  const injected = orig.replace(
    '</head>',
    `<script>
      window.addEventListener('DOMContentLoaded', () => {
        const nav = document.querySelector('.nav');
        if (nav) nav.classList.add('scrolled');
      });
    </script></head>`
  );
  fs.writeFileSync(tempName, injected, 'utf8');
}

makeScrolledHtml('projects.html', 'temp-projects-scrolled.html');

const tasks = [
  { name: 'nav-projects-desktop-unscrolled.png', file: 'projects.html', width: 1440, height: 260 },
  { name: 'nav-projects-desktop-scrolled.png', file: 'temp-projects-scrolled.html', width: 1440, height: 260 },
  { name: 'nav-projects-mobile-unscrolled.png', file: 'projects.html', width: 390, height: 300 },
  { name: 'nav-projects-mobile-scrolled.png', file: 'temp-projects-scrolled.html', width: 390, height: 300 },
  { name: 'nav-index-desktop-unscrolled.png', file: 'index.html', width: 1440, height: 260 },
  { name: 'nav-about-desktop-unscrolled.png', file: 'about.html', width: 1440, height: 260 },
];

for (const t of tasks) {
  const outPath = path.join(brainDir, t.name);
  console.log(`Capturing ${t.name}...`);
  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    `--window-size=${t.width},${t.height}`,
    `--screenshot=${outPath}`,
    `file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${t.file}`
  ]);
  console.log(`Saved ${t.name}:`, fs.statSync(outPath).size, 'bytes');
}

fs.unlinkSync('temp-projects-scrolled.html');
console.log('All navbar captures done!');

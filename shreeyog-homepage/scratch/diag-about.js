const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `
<script>
window.addEventListener('load', () => {
  const log = [];
  const origUpdate = updateNav; // wait, updateNav is in IIFE!
});
</script>
`;

// Let's create a test harness that inserts console.log into about.js logic
let aboutJs = fs.readFileSync('about.js', 'utf8');
aboutJs = aboutJs.replace('function updateNav() {', `
function updateNav() {
  const currentY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
  window.__navLogs = window.__navLogs || [];
  window.__navLogs.push({ call: 'updateNav', currentY, lastScrollY, diff: currentY - lastScrollY });
`);

const simScript = `
<script>
window.addEventListener('load', () => {
  const nav = document.getElementById('mainNav');
  const results = [];
  results.push({ step: 'init', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });

  window.scrollTo({ top: 500, behavior: 'instant' });
  setTimeout(() => {
    results.push({ step: 'scrolled_500', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });

    window.scrollTo({ top: 250, behavior: 'instant' });
    setTimeout(() => {
      results.push({ step: 'scrolled_250', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });

      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        results.push({ step: 'scrolled_0', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });

        const d = document.createElement('div');
        d.id = 'final-diag';
        d.textContent = JSON.stringify({ results, logs: window.__navLogs }, null, 2);
        document.body.appendChild(d);
      }, 250);
    }, 250);
  }, 250);
});
</script>
`;

const tempHtml = 'temp-about-diag.html';
const tempJs = 'temp-about-diag.js';
fs.writeFileSync(tempJs, aboutJs);
fs.writeFileSync(tempHtml, fs.readFileSync('about.html', 'utf8')
  .replace('src="about.js"', 'src="' + tempJs + '"')
  .replace('</body>', simScript + '</body>')
);

const out = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=4000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + tempHtml
], { encoding: 'utf8' });

fs.unlinkSync(tempHtml);
fs.unlinkSync(tempJs);

const match = out.match(/<div id="final-diag">([\s\S]*?)<\/div>/);
console.log(match ? match[1] : 'NOT FOUND');

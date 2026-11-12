const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

let aboutJs = fs.readFileSync('about.js', 'utf8');
aboutJs = aboutJs.replace('function updateNav() {', `
function updateNav() {
  window.__navLogs = window.__navLogs || [];
  window.__navLogs.push({ event: 'updateNav_start', y: window.pageYOffset, ticking });
  try {
`);
aboutJs = aboutJs.replace('ticking = false;\n  }', `
  } catch (e) {
    window.__navLogs.push({ error: e.message, stack: e.stack });
  } finally {
    ticking = false;
    window.__navLogs.push({ event: 'updateNav_end', ticking });
  }
}`);
aboutJs = aboutJs.replace('function handleNavScroll() {', `
function handleNavScroll() {
  window.__navLogs = window.__navLogs || [];
  window.__navLogs.push({ event: 'scroll_event', y: window.pageYOffset, ticking });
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

const tempHtml = 'temp-about-diag2.html';
const tempJs = 'temp-about-diag2.js';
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

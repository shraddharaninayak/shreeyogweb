const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const hook = `
<script>
window.__errors = [];
window.addEventListener('error', e => {
  window.__errors.push({ msg: e.message, filename: e.filename, lineno: e.lineno, colno: e.colno, error: e.error ? e.error.stack : null });
});
window.addEventListener('unhandledrejection', e => {
  window.__errors.push({ rejection: String(e.reason) });
});
</script>
`;

const simScript = `
<script>
window.__updateCount = 0;
window.__updateHistory = [];
window.addEventListener('load', () => {
  const nav = document.getElementById('mainNav');
  const log = [];
  
  log.push({ step: 'top', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), updates: window.__updateCount });

  window.scrollTo({ top: 500, behavior: 'instant' });
  setTimeout(() => {
    log.push({ step: 'scrolled_500', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), updates: window.__updateCount });

    window.scrollTo({ top: 250, behavior: 'instant' });
    setTimeout(() => {
      log.push({ step: 'scrolled_250', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), updates: window.__updateCount });

      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        log.push({ step: 'scrolled_0', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), updates: window.__updateCount, scrollEvents: window.__scrollCount, lastTicking: window.__lastTickingState });

        const d = document.createElement('div');
        d.id = 'error-report';
        d.textContent = JSON.stringify({ errors: window.__errors, log }, null, 2);
        document.body.appendChild(d);
      }, 200);
    }, 200);
  }, 200);
});
</script>
`;

const tempHtml = 'temp-error-about.html';
const tempJs = 'temp-error-about.js';
let jsContent = fs.readFileSync('about.js', 'utf8');
jsContent = jsContent.replace('function handleNavScroll() {', `
function handleNavScroll() {
  window.__scrollCount = (window.__scrollCount || 0) + 1;
  window.__lastTickingState = ticking;
`);
fs.writeFileSync(tempJs, jsContent);

const origHtml = fs.readFileSync('about.html', 'utf8');
const modifiedHtml = origHtml
  .replace('src="about.js"', 'src="' + tempJs + '"')
  .replace('<head>', '<head>' + hook)
  .replace('</body>', simScript + '</body>');
fs.writeFileSync(tempHtml, modifiedHtml);

const dump = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=4000',
  '--window-size=1280,1000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + tempHtml
], { encoding: 'utf8' });

fs.unlinkSync(tempHtml);

const m = dump.match(/<div id="error-report">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

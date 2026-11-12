const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

// We inject a logger that logs to a div on the page every time updateNav runs and every scroll event
let html = fs.readFileSync('about.html', 'utf8');

const debugScript = `
<script>
window.__navTestLog = [];
window.addEventListener('load', () => {
  const nav = document.getElementById('mainNav');
  const overlay = document.getElementById('menuOverlay');
  
  function record(action) {
    window.__navTestLog.push({
      action,
      time: performance.now(),
      scrollY: window.pageYOffset,
      classes: nav.className,
      overlayOpen: overlay ? overlay.classList.contains('open') : null
    });
  }

  record('0_top');

  window.scrollTo(0, 500);
  setTimeout(() => {
    record('1_scrolled_500');

    window.scrollTo(0, 250);
    setTimeout(() => {
      record('2_scrolled_250');

      window.scrollTo(0, 0);
      setTimeout(() => {
        record('3_scrolled_0');

        const el = document.createElement('pre');
        el.id = 'full-debug-log';
        el.textContent = JSON.stringify(window.__navTestLog, null, 2);
        document.body.appendChild(el);
      }, 300);
    }, 300);
  }, 300);
});
</script>
`;

// Also in about.js, let's instrument updateNav
let js = fs.readFileSync('about.js', 'utf8');
js = js.replace('function updateNav() {', `
function updateNav() {
  const currentY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
  if (window.__navTestLog) {
    window.__navTestLog.push({
      event: 'inside_updateNav',
      currentY,
      lastScrollY,
      diff: currentY - lastScrollY,
      ticking
    });
  }
`);

const tempHtml = 'temp-test-about-debug.html';
const tempJs = 'temp-test-about-debug.js';

fs.writeFileSync(tempJs, js);
fs.writeFileSync(tempHtml, html.replace('src="about.js"', 'src="' + tempJs + '"').replace('</body>', debugScript + '</body>'));

const dump = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=6000',
  '--window-size=1280,1000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + tempHtml
], { encoding: 'utf8' });

fs.unlinkSync(tempHtml);
fs.unlinkSync(tempJs);

const match = dump.match(/<pre id="full-debug-log">([\s\S]*?)<\/pre>/);
console.log(match ? match[1] : 'NOT FOUND');

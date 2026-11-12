const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const testHtml = `
<!DOCTYPE html>
<html>
<head>
<style>
body { height: 3000px; margin: 0; }
.nav { position: fixed; top: 0; left: 0; right: 0; height: 60px; background: blue; transition: transform 0.3s; transform: translateY(0); }
.nav.nav--hidden { transform: translateY(-100%); }
</style>
</head>
<body>
<nav class="nav" id="mainNav">NAV</nav>
<div id="results"></div>
<script>
const nav = document.getElementById('mainNav');
let lastScrollY = 0;
let ticking = false;

function updateNav() {
  const currentY = window.pageYOffset;
  if (currentY <= 50) {
    nav.classList.remove('nav--hidden');
    lastScrollY = currentY;
    ticking = false;
    return;
  }
  const diff = currentY - lastScrollY;
  if (Math.abs(diff) >= 6) {
    if (diff > 0) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }
    lastScrollY = currentY;
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateNav);
    ticking = true;
  }
});

const log = [];
window.addEventListener('load', () => {
  log.push({ step: 'init', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });
  
  window.scrollTo(0, 500);
  setTimeout(() => {
    log.push({ step: 'after_500', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });
    
    window.scrollTo(0, 200);
    setTimeout(() => {
      log.push({ step: 'after_200', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });
      
      window.scrollTo(0, 0);
      setTimeout(() => {
        log.push({ step: 'after_0', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden') });
        document.getElementById('results').textContent = JSON.stringify(log, null, 2);
      }, 100);
    }, 100);
  }, 100);
});
</script>
</body>
</html>
`;

fs.writeFileSync('temp-dummy-test.html', testHtml);
const out = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--virtual-time-budget=3000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-dummy-test.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-dummy-test.html');
const match = out.match(/<div id="results">([\s\S]*?)<\/div>/);
console.log('Dummy Test:', match ? match[1] : 'NONE');

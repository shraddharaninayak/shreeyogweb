const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    const hero = document.getElementById('hero');
    const all = hero.querySelectorAll('*');
    const res = [];
    all.forEach(el => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      if (rect.right > 900 && rect.top < 400) {
        res.push({
          tag: el.tagName,
          class: el.className,
          rect: { top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left, width: rect.width, height: rect.height },
          border: style.border,
          bg: style.backgroundColor,
          imgSrc: el.src || null
        });
      }
    });
    console.error('DEBUG_HERO_ELEMENTS:' + JSON.stringify(res));
  }, 500);
});
</script>`;

const html = fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>');
fs.writeFileSync('temp-hero-debug.html', html);

try {
  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--enable-logging=stderr',
    '--virtual-time-budget=2000',
    '--window-size=1280,1000',
    'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-hero-debug.html'
  ], { stdio: 'pipe' });
} catch (e) {
  const err = e.stderr ? e.stderr.toString() : '';
  const match = err.match(/DEBUG_HERO_ELEMENTS:.*(\r|\n|$)/);
  if (match) {
    console.log('Found:', match[0]);
  } else {
    console.log('Stderr:', err.slice(-1000));
  }
}
fs.unlinkSync('temp-hero-debug.html');

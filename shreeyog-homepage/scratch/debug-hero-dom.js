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
    const d = document.createElement('div');
    d.id = 'debug-output';
    d.textContent = JSON.stringify(res, null, 2);
    document.body.appendChild(d);
  }, 300);
});
</script>`;

const html = fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>');
fs.writeFileSync('temp-hero-debug.html', html);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1280,1000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-hero-debug.html'
], { stdio: ['ignore', fs.openSync('debug-dom.txt', 'w'), 'ignore'] });

const dom = fs.readFileSync('debug-dom.txt', 'utf8');
const match = dom.match(/<div id="debug-output">([\s\S]*?)<\/div>/);
if (match) {
  console.log('Result:', match[1]);
} else {
  console.log('No match found');
}
fs.unlinkSync('temp-hero-debug.html');
fs.unlinkSync('debug-dom.txt');

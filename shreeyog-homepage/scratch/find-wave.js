const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    const wave = document.querySelector('.about-hero__wave');
    const d = document.createElement('div');
    d.id = 'found-wave';
    if (wave) {
      const s = getComputedStyle(wave);
      d.textContent = JSON.stringify({
        position: s.position,
        top: s.top,
        bottom: s.bottom,
        left: s.left,
        right: s.right,
        width: s.width,
        height: s.height,
        display: s.display,
        parent: wave.parentElement.tagName + '.' + wave.parentElement.className
      }, null, 2);
    } else {
      d.textContent = 'NO WAVE';
    }
    document.body.appendChild(d);
  }, 400);
});
</script>`;

const html = fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>');
fs.writeFileSync('temp-wave.html', html);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1280,1000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-wave.html'
], { stdio: ['ignore', fs.openSync('debug-wave.txt', 'w'), 'ignore'] });

const dom = fs.readFileSync('debug-wave.txt', 'utf8');
const match = dom.match(/<div id="found-wave">([\s\S]*?)<\/div>/);
console.log('WAVE STYLES:', match ? match[1] : 'No match');
fs.unlinkSync('temp-wave.html');
fs.unlinkSync('debug-wave.txt');

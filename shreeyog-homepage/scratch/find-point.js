const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    const el = document.elementFromPoint(1150, 230);
    const d = document.createElement('div');
    d.id = 'found-el';
    if (!el) {
      d.textContent = 'NONE';
    } else {
      d.textContent = JSON.stringify({
        tag: el.tagName,
        class: el.className,
        id: el.id,
        rect: el.getBoundingClientRect(),
        style: {
          border: getComputedStyle(el).border,
          borderTop: getComputedStyle(el).borderTop,
          background: getComputedStyle(el).background,
          boxShadow: getComputedStyle(el).boxShadow,
          outline: getComputedStyle(el).outline
        },
        parent: el.parentElement ? el.parentElement.tagName + '.' + el.parentElement.className : null
      }, null, 2);
    }
    document.body.appendChild(d);
  }, 400);
});
</script>`;

const html = fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>');
fs.writeFileSync('temp-point.html', html);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1280,1000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-point.html'
], { stdio: ['ignore', fs.openSync('debug-point.txt', 'w'), 'ignore'] });

const dom = fs.readFileSync('debug-point.txt', 'utf8');
const match = dom.match(/<div id="found-el">([\s\S]*?)<\/div>/);
console.log('FOUND AT POINT:', match ? match[1] : 'No match');
fs.unlinkSync('temp-point.html');
fs.unlinkSync('debug-point.txt');

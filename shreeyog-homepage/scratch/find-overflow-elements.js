const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `
<script>
window.addEventListener('load', () => {
  const overflown = [];
  document.querySelectorAll('*').forEach(el => {
    if (el.offsetWidth > 390) {
      overflown.push({
        tag: el.tagName,
        className: el.className,
        id: el.id,
        offsetWidth: el.offsetWidth,
        scrollWidth: el.scrollWidth
      });
    }
  });
  const d = document.createElement('div');
  d.id = 'overflow-debug';
  d.textContent = JSON.stringify(overflown, null, 2);
  document.body.appendChild(d);
});
</script>
`;

const fs = require('fs');
const temp = 'temp-check-overflow-elements.html';
fs.writeFileSync(temp, fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>'));

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,844',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });

fs.unlinkSync(temp);

const m = res.match(/<div id="overflow-debug">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

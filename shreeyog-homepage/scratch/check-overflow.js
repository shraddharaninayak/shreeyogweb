const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `
<script>
window.addEventListener('load', () => {
  const info = {
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
    htmlOverflowX: getComputedStyle(document.documentElement).overflowX,
    htmlOverflowY: getComputedStyle(document.documentElement).overflowY,
    bodyOverflow: getComputedStyle(document.body).overflow,
    bodyOverflowX: getComputedStyle(document.body).overflowX,
    bodyOverflowY: getComputedStyle(document.body).overflowY,
    scrollingElem: document.scrollingElement ? document.scrollingElement.tagName : null,
    bodyHeight: document.body.offsetHeight,
    docHeight: document.documentElement.offsetHeight,
    windowScrollToType: typeof window.scrollTo
  };
  const d = document.createElement('div');
  d.id = 'style-info';
  d.textContent = JSON.stringify(info, null, 2);
  document.body.appendChild(d);
});
</script>
`;

const temp = 'temp-style-check.html';
fs.writeFileSync(temp, fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>'));

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });

fs.unlinkSync(temp);

const m = res.match(/<div id="style-info">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

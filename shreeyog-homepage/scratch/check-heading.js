const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `
<script>
window.addEventListener('load', () => {
  const h = document.querySelector('.about-journey__heading');
  const c = document.querySelector('.about-journey__content');
  const d = document.createElement('div');
  d.id = 'heading-debug';
  d.textContent = JSON.stringify({
    text: h.textContent,
    offsetWidth: h.offsetWidth,
    scrollWidth: h.scrollWidth,
    parentWidth: c.offsetWidth,
    containerWidth: document.querySelector('.about-journey__container').offsetWidth,
    bodyWidth: document.body.offsetWidth,
    whiteSpace: getComputedStyle(h).whiteSpace,
    overflow: getComputedStyle(h).overflow,
    textOverflow: getComputedStyle(h).textOverflow,
    fontSize: getComputedStyle(h).fontSize,
    rect: h.getBoundingClientRect()
  }, null, 2);
  document.body.appendChild(d);
});
</script>
`;

const fs = require('fs');
const temp = 'temp-check-heading.html';
fs.writeFileSync(temp, fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>'));

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,844',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });

fs.unlinkSync(temp);

const m = res.match(/<div id="heading-debug">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body><canvas id="c" width="1024" height="512"></canvas>
<img id="img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('img');
  ctx.drawImage(img, 0, 0);

  const samples = [
    { x: 450, y: 30 },
    { x: 450, y: 80 },
    { x: 450, y: 150 },
    { x: 450, y: 220 },
    { x: 550, y: 30 },
    { x: 550, y: 60 },
    { x: 650, y: 30 },
    { x: 750, y: 30 },
    { x: 800, y: 20 }
  ];

  const results = samples.map(s => {
    const p = ctx.getImageData(s.x, s.y, 1, 1).data;
    return { ...s, r: p[0], g: p[1], b: p[2] };
  });

  const out = document.createElement('div');
  out.id = 'res';
  out.textContent = JSON.stringify(results);
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-sample.html', html, 'utf8');

const res = execFileSync(edge, [
  '--headless=new',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-sample.html'
], { encoding: 'utf8' });

fs.unlinkSync('temp-sample.html');
const m = res.match(/<div id="res">(.*?)<\/div>/);
console.log(m ? m[1] : 'No match');

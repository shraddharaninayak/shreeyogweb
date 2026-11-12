const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c" width="600" height="220"></canvas>
<img id="ref" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, 600, 220, 0, 0, 600, 220);
  const d = ctx.getImageData(0, 0, 600, 220).data;
  function p(x, y) {
    const i = (y * 600 + x) * 4;
    return [d[i], d[i+1], d[i+2]];
  }
  const pts = [
    [50, 180], [150, 180], [250, 180], [350, 180], [450, 180], [550, 180],
    [500, 20], [550, 20], [580, 100], [580, 200]
  ];
  const results = pts.map(([x,y]) => ({ x, y, rgb: p(x, y) }));
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(results);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/sample-projects-bg.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/sample-projects-bg.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

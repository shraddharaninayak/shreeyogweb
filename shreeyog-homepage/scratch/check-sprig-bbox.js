const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="ref" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-journey-branch-clean.png">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const W = c.width, H = c.height;

  let minX = W, maxX = 0, minY = H, maxY = 0;
  let semiTransparent = 0;
  let fullyOpaque = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      const a = d[idx + 3];
      if (a > 5) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (a < 250) semiTransparent++;
        else fullyOpaque++;
      }
    }
  }

  const res = {
    dims: [W, H],
    bbox: [minX, minY, maxX, maxY],
    semiTransparent,
    fullyOpaque
  };
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(res);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/check-sprig-bbox.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/check-sprig-bbox.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

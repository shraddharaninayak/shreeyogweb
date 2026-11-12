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
  console.log('Dims:', c.width, c.height);

  // Sample corners:
  const W = c.width, H = c.height;
  function p(x, y) {
    const i = (y * W + x) * 4;
    return [d[i], d[i+1], d[i+2], d[i+3]];
  }
  const corners = {
    tl: p(0, 0),
    tr: p(W-1, 0),
    bl: p(0, H-1),
    br: p(W-1, H-1),
    centerBg: p(W-10, Math.round(H/2)),
    stem: p(5, Math.round(H*0.4))
  };
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(corners);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/inspect-sprig-clean.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/inspect-sprig-clean.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

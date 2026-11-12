const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="220" height="310"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-branch-tr-clean.png">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, 220, 310);
  const d = imgData.data;

  // Let's clear any hard box lines around the floating petal (around x: 60..120, y: 150..195)
  // Check if pixel is pure background sky (r>210, g>185, b>210)
  for (let y = 0; y < 310; y++) {
    for (let x = 0; x < 220; x++) {
      const idx = (y * 220 + x) * 4;
      if (d[idx+3] > 0) {
        const r = d[idx], g = d[idx+1], b = d[idx+2];
        // If it's the pinkish sky box around the petal:
        const isPeachPetal = (r > 200 && g > 130 && g < 185 && b > 110 && b < 170 && r - g > 30);
        const isLeaf = (b - r > 15 || (r > 130 && g > 90 && b > 70 && r - b > 25));
        if (x < 130 && !isPeachPetal && !isLeaf) {
          d[idx + 3] = 0;
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const dataUrl = c.toDataURL('image/png');
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-alpha-tr2.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-alpha-tr2.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-alpha-tr2.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-branch-tr-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-branch-tr-clean.png perfectly transparent');
}

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const CROP_X = 400;
const CROP_W = 1024 - CROP_X; // 624
const CROP_H = 512;

const html = `<!DOCTYPE html>
<html>
<body>
<canvas id="c" width="${CROP_W}" height="${CROP_H}"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Draw crop from x=${CROP_X} to 1024
  ctx.drawImage(img, ${CROP_X}, 0, ${CROP_W}, ${CROP_H}, 0, 0, ${CROP_W}, ${CROP_H});

  // 1. Clean the phone number at the top right:
  // In source, phone is at x=780..930, y=10..36.
  // In this canvas (CROP_X=400): phone is at x=380..530, y=10..36.
  // Roof peak is below y=46.
  // We can inpaint this 36px top strip by sampling the clean sky directly adjacent:
  const phoneStripGrad = ctx.createLinearGradient(0, 0, 0, 40);
  phoneStripGrad.addColorStop(0, '#97BFF2');
  phoneStripGrad.addColorStop(1, '#A9CDF9');
  ctx.fillStyle = phoneStripGrad;
  ctx.fillRect(350, 0, 230, 40);

  // 2. Feather the left edge (x = 0 to 75px) with a soft cosine fade
  // This allows the tree foliage tips and sky to softly blend into the Projects page background
  const featherWidth = 75;
  const imgData = ctx.getImageData(0, 0, ${CROP_W}, ${CROP_H});
  const d = imgData.data;

  for (let y = 0; y < ${CROP_H}; y++) {
    for (let x = 0; x < featherWidth; x++) {
      const idx = (y * ${CROP_W} + x) * 4;
      const t = x / featherWidth;
      const alpha = 0.5 - 0.5 * Math.cos(Math.PI * t);
      d[idx + 3] = Math.round(d[idx + 3] * alpha);
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const dataUrl = c.toDataURL('image/png');
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script>
</body>
</html>`;

fs.writeFileSync('temp-make-building.html', html, 'utf8');

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-make-building.html'
], { encoding: 'utf8', maxBuffer: 15 * 1024 * 1024 });

fs.unlinkSync('temp-make-building.html');

const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/projects-hero-building-full.png', buf);
  console.log('Successfully saved pristine images/projects-hero-building-full.png, size:', buf.length);
} else {
  console.log('Match failed, output length:', res.length);
}

const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="534" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // crop from x=490 to 1024 (width 534, height 512)
  ctx.drawImage(img, 490, 0, 534, 512, 0, 0, 534, 512);

  // Notice that at x=490:
  // There is a tiny dot at x=0..2, y=265 (from Legacies.).
  // Let's clear any pixel at x: 0..4, y: 260..275:
  const patch = ctx.getImageData(10, 260, 5, 15);
  ctx.putImageData(patch, 0, 260);

  // Smooth C1-continuous sinusoidal feather on the left edge (0 to 100px)
  const featherWidth = 95;
  const imgData = ctx.getImageData(0, 0, 534, 512);
  const d = imgData.data;

  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < featherWidth; x++) {
      const idx = (y * 534 + x) * 4;
      // Smooth cosine curve: 0 at x=0, 1 at x=featherWidth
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
</script></body></html>`;

fs.writeFileSync('temp-smooth-feather.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-smooth-feather.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-smooth-feather.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-hero-building-blended.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-hero-building-blended.png with smooth cosine feather');
}

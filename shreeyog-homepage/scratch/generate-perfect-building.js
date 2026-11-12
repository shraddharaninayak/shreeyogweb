const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html><html><body>
<canvas id="c" width="700" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Source x=324 to 1024 (width 700, height 512)
  ctx.drawImage(img, 324, 0, 700, 512, 0, 0, 700, 512);

  // In this canvas:
  // Roof apex is at x = 790 - 324 = 466, y = 48.
  // Leftmost edge of roof overhang is at x = 475 - 324 = 151, y = 265.
  // Lowest foliage is around x = 400 - 324 = 76, y = 430.
  // All sky to the left and top:
  // Top header area (logo, phone): y = 0..60, x = 0..700.
  // Left area (where text "aces. Legacies. OPMENT" was): x = 0..110, y = 140..340.
  
  // 1. Paint clean matching sky above and to the left of the building:
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(700, 0);
  ctx.lineTo(700, 42); // right above roof edge
  ctx.lineTo(468, 44); // right at roof apex
  ctx.lineTo(155, 255); // down the roof line
  ctx.lineTo(95, 340); // along foliage boundary
  ctx.lineTo(65, 420); // along lower foliage
  ctx.lineTo(0, 440);
  ctx.lineTo(0, 512);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.clip();

  // Draw smooth gradient matching the page's exact sky tones
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 480);
  skyGrad.addColorStop(0, '#97BFF2');
  skyGrad.addColorStop(0.12, '#B6D7FA');
  skyGrad.addColorStop(0.35, '#CBE2FD');
  skyGrad.addColorStop(0.65, '#DBEAFD');
  skyGrad.addColorStop(1, '#EAF0FC');
  ctx.fillStyle = skyGrad;
  ctx.fill();
  ctx.restore();

  // 2. Feather the leftmost 140px with an ultra-smooth sinusoidal alpha fade
  const featherWidth = 140;
  const imgData = ctx.getImageData(0, 0, 700, 512);
  const d = imgData.data;

  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < featherWidth; x++) {
      const idx = (y * 700 + x) * 4;
      const t = x / featherWidth;
      // Smooth smoothstep / cosine blend
      const alpha = 0.5 - 0.5 * Math.cos(Math.PI * t);
      d[idx + 3] = Math.round(d[idx + 3] * alpha);
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const div = document.createElement('div');
  div.id = 'url';
  div.innerText = c.toDataURL('image/png');
  document.body.appendChild(div);
});
</script></body></html>`;

fs.writeFileSync('d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/generate-perfect-building.html', html);

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const out = execFileSync(edge, [
  '--headless=new',
  '--virtual-time-budget=3000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/generate-perfect-building.html'
], { encoding: 'utf8' });

const m = out.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/);
if (m) {
  const base64Data = m[0].replace(/^data:image\/png;base64,/, '');
  const targetPath = 'd:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-hero-building-full.png';
  fs.writeFileSync(targetPath, Buffer.from(base64Data, 'base64'));
  console.log('Saved projects-hero-building-full.png:', fs.statSync(targetPath).size, 'bytes');
} else {
  console.error('Failed to extract base64 data');
}

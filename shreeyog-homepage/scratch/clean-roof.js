const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="574" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Draw crop from x=450 to 1024 (width 574, height 512)
  ctx.drawImage(img, 450, 0, 574, 512, 0, 0, 574, 512);

  // Clear everything above the roof contour across the whole top:
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(574, 0);
  ctx.lineTo(574, 135);
  ctx.lineTo(350, 46); // apex of roof
  ctx.lineTo(0, 235);  // left slope
  ctx.closePath();
  ctx.clip();

  // Create smooth vertical gradient matching surrounding sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 140);
  skyGrad.addColorStop(0, '#97bffc');
  skyGrad.addColorStop(0.5, '#acd0fd');
  skyGrad.addColorStop(1, '#bee0fd');
  ctx.fillStyle = skyGrad;
  ctx.fill();
  ctx.restore();

  // Smooth sinusoidal alpha feather on the left edge (0 to 90px)
  const featherWidth = 90;
  const imgData = ctx.getImageData(0, 0, 574, 512);
  const d = imgData.data;

  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < featherWidth; x++) {
      const idx = (y * 574 + x) * 4;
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

fs.writeFileSync('temp-clean-roof.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-clean-roof.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-clean-roof.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-hero-building-wide.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved pristine images/about-hero-building-wide.png');
}

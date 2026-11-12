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

  // In this canvas:
  // Remove baked-in logo and phone text from the top sky (y=0..80, x=0..460)
  // But wait! The roof apex is at x=340, y=50.
  // So we only paint the sky area above the roof!
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(460, 0);
  ctx.lineTo(460, 40);
  ctx.lineTo(340, 48); // just above the roof apex
  ctx.lineTo(0, 240);  // slope along the roof line
  ctx.closePath();
  ctx.clip();

  // Create sky gradient matching surrounding sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 240);
  skyGrad.addColorStop(0, '#98c0fc');
  skyGrad.addColorStop(0.5, '#acd0fd');
  skyGrad.addColorStop(1, '#bee0fd');
  ctx.fillStyle = skyGrad;
  ctx.fill();
  ctx.restore();

  // Smooth sinusoidal alpha feather on the left edge (0 to 100px)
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

fs.writeFileSync('temp-clean-building-wide.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-clean-building-wide.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-clean-building-wide.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-hero-building-wide.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-hero-building-wide.png');
}

const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html>
<html><body>
<canvas id="c" width="620" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg" style="display:none;">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // We want to extract the building from original x=404 to 1024 (width 620, height 512)
  // Let's first draw it
  ctx.drawImage(img, 404, 0, 620, 512, 0, 0, 620, 512);

  // In this canvas (x: 0..620):
  // Let's inspect where any leftover text was:
  // Original x=404 means:
  // "ces." dot was at ~486, which is x = 486 - 404 = 82
  // "acies." dot was at ~495, which is x = 495 - 404 = 91
  // "LOPMENT" T was at ~440, which is x = 36
  // All letters are within x=0..96, y=180..350.
  // Notice that in this region (x=0..96):
  // The trees start below y=360!
  // And the cantilever roof overhang is at the top, reaching x=26, y=72!
  // Between the roof overhang and trees (y=150 to y=350, x=0..96), it is pure sky!
  // We can sample the sky from x=100..180 at the same y levels, or copy a 100px wide strip of pure sky from x=110..180, and softly blend it over x=0..95!
  
  // Let's create an offscreen canvas to sample the pure sky strip at x=110..180, y=150..355
  const strip = document.createElement('canvas');
  strip.width = 96;
  strip.height = 205;
  const sCtx = strip.getContext('2d');
  sCtx.drawImage(c, 110, 150, 96, 205, 0, 0, 96, 205);

  // Now draw this sky strip over x=0..96, y=150..355, but with a mask so it doesn't touch the roof or trees!
  // Let's create a temporary canvas to paint
  const patch = document.createElement('canvas');
  patch.width = 620;
  patch.height = 512;
  const pCtx = patch.getContext('2d');
  pCtx.drawImage(c, 0, 0);

  // Draw the sky strip
  pCtx.save();
  // Clip to region between roof and trees
  pCtx.beginPath();
  // polygon covering only the text area in the sky
  pCtx.moveTo(0, 175);
  pCtx.lineTo(95, 175);
  pCtx.lineTo(95, 345);
  pCtx.lineTo(30, 345);
  pCtx.lineTo(0, 310);
  pCtx.closePath();
  pCtx.clip();

  // Draw smooth gradient matching surrounding sky
  const grad = pCtx.createLinearGradient(0, 150, 0, 350);
  grad.addColorStop(0, '#9dc1f4');
  grad.addColorStop(0.3, '#adcbf6');
  grad.addColorStop(0.65, '#bed8f8');
  grad.addColorStop(1, '#cbdef8');
  pCtx.fillStyle = grad;
  pCtx.fill();

  // Also blend with subtle noise/soft blur so it looks 100% natural
  pCtx.globalAlpha = 0.45;
  pCtx.drawImage(strip, 0, 150, 96, 205);
  pCtx.restore();

  // Copy patch back
  ctx.clearRect(0, 0, 620, 512);
  ctx.drawImage(patch, 0, 0);

  // Now let's soft-feather the very left edge (x=0 to x=60) with an alpha gradient
  // so that when placed on the web page, the left edge dissolves invisibly into the sky!
  const imgData = ctx.getImageData(0, 0, 620, 512);
  const d = imgData.data;
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 60; x++) {
      const idx = (y * 620 + x) * 4;
      const alphaFactor = Math.pow(x / 60, 1.8);
      d[idx + 3] = Math.round(d[idx + 3] * alphaFactor);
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

fs.writeFileSync('temp-heal.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-heal.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-heal.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-hero-building-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-hero-building-clean.png');
} else {
  console.log('Failed');
}

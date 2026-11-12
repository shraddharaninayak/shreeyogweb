const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="460" height="200"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Draw region from x=0 to 460, y=0 to 200
  ctx.drawImage(img, 0, 0, 460, 200, 0, 0, 460, 200);

  const imgData = ctx.getImageData(0, 0, 460, 200);
  const d = imgData.data;

  // Let's analyze the background in projects-top-clean.jpg:
  // It is a smooth gradient:
  // At (450, 0): rgb(133, 178, 240)
  // At (450, 200): rgb(155, 195, 248)
  // At (200, 200): rgb(150, 192, 248)
  for (let y = 0; y < 200; y++) {
    const ty = y / 200;
    // Base sky gradient
    const bgR = 132 + 24 * ty;
    const bgG = 178 + 18 * ty;
    const bgB = 240 + 8 * ty;
    const bgBri = (bgR + bgG + bgB) / 3;

    for (let x = 0; x < 460; x++) {
      const idx = (y * 460 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);
      const bri = (r + g + b) / 3;

      // Soft wave line at the top right (y: 0..40, x > 250) has a white ribbon.
      // We want to isolate the floral branch and leaves!
      // The branch extends from (0, 160) curving up to (390, 30).
      
      // Determine if foreground flower, leaf, stem, or soft shadow:
      const isWhitePetal = (bri > bgBri + 15 && dist > 10);
      const isPeachLeafOrStamen = (r - b > 10 && dist > 8);
      const isBlueLeaf = (b - r > 15 && dist > 8);
      const isStem = (r > 160 && r - b > 15 && dist > 8);
      const isShadow = (bri < bgBri - 6 && dist > 6);

      if (dist < 8.5) {
        // Pure background
        d[idx + 3] = 0;
      } else if (isWhitePetal || isPeachLeafOrStamen || isBlueLeaf || isStem) {
        // Foreground element
        const alpha = Math.min(1, Math.max(0, (dist - 7) / 14));
        d[idx + 3] = Math.round(alpha * 255);
      } else if (isShadow) {
        // Soft drop shadow
        const shadowAlpha = Math.min(0.28, (bgBri - bri) / 45);
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
        d[idx+3] = Math.round(shadowAlpha * 255);
      } else {
        const alpha = Math.min(1, Math.max(0, (dist - 8.5) / 16));
        d[idx + 3] = Math.round(alpha * 255);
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

fs.writeFileSync('temp-extract-full-branch.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-extract-full-branch.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-extract-full-branch.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-floral-branch-seamless.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-floral-branch-seamless.png');
}

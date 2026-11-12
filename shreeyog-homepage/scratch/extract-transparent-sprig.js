const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="130" height="120"></canvas>
<img id="src" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // The sprig is at x: 0..125, y: 550..660 in media_1794405125344_579bb6c8.jpg
  ctx.drawImage(img, 0, 550, 130, 120, 0, 0, 130, 120);

  const imgData = ctx.getImageData(0, 0, 130, 120);
  const d = imgData.data;

  // Let's sample the background color field:
  // In this region, the background is a smooth gradient:
  // At y=0: rgb(215, 226, 250)
  // At y=120: rgb(222, 230, 252)
  for (let y = 0; y < 120; y++) {
    // Interpolate clean background color at this row y
    const t = y / 120;
    const bgR = 215 + 7 * t;
    const bgG = 226 + 4 * t;
    const bgB = 250 + 2 * t;

    for (let x = 0; x < 130; x++) {
      const idx = (y * 130 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      // Euclidean distance in RGB space to background
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      // Check if it's a leaf, stem, or shadow:
      const isBlueLeaf = (b - r > 18) && (dist > 8);
      const isWarmStemOrPeach = (r - b > 10) && (dist > 8);
      const isShadow = (dist > 6) && (r < bgR - 5) && (g < bgG - 5);

      if (dist < 7) {
        // Pure background
        d[idx + 3] = 0;
      } else if (isBlueLeaf || isWarmStemOrPeach) {
        // Foreground leaf / stem
        const alpha = Math.min(1, Math.max(0, (dist - 6) / 14));
        d[idx + 3] = Math.round(alpha * 255);
      } else if (isShadow) {
        // Subtle drop shadow
        const shadowAlpha = Math.min(0.35, (dist - 5) / 40);
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
        d[idx+3] = Math.round(shadowAlpha * 255);
      } else {
        const alpha = Math.min(1, Math.max(0, (dist - 8) / 16));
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

fs.writeFileSync('temp-extract-transparent-sprig.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-extract-transparent-sprig.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-extract-transparent-sprig.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-journey-sprig.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-journey-sprig.png');
}

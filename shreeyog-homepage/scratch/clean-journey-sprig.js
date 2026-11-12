const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="300" height="200"></canvas>
<img id="src" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Let's draw with 2x resolution:
  // In source image (682x1024), sprig is at x: 0..120, y: 555..635.
  // We draw onto a 360x240 canvas for high sharpness!
  c.width = 360;
  c.height = 240;
  ctx.drawImage(img, 0, 555, 120, 80, 0, 0, 360, 240);

  const imgData = ctx.getImageData(0, 0, 360, 240);
  const d = imgData.data;

  // Background color is light lavender/blue around rgb(218, 228, 252).
  // In this canvas (360 wide, 240 tall):
  // Branch starts at (0, 126), arches up to (315, 90).
  // All leaves are located between y: 15 and y: 230, x: 0 and x: 345.
  for (let y = 0; y < 240; y++) {
    const t = y / 240;
    const bgR = 217 + 5 * t;
    const bgG = 227 + 3 * t;
    const bgB = 251 + 1 * t;

    for (let x = 0; x < 360; x++) {
      const idx = (y * 360 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      // Distance to background
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      // Check if inside leaf/stem bounding path:
      // Stem line roughly from (0, 130) to (310, 80)
      // Distance from stem:
      const dxStem = 310, dyStem = -50;
      const lenStemSq = dxStem*dxStem + dyStem*dyStem;
      const proj = Math.max(0, Math.min(1, ((x - 0)*dxStem + (y - 130)*dyStem) / lenStemSq));
      const nearStemX = proj * dxStem;
      const nearStemY = 130 + proj * dyStem;
      const distToStem = Math.hypot(x - nearStemX, y - nearStemY);

      // If too far from stem (> 95px) or beyond x=330, cut off cleanly
      const inBranchZone = (distToStem < 95 && x < 335 && y < 225);

      if (!inBranchZone) {
        d[idx + 3] = 0;
        continue;
      }

      // Identify leaf/stem pixels:
      const isBlueLeaf = (b - r > 16) && (dist > 7);
      const isPeachLeafOrStem = (r - b > 8) && (dist > 7);
      const isShadow = (dist > 5) && (r < bgR - 4) && (g < bgG - 4);

      if (dist < 6.5) {
        d[idx + 3] = 0;
      } else if (isBlueLeaf || isPeachLeafOrStem) {
        const alpha = Math.min(1, Math.max(0, (dist - 6.5) / 12));
        d[idx + 3] = Math.round(alpha * 255);
      } else if (isShadow) {
        const shadowAlpha = Math.min(0.28, (dist - 4) / 35);
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
        d[idx+3] = Math.round(shadowAlpha * 255);
      } else {
        const alpha = Math.min(1, Math.max(0, (dist - 7) / 14));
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

fs.writeFileSync('temp-journey-branch.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-journey-branch.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-journey-branch.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-journey-branch-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-journey-branch-clean.png');
}

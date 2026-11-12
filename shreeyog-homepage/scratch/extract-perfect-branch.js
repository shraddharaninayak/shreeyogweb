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
  ctx.drawImage(img, 0, 0, 460, 200, 0, 0, 460, 200);

  const imgData = ctx.getImageData(0, 0, 460, 200);
  const d = imgData.data;

  // Build 2D background model for projects-top-clean.jpg in x: 0..460, y: 0..200:
  // Sample background horizontally and vertically
  function getBg(x, y) {
    const tx = x / 460;
    const ty = y / 200;
    // Base gradient observed:
    // Left: ~rgb(168, 204, 252), Right: ~rgb(202, 222, 254)
    // Top: slightly deeper blue, Bottom: slightly lighter
    const r = (168 + 34 * tx) * (1 - ty*0.05) + 8 * ty;
    const g = (204 + 18 * tx) * (1 - ty*0.04) + 6 * ty;
    const b = (252 + 2 * tx);
    return { r, g, b };
  }

  // Branch bounding envelope:
  // Stem curves from (0, 155) up to (390, 25).
  // Leaves extend up to 45px above stem, and 35px below stem.
  // Flower is centered around (100, 50).
  for (let y = 0; y < 200; y++) {
    for (let x = 0; x < 460; x++) {
      const idx = (y * 460 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];
      const bg = getBg(x, y);

      const dr = r - bg.r;
      const dg = g - bg.g;
      const db = b - bg.b;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);

      const bri = (r + g + b) / 3;
      const bgBri = (bg.r + bg.g + bg.b) / 3;

      // Check distance from main branch curve
      // Approx curve: y_stem = 155 - 130 * Math.pow(x / 390, 0.75)
      const yStem = (x <= 390) ? (155 - 130 * Math.pow(x / 390, 0.75)) : -100;
      const distToBranchCurve = Math.abs(y - yStem);

      // Only pixels within 65px of the branch curve can be part of the branch
      const inBranchCorridor = (x <= 415 && distToBranchCurve < 65);

      if (!inBranchCorridor) {
        d[idx + 3] = 0;
        continue;
      }

      // Inside branch corridor:
      const isWhitePetal = (bri > bgBri + 12 && dist > 10);
      const isPeach = (r - b > 12 && dist > 8);
      const isBlueLeaf = (b - r > 45 && bri < bgBri - 10);
      const isDarkVeinOrStem = (r > 165 && (r - b > 25) && dist > 10);
      const isShadow = (bri < bgBri - 7 && dist > 6);

      if (dist < 8.5) {
        // Background sky
        d[idx + 3] = 0;
      } else if (isWhitePetal || isPeach || isBlueLeaf || isDarkVeinOrStem) {
        // Solid leaf/flower/stem
        const alpha = Math.min(1, Math.max(0, (dist - 8) / 14));
        d[idx + 3] = Math.round(alpha * 255);
      } else if (isShadow) {
        // Soft drop shadow
        const shadowAlpha = Math.min(0.28, (bgBri - bri) / 40);
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
        d[idx+3] = Math.round(shadowAlpha * 255);
      } else {
        const alpha = Math.min(1, Math.max(0, (dist - 8.5) / 15));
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

fs.writeFileSync('temp-perfect-branch.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-perfect-branch.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-perfect-branch.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-journey-branch-seamless.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-journey-branch-seamless.png');
}

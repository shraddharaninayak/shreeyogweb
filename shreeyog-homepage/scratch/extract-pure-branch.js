const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body>
<canvas id="c" width="580" height="220"></canvas>
<img id="ref" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, 580, 220, 0, 0, 580, 220);

  const imgData = ctx.getImageData(0, 0, 580, 220);
  const d = imgData.data;
  const W = 580, H = 220;

  function getBg(x, y) {
    const tx = x / 580;
    const ty = y / 220;
    const r = 168 + 44 * tx + 12 * ty;
    const g = 203 + 22 * tx + 8 * ty;
    const b = 251 + 2 * tx;
    return { r, g, b, bri: (r + g + b) / 3 };
  }

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];
      const bg = getBg(x, y);

      const dr = r - bg.r;
      const dg = g - bg.g;
      const db = b - bg.b;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);
      const bri = (r + g + b) / 3;

      // Distance from branch curve:
      const yCurve = 195 - 145 * Math.pow(x / 530, 0.72);
      const distToCurve = y - yCurve;

      // Allow blossom area and leaf corridor
      const isBlossomArea = (x >= 40 && x <= 210 && y >= 30 && y <= 180);
      const inEnvelope = isBlossomArea || (x <= 540 && distToCurve >= -75 && distToCurve <= 50);

      if (!inEnvelope) {
        d[idx+3] = 0;
        continue;
      }

      // Smooth horizontal fade at tip (x: 480..540)
      let tipFade = 1;
      if (x > 480) {
        const t = (x - 480) / 60;
        tipFade = 0.5 + 0.5 * Math.cos(Math.PI * t);
      }

      // Exact pixel classification:
      // 1. Warm tones: stem, peach leaves, flower center
      const isPeachOrStem = (r > 190 && r - b > 10) || (r - b > 25);
      // 2. White flower petals:
      const isWhitePetal = (bri > 235 && dist > 18);
      // 3. Blue leaves: darker than background or significantly more saturated blue
      const isBlueLeaf = (bri < bg.bri - 14 && dist > 16);
      // 4. Soft shadow: slightly darker than background
      const isShadow = (bri < bg.bri - 8 && bri >= bg.bri - 18 && dist > 8 && dist <= 22 && !isPeachOrStem && !isWhitePetal && !isBlueLeaf);

      let alpha = 0;
      if (isPeachOrStem || isWhitePetal || isBlueLeaf) {
        // Foreground object
        alpha = Math.min(1, Math.max(0, (dist - 14) / 18)) * tipFade;
        // Clean anti-aliased edge decontaminated from bg:
        if (alpha > 0.1 && alpha < 0.92) {
          const fgR = Math.max(0, Math.min(255, (r - (1 - alpha) * bg.r) / alpha));
          const fgG = Math.max(0, Math.min(255, (g - (1 - alpha) * bg.g) / alpha));
          const fgB = Math.max(0, Math.min(255, (b - (1 - alpha) * bg.b) / alpha));
          d[idx] = Math.round(fgR);
          d[idx+1] = Math.round(fgG);
          d[idx+2] = Math.round(fgB);
        }
      } else if (isShadow) {
        // Subtle natural drop shadow
        alpha = Math.min(0.18, (bg.bri - bri) / 60) * tipFade;
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
      } else {
        alpha = 0;
      }

      d[idx+3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);

  const dataUrl = c.toDataURL('image/png');
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/extract-pure-branch.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/extract-pure-branch.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/flower-branch-pure.png', buf);
  console.log('Saved images/flower-branch-pure.png, bytes:', buf.length);
}

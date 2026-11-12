const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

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

      // Classify foreground features strictly:
      // 1. Warm tones: stem, peach leaves, pistil
      const isWarm = (r > 190 && r - b > 10) || (r - b > 25);
      // 2. White flower petals:
      const isWhitePetal = (bri > 230 && dist > 18);
      // 3. Blue leaves: significantly darker or more saturated than bg
      const isBlueLeaf = (bri < bg.bri - 15 && dist > 18);
      // 4. Paper shadow:
      const isShadow = (bri < bg.bri - 8 && dist > 10 && dist < 24 && !isWarm && !isWhitePetal && !isBlueLeaf);

      // Fade tip smoothly at right (x: 460..530)
      let tipFade = 1;
      if (x > 460) {
        tipFade = Math.max(0, 1 - (x - 460) / 70);
      }

      let alpha = 0;
      if (isWarm || isWhitePetal || isBlueLeaf) {
        alpha = Math.min(1, Math.max(0, (dist - 14) / 14)) * tipFade;
        // Background unmixing:
        if (alpha > 0.05 && alpha < 0.95) {
          d[idx] = Math.round(Math.max(0, Math.min(255, (r - (1 - alpha) * bg.r) / alpha)));
          d[idx+1] = Math.round(Math.max(0, Math.min(255, (g - (1 - alpha) * bg.g) / alpha)));
          d[idx+2] = Math.round(Math.max(0, Math.min(255, (b - (1 - alpha) * bg.b) / alpha)));
        }
      } else if (isShadow) {
        alpha = Math.min(0.2, (bg.bri - bri) / 50) * tipFade;
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
      } else {
        alpha = 0;
      }

      d[idx+3] = Math.round(alpha * 255);
    }
  }

  // Despeckle isolated noise
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = (y * W + x) * 4;
      if (d[idx + 3] > 0 && d[idx + 3] < 90) {
        let neighbors = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (d[((y + dy) * W + (x + dx)) * 4 + 3] > 100) neighbors++;
          }
        }
        if (neighbors === 0) d[idx + 3] = 0;
      }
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

fs.writeFileSync('scratch/extract-blossom-branch-clean.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/extract-blossom-branch-clean.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/floral-branch-blossom-seamless.png', buf);
  console.log('Saved images/floral-branch-blossom-seamless.png, bytes:', buf.length);
}

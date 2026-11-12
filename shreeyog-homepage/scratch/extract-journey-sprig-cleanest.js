const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');

  // Exact crop of journey sprig from reference image:
  // sx: 0, sy: 558, sw: 105, sh: 68
  const sx = 0, sy = 558, sw = 105, sh = 68;

  const scale = 3;
  c.width = sw * scale;
  c.height = sh * scale;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);

  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const W = c.width, H = c.height;

  function getPixel(x, y) {
    const i = (y * W + x) * 4;
    return { r: d[i], g: d[i+1], b: d[i+2] };
  }
  const bgTR = getPixel(W - 8, 8);
  const bgBR = getPixel(W - 8, H - 8);

  for (let y = 0; y < H; y++) {
    const ty = y / H;
    const bgR = bgTR.r * (1 - ty) + bgBR.r * ty;
    const bgG = bgTR.g * (1 - ty) + bgBR.g * ty;
    const bgB = bgTR.b * (1 - ty) + bgBR.b * ty;
    const bgBri = (bgR + bgG + bgB) / 3;

    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);
      const bri = (r + g + b) / 3;

      const isWarm = (r > 190 && (r - b > 8)); // peach leaf, stem
      const isBlue = (b - r > 22 && bri < bgBri - 6); // blue leaf
      const isWhiteLeaf = (bri > bgBri + 6 && dist > 14); // white highlights
      const isShadow = (bri < bgBri - 7 && dist > 8 && dist < 25 && !isBlue && !isWarm);

      let tipFade = 1;
      if (x > W * 0.86) {
        tipFade = Math.max(0, 1 - (x - W * 0.86) / (W * 0.14));
      }

      let alpha = 0;
      if (isWarm || isBlue || isWhiteLeaf) {
        // Crisp, solid organic leaf
        alpha = Math.min(1, Math.max(0, (dist - 10) / 12)) * tipFade;
        // Decontaminate background color:
        if (alpha > 0.05 && alpha < 0.95) {
          d[idx] = Math.round(Math.max(0, Math.min(255, (r - (1 - alpha) * bgR) / alpha)));
          d[idx+1] = Math.round(Math.max(0, Math.min(255, (g - (1 - alpha) * bgG) / alpha)));
          d[idx+2] = Math.round(Math.max(0, Math.min(255, (b - (1 - alpha) * bgB) / alpha)));
        }
      } else if (isShadow) {
        alpha = Math.min(0.18, (bgBri - bri) / 50) * tipFade;
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
      } else {
        alpha = 0;
      }

      d[idx+3] = Math.round(alpha * 255);
    }
  }

  // Despeckle single isolated noise pixels:
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = (y * W + x) * 4;
      if (d[idx + 3] > 0 && d[idx + 3] < 80) {
        // Count opaque neighbors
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

fs.writeFileSync('scratch/extract-journey-sprig-cleanest.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/extract-journey-sprig-cleanest.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/about-journey-sprig-cleanest.png', buf);
  console.log('Saved images/about-journey-sprig-cleanest.png, bytes:', buf.length);
}

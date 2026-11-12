const fs = require('fs');
const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  // Crop precisely x: 0..115, y: 565..630
  // sw = 115, sh = 65
  const sx = 0, sy = 565, sw = 115, sh = 65;
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

  const imgData = ctx.getImageData(0, 0, sw, sh);
  const d = imgData.data;

  // Let's sample corners for background color:
  // Top-right (114, 0), Bottom-right (114, 64), Middle-right (114, 32)
  function getPixel(x, y) {
    const i = (y * sw + x) * 4;
    return { r: d[i], g: d[i+1], b: d[i+2] };
  }

  const pTR = getPixel(114, 2);
  const pBR = getPixel(114, 62);
  const pMR = getPixel(114, 30);
  console.log('Background samples:', pTR, pBR, pMR);

  // Background is around rgb(228, 233, 252) at top to rgb(231, 236, 253) at bottom
  // Create transparent version:
  const outCanvas = document.createElement('canvas');
  // Scale up 2x for retina sharpness
  outCanvas.width = sw * 2;
  outCanvas.height = sh * 2;
  const outCtx = outCanvas.getContext('2d');
  outCtx.imageSmoothingQuality = 'high';
  outCtx.drawImage(c, 0, 0, outCanvas.width, outCanvas.height);

  const outData = outCtx.getImageData(0, 0, outCanvas.width, outCanvas.height);
  const od = outData.data;
  const W = outCanvas.width;
  const H = outCanvas.height;

  for (let y = 0; y < H; y++) {
    const ty = y / H;
    // Model background exactly across the canvas:
    const bgR = 227 + 4 * ty;
    const bgG = 232 + 4 * ty;
    const bgB = 252 + 2 * ty;
    const bgBri = (bgR + bgG + bgB) / 3;

    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      const r = od[idx], g = od[idx+1], b = od[idx+2];
      const tx = x / W;

      // Color differences from background
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);
      const bri = (r + g + b) / 3;

      // Stem is warm brown/peach: r > g, r > b
      const isStem = (r > 150 && (r - b > 20));
      // Peach leaf: r > 215, r - b > 15
      const isPeach = (r > 210 && (r - b > 12) && dist > 8);
      // Blue leaf: b - r > 30 and darker than bg
      const isBlue = (b - r > 25 && bri < bgBri - 8);
      // Soft shadow: bri < bgBri - 6
      const isShadow = (bri < bgBri - 6 && dist > 5 && !isBlue && !isStem);
      // Lavender/white leaf: bri > bgBri - 5 and color distinct
      const isWhite = (bri > bgBri - 4 && Math.abs(r - b) < 15 && dist > 10);

      // Distance from branch tip (x fades out softly near the right edge if x > 0.85*W)
      let edgeFade = 1;
      if (x > W * 0.88) {
        edgeFade = Math.max(0, 1 - (x - W * 0.88) / (W * 0.12));
      }

      if (dist < 8) {
        // Pure background
        od[idx + 3] = 0;
      } else if (isStem || isPeach || isBlue || isWhite) {
        // Foreground object
        const alpha = Math.min(1, (dist - 7) / 10) * edgeFade;
        od[idx + 3] = Math.round(alpha * 255);
      } else if (isShadow) {
        // Drop shadow under leaves
        const shadowIntensity = Math.min(0.22, (bgBri - bri) / 50) * edgeFade;
        od[idx] = 24;
        od[idx+1] = 38;
        od[idx+2] = 75;
        od[idx+3] = Math.round(shadowIntensity * 255);
      } else {
        const alpha = Math.min(1, Math.max(0, (dist - 8) / 14)) * edgeFade;
        od[idx + 3] = Math.round(alpha * 255);
      }
    }
  }

  outCtx.putImageData(outData, 0, 0);

  const dataUrl = outCanvas.toDataURL('image/png');
  const dDiv = document.createElement('div');
  dDiv.id = 'png-data';
  dDiv.textContent = dataUrl;
  document.body.appendChild(dDiv);
};
</script></body></html>`;

fs.writeFileSync('scratch/extract-journey-sprig-clean.html', html);

const outShot = path.join(brainDir, 'journey-sprig-clean-debug.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--screenshot=' + outShot,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/extract-journey-sprig-clean.html'
]);

// Read data url from page
const cdpScript = `
const http = require('http');
// Alternatively write a simple extractor
`;

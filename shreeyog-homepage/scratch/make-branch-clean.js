const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-branch-tl.png">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const img = document.getElementById('src');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const w = c.width, h = c.height;

  // Background in about-branch-tl.png is a smooth gradient:
  // Sample top-right (w-10, 10) and bottom-right (w-10, h-10)
  // Let's sample a pure background column near the right edge (x = w - 15)
  const bgColors = [];
  for (let y = 0; y < h; y++) {
    const idx = (y * w + (w - 15)) * 4;
    bgColors.push({ r: d[idx], g: d[idx+1], b: d[idx+2] });
  }

  for (let y = 0; y < h; y++) {
    const bg = bgColors[y];
    const bgBri = (bg.r + bg.g + bg.b) / 3;

    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      const dr = r - bg.r;
      const dg = g - bg.g;
      const db = b - bg.b;
      const dist = Math.sqrt(dr*dr + dg*dg + db*db);

      const bri = (r + g + b) / 3;

      // Leaf or stem:
      // White/lavender leaves: bri > bgBri + 15
      // Peach leaf: r - b > 15
      // Blue leaf: b - r > 30 and dist > 12
      // Warm stem: r > 160 && r - b > 15
      // Soft shadow: bri < bgBri - 6

      if (dist < 8) {
        // Pure background
        d[idx + 3] = 0;
      } else if (bri < bgBri - 6) {
        // Shadow area: keep soft navy shadow
        const shadowAlpha = Math.min(0.35, (bgBri - bri) / 45);
        d[idx] = 24;
        d[idx+1] = 38;
        d[idx+2] = 75;
        d[idx+3] = Math.round(shadowAlpha * 255);
      } else {
        // Leaf or stem
        const alpha = Math.min(1, Math.max(0, (dist - 8) / 14));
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

fs.writeFileSync('temp-branch-clean.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-branch-clean.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-branch-clean.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-branch-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-branch-clean.png');
}

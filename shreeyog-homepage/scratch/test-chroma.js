const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c" width="624" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // Crop from x=400 to 1024 (width 624)
  ctx.drawImage(img, 400, 0, 624, 512, 0, 0, 624, 512);

  const imgData = ctx.getImageData(0, 0, 624, 512);
  const d = imgData.data;

  // In this canvas:
  // Apex at x = 386, y = 47.
  // Straight roof line from (386, 47) down to (88, 260).
  // Roof top line from (386, 47) to (624, 40).
  
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 624; x++) {
      const idx = (y * 624 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];

      // 1. Definite sky above roof
      let roofY = 0;
      if (x >= 386) {
        roofY = 47 + (40 - 47) * ((x - 386) / (624 - 386));
      } else {
        roofY = 260 + (47 - 260) * ((x - 88) / (386 - 88));
      }

      if (y < roofY - 2) {
        d[idx + 3] = 0; // 100% transparent above the roof
        continue;
      }

      // 2. Clear any lingering text at far left (x < 45, y < 350)
      if (x < 45 && y < 350) {
        d[idx + 3] = 0;
        continue;
      }

      // 3. Sky detection to the left of the building (x < 380, y < 450):
      // In daylight sky: b is dominant, b > r + 24, and b > 190.
      // But don't touch the bottom wave (y > 450) or building/trees.
      if (x < 380 && y < 450) {
        // Is it sky?
        if (b > 190 && b > r + 26) {
          // Soft transition based on how blue it is
          const diff = b - (r + 26);
          if (diff > 16) {
            d[idx + 3] = 0; // Pure sky -> transparent!
          } else {
            // Feather edge
            d[idx + 3] = Math.round(d[idx + 3] * (1 - diff / 16));
          }
        }
      }
    }
  }

  // Soft feather on any remaining pixels on the far left (x = 45 to 80)
  for (let y = 0; y < 512; y++) {
    for (let x = 45; x < 80; x++) {
      const idx = (y * 624 + x) * 4;
      if (d[idx + 3] > 0) {
        const t = (x - 45) / 35;
        const alpha = 0.5 - 0.5 * Math.cos(Math.PI * t);
        d[idx + 3] = Math.round(d[idx + 3] * alpha);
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

fs.writeFileSync('temp-chroma.html', html, 'utf8');

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-chroma.html'
], { encoding: 'utf8', maxBuffer: 15 * 1024 * 1024 });

fs.unlinkSync('temp-chroma.html');

const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/projects-hero-building-full.png', buf);
  console.log('Saved transparent sky building, size:', buf.length);
} else {
  console.log('Match failed');
}

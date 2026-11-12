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

  // In this 624x512 canvas:
  // Apex is at x = 786 - 400 = 386, y = 47.
  // Straight roof line from (386, 47) down to (88, 260).
  // Roof top line from (386, 47) to (624, 40).
  // Everything above this roof line is SKY!
  // Any pixel above the roof line should be 100% transparent alpha!
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 624; x++) {
      const idx = (y * 624 + x) * 4;
      
      // Calculate roof top line y at x
      let roofY = 0;
      if (x >= 386) {
        // Line from (386, 47) to (624, 40)
        roofY = 47 + (40 - 47) * ((x - 386) / (624 - 386));
      } else {
        // Diagonal slope from (88, 260) to (386, 47)
        roofY = 260 + (47 - 260) * ((x - 88) / (386 - 88));
      }

      // If distinctly above the roof:
      if (y < roofY - 2) {
        d[idx + 3] = 0; // transparent!
      } else if (y < roofY + 1) {
        // 1px anti-aliasing transition
        d[idx + 3] = Math.round(d[idx + 3] * 0.5);
      }
    }
  }

  // To the left of x = 88 (under the roof overhang):
  // There are some green tree leaves between x = 15 and x = 88, y = 260..450.
  // And to the left of the tree leaves (x < 15): pure sky!
  // Let's feather the left edge from x = 0 to 65:
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 65; x++) {
      const idx = (y * 624 + x) * 4;
      if (d[idx + 3] > 0) {
        const t = x / 65;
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

fs.writeFileSync('temp-cutout.html', html, 'utf8');

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-cutout.html'
], { encoding: 'utf8', maxBuffer: 15 * 1024 * 1024 });

fs.unlinkSync('temp-cutout.html');

const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  const buf = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/projects-hero-building-full.png', buf);
  console.log('Successfully saved transparent cutout building, size:', buf.length);
} else {
  console.log('Match failed');
}

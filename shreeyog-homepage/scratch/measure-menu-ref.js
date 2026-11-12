const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794416563655_f4a5ea75.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  const W = c.width, H = c.height;

  function p(x, y) {
    const i = (y * W + x) * 4;
    return [d[i], d[i+1], d[i+2]];
  }

  // Find button bounds:
  // Button is dark around y = 390..430, x = 400..620
  let btnMinX = W, btnMaxX = 0, btnMinY = H, btnMaxY = 0;
  for (let y = 350; y < 450; y++) {
    for (let x = 300; x < 700; x++) {
      const rgb = p(x, y);
      // Dark brown button: bri < 120
      const bri = (rgb[0] + rgb[1] + rgb[2]) / 3;
      if (bri < 100) {
        if (x < btnMinX) btnMinX = x;
        if (x > btnMaxX) btnMaxX = x;
        if (y < btnMinY) btnMinY = y;
        if (y > btnMaxY) btnMaxY = y;
      }
    }
  }

  // Close icon around top-right: x: 930..990, y: 30..80
  let closeX = 0, closeY = 0;
  for (let y = 20; y < 80; y++) {
    for (let x = 930; x < 990; x++) {
      const rgb = p(x, y);
      const bri = (rgb[0] + rgb[1] + rgb[2]) / 3;
      if (bri < 150) {
        closeX = x; closeY = y; break;
      }
    }
    if (closeX) break;
  }

  // Sample button color:
  const btnCenter = p(Math.round((btnMinX + btnMaxX)/2), Math.round((btnMinY + btnMaxY)/2));

  const results = {
    btnBox: { x: btnMinX, y: btnMinY, w: btnMaxX - btnMinX, h: btnMaxY - btnMinY },
    btnColor: btnCenter,
    closePos: { x: closeX, y: closeY }
  };

  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(results);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/measure-menu-ref.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/measure-menu-ref.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

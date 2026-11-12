const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="1024" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, 1024, 512).data;
  
  // Find where text ends
  // Check rows 150 to 350 for columns 460 to 520
  const report = [];
  for (let x = 460; x <= 530; x += 5) {
    let minB = 255;
    for (let y = 150; y <= 350; y++) {
      const idx = (y * 1024 + x) * 4;
      const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (b < minB) minB = b;
    }
    report.push({ x, minB });
  }
  const d = document.createElement('div');
  d.id = 'res';
  d.textContent = JSON.stringify(report);
  document.body.appendChild(d);
});
</script></body></html>`;

fs.writeFileSync('temp-scan.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-scan.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-scan.html');
const m = res.match(/<div id="res">(.*?)<\/div>/);
if (m) console.log(m[1]);

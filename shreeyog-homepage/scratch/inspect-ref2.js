const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="1024" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0);

  // In about-hero-ref-latest.jpg:
  // Text "Building Spaces." is on the left.
  // "Legacies." ends around x=440!
  // Notice in this new image, where does the text end?
  // Let's find out!
  const imgData = ctx.getImageData(0, 0, 1024, 512).data;
  const colInfo = [];
  for (let x = 420; x <= 500; x += 10) {
    let darkCount = 0;
    for (let y = 180; y <= 340; y++) {
      const idx = (y * 1024 + x) * 4;
      const b = (imgData[idx] + imgData[idx+1] + imgData[idx+2]) / 3;
      if (b < 190) darkCount++;
    }
    colInfo.push({ x, darkCount });
  }
  const d = document.createElement('div');
  d.id = 'res';
  d.textContent = JSON.stringify(colInfo);
  document.body.appendChild(d);
});
</script></body></html>`;

fs.writeFileSync('temp-inspect-ref2.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-inspect-ref2.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-inspect-ref2.html');
const m = res.match(/<div id="res">(.*?)<\/div>/);
if (m) console.log(m[1]);

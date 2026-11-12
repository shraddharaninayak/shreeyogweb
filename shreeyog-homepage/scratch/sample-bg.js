const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="460" height="220"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0, 460, 220, 0, 0, 460, 220);

  // Sample background colors at points with no leaves:
  function getRGB(x, y) {
    const p = ctx.getImageData(x, y, 1, 1).data;
    return [p[0], p[1], p[2]];
  }
  const samples = {
    p_400_100: getRGB(400, 100),
    p_400_180: getRGB(400, 180),
    p_200_180: getRGB(200, 180),
    p_50_180: getRGB(50, 180),
    p_450_50: getRGB(450, 50)
  };
  const d = document.createElement('div');
  d.id = 'res';
  d.textContent = JSON.stringify(samples);
  document.body.appendChild(d);
});
</script></body></html>`;

fs.writeFileSync('temp-sample-bg.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-sample-bg.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-sample-bg.html');
const m = res.match(/<div id="res">(.*?)<\/div>/);
if (m) console.log(m[1]);

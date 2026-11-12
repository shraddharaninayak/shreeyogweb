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
  function rgb(x, y) {
    const d = ctx.getImageData(x, y, 1, 1).data;
    return '#' + ((1<<24)+(d[0]<<16)+(d[1]<<8)+d[2]).toString(16).slice(1);
  }
  const samples = {
    x50_y30: rgb(50, 30),
    x200_y30: rgb(200, 30),
    x500_y30: rgb(500, 30),
    x100_y200: rgb(100, 200),
    x300_y200: rgb(300, 200),
    x480_y200: rgb(480, 200),
    x100_y400: rgb(100, 400),
    x300_y400: rgb(300, 400),
    x480_y400: rgb(480, 400)
  };
  const d = document.createElement('div');
  d.id = 'res';
  d.textContent = JSON.stringify(samples);
  document.body.appendChild(d);
});
</script></body></html>`;

fs.writeFileSync('temp-sample.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-sample.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-sample.html');
const m = res.match(/<div id="res">(.*?)<\/div>/);
if (m) console.log(m[1]);

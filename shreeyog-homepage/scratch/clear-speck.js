const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="220" height="310"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-branch-tr-clean.png">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, 220, 310);
  const d = imgData.data;
  for (let y = 0; y < 310; y++) {
    for (let x = 0; x < 50; x++) {
      d[(y * 220 + x) * 4 + 3] = 0;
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

fs.writeFileSync('temp-clear.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-clear.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-clear.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-branch-tr-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Cleaned speck');
}

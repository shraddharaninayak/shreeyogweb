const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html>
<html><body>
<canvas id="c" width="600" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg" style="display:none;">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  // crop from x=424 to 1024
  ctx.drawImage(img, 424, 0, 600, 512, 0, 0, 600, 512);
  const dataUrl = c.toDataURL('image/jpeg', 0.95);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-test-crop.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-test-crop.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-test-crop.html');
const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('scratch/test-crop-424.jpg', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved scratch/test-crop-424.jpg');
} else {
  console.log('Failed');
}

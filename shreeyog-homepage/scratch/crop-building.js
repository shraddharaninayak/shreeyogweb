const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html>
<html>
<body>
<canvas id="c" width="654" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg" style="display:none;">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  // Draw right portion from x=370 to 1024
  ctx.drawImage(img, 370, 0, 654, 512, 0, 0, 654, 512);

  const dataUrl = c.toDataURL('image/jpeg', 0.95);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script>
</body>
</html>
`;

fs.writeFileSync('temp-crop.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-crop.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-crop.html');

const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  const b = Buffer.from(m[1].trim(), 'base64');
  fs.writeFileSync('images/about-hero-building-blended.jpg', b);
  console.log('Saved images/about-hero-building-blended.jpg, bytes:', b.length);
} else {
  console.error('Failed to crop');
}

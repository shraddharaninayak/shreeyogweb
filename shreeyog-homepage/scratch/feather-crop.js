const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="529" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // crop from x=495 to 1024 (width 529, height 512)
  ctx.drawImage(img, 495, 0, 529, 512, 0, 0, 529, 512);

  // Feather the left edge (x=0 to x=35) smoothly with alpha
  const imgData = ctx.getImageData(0, 0, 529, 512);
  const d = imgData.data;
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 35; x++) {
      const idx = (y * 529 + x) * 4;
      const alpha = Math.pow(x / 35, 1.5);
      d[idx + 3] = Math.round(d[idx + 3] * alpha);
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

fs.writeFileSync('temp-feather.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-feather.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-feather.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-hero-building-blended.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-hero-building-blended.png');
}

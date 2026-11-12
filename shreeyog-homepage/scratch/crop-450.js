const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="574" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');

  // crop from x=450 to 1024 (width 574)
  ctx.drawImage(img, 450, 0, 574, 512, 0, 0, 574, 512);

  // In this canvas, original x=450 is canvas x=0.
  // The dot of "Legacies." was at original x=488, y=265 -> canvas x=38, y=265.
  // The dot of "Spaces." was at original x=483, y=211 -> canvas x=33, y=211.
  // Let's sample the clear sky right above/below and heal those two tiny spots:
  
  // Heal spot 1: x: 28..42, y: 205..218
  const patch1 = ctx.getImageData(50, 205, 15, 15);
  ctx.putImageData(patch1, 28, 205);

  // Heal spot 2: x: 32..44, y: 258..272
  const patch2 = ctx.getImageData(50, 258, 15, 15);
  ctx.putImageData(patch2, 32, 258);

  const dataUrl = c.toDataURL('image/jpeg', 0.96);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-crop-450.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-crop-450.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-crop-450.html');
const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('scratch/crop-450-clean.jpg', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved scratch/crop-450-clean.jpg');
}

const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="400" height="300"></canvas>
<img id="src" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  // In media_1794405125344_579bb6c8.jpg (1024 wide by ~1536 tall)
  // Let's find Journey heading around y: 550..850, x: 0..400
  // img dimensions:
  const scale = img.naturalWidth / 1024;
  ctx.drawImage(img, 0, 520 * scale, 400 * scale, 300 * scale, 0, 0, 400, 300);

  const dataUrl = c.toDataURL('image/jpeg', 0.95);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-crop-journey-ref.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-crop-journey-ref.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-crop-journey-ref.html');
const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('scratch/journey-ref-crop.jpg', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved scratch/journey-ref-crop.jpg');
}

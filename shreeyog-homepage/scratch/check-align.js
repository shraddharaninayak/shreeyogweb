const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html>
<html><body>
<canvas id="c" width="800" height="600"></canvas>
<img id="ref" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg" style="display:none;">
<img id="hero" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref.jpg" style="display:none;">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const ref = document.getElementById('ref');
  const hero = document.getElementById('hero');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 800, 600);
  ctx.drawImage(hero, 0, 0);
  // Also draw dimensions of hero
  ctx.fillStyle = '#000';
  ctx.font = '16px sans-serif';
  ctx.fillText('Hero ref: ' + hero.naturalWidth + 'x' + hero.naturalHeight, 20, 20);

  const dataUrl = c.toDataURL('image/jpeg', 0.95);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-align.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-align.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-align.html');
const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('scratch/test-hero-dim.jpg', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved scratch/test-hero-dim.jpg');
}

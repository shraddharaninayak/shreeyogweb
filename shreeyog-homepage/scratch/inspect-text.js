const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html>
<html><body>
<canvas id="c" width="700" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg" style="display:none;">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  // Draw full image
  const tempC = document.createElement('canvas');
  tempC.width = 1024;
  tempC.height = 512;
  const tCtx = tempC.getContext('2d');
  tCtx.drawImage(img, 0, 0);

  // We want to crop from x=380 to 1024 (width 644)
  // But between x=380 and x=490, y=180 to 360 there are letters "ces.", "gacies.", "ENT"
  // Let's inspect: can we paint over those letters with the natural sky gradient?
  // Sky color at x=490, y:
  // Let's create a clean building crop:
  // First draw from x=380 to 1024 onto our canvas
  ctx.drawImage(img, 380, 0, 644, 512, 56, 0, 644, 512);

  // In the area where text was:
  // x in original was 380..495, which is 56..(56+115)=171 in our canvas.
  // The trees start around original x=440, y=360!
  // The letters are located:
  // "ces.": y=190..235, original x=380..485 -> canvas x=56..161
  // "gacies.": y=240..300, original x=380..495 -> canvas x=56..171
  // "ENT": y=320..350, original x=380..440 -> canvas x=56..116
  // Above y=350, it is pure sky!
  // Let's sample sky gradient vertically from x=180 (original 560):
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 360);
  skyGrad.addColorStop(0, '#94bdf3');
  skyGrad.addColorStop(0.5, '#b4d4f8');
  skyGrad.addColorStop(1, '#c5def9');

  // Let's fill the text region (x=0..175, y=160..350) carefully so we don't touch trees:
  // But wait! Can we see what trees exist? Let's check with an outline.
  const dataUrl = c.toDataURL('image/jpeg', 0.95);
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-inspect.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-inspect.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-inspect.html');
const m = res.match(/<div id="data-out">data:image\/jpeg;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('scratch/test-inspect.jpg', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved scratch/test-inspect.jpg');
}

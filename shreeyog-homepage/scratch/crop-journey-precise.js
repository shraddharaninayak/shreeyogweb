const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body style="margin:0;background:#000;">
<canvas id="c"></canvas>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  // Crop precisely the Journey sprig:
  // sx: 0, sy: 555, sw: 125, sh: 65
  const sx = 0, sy = 555, sw = 125, sh = 65;
  c.width = sw * 3;
  c.height = sh * 3;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
};
</script></body></html>`;

fs.writeFileSync('scratch/crop-journey-precise.html', html);
const outImg = path.join(brainDir, 'crop-journey-precise.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=500,300',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/crop-journey-precise.html'
]);
console.log('Saved crop-journey-precise.png');

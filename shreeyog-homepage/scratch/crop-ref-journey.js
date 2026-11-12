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
  // media_1794405125344_579bb6c8.jpg dimensions:
  // Journey section is roughly around y = 45% to 65% of the total height
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  c.width = w;
  c.height = Math.round(h * 0.25);
  const ctx = c.getContext('2d');
  // Draw journey section:
  ctx.drawImage(img, 0, Math.round(h * 0.46), w, c.height, 0, 0, w, c.height);
};
</script></body></html>`;

fs.writeFileSync('scratch/crop-ref-journey.html', html);

const outImg = path.join(brainDir, 'ref-journey-section.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1100,600',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/crop-ref-journey.html'
]);
console.log('Saved ref journey section:', outImg);

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body style="margin:0;background:#000;">
<canvas id="c"></canvas>
<img id="ref" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  // projects-top-clean.jpg is 1024 x 341
  // Let's crop x: 0..600, y: 0..200
  c.width = 600;
  c.height = 200;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, 600, 200, 0, 0, 600, 200);
};
</script></body></html>`;

fs.writeFileSync('scratch/crop-projects-branch.html', html);
const outImg = path.join(brainDir, 'projects-branch-inspect.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=700,300',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/crop-projects-branch.html'
]);
console.log('Saved projects-branch-inspect.png');

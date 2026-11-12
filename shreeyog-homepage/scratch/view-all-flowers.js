const fs = require('fs');
const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const images = [
  'images/services-flower-tl.png',
  'images/about-branch-tr-clean.png',
  'images/projects-flower-tl.png',
  'images/services-flower-br.png',
  'images/services-flower-br-clean.png'
];

const html = `<!DOCTYPE html><html><head><style>
body { background: #ffcccc; font-family: sans-serif; padding: 20px; }
.card { background: #E9E8F8; padding: 15px; margin-bottom: 20px; display: inline-block; border-radius: 8px; }
img { max-width: 300px; display: block; border: 1px dashed red; }
</style></head><body>
<h2>Inspect All Flower Assets on Lavender Background</h2>
${images.map(img => `
  <div class="card">
    <h4>${img}</h4>
    <img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${img}">
  </div>
`).join('')}
</body></html>`;

fs.writeFileSync('scratch/view-all-flowers.html', html);
const outImg = require('path').join(brainDir, 'view-all-flowers.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1000,1200',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/view-all-flowers.html'
]);
console.log('Saved all flowers inspection:', outImg);

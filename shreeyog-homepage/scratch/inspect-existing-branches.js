const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const files = [
  'images/about-journey-sprig.png',
  'images/about-journey-branch-clean.png',
  'images/about-branch-clean.png',
  'images/about-floral-branch-seamless.png',
  'images/about-mobile-branch-tl.png'
];

const html = `<!DOCTYPE html><html><head><style>
body { background: #e0e0ec; font-family: sans-serif; padding: 20px; }
.card { background: #E9E8F8; padding: 15px; margin-bottom: 20px; border-radius: 8px; }
img { max-width: 400px; display: block; border: 1px dashed red; }
</style></head><body>
${files.map(f => `
  <div class="card">
    <h4>${f}</h4>
    <img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${f}">
  </div>
`).join('')}
</body></html>`;

fs.writeFileSync('scratch/inspect-existing-branches.html', html);
const outImg = path.join(brainDir, 'existing-branches-inspect.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1000,1400',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/inspect-existing-branches.html'
]);
console.log('Saved existing-branches-inspect.png');

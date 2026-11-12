const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body style="margin:0;background:#333;">
<img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-top-clean.jpg" style="width:100%;">
</body></html>`;

fs.writeFileSync('scratch/view-projects-top.html', html);
const outImg = path.join(brainDir, 'view-projects-top.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1024,360',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/view-projects-top.html'
]);
console.log('Saved view-projects-top.png');

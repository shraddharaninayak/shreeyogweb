const fs = require('fs');
const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body style='margin:20px;background:#E9E8F8;'>
<h3>about-branch-tr-clean.png:</h3>
<img src='file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-branch-tr-clean.png' style='width:300px;border:1px solid red;'>
</body></html>`;

fs.writeFileSync('scratch/view-tr.html', html);
const outImg = require('path').join(brainDir, 'view-tr.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=500,400',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/view-tr.html'
]);
console.log('Saved:', outImg);

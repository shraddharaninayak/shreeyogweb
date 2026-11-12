const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const testHtml = `<!DOCTYPE html><html><body style="margin:40px;background:#eef4fc;">
<h3>services-flower-br-clean.png:</h3>
<div style="width:300px;background:#ffffff;padding:20px;border-radius:12px;">
  <img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/services-flower-br-clean.png" style="width:100%;display:block;">
</div>
</body></html>`;

fs.writeFileSync('scratch/test-flower-br.html', testHtml);
const outImg = path.join(brainDir, 'flower-br-inspect.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=500,400',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-flower-br.html'
]);
console.log('Saved flower-br-inspect.png');

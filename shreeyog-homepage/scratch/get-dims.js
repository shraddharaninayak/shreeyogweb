const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const html = `<!DOCTYPE html><html><body>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794405125344_579bb6c8.jpg">
<script>
window.onload = () => {
  const img = document.getElementById('ref');
  console.log('IMG DIMS:', img.naturalWidth, img.naturalHeight);
  const out = document.createElement('div');
  out.id = 'dims';
  out.textContent = img.naturalWidth + 'x' + img.naturalHeight;
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/get-dims.html', html);
const outImg = path.join(brainDir, 'get-dims.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/get-dims.html'
]);

// Read output by reading page title or script

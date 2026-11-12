const { execFileSync } = require('child_process');
const fs = require('fs');

// Render an inspection grid of slices around x=350..550
const html = `<!DOCTYPE html><html><body>
<canvas id="c" width="600" height="512"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  // Draw x=350 to 950 (width 600)
  ctx.drawImage(img, 350, 0, 600, 512, 0, 0, 600, 512);
  const div = document.createElement('div');
  div.id = 'done';
  div.innerText = 'RENDERED';
  document.body.appendChild(div);
});
</script></body></html>`;

fs.writeFileSync('d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/slice-inspect.html', html);

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=600,512',
  '--screenshot=C:\\Users\\supri\\.gemini\\antigravity\\brain\\0d4461fe-cfcf-496f-b422-ab6cdbad4093\\slice-inspect.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/slice-inspect.html'
]);

console.log('Saved slice-inspect.png');

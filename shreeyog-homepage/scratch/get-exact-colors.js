const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794416563655_f4a5ea75.jpg">
<script>
window.onload = () => {
  const c = document.getElementById('c');
  const img = document.getElementById('ref');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  const W = c.width, H = c.height;

  function getHex(x, y) {
    const i = (y * W + x) * 4;
    const r = d[i].toString(16).padStart(2, '0');
    const g = d[i+1].toString(16).padStart(2, '0');
    const b = d[i+2].toString(16).padStart(2, '0');
    return '#' + r + g + b;
  }

  // Let's sample colors:
  // 1. Background in upper left
  const bg = getHex(50, 50);

  // 2. Menu links center: 'Home' is around y=120, 'About' around y=170, 'Projects' y=225, 'Services' y=280, 'Contact' y=335
  const homeColor = getHex(512, 120);
  const aboutColor = getHex(512, 172);
  const projColor = getHex(512, 226);
  const servColor = getHex(512, 280);
  const contColor = getHex(512, 335);

  // 3. Button
  const btnBg = getHex(512, 405);
  const btnTxt = getHex(512, 405); // sample inside text

  // 4. Phone
  const phoneColor = getHex(512, 450);

  const res = {
    bg, homeColor, aboutColor, projColor, servColor, contColor, btnBg, phoneColor
  };

  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(res);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/get-exact-colors.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/get-exact-colors.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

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

  function p(x, y) {
    const i = (y * W + x) * 4;
    return [d[i], d[i+1], d[i+2]];
  }

  // Sample points:
  const bg = p(50, 50); // Background
  const btn = p(Math.round(W * 0.5), Math.round(H * 0.83)); // Enquire now button center
  const btnText = p(Math.round(W * 0.5), Math.round(H * 0.83) - 2); // Text inside button
  const phone = p(Math.round(W * 0.5), Math.round(H * 0.92)); // Phone text
  const menuLink = p(Math.round(W * 0.5), Math.round(H * 0.35)); // 'About' text center

  const results = {
    dims: [W, H],
    bg: bg,
    btn: btn,
    phone: phone,
    menuLink: menuLink
  };

  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = JSON.stringify(results);
  document.body.appendChild(out);
};
</script></body></html>`;

fs.writeFileSync('scratch/sample-menu-ref.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/sample-menu-ref.html'
], { encoding: 'utf8' });
const m = res.match(/<div id="data-out">([\s\S]*?)<\/div>/);
if (m) console.log(m[1]);

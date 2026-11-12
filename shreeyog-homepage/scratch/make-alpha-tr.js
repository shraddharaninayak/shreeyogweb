const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c" width="220" height="310"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-branch-tr-clean.png">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('src');
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, 220, 310);
  const d = imgData.data;

  // We want to make the background sky transparent.
  // The branch and leaves have distinct colors:
  // Leaves are blue: r < 160, b > 180, or white/shiny: brightness > 230 with leaf texture.
  // The sky is pinkish lavender: r > 210, g > 180, b > 200, or smooth gradient.
  // Even easier: soft radial/vignette mask from the branch on the right:
  // For any pixel where x < 150:
  // Check if it's not a leaf (leaf blue: b - r > 30, or leaf brown stem: r > 150, g > 110, b > 90 with low brightness):
  for (let y = 0; y < 310; y++) {
    for (let x = 0; x < 220; x++) {
      const idx = (y * 220 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];
      
      const isBlueLeaf = (b - r > 25);
      const isStem = (r > 140 && g > 100 && b > 85 && r - b > 20 && r + g + b < 520);
      const isPeachPetal = (y > 150 && y < 195 && x > 60 && x < 125);
      const isWhiteLeafHighlight = (r > 215 && g > 215 && b > 235 && (x > 110 || y < 130));

      if (!isBlueLeaf && !isStem && !isPeachPetal && !isWhiteLeafHighlight) {
        // Sky pixel -> fade alpha
        // If x < 120 or y > 180
        if (x < 130 || y > 160) {
          d[idx + 3] = 0;
        } else {
          // fade smoothly towards the left
          const fade = Math.max(0, (x - 120) / 100);
          d[idx + 3] = Math.round(d[idx + 3] * fade);
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const dataUrl = c.toDataURL('image/png');
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-alpha-tr.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-alpha-tr.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-alpha-tr.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/about-branch-tr-clean.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/about-branch-tr-clean.png with alpha');
}

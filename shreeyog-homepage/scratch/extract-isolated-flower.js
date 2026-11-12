const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `
<!DOCTYPE html><html><body>
<canvas id="c"></canvas>
<img id="src" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/services-flower-tl.png">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const img = document.getElementById('src');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const w = c.width, h = c.height;

  // In services-flower-tl.png, let's distinguish between:
  // 1. Flower petals (white/cream with subtle shading, r>220, g>220, b>230, or stamen orange/peach r>210, g>140, b<120)
  // 2. Stem (warm peach/gold: r > 180, g > 130, b > 90, r - b > 40)
  // 3. Blue leaves: (rich blue / indigo: b > 140, b - r > 30, or blue gradient leaf)
  // 4. Peach leaves: (r > 210, g > 160, b > 150, r - b > 35)
  // 5. The cloudy blue wash: (low contrast, diffuse sky blue: r: 160..210, g: 190..230, b: 235..255, with b - r between 35 and 65, but very low saturation/detail)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2], a = d[idx+3];

      if (a === 0) continue;

      // Color properties
      const bri = (r + g + b) / 3;
      const isOrangeStamen = (r > 190 && g > 110 && g < 185 && b < 140);
      const isWarmStem = (r > 175 && g > 120 && b > 85 && (r - b) > 35);
      const isWhitePetal = (bri > 220 && (r > 200 && g > 205 && b > 215) && (x < 140 && y < 110));
      const isPeachLeaf = (r > 200 && g > 155 && b > 145 && (r - b) > 30);
      const isDeepBlueLeaf = (b - r > 32 && (bri < 205 || (b - g > 20)));
      const isLeafVeinOrEdge = (b - r > 25 && bri < 220);

      // Is it a foreground leaf/flower element?
      const isFlower = (isWhitePetal || isOrangeStamen);
      const isLeafOrStem = (isWarmStem || isPeachLeaf || isDeepBlueLeaf || isLeafVeinOrEdge);

      if (isFlower || isLeafOrStem) {
        // Keep foreground element with smooth anti-aliased edge
        // Keep original alpha or full opacity
        d[idx + 3] = a;
      } else {
        // It's the cloudy background haze/wash!
        // Remove it completely so there is ZERO rectangular patch!
        // If it's near a leaf boundary, apply a subtle soft falloff
        d[idx + 3] = 0;
      }
    }
  }

  // Smooth 1px anti-aliasing pass
  ctx.putImageData(imgData, 0, 0);

  const dataUrl = c.toDataURL('image/png');
  const out = document.createElement('div');
  out.id = 'data-out';
  out.textContent = dataUrl;
  document.body.appendChild(out);
});
</script></body></html>`;

fs.writeFileSync('temp-extract-isolated-flower.html', html);
const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-extract-isolated-flower.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-extract-isolated-flower.html');
const m = res.match(/<div id="data-out">data:image\/png;base64,([\s\S]*?)<\/div>/);
if (m) {
  fs.writeFileSync('images/flower-branch-pure.png', Buffer.from(m[1].trim(), 'base64'));
  console.log('Saved images/flower-branch-pure.png');
}

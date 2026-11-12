const { execFileSync } = require('child_process');
const fs = require('fs');

// We can analyze about-hero-ref-latest.jpg using HTML5 canvas in Edge
const html = `<!DOCTYPE html>
<html><body>
<canvas id="c" width="1024" height="512"></canvas>
<img id="img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-ref-latest.jpg">
<script>
window.addEventListener('load', () => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const img = document.getElementById('img');
  ctx.drawImage(img, 0, 0);

  // Find leftmost point of the building structure
  // Sky color is around R: 150-200, G: 190-230, B: 245-255
  // Building concrete/roof/tree is very different: R > 200 & G > 180 & B < 180 (warm concrete)
  // or dark green foliage (G > R and B < 150)
  // Let's sample along horizontal lines y = 100, 150, 200, 250, 300, 350, 400
  const d = ctx.getImageData(0, 0, 1024, 512).data;
  
  const scanRows = [60, 100, 150, 200, 250, 300, 350, 400];
  const findings = [];
  
  for (const y of scanRows) {
    let firstBuildingX = -1;
    for (let x = 0; x < 1024; x++) {
      const idx = (y * 1024 + x) * 4;
      const r = d[idx], g = d[idx+1], b = d[idx+2];
      // check if it's building/tree rather than sky
      // sky has b > 230 and b > r + 30
      const isSky = (b > 210 && b > r + 25 && g > r + 15);
      if (!isSky) {
        firstBuildingX = x;
        findings.push({ y, firstBuildingX, r, g, b });
        break;
      }
    }
  }
  const div = document.createElement('div');
  div.id = 'res';
  div.innerText = 'RESULTS:' + JSON.stringify(findings);
  document.body.appendChild(div);
  console.log('RESULTS:' + JSON.stringify(findings));
});
</script>
</body></html>`;

fs.writeFileSync('d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/inspect-building-bounds.html', html);

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const out = execFileSync(edge, [
  '--headless=new',
  '--virtual-time-budget=3000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/inspect-building-bounds.html'
], { encoding: 'utf8' });

console.log(out.match(/RESULTS:\[.*?\]/)?.[0] || 'No match found');

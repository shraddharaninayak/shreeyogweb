const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const testHtml = `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    margin: 0;
    padding: 30px;
    background: #f0f0f4;
    font-family: -apple-system, sans-serif;
  }
  .preview-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 25px;
    max-width: 800px;
  }
  .preview-box {
    position: relative;
    height: 220px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    padding: 20px;
    box-sizing: border-box;
  }
  .box-journey {
    background: linear-gradient(135deg, rgba(233, 232, 248, 0.9) 0%, rgba(220, 232, 252, 0.9) 100%);
  }
  .box-white {
    background: #ffffff;
  }
  .box-powder {
    background: linear-gradient(135deg, #8DB9F0 0%, #A4CBF7 100%);
  }
  .floral-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 360px;
    height: auto;
    filter: drop-shadow(0 6px 16px rgba(24, 38, 75, 0.08));
  }
  .title {
    position: absolute;
    right: 25px;
    top: 30px;
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 26px;
    color: #18264B;
    text-align: right;
  }
  .label {
    position: absolute;
    bottom: 12px;
    left: 15px;
    font-size: 13px;
    font-weight: 600;
    color: #555;
  }
</style>
</head>
<body>
  <h2>Inspection: Seamless Master Floral Branch on Different Section Backgrounds</h2>
  <div class="preview-grid">
    <!-- Journey Section Gradient -->
    <div class="preview-box box-journey">
      <img class="floral-img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/floral-branch-seamless-master.png">
      <div class="title">Three Decades of Building Trust.<br><small style="font-size:14px;color:#888;">OUR JOURNEY SINCE 1992</small></div>
      <div class="label">1. On Journey Background (Lavender-Blue) — Notice zero rectangular edge, natural flow</div>
    </div>

    <!-- Powder Blue Background -->
    <div class="preview-box box-powder">
      <img class="floral-img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/floral-branch-seamless-master.png">
      <div class="title" style="color:#fff;">Thoughtfully Crafted Landmarks</div>
      <div class="label" style="color:#fff;">2. On Powder Blue Background</div>
    </div>

    <!-- Pure White Background -->
    <div class="preview-box box-white">
      <img class="floral-img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/floral-branch-seamless-master.png">
      <div class="title">Editorial Architecture</div>
      <div class="label">3. On Pure White Background</div>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('scratch/test-seamless-preview.html', testHtml);
const outImg = path.join(brainDir, 'seamless-master-inspection.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=900,900',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-seamless-preview.html'
]);
console.log('Saved seamless-master-inspection.png');

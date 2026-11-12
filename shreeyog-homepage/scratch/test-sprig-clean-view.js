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
    padding: 40px;
    background: #d8d8e8;
    font-family: 'Playfair Display', Georgia, serif;
  }
  .test-journey-section {
    position: relative;
    width: 800px;
    height: 320px;
    background: linear-gradient(135deg, rgba(233, 232, 248, 0.95) 0%, rgba(215, 228, 250, 0.95) 100%);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(24, 38, 75, 0.08);
  }
  .floral-sprig {
    position: absolute;
    top: 25px;
    left: 0;
    width: 260px;
    filter: drop-shadow(0 6px 14px rgba(24, 38, 75, 0.07));
  }
  .text-content {
    position: absolute;
    top: 50px;
    left: 280px;
    right: 40px;
  }
  .eyebrow {
    font-family: -apple-system, sans-serif;
    font-size: 11px;
    letter-spacing: 2px;
    color: #e09278;
    font-weight: 600;
    margin-bottom: 8px;
  }
  h2 {
    font-size: 32px;
    color: #18264B;
    font-weight: 400;
    line-height: 1.2;
    margin: 0;
  }
</style>
</head>
<body>
  <div class="test-journey-section">
    <img class="floral-sprig" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-journey-branch-clean.png">
    <div class="text-content">
      <div class="eyebrow">— OUR JOURNEY SINCE 1992 —</div>
      <h2>Three Decades of Building Trust.</h2>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('scratch/test-sprig-clean-view.html', testHtml);
const outImg = path.join(brainDir, 'sprig-clean-view.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=900,450',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-sprig-clean-view.html'
]);
console.log('Saved sprig-clean-view.png');

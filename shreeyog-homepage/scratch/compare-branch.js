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
    padding: 60px 40px;
    background: #E9E8F8; /* Lavender white matching the journey section background */
    font-family: sans-serif;
  }
  .test-box {
    position: relative;
    width: 600px;
    height: 250px;
    background: linear-gradient(135deg, #DFEAFA 0%, #E9E8F8 50%, #F5EAE5 100%);
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 30px;
  }
  .label {
    position: absolute;
    bottom: 10px;
    left: 10px;
    font-size: 14px;
    color: #18264B;
    font-weight: 600;
  }
  .floral-old {
    position: absolute;
    top: 20px;
    left: 0;
    width: 280px;
  }
  .floral-new {
    position: absolute;
    top: 20px;
    left: 0;
    width: 300px;
    filter: drop-shadow(0 6px 14px rgba(24, 38, 75, 0.08));
  }
  img {
    width: 100%;
    display: block;
  }
</style>
</head>
<body>
  <h2>Comparison: Old vs New Seamless Branch on Journey Background</h2>
  <div class="test-box">
    <div class="floral-old">
      <img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/projects-flower-tl.png">
    </div>
    <div class="label">Old (projects-flower-tl.png) - Notice rectangular box edge</div>
  </div>

  <div class="test-box">
    <div class="floral-new">
      <img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-journey-branch-seamless.png">
    </div>
    <div class="label">New Seamless (about-journey-branch-seamless.png) - Naturally flowing, zero box edges</div>
  </div>
</body>
</html>`;

fs.writeFileSync('scratch/compare-branch.html', testHtml);

const outImg = path.join(brainDir, 'compare-branch-result.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=800,700',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/compare-branch.html'
]);
console.log('Saved:', outImg, fs.statSync(outImg).size);

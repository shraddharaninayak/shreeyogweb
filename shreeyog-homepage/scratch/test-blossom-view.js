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
    background: #e5e5f0;
    font-family: -apple-system, sans-serif;
  }
  .preview-box {
    position: relative;
    height: 240px;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 25px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
  }
  .box-journey {
    background: linear-gradient(135deg, #E9E8F8 0%, #DFEAF8 60%, #F5EAE6 100%);
  }
  .box-powder {
    background: linear-gradient(135deg, #8DB9F0 0%, #A4CBF7 100%);
  }
  .floral-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 380px;
    height: auto;
    filter: drop-shadow(0 6px 14px rgba(24, 38, 75, 0.08));
  }
  .content {
    position: absolute;
    right: 40px;
    top: 40px;
    text-align: right;
  }
  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 28px;
    color: #18264B;
    margin: 0 0 6px;
  }
  .sub {
    font-size: 13px;
    letter-spacing: 2px;
    color: #888;
    text-transform: uppercase;
  }
</style>
</head>
<body>
  <h2>Inspection: Blossom Branch Clean with ZERO Blue Box</h2>
  <div class="preview-box box-journey">
    <img class="floral-img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/floral-branch-blossom-seamless.png">
    <div class="content">
      <div class="sub">— OUR JOURNEY SINCE 1992 —</div>
      <h2>Three Decades of Building Trust.</h2>
    </div>
  </div>

  <div class="preview-box box-powder">
    <img class="floral-img" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/floral-branch-blossom-seamless.png">
    <div class="content">
      <div class="sub" style="color:#d0e0fc;">— OUR PROJECTS —</div>
      <h2 style="color:#fff;">Thoughtfully Crafted Landmarks</h2>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('scratch/test-blossom-view.html', testHtml);
const outImg = path.join(brainDir, 'blossom-view-inspect.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=900,650',
  '--screenshot=' + outImg,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-blossom-view.html'
]);
console.log('Saved blossom-view-inspect.png');

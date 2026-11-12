const fs = require('fs');
const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const testHtml = `
<!DOCTYPE html>
<html>
<head>
<style>
body { margin: 0; background: #8DB9F0; display: flex; gap: 20px; padding: 20px; }
img { max-width: 400px; display: block; }
</style>
</head>
<body>
<div><h3>about-hero-clean.jpg</h3><img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-clean.jpg"></div>
<div><h3>about-hero-panoramic-ref.jpg</h3><img src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/images/about-hero-panoramic-ref.jpg"></div>
</body>
</html>
`;

fs.writeFileSync('temp-compare-imgs.html', testHtml);
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=900,600',
  '--screenshot=' + brainDir + '\\compare-hero-imgs.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-compare-imgs.html'
]);
fs.unlinkSync('temp-compare-imgs.html');
console.log('Comparison captured');

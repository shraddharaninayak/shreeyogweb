const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const deskOut2 = brainDir + '\\current-about-desktop-bottom.png';

const scrollScript = '<script>window.addEventListener("load", () => { setTimeout(() => window.scrollTo(0, 1600), 200); });</script>';
const html = fs.readFileSync('about.html', 'utf8').replace('</body>', scrollScript + '</body>');
fs.writeFileSync('temp-about-scroll.html', html);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1280,1600',
  '--screenshot=' + deskOut2,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-scroll.html'
]);
console.log('Desk 2 done, size:', fs.statSync(deskOut2).size);
fs.unlinkSync('temp-about-scroll.html');

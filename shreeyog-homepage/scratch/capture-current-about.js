const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1280,3200',
  '--screenshot=' + brainDir + '\\about-before-refine-desktop.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,3800',
  '--screenshot=' + brainDir + '\\about-before-refine-mobile.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);

console.log('Screenshots captured');

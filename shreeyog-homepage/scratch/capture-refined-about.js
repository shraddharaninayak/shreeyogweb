const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Desktop full page
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1280,3100',
  '--screenshot=' + brainDir + '\\about-refined-desktop.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);

// 2. Mobile full page
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,3600',
  '--screenshot=' + brainDir + '\\about-refined-mobile.png',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);

console.log('Refined screenshots captured successfully');

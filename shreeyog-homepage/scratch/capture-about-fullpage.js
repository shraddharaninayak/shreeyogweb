const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Desktop Full View (large window height to show full flow)
console.log('Capturing full desktop...');
const deskOut = `${brainDir}\\about-page-desktop-full.png`;
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=3000',
  '--window-size=1280,3800',
  `--screenshot=${deskOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Desktop full done:', fs.statSync(deskOut).size);

// 2. Mobile Full View
console.log('Capturing full mobile...');
const mobOut = `${brainDir}\\about-page-mobile-full.png`;
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=3000',
  '--window-size=390,4600',
  `--screenshot=${mobOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Mobile full done:', fs.statSync(mobOut).size);

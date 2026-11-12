const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Desktop viewport screenshot
const desktopPath = path.join(brainDir, 'about-hero-desktop-test.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,820',
  '--screenshot=' + desktopPath,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Desktop shot saved:', fs.statSync(desktopPath).size);

// 2. Mobile viewport screenshot
const mobilePath = path.join(brainDir, 'about-hero-mobile-test.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=390,844',
  '--screenshot=' + mobilePath,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Mobile shot saved:', fs.statSync(mobilePath).size);

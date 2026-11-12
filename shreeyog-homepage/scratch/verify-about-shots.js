const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Desktop full screenshot
const desktopPath = path.join(brainDir, 'about-journey-verified-desktop.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,2200',
  '--screenshot=' + desktopPath,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Saved desktop:', fs.statSync(desktopPath).size);

// 2. Mobile screenshot
const mobilePath = path.join(brainDir, 'about-journey-verified-mobile.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=390,1400',
  '--screenshot=' + mobilePath,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Saved mobile:', fs.statSync(mobilePath).size);

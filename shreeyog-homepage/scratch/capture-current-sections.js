const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const currentShot = path.join(brainDir, 'current-about-sections.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,1800',
  '--screenshot=' + currentShot,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Saved current-about-sections.png');

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const botShot = path.join(brainDir, 'about-bottom-verified.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,1200',
  '--screenshot=' + botShot,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/view-about-bottom.html'
]);
console.log('Saved botShot');

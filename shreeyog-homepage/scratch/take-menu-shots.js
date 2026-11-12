const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Match reference aspect ratio 1024x490
const shot1 = path.join(brainDir, 'preview-menu-1024.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1024,490',
  '--screenshot=' + shot1,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/preview-menu-test.html'
]);
console.log('Saved 1024x490:', fs.statSync(shot1).size);

// 2. Standard Desktop 1280x800
const shot2 = path.join(brainDir, 'preview-menu-1280.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,800',
  '--screenshot=' + shot2,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/preview-menu-test.html'
]);
console.log('Saved 1280x800:', fs.statSync(shot2).size);

// 3. Mobile 390x844
const shot3 = path.join(brainDir, 'preview-menu-mobile.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=390,844',
  '--screenshot=' + shot3,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/preview-menu-test.html'
]);
console.log('Saved 390x844:', fs.statSync(shot3).size);

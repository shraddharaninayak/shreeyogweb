const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const shot = path.join(brainDir, 'about-full-bottom-to-footer.png');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--window-size=1280,3600',
  '--screenshot=' + shot,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Saved about-full-bottom-to-footer.png:', fs.statSync(shot).size);

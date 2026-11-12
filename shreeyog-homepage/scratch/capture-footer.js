const { execFileSync } = require('child_process');
const fs = require('fs');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const deskOut = `${brainDir}\\desktop-footer-preview.png`;
const mobOut = `${brainDir}\\mobile-footer-preview.png`;

console.log('Capturing desktop footer...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1200,600',
  `--screenshot=${deskOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/preview-footer.html'
]);
console.log('Desk done, size:', fs.statSync(deskOut).size);

// Mobile
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=500,900',
  `--screenshot=${mobOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/preview-footer.html'
]);
console.log('Mob done, size:', fs.statSync(mobOut).size);

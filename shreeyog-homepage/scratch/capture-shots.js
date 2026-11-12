const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\0d4461fe-cfcf-496f-b422-ab6cdbad4093';

const targets = [
  { name: 'projects-hero-fixed-1440.png', width: 1440, height: 900 },
  { name: 'projects-hero-fixed-1680.png', width: 1680, height: 950 },
  { name: 'projects-hero-fixed-1024.png', width: 1024, height: 768 },
  { name: 'projects-hero-fixed-mobile.png', width: 390, height: 844 },
];

for (const t of targets) {
  const outPath = path.join(brainDir, t.name);
  console.log(`Capturing ${t.name} (${t.width}x${t.height})...`);
  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    `--window-size=${t.width},${t.height}`,
    `--screenshot=${outPath}`,
    'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/projects.html'
  ]);
  const size = fs.statSync(outPath).size;
  console.log(`Saved ${t.name}: ${size} bytes`);
}
console.log('Done all captures!');

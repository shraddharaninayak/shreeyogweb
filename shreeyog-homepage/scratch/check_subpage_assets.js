const fs = require('fs');
const path = require('path');

const dir = 'd:\\INTERNSHIPS\\SOCIAL MEDIA MANANGMENT[SKILLNEX]\\WEBSITES\\ShreeyogBuilders\\shreeyog-homepage';

const filesToCheck = ['about.html', 'about.css', 'projects.html', 'projects.css'];
const regex = /(?:src=["']|srcset=["']|url\(["']?)([^"'\)\s>]+)/gi;

let totalMissing = 0;

filesToCheck.forEach(filename => {
  const filePath = path.join(dir, filename);
  if (!fs.existsSync(filePath)) {
    console.log('File does not exist:', filename);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  let m;
  const assets = new Set();
  while ((m = regex.exec(content)) !== null) {
    let url = m[1].trim();
    if (url.includes(' ')) {
      url.split(',').forEach(part => {
        const item = part.trim().split(' ')[0];
        if (item) assets.add(item);
      });
    } else {
      assets.add(url);
    }
  }

  console.log(`\n--- Checking ${filename} (${assets.size} assets referenced) ---`);
  for (const asset of assets) {
    if (asset.startsWith('http') || asset.startsWith('data:') || asset.startsWith('#')) continue;
    const clean = asset.split('?')[0].split('#')[0];
    const full = path.join(dir, clean);
    if (!fs.existsSync(full)) {
      console.log(`[MISSING in ${filename}]:`, clean);
      totalMissing++;
    }
  }
});

console.log('\nTotal missing assets across subpages:', totalMissing);

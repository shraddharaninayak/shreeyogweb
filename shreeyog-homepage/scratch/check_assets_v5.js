const fs = require('fs');
const path = require('path');

const dir = 'd:\\INTERNSHIPS\\SOCIAL MEDIA MANANGMENT[SKILLNEX]\\WEBSITES\\ShreeyogBuilders\\shreeyog-homepage';
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'style.css'), 'utf8');

const regex = /(?:src=["']|srcset=["']|url\(["']?)([^"'\)\s>]+)/gi;
let match;
const files = new Set();

function extract(content) {
  let m;
  while ((m = regex.exec(content)) !== null) {
    let url = m[1].trim();
    if (url.includes(' ')) {
      // Could be srcset
      url.split(',').forEach(part => {
        const item = part.trim().split(' ')[0];
        if (item) files.add(item);
      });
    } else {
      files.add(url);
    }
  }
}

extract(html);
extract(css);

console.log('Total extracted references:', files.size);
let missingCount = 0;
for (const file of files) {
  if (file.startsWith('http') || file.startsWith('data:') || file.startsWith('#')) continue;
  const clean = file.split('?')[0].split('#')[0];
  const fullPath = path.join(dir, clean);
  if (!fs.existsSync(fullPath)) {
    console.log('MISSING:', clean);
    missingCount++;
  } else {
    // console.log('EXISTS:', clean);
  }
}
console.log('Check finished. Missing assets count:', missingCount);

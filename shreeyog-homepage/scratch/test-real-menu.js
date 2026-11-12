const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const pages = [
  { name: 'index-menu-desktop', url: 'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/index.html', size: '1024,490' },
  { name: 'index-menu-1280', url: 'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/index.html', size: '1280,800' },
  { name: 'index-menu-mobile', url: 'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/index.html', size: '390,844' },
  { name: 'about-menu-desktop', url: 'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html', size: '1280,800' }
];

for (const p of pages) {
  const wrapperHtml = `<!DOCTYPE html><html><body style="margin:0;padding:0;overflow:hidden;">
  <iframe id="frame" src="${p.url}" style="width:100vw;height:100vh;border:none;"></iframe>
  <script>
    const iframe = document.getElementById('frame');
    iframe.onload = () => {
      const doc = iframe.contentDocument;
      const overlay = doc.getElementById('menuOverlay');
      if (overlay) {
        overlay.style.transition = 'none';
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
      }
    };
  </script>
  </body></html>`;

  const wrapperPath = path.join(__dirname, 'temp-wrapper.html');
  fs.writeFileSync(wrapperPath, wrapperHtml);

  const outPath = path.join(brainDir, `${p.name}.png`);
  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--virtual-time-budget=1000',
    '--window-size=' + p.size,
    '--screenshot=' + outPath,
    'file:///' + wrapperPath.replace(/\\/g, '/')
  ]);
  console.log(`Saved ${p.name}:`, fs.statSync(outPath).size);
}
if (fs.existsSync(path.join(__dirname, 'temp-wrapper.html'))) {
  fs.unlinkSync(path.join(__dirname, 'temp-wrapper.html'));
}

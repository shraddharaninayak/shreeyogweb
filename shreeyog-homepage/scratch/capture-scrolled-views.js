const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\0d4461fe-cfcf-496f-b422-ab6cdbad4093';

// Create a small helper HTML that loads projects.html in an iframe scrolled to specific positions
function makeScrollWrapper(targetScrollY, filename, width, height) {
  const wrapperHtml = `<!DOCTYPE html>
<html>
<body style="margin:0;overflow:hidden;">
  <iframe id="f" src="projects.html" style="width:100vw;height:100vh;border:none;"></iframe>
  <script>
    const f = document.getElementById('f');
    f.onload = () => {
      setTimeout(() => {
        f.contentWindow.scrollTo(0, ${targetScrollY});
      }, 200);
    };
  </script>
</body>
</html>`;
  const wrapPath = path.join(__dirname, 'wrap-' + filename + '.html');
  fs.writeFileSync(wrapPath, wrapperHtml, 'utf8');

  execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    `--window-size=${width},${height}`,
    '--screenshot=' + path.join(brainDir, filename + '.png'),
    'file:///' + wrapPath.replace(/\\/g, '/')
  ]);
  console.log('Saved:', filename);
}

// 1. Mobile card view (showing first 2 cards on mobile)
makeScrollWrapper(580, 'mobile-cards-view', 390, 844);

// 2. Desktop lower cards view (showing second row of cards + waves)
makeScrollWrapper(900, 'desktop-lower-cards-view', 1280, 1000);

// 3. Desktop footer view
makeScrollWrapper(1600, 'desktop-footer-view', 1280, 1000);

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body style="margin:0;">
<iframe id="f" src="file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/index.html" style="width:390px;height:844px;border:none;"></iframe>
<script>
window.onload = () => {
  const doc = document.getElementById('f').contentDocument;
  const overlay = doc.getElementById('menuOverlay');
  overlay.classList.add('open');
  const btn = doc.getElementById('menuClose');
  const r = btn.getBoundingClientRect();
  const cs = doc.defaultView.getComputedStyle(btn);
  console.log('BTN RECT:', JSON.stringify(r), 'display:', cs.display, 'opacity:', cs.opacity, 'visibility:', cs.visibility);
  const logo = doc.querySelector('.menu-overlay__logo');
  const lr = logo.getBoundingClientRect();
  console.log('LOGO RECT:', JSON.stringify(lr));
};
</script>
</body></html>`;

fs.writeFileSync(path.join(__dirname, 'check-mb.html'), html);
const out = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=1000',
  '--window-size=390,844',
  'file:///' + path.join(__dirname, 'check-mb.html').replace(/\\/g, '/')
]);
console.log('Done');

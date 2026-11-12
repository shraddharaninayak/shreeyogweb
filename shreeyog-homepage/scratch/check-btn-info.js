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
  overlay.style.transition = 'none';
  overlay.classList.add('open');
  const btn = doc.getElementById('menuClose');
  const r = btn.getBoundingClientRect();
  const info = {
    btn: {
      left: r.left, top: r.top, width: r.width, height: r.height,
      display: doc.defaultView.getComputedStyle(btn).display,
      zIndex: doc.defaultView.getComputedStyle(btn).zIndex,
      position: doc.defaultView.getComputedStyle(btn).position
    },
    svg: {
      html: btn.innerHTML
    }
  };
  const div = document.createElement('div');
  div.id = 'debug-out';
  div.innerText = JSON.stringify(info);
  document.body.appendChild(div);
};
</script>
</body></html>`;

fs.writeFileSync(path.join(__dirname, 'test-btn-info.html'), html);
const outPng = path.join(__dirname, 'test-btn-snap.png');

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=1000',
  '--window-size=600,1000',
  '--screenshot=' + outPng,
  'file:///' + path.join(__dirname, 'test-btn-info.html').replace(/\\/g, '/')
]);

console.log('Saved');

const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const html = `<!DOCTYPE html><html><body><canvas id='c'></canvas><img id='ref' src='file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/preview-menu-mobile.png'><script>
window.onload = () => {
  const c = document.getElementById('c'); const img = document.getElementById('ref');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(330, 5, 55, 55).data;
  let hasDark = false;
  for(let i=0; i<d.length; i+=4) {
    if ((d[i]+d[i+1]+d[i+2])/3 < 150) hasDark = true;
  }
  const out = document.createElement('div'); out.id = 'data-out';
  out.textContent = 'Close button present: ' + hasDark;
  document.body.appendChild(out);
};
</script></body></html>`;
require('fs').writeFileSync('scratch/test-close-presence.html', html);
const res = execFileSync(edge, ['--headless=new','--disable-gpu','--allow-file-access-from-files','--virtual-time-budget=2000','--dump-dom','file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-close-presence.html'], { encoding: 'utf8' });
console.log(res.match(/<div id="data-out">([\s\S]*?)<\/div>/)[1]);

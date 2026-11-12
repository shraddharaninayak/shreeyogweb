const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const html = `<!DOCTYPE html><html><body><canvas id="c"></canvas><img id="ref" src="file:///C:/Users/supri/.gemini/antigravity/brain/d086a0c9-485a-408d-a18d-d08eed065447/.user_uploaded/media_1794416563655_f4a5ea75.jpg"><script>
window.onload = () => {
  const c = document.getElementById('c'); const img = document.getElementById('ref');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  function getHex(x, y) {
    const i = (y * c.width + x) * 4;
    return '#' + d[i].toString(16).padStart(2,'0') + d[i+1].toString(16).padStart(2,'0') + d[i+2].toString(16).padStart(2,'0');
  }
  const out = document.createElement('div'); out.id = 'data-out';
  out.textContent = 'BtnBg: ' + getHex(430, 405) + ' CloseColor: ' + getHex(980, 48) + ' TextColor: ' + getHex(490, 172);
  document.body.appendChild(out);
};
</script></body></html>`;
fs.writeFileSync('scratch/test-btn.html', html);
const res = execFileSync(edge, ['--headless=new','--disable-gpu','--allow-file-access-from-files','--virtual-time-budget=2000','--dump-dom','file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-btn.html'], { encoding: 'utf8' });
console.log(res.match(/<div id="data-out">([\s\S]*?)<\/div>/)[1]);

const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const html = `<!DOCTYPE html><html><body><iframe id='f' src='file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/preview-menu-test.html' style='width:390px;height:844px;'></iframe><script>
window.onload = () => {
  const doc = document.getElementById('f').contentDocument;
  const btn = doc.getElementById('menuClose');
  const rect = btn.getBoundingClientRect();
  const out = document.createElement('div'); out.id = 'data-out';
  out.textContent = JSON.stringify(rect);
  document.body.appendChild(out);
};
</script></body></html>`;
require('fs').writeFileSync('scratch/test-rect.html', html);
const res = execFileSync(edge, ['--headless=new','--disable-gpu','--allow-file-access-from-files','--virtual-time-budget=2000','--dump-dom','file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/scratch/test-rect.html'], { encoding: 'utf8' });
console.log(res.match(/<div id="data-out">([\s\S]*?)<\/div>/)[1]);

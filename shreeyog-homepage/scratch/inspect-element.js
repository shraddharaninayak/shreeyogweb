const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const testScript = `<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    [100, 150, 200, 220, 250].forEach(y => {
      const el = document.elementFromPoint(1150, y);
      console.log('At 1150,' + y + ':', el ? el.tagName + ' .' + el.className : 'null');
    });
  }, 500);
});
</script>`;

const html = fs.readFileSync('about.html', 'utf8').replace('</body>', testScript + '</body>');
fs.writeFileSync('temp-inspect.html', html);

try {
  const out = execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--virtual-time-budget=2000',
    '--window-size=1280,1000',
    'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-inspect.html'
  ], { encoding: 'utf8' });
  console.log('Out:', out);
} catch (e) {
  console.log('Err/out:', e.stdout, e.stderr);
}
fs.unlinkSync('temp-inspect.html');

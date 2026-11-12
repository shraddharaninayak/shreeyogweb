const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

['about.html', 'gallery.html'].forEach(page => {
  const code = `
  <script>
  window.addEventListener('load', () => {
    const el = document.createElement('div');
    el.id = 'debug-info';
    el.textContent = JSON.stringify({
      bodyScrollHeight: document.body.scrollHeight,
      docScrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
      navFound: !!document.querySelector('#mainNav'),
      navClasses: (document.querySelector('#mainNav') || {}).className
    });
    document.body.appendChild(el);
  });
  </script>`;
  const temp = 'temp-debug-' + page;
  fs.writeFileSync(temp, fs.readFileSync(page, 'utf8').replace('</body>', code + '</body>'));
  const out = execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--virtual-time-budget=2000',
    '--dump-dom',
    'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
  ], { encoding: 'utf8' });
  fs.unlinkSync(temp);
  const match = out.match(/<div id="debug-info">([\s\S]*?)<\/div>/);
  console.log(page, match ? match[1] : 'NOT FOUND');
});

const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const code = `
<script>
window.addEventListener('load', () => {
  const events = [];
  const nav = document.getElementById('mainNav');

  // Override handleNavScroll or log each scroll
  window.addEventListener('scroll', () => {
    events.push({
      y: window.pageYOffset,
      hidden: nav.classList.contains('nav--hidden'),
      classes: nav.className
    });
  });

  setTimeout(() => {
    window.scrollTo({ top: 500, behavior: 'instant' });
    setTimeout(() => {
      window.scrollTo({ top: 250, behavior: 'instant' });
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => {
          const el = document.createElement('div');
          el.id = 'trace';
          el.textContent = JSON.stringify(events, null, 2);
          document.body.appendChild(el);
        }, 200);
      }, 200);
    }, 200);
  }, 100);
});
</script>
`;

const temp = 'temp-trace-about.html';
fs.writeFileSync(temp, fs.readFileSync('about.html', 'utf8').replace('</body>', code + '</body>'));
const out = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=3000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });
fs.unlinkSync(temp);
const match = out.match(/<div id="trace">([\s\S]*?)<\/div>/);
console.log(match ? match[1] : 'NO TRACE');

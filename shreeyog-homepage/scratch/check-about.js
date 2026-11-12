const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const script = `
<script>
window.addEventListener('load', () => {
  const nav = document.getElementById('mainNav');
  const log = [];
  
  function check(label) {
    log.push({
      label,
      y: window.pageYOffset,
      classes: nav.className
    });
  }

  check('initial');

  window.scrollTo(0, 500);
  // Give it 300ms
  setTimeout(() => {
    check('after_scroll_down_500');

    window.scrollTo(0, 250);
    setTimeout(() => {
      check('after_scroll_up_250');

      window.scrollTo(0, 0);
      setTimeout(() => {
        check('after_scroll_top_0');

        const out = document.createElement('div');
        out.id = 'debug-out';
        out.textContent = JSON.stringify(log, null, 2);
        document.body.appendChild(out);
      }, 300);
    }, 300);
  }, 300);
});
</script>
`;

const temp = 'temp-check-about.html';
fs.writeFileSync(temp, fs.readFileSync('about.html', 'utf8').replace('</body>', script + '</body>'));

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--virtual-time-budget=5000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });

fs.unlinkSync(temp);

const m = res.match(/<div id="debug-out">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

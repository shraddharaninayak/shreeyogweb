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
      pageYOffset: window.pageYOffset,
      docScrollTop: document.documentElement.scrollTop,
      bodyScrollTop: document.body.scrollTop,
      classes: nav ? nav.className : null
    });
  }

  check('initial');

  document.documentElement.scrollTop = 500;
  check('after_setting_doc_500');

  document.body.scrollTop = 500;
  check('after_setting_body_500');

  window.scrollTo(0, 500);
  check('after_window_scrollTo_500');

  const out = document.createElement('div');
  out.id = 'scroll-test-out';
  out.textContent = JSON.stringify(log, null, 2);
  document.body.appendChild(out);
});
</script>
`;

const temp = 'temp-scroll-index.html';
fs.writeFileSync(temp, fs.readFileSync('index.html', 'utf8').replace('</body>', script + '</body>'));

const res = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/' + temp
], { encoding: 'utf8' });

fs.unlinkSync(temp);

const m = res.match(/<div id="scroll-test-out">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'NOT FOUND');

const { execFileSync } = require('child_process');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const fs = require('fs');
fs.writeFileSync('temp-vp.html', '<script>document.write(window.innerWidth + "x" + window.innerHeight);</script>');
const out = execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,844',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-vp.html'
], { encoding: 'utf8' });
fs.unlinkSync('temp-vp.html');
console.log('Result:', out.match(/<body>([\s\S]*?)<\/body>/)[1]);

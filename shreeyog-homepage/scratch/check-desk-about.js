const { execFileSync } = require('child_process');
const fs = require('fs');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const deskOut = `${brainDir}\\desktop-about-verified.png`;

const desktopOnlyHead = `<style>
  @media screen {
    body > * {
      display: none !important;
    }
    body > #about {
      display: block !important;
    }
    .reveal {
      opacity: 1 !important;
      transform: none !important;
    }
  }
</style>`;

let html = fs.readFileSync('index.html', 'utf8').replace('</head>', desktopOnlyHead + '</head>');
fs.writeFileSync('temp-about-desk.html', html);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1440,700',
  `--screenshot=${deskOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-desk.html'
]);
console.log('Desk done, size:', fs.statSync(deskOut).size);

const { execFileSync } = require('child_process');
const fs = require('fs');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const deskOut = `${brainDir}\\desktop-index-footer.png`;
const mobOut = `${brainDir}\\mobile-index-footer.png`;

// 1. Desktop
const desktopScript = `<script>
window.addEventListener("load", () => {
  setTimeout(() => {
    const f = document.getElementById("contact");
    if (f) {
      f.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, 300);
});
</script>`;

let htmlDesktop = fs.readFileSync('index.html', 'utf8').replace('</body>', desktopScript + '</body>');
fs.writeFileSync('temp-footer-desktop.html', htmlDesktop);

console.log('Capturing desktop footer in index.html...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1200,600',
  `--screenshot=${deskOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-footer-desktop.html'
]);
console.log('Desktop done, size:', fs.statSync(deskOut).size);

// 2. Mobile
const mobileWrapperHead = `<style>
  @media screen {
    html, body {
      background: #FFFFFF !important;
      margin: 0 !important;
      padding: 0 !important;
      display: flex !important;
      justify-content: center !important;
    }
    body > * {
      display: none !important;
    }
    body > #contact {
      display: block !important;
      width: 390px !important;
      box-sizing: border-box !important;
    }
  }
</style>`;

let htmlMobile = fs.readFileSync('index.html', 'utf8').replace('</head>', mobileWrapperHead + '</head>');
fs.writeFileSync('temp-footer-mobile.html', htmlMobile);

console.log('Capturing mobile footer in index.html...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=500,900',
  `--screenshot=${mobOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-footer-mobile.html'
]);
console.log('Mobile done, size:', fs.statSync(mobOut).size);

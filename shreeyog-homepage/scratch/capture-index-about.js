const { execFileSync } = require('child_process');
const fs = require('fs');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const mobOut = `${brainDir}\\mobile-about-redesign.png`;
const deskOut = `${brainDir}\\desktop-about-check.png`;

// 1. Mobile Preview of index.html
const mobileWrapperHead = `<style>
  @media screen {
    html, body {
      background: #8DB9F0 !important;
      margin: 0 !important;
      padding: 0 !important;
      display: flex !important;
      justify-content: center !important;
    }
    body > * {
      display: none !important;
    }
    body > #about {
      display: block !important;
      width: 390px !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
    }
    .reveal {
      opacity: 1 !important;
      transform: none !important;
    }
  }
</style>`;

let htmlMobile = fs.readFileSync('index.html', 'utf8').replace('</head>', mobileWrapperHead + '</head>');
fs.writeFileSync('temp-about-mobile.html', htmlMobile);

console.log('Capturing mobile view of index.html...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=500,1050',
  `--screenshot=${mobOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-mobile.html'
]);
console.log('Mobile done, size:', fs.statSync(mobOut).size);

// 2. Desktop Preview of index.html (verifying desktop is completely preserved)
const desktopScript = `<script>
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelectorAll("#about .reveal").forEach(el => el.classList.add("visible"));
    const a = document.getElementById("about");
    if (a) {
      a.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, 200);
});
</script>`;

let htmlDesktop = fs.readFileSync('index.html', 'utf8').replace('</body>', desktopScript + '</body>');
fs.writeFileSync('temp-about-desktop.html', htmlDesktop);

console.log('Capturing desktop view of index.html...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1440,780',
  `--screenshot=${deskOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-desktop.html'
]);
console.log('Desktop done, size:', fs.statSync(deskOut).size);

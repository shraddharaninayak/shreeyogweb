const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

// 1. Desktop Top
const deskTopOut = `${brainDir}\\about-desktop-top.png`;
console.log('Capturing desktop top...');
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1280,1000',
  `--screenshot=${deskTopOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Desktop top done:', fs.statSync(deskTopOut).size);

// 2. Desktop Middle (Story & Journey)
const deskMidOut = `${brainDir}\\about-desktop-mid.png`;
const scrollMid = '<script>window.addEventListener("load", () => { setTimeout(() => { const s = document.getElementById("story"); if (s) s.scrollIntoView({ behavior: "instant", block: "start" }); }, 300); });</script>';
let htmlMid = fs.readFileSync('about.html', 'utf8').replace('</body>', scrollMid + '</body>');
fs.writeFileSync('temp-about-mid.html', htmlMid);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1280,1050',
  `--screenshot=${deskMidOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-mid.html'
]);
console.log('Desktop mid done:', fs.statSync(deskMidOut).size);
fs.unlinkSync('temp-about-mid.html');

// 3. Desktop Bottom (Portfolio & Final CTA)
const deskBotOut = `${brainDir}\\about-desktop-bottom.png`;
const scrollBot = '<script>window.addEventListener("load", () => { setTimeout(() => { const p = document.getElementById("portfolio"); if (p) p.scrollIntoView({ behavior: "instant", block: "start" }); }, 300); });</script>';
let htmlBot = fs.readFileSync('about.html', 'utf8').replace('</body>', scrollBot + '</body>');
fs.writeFileSync('temp-about-bot.html', htmlBot);

execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=1280,1100',
  `--screenshot=${deskBotOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-about-bot.html'
]);
console.log('Desktop bot done:', fs.statSync(deskBotOut).size);
fs.unlinkSync('temp-about-bot.html');

// 4. Mobile Top & Middle
const mobTopOut = `${brainDir}\\about-mobile-top.png`;
execFileSync(edge, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2500',
  '--window-size=400,1000',
  `--screenshot=${mobTopOut}`,
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/about.html'
]);
console.log('Mobile top done:', fs.statSync(mobTopOut).size);

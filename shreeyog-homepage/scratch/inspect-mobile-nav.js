const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const orig = fs.readFileSync('projects.html', 'utf8');
const injected = orig.replace(
  '</body>',
  `<script>
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      const nav = document.querySelector('.nav');
      const left = document.querySelector('.nav__left');
      const center = document.querySelector('.nav__center');
      const right = document.querySelector('.nav__right');
      const contact = document.querySelector('.nav__contact');
      const search = document.querySelector('.nav__search');
      const logo = document.querySelector('.nav__logo-img');
      const contactSpan = contact ? contact.querySelector('span') : null;

      const info = {
        windowW: window.innerWidth,
        nav: nav ? nav.getBoundingClientRect() : null,
        left: left ? left.getBoundingClientRect() : null,
        center: center ? center.getBoundingClientRect() : null,
        right: right ? right.getBoundingClientRect() : null,
        contact: contact ? contact.getBoundingClientRect() : null,
        search: search ? search.getBoundingClientRect() : null,
        logo: logo ? logo.getBoundingClientRect() : null,
        contactSpanDisplay: contactSpan ? window.getComputedStyle(contactSpan).display : 'none',
        navDisplay: nav ? window.getComputedStyle(nav).display : null,
        navGridTemplate: nav ? window.getComputedStyle(nav).gridTemplateColumns : null
      };

      const div = document.createElement('div');
      div.id = 'info';
      div.textContent = JSON.stringify(info);
      document.body.appendChild(div);
    }, 500);
  });
  </script></body>`
);

fs.writeFileSync('temp-inspect-nav.html', injected, 'utf8');

const out = execFileSync(edge, [
  '--headless=new',
  '--window-size=390,844',
  '--virtual-time-budget=3000',
  '--dump-dom',
  'file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/temp-inspect-nav.html'
], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

fs.unlinkSync('temp-inspect-nav.html');
const m = out.match(/<div id="info">([\s\S]*?)<\/div>/);
console.log(m ? m[1] : 'No match');

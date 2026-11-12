const { execFileSync } = require('child_process');
const fs = require('fs');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';

const testPages = ['index.html', 'about.html', 'projects.html', 'gallery.html'];

testPages.forEach(page => {
  const pageName = page.replace('.html', '');
  
  // Script that simulates scroll down, then scroll up, logging nav classes and rect
  const simScript = `<script>
  window.addEventListener('load', () => {
    const nav = document.getElementById('mainNav') || document.querySelector('.nav');
    const log = [];
    
    // Step 0: at top
    log.push({ step: 'top', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), scrolled: nav.classList.contains('scrolled'), transform: getComputedStyle(nav).transform });

    // Step 1: scroll down to 500px
    window.scrollTo({ top: 500, behavior: 'instant' });
    setTimeout(() => {
      log.push({ step: 'scrolled_down_500', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), scrolled: nav.classList.contains('scrolled'), transform: getComputedStyle(nav).transform });

      // Step 2: scroll up to 250px
      window.scrollTo({ top: 250, behavior: 'instant' });
      setTimeout(() => {
        log.push({ step: 'scrolled_up_250', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), scrolled: nav.classList.contains('scrolled'), transform: getComputedStyle(nav).transform });

        // Step 3: scroll back to top (0px)
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => {
          log.push({ step: 'back_to_top_0', y: window.pageYOffset, hidden: nav.classList.contains('nav--hidden'), scrolled: nav.classList.contains('scrolled'), transform: getComputedStyle(nav).transform });

          const outDiv = document.createElement('div');
          outDiv.id = 'nav-test-results';
          outDiv.textContent = JSON.stringify(log, null, 2);
          document.body.appendChild(outDiv);
        }, 150);
      }, 150);
    }, 150);
  });
  </script>`;

  const tempFile = `temp-test-${page}`;
  const html = fs.readFileSync(page, 'utf8').replace('</body>', simScript + '</body>');
  fs.writeFileSync(tempFile, html);

  const dumpOut = execFileSync(edge, [
    '--headless=new',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--virtual-time-budget=3000',
    '--window-size=1280,1000',
    '--dump-dom',
    `file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${tempFile}`
  ], { encoding: 'utf8' });

  const match = dumpOut.match(/<div id="nav-test-results">([\s\S]*?)<\/div>/);
  console.log(`\n=== RESULTS FOR ${page} ===`);
  if (match) {
    console.log(match[1]);
  } else {
    console.log('No results found for', page);
  }

  fs.unlinkSync(tempFile);
});

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const outDir = 'C:\\Users\\nshra\\.gemini\\antigravity\\brain\\26e4adbb-e536-499b-92c9-24062dd7f4e4';

async function capturePage(urlPath, w, h, isMobile, prefix, sections) {
  const port = 9260 + Math.floor(Math.random() * 30);
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    '--user-data-dir=C:\\temp\\chrome-subpage-' + Date.now(),
    `http://localhost:8080/${urlPath}`
  ]);

  await new Promise(r => setTimeout(r, 2200));

  try {
    const list = await new Promise((res, rej) => {
      http.get(`http://127.0.0.1:${port}/json`, r => {
        let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
    });
    const target = list.find(t => t.url.includes('localhost:8080'));
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((res) => {
        const id = msgId++;
        const handler = (event) => {
          const resp = JSON.parse(event.data);
          if (resp.id === id) {
            ws.removeEventListener('message', handler);
            res(resp.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await new Promise(r => ws.addEventListener('open', r));

    ws.addEventListener('message', (event) => {
      const data = JSON.parse(event.data);
      if (data.method === 'Runtime.exceptionThrown') {
        console.error(`[${urlPath}] PAGE EXCEPTION:`, JSON.stringify(data.params.exceptionDetails));
      }
      if (data.method === 'Console.messageAdded' && data.params.message.level === 'error') {
        console.error(`[${urlPath}] CONSOLE ERROR:`, data.params.message.text);
      }
    });

    await send('Runtime.enable');
    await send('Console.enable');

    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: 2,
      mobile: isMobile
    });

    await new Promise(r => setTimeout(r, 1000));

    for (const sec of sections) {
      const pos = await send('Runtime.evaluate', {
        expression: `(function() {
          const el = document.querySelector('${sec.sel}');
          if (!el) return 0;
          return el.getBoundingClientRect().top + window.pageYOffset;
        })()`,
        returnByValue: true
      });
      const topY = pos.result.value || 0;
      await send('Runtime.evaluate', { expression: `window.scrollTo({ top: ${topY}, behavior: 'instant' })` });
      await new Promise(r => setTimeout(r, 600));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(outDir, `${prefix}_${sec.name}.png`), Buffer.from(shot.data, 'base64'));
      console.log(`${prefix}_${sec.name}.png saved at offset`, topY);
    }
  } finally {
    chromeProc.kill();
  }
}

(async () => {
  console.log('--- Capturing About Page ---');
  const aboutSections = [
    { sel: '#hero', name: '01_hero' },
    { sel: '#story', name: '02_story' },
    { sel: '#values', name: '03_values' },
    { sel: '#journey', name: '04_journey' },
    { sel: '.footer', name: '05_footer' }
  ];
  await capturePage('about.html', 1440, 900, false, 'orig_about_desktop', aboutSections);
  await capturePage('about.html', 390, 844, true, 'orig_about_mobile', aboutSections);

  console.log('\n--- Capturing Projects Page ---');
  const projSections = [
    { sel: '#hero', name: '01_hero' },
    { sel: '#projects-grid', name: '02_grid' },
    { sel: '.footer', name: '03_footer' }
  ];
  await capturePage('projects.html', 1440, 900, false, 'orig_projects_desktop', projSections);
  await capturePage('projects.html', 390, 844, true, 'orig_projects_mobile', projSections);

  console.log('\nAll subpage captures completed successfully!');
})();

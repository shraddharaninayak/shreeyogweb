const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const outDir = 'C:\\Users\\nshra\\.gemini\\antigravity\\brain\\26e4adbb-e536-499b-92c9-24062dd7f4e4';

async function capture(w, h, isMobile, prefix) {
  const port = 9240 + Math.floor(Math.random() * 40);
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    '--user-data-dir=C:\\temp\\chrome-restore-' + Date.now(),
    'http://localhost:8080/index.html'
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
        console.error('PAGE EXCEPTION:', JSON.stringify(data.params.exceptionDetails));
      }
      if (data.method === 'Console.messageAdded' && data.params.message.level === 'error') {
        console.error('CONSOLE ERROR:', data.params.message.text);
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

    // Wait for initial scripts & fonts to settle
    await new Promise(r => setTimeout(r, 1000));

    const sections = [
      { sel: '#home', name: `${prefix}_01_hero.png` },
      { sel: '#about', name: `${prefix}_02_about.png` },
      { sel: '.statement', name: `${prefix}_03_statement.png` },
      { sel: '#services', name: `${prefix}_04_services.png` },
      { sel: '.testimonials', name: `${prefix}_05_testimonials.png` },
      { sel: '#awards', name: `${prefix}_06_awards.png` },
      { sel: '#contact', name: `${prefix}_07_contact.png` }
    ];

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
      fs.writeFileSync(path.join(outDir, sec.name), Buffer.from(shot.data, 'base64'));
      console.log(sec.name, 'saved at offset', topY);
    }
  } finally {
    chromeProc.kill();
  }
}

(async () => {
  console.log('Capturing Desktop...');
  await capture(1440, 900, false, 'orig_desktop');
  console.log('Capturing Mobile...');
  await capture(390, 844, true, 'orig_mobile');
  console.log('All captures done!');
})();

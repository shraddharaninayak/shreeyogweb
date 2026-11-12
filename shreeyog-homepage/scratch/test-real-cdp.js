const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const brainDir = 'C:\\Users\\supri\\.gemini\\antigravity\\brain\\d086a0c9-485a-408d-a18d-d08eed065447';
const port = 9222;

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getWsUrl() {
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      if (targets && targets.length > 0 && targets[0].webSocketDebuggerUrl) {
        return targets[0].webSocketDebuggerUrl;
      }
    } catch (e) {
      await sleep(250);
    }
  }
  throw new Error('Failed to connect to Edge DevTools');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.callbacks = new Map();
    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
  }

  async send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expr) {
    const res = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return res.result ? res.result.value : undefined;
  }
}

async function run() {
  const edge = spawn(edgePath, [
    `--remote-debugging-port=${port}`,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1280,900',
    'about:blank'
  ]);

  try {
    const wsUrl = await getWsUrl();
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    const pages = ['index.html', 'about.html', 'projects.html', 'gallery.html'];
    const summary = {};

    for (const page of pages) {
      console.log(`\n================ Testing ${page} ================`);
      const fileUrl = `file:///d:/Shreeyog/shreeyogweb/shreeyog-homepage/${page}`;
      await cdp.send('Page.navigate', { url: fileUrl });
      await sleep(1000); // let page load & scripts initialize

      // Step 1: Check initial top state
      const topState = await cdp.eval(`(() => {
        const nav = document.getElementById('mainNav') || document.querySelector('.nav');
        return {
          y: window.pageYOffset,
          hidden: nav.classList.contains('nav--hidden'),
          scrolled: nav.classList.contains('scrolled'),
          transform: getComputedStyle(nav).transform
        };
      })()`);
      console.log('Top state:', topState);

      // Step 2: Wheel scroll down by 400px (4 increments of 100)
      for (let i = 0; i < 4; i++) {
        await cdp.send('Input.dispatchMouseEvent', {
          type: 'mouseWheel',
          x: 600,
          y: 400,
          deltaX: 0,
          deltaY: 100
        });
        await sleep(60);
      }
      // Wait for CSS transition (380ms)
      await sleep(450);

      const scrolledDownState = await cdp.eval(`(() => {
        const nav = document.getElementById('mainNav') || document.querySelector('.nav');
        return {
          y: window.pageYOffset,
          hidden: nav.classList.contains('nav--hidden'),
          scrolled: nav.classList.contains('scrolled'),
          transform: getComputedStyle(nav).transform
        };
      })()`);
      console.log('Scrolled down state:', scrolledDownState);

      // Capture screenshot while hidden
      const hiddenShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const hiddenShotPath = path.join(brainDir, `navbar-hidden-${page.replace('.html', '')}.png`);
      fs.writeFileSync(hiddenShotPath, Buffer.from(hiddenShot.data, 'base64'));

      // Step 3: Wheel scroll up by 200px (2 increments of -100)
      for (let i = 0; i < 2; i++) {
        await cdp.send('Input.dispatchMouseEvent', {
          type: 'mouseWheel',
          x: 600,
          y: 400,
          deltaX: 0,
          deltaY: -100
        });
        await sleep(60);
      }
      // Wait for CSS transition
      await sleep(450);

      const scrolledUpState = await cdp.eval(`(() => {
        const nav = document.getElementById('mainNav') || document.querySelector('.nav');
        return {
          y: window.pageYOffset,
          hidden: nav.classList.contains('nav--hidden'),
          scrolled: nav.classList.contains('scrolled'),
          transform: getComputedStyle(nav).transform
        };
      })()`);
      console.log('Scrolled up state:', scrolledUpState);

      // Capture screenshot while visible after scrolling up
      const visibleShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const visibleShotPath = path.join(brainDir, `navbar-shown-${page.replace('.html', '')}.png`);
      fs.writeFileSync(visibleShotPath, Buffer.from(visibleShot.data, 'base64'));

      // Step 4: Scroll back to top
      await cdp.eval(`window.scrollTo({ top: 0, behavior: 'instant' })`);
      await sleep(450);

      const backToTopState = await cdp.eval(`(() => {
        const nav = document.getElementById('mainNav') || document.querySelector('.nav');
        return {
          y: window.pageYOffset,
          hidden: nav.classList.contains('nav--hidden'),
          scrolled: nav.classList.contains('scrolled'),
          transform: getComputedStyle(nav).transform
        };
      })()`);
      console.log('Back to top state:', backToTopState);

      summary[page] = {
        top: topState,
        scrolledDown: scrolledDownState,
        scrolledUp: scrolledUpState,
        backToTop: backToTopState
      };
    }

    console.log('\n================ COMPLETE SUMMARY ================');
    console.log(JSON.stringify(summary, null, 2));

  } finally {
    edge.kill();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

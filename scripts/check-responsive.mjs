// Optional local QA helper. It is not part of the production build.
import fs from 'node:fs';
import path from 'node:path';

const port = process.argv[2] || '9223';
const baseUrl = process.argv[3] || 'http://127.0.0.1:3457';
const outputDirectory = process.argv[4];
const phase = process.argv[5] || 'qa';
const targets = await fetch(`http://127.0.0.1:${port}/json`).then((response) => response.json());
const target = targets.find((item) => item.type === 'page');
if (!target) throw new Error('No Chrome page target found.');

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

let nextId = 0;
const pending = new Map();
socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});

const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++nextId;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});

await send('Page.enable');
await send('Runtime.enable');

const results = [];
for (const width of [320, 390, 428, 1250]) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height: 844,
    screenWidth: width,
    screenHeight: 844,
    deviceScaleFactor: 1,
    mobile: width <= 428,
  });

  for (const pathname of ['/audio/', '/en/audio/', '/', '/en/']) {
    await send('Page.navigate', { url: `${baseUrl}${pathname}` });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const evaluation = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const rect = (selector) => {
          const node = document.querySelector(selector);
          if (!node) return null;
          const box = node.getBoundingClientRect();
          return { left: box.left, right: box.right, width: box.width };
        };
        return {
          path: location.pathname,
          lang: document.documentElement.lang,
          dir: document.documentElement.dir,
          viewportWidth: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          hasHorizontalScroll: document.documentElement.scrollWidth > innerWidth,
          h1: rect('h1'),
          logo: rect('.nav__logo'),
          actions: rect('.service-hero__actions, .hero__actions'),
          sticky: rect('.service-sticky'),
        };
      })()`,
    });
    results.push({ width, ...evaluation.result.value });

    if (outputDirectory) {
      fs.mkdirSync(outputDirectory, { recursive: true });
      const screenshot = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
      const slug = pathname === '/' ? 'home' : pathname.replaceAll('/', '').replace('en', 'en-') || 'home';
      fs.writeFileSync(path.join(outputDirectory, `${phase}-${slug}-${width}.png`), Buffer.from(screenshot.data, 'base64'));
    }
  }
}

socket.close();
console.log(JSON.stringify(results, null, 2));
const requiredInsideViewport = ['h1', 'logo', 'actions'];
if (results.some((result) => result.hasHorizontalScroll || requiredInsideViewport.some((key) => result[key]?.left < -0.5 || result[key]?.right > result.viewportWidth + 0.5))) process.exit(1);

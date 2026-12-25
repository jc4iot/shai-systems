import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const canonicalPaths = [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/shai-systems\.com(\/[^<]*)<\/loc>/g)].map(match => match[1]);
const sitePort = 3461;
const debugPort = 9231;
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

const server = http.createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, `http://127.0.0.1:${sitePort}`).pathname);
  let file = path.join(root, urlPath.replace(/^\//, ''));
  if (urlPath.endsWith('/')) file = path.join(file, 'index.html');
  if (urlPath === '/') file = path.join(root, 'index.html');
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    response.writeHead(404).end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(response);
});

await new Promise(resolve => server.listen(sitePort, '127.0.0.1', resolve));
const profile = path.join(process.env.TEMP || root, `shai-analytics-test-${process.pid}`);
const chrome = spawn(chromePath, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, 'about:blank'
], { stdio: 'ignore' });

async function waitForJson(url, attempts = 40) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try { return await (await fetch(url)).json(); } catch { await new Promise(resolve => setTimeout(resolve, 150)); }
  }
  throw new Error(`Chrome DevTools did not start: ${url}`);
}

let socket;
try {
  await waitForJson(`http://127.0.0.1:${debugPort}/json/version`);
  const target = await (await fetch(`http://127.0.0.1:${debugPort}/json/new?http://127.0.0.1:${sitePort}/`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let id = 0;
  const pending = new Map();
  const events = new Map();
  const requests = [];
  socket.addEventListener('message', message => {
    const data = JSON.parse(message.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      data.error ? reject(new Error(data.error.message)) : resolve(data.result);
      return;
    }
    if (data.method === 'Network.requestWillBeSent') requests.push(data.params.request.url);
    const listeners = events.get(data.method) || [];
    listeners.splice(0).forEach(listener => listener(data.params));
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const callId = ++id;
    pending.set(callId, { resolve, reject });
    socket.send(JSON.stringify({ id: callId, method, params }));
  });
  const onceEvent = method => new Promise(resolve => {
    if (!events.has(method)) events.set(method, []);
    events.get(method).push(resolve);
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || 'Browser evaluation failed');
    return result.result.value;
  };
  const navigate = async pathname => {
    const loaded = onceEvent('Page.loadEventFired');
    await send('Page.navigate', { url: `http://127.0.0.1:${sitePort}${pathname}` });
    await loaded;
    await new Promise(resolve => setTimeout(resolve, 250));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com/*', '*google-analytics.com/*', '*analytics.google.com/*'] });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__SH_ANALYTICS_DEBUG__ = true;
    window.__formspreeCalls = 0;
    const nativeFetch = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      const url = String(typeof input === 'string' ? input : input.url);
      if (url.includes('formspree.io/f/')) {
        window.__formspreeCalls += 1;
        const shouldFail = location.pathname.startsWith('/en/') && window.__formspreeCalls === 1;
        return new Response(shouldFail ? '{"error":"mock"}' : '{}', { status: shouldFail ? 500 : 200, headers: { 'Content-Type': 'application/json' } });
      }
      return nativeFetch(input, init);
    };
    document.addEventListener('click', event => {
      const link = event.target.closest?.('a[href]');
      if (link && (link.href.startsWith('tel:') || link.hostname === 'wa.me')) event.preventDefault();
    }, true);
  ` });

  await navigate('/?utm_source=qa&test_email=secret%40example.com&foo=remove-me');
  assert.equal(await evaluate(`location.search`), '?utm_source=qa&test_email=secret%40example.com&foo=remove-me', 'analytics must not mutate the visitor URL');
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'page_view').length`), 1, 'Hebrew page_view must fire once');
  assert.equal(await evaluate(`dataLayer.findIndex(item => item.event === 'page_view') < dataLayer.findIndex(item => item.event === 'gtm.js')`), true, 'queued page_view must precede GTM bootstrap');
  await evaluate(`document.querySelector('a[href^="tel:"]').click(); document.querySelector('a[href*="wa.me"]').click();`);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'phone_click').length`), 1);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'whatsapp_click').length`), 1);
  assert.equal(await evaluate(`JSON.stringify(dataLayer).includes('0549019815') || JSON.stringify(dataLayer).includes('972549019815')`), false, 'contact numbers leaked into event payloads');
  await evaluate(`document.querySelector('a[data-cta]:not([href^="tel:"]):not([href*="wa.me"])')?.click()`);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'cta_click').length`), 1);
  assert.equal(await evaluate(`
    (()=>{const host=document.querySelector('main');
      const first=Object.assign(document.createElement('a'),{href:'/knowledge/',className:'btn'});
      const second=Object.assign(document.createElement('a'),{href:'/audio/#planning',className:'btn'});
      first.addEventListener('click',event=>event.preventDefault());second.addEventListener('click',event=>event.preventDefault());
      host.append(first,second);first.click();second.click();
      const ids=dataLayer.filter(item=>item.event==='cta_click').slice(-2).map(item=>item.cta_id);
      first.remove();second.remove();return ids.length===2&&ids[0]!==ids[1]&&!ids.some(id=>id.includes('?'));})()
  `), true, 'fallback CTA IDs must distinguish sanitized destinations');
  await evaluate(`(async()=>{document.documentElement.style.scrollBehavior='auto';const max=document.documentElement.scrollHeight-innerHeight;for(const p of [.26,.51,.76,.95]){scrollTo(0,max*p);window.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,120));}})()`);
  assert.deepEqual(await evaluate(`dataLayer.filter(item => item.event === 'scroll_depth').map(item => item.scroll_percent)`), [25, 50, 75, 90]);
  await evaluate(`
    (()=>{const f=document.getElementById('lead-form');
      const set=(id,value)=>{const el=document.getElementById(id);el.focus();el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.blur();};
      set('fname','Test Person');set('phone','0500000000');document.getElementById('privacy').click();f.requestSubmit();})();
  `);
  await new Promise(resolve => setTimeout(resolve, 300));
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_start').length`), 1);
  assert.deepEqual(await evaluate(`dataLayer.filter(item => item.event === 'form_field_complete').map(item => item.field_name).sort()`), ['first_name', 'phone', 'privacy']);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_submit_attempt').length`), 1);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'generate_lead').length`), 1);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_submit_fail').length`), 0);
  assert.equal(await evaluate(`JSON.stringify(dataLayer).includes('Test Person') || JSON.stringify(dataLayer).includes('0500000000')`), false, 'PII leaked into dataLayer');

  await navigate('/en/');
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'page_view').length`), 1, 'English page_view must fire once');
  await evaluate(`document.getElementById('english-lead-form').requestSubmit()`);
  await new Promise(resolve => setTimeout(resolve, 100));
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_submit_attempt').length`), 0, 'native validation must block submit attempt');
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_error').every(item => ['required','invalid'].includes(item.error_code))`), true);
  await evaluate(`
    (()=>{const f=document.getElementById('english-lead-form');
      const set=(id,value)=>{const el=document.getElementById(id);el.focus();el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.blur();};
      set('en-name','Test Person');set('en-phone','0500000000');document.getElementById('en-consent').click();f.requestSubmit();})();
  `);
  await new Promise(resolve => setTimeout(resolve, 250));
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_submit_fail').length`), 1, 'mocked English failure missing');
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'generate_lead').length`), 0, 'failed request must not generate lead');
  await evaluate(`document.getElementById('english-lead-form').requestSubmit()`);
  await new Promise(resolve => setTimeout(resolve, 250));
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'form_submit_attempt').length`), 2);
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'generate_lead').length`), 1, 'accepted retry must generate one lead');
  assert.equal(await evaluate(`JSON.stringify(dataLayer).includes('Test Person') || JSON.stringify(dataLayer).includes('0500000000')`), false, 'PII leaked into English dataLayer');

  await navigate('/knowledge/');
  assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'page_view').length`), 1, 'knowledge page_view must fire once');
  const context = await evaluate(`dataLayer.find(item => item.event === 'page_view')`);
  assert.equal(context.page_type, 'knowledge_index');
  for (const pathname of canonicalPaths) {
    await navigate(pathname);
    assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'page_view').length`), 1, `${pathname}: page_view count`);
    assert.equal(await evaluate(`dataLayer.filter(item => item.event === 'gtm.js').length`), 1, `${pathname}: GTM bootstrap count`);
    assert.equal(await evaluate(`document.querySelectorAll('script[data-gtm-id="GTM-58QLD8WV"]').length`), 1, `${pathname}: GTM script count`);
    if (pathname === '/knowledge/before-closing-walls/') {
      assert.equal(await evaluate(`dataLayer.find(item => item.event === 'page_view').page_type`), 'knowledge_article', 'standalone planning guide page_type');
    }
  }
  assert.ok(requests.some(url => url.includes('googletagmanager.com/gtm.js?id=GTM-58QLD8WV')), 'GTM debug request was not attempted');
  assert.equal(requests.some(url => url.includes('0549019815') || url.includes('972549019815')), false, 'contact numbers leaked into captured request URLs');
  console.log(`PASS browser analytics: ${canonicalPaths.length} URLs with one page_view/GTM bootstrap; HE success, EN fail/retry/success, contact intent, 4 scroll thresholds; Google endpoints blocked.`);
} finally {
  try { socket?.close(); } catch {}
  chrome.kill();
  await new Promise(resolve => server.close(resolve));
}


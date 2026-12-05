const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const code = fs.readFileSync('public/embed.js', 'utf8');
async function check(white, dark) {
  const dom = new JSDOM('<!doctype html><body><script id="embed"></script></body>', { url: 'https://client.example/', runScripts: 'outside-only' });
  const w = dom.window, script = w.document.querySelector('#embed');
  w.matchMedia = () => ({ matches: dark });
  script.src = 'https://host.example/project/public/embed.js';
  script.dataset.config = encodeURIComponent(JSON.stringify({ url: 'https://api.example/test', method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"ok":true}', white }));
  Object.defineProperty(w.document, 'currentScript', { get: () => script, configurable: true });
  let call; w.fetch = async (url, options) => { call = { url, options }; return { status: 201, text: async () => 'success' }; };
  w.eval(code); const box = script.nextElementSibling; assert(box);
  assert.equal(!!box.querySelector('a'), !white);
  assert.equal(box.style.borderRadius, '16px');
  assert.equal(box.style.background, dark ? 'rgb(34, 58, 50)' : 'rgb(244, 248, 245)');
  if (!white) assert.equal(box.querySelector('a').href, 'https://host.example/project/public/');
  box.querySelector('button').click(); await new Promise(r => setTimeout(r, 5));
  assert.equal(call.url, 'https://api.example/test'); assert.equal(call.options.method, 'POST'); assert.equal(call.options.body, '{"ok":true}'); assert(box.querySelector('pre').textContent.includes('201 success'));
  dom.window.close();
}
Promise.all([check(false, false), check(true, true)]).then(() => console.log('PASS: static branded and white-label embeds in both themes')).catch(e => { console.error(e); process.exitCode = 1; });

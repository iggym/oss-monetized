// Optional test dependency: NODE_PATH=/path/to/node_modules node tests/browser-smoke.cjs
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('public/index.html', 'utf8');
const script = html.split("<script>\n'use strict';")[1].split('</script></body>')[0];
const tick = () => new Promise(resolve => setTimeout(resolve, 30));
async function makeApp(url, fetchImpl, initialState = {}) {
  const errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', error => errors.push(error.message));
  const dom = new JSDOM(html, { url, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window; w.scrollTo = () => {}; w.fetch = fetchImpl;
  for (const [key, value] of Object.entries(initialState)) w.localStorage.setItem(key, value);
  w.eval("'use strict';\n" + script);
  await tick();
  assert.deepEqual(errors, []);
  return dom;
}
(async () => {
  const offline = () => Promise.reject(new Error('offline'));
  const dom = await makeApp('https://example.com/project/', offline, { substrate_pro_v1: 'false' });
  const w = dom.window, q = s => w.document.querySelector(s);
  for (const name of ['compare', 'relay', 'sandbox', 'directory', 'radar']) { q(`[data-view="${name}"]`).click(); assert(!q('#' + name).classList.contains('hidden')); }
  assert.equal(q('#proBtn'), null);
  assert.equal(w.document.documentElement.dataset.theme, 'light');
  assert.equal(q('#themeToggle').getAttribute('aria-label'), 'Switch to dark theme');
  q('#themeToggle').click();
  assert.equal(w.document.documentElement.dataset.theme, 'dark');
  assert.equal(q('#themeToggle').getAttribute('aria-pressed'), 'true');
  assert.equal(q('#themeToggle').getAttribute('aria-label'), 'Switch to light theme');
  assert.equal(w.localStorage.getItem('substrate_theme_v1'), 'dark');
  const darkReload = await makeApp('https://example.com/project/', offline, { substrate_theme_v1: 'dark' });
  assert.equal(darkReload.window.document.documentElement.dataset.theme, 'dark');
  darkReload.window.document.querySelector('#themeToggle').click();
  assert.equal(darkReload.window.localStorage.getItem('substrate_theme_v1'), 'light');
  darkReload.window.close();
  q('#packageTab').click(); assert(!q('#packageInput').classList.contains('hidden'));
  q('#packageText').value = '{"name":"demo","dependencies":{"example":"1"}}'; q('#packageScan').click(); assert(q('#modalRoot').textContent.includes('example')); q('.close').click();
  q('#addRepo').click(); q('#addRepo').click(); q('#addRepo').click(); assert.equal(w.document.querySelectorAll('.compare-repo').length, 5);
  q('#briefBtn').click(); assert(q('#zipBrief')); q('.close').click();
  q('#whiteLabel').checked = true; q('#whiteLabel').dispatchEvent(new w.Event('change')); assert(q('#sandboxBrand').classList.contains('hidden')); assert(q('#embedCode').textContent.includes('https://example.com/project/embed.js'));
  q('#fireRelay').click(); assert(q('#packetDetail').textContent.includes('test.webhook')); assert.equal(JSON.parse(w.localStorage.getItem('substrate_simulated_packets_v1')).length, 1);
  q('#directorySearch').value = 'pocketbase'; q('#directorySearch').dispatchEvent(new w.Event('input')); assert.equal(q('#directoryCards').children.length, 1);
  q('#repoTab').click(); q('#scanBtn').click(); await tick(); assert(q('#resultSource').textContent.includes('DEMO'));
  const saved = w.localStorage.getItem('substrate_simulated_packets_v1');
  const reloaded = await makeApp('https://example.com/project/', offline, { substrate_simulated_packets_v1: saved });
  assert(reloaded.window.document.querySelector('#packetDetail').textContent.includes('test.webhook')); reloaded.window.document.querySelector('#clearRelay').click(); assert(!reloaded.window.document.querySelector('#packetDetail').textContent.includes('test.webhook'));
  dom.window.close(); reloaded.window.close();
  const calls = [];
  const live = await makeApp('https://example.com/project/', async url => {
    calls.push(url);
    if (url.includes('generateContent')) return { ok: false };
    if (url.includes('api.groq.com')) return { ok: true, json: async () => ({ choices: [{ message: { content: 'AI verdict' } }] }) };
    if (url.includes('/commits?')) return { ok: true, json: async () => [{ commit: { author: { date: '2026-12-01' } } }] };
    if (url.includes('/contributors?')) return { ok: true, json: async () => [{ login: 'a', contributions: 3 }] };
    return { ok: true, json: async () => ({ full_name: 'test/repo', stargazers_count: 4, license: { spdx_id: 'MIT' }, open_issues_count: 1, language: 'Go' }) };
  }, { substrate_gemini_key: 'gemini', substrate_groq_key: 'groq' });
  live.window.document.querySelector('#radarRepo').value = 'test/repo'; live.window.document.querySelector('#scanBtn').click(); await tick(); await tick();
  assert.equal(live.window.document.querySelector('#provider').textContent, 'GROQ'); assert.equal(live.window.document.querySelector('#verdict').textContent, 'AI verdict');
  assert(calls.some(url => url.startsWith('https://api.github.com/repos/test/repo'))); assert(!calls.some(url => url.startsWith('/api/')));
  live.window.close(); console.log('PASS: offline/free features, storage, GitHub Pages subpath and direct GitHub/AI failover');
})().catch(error => { console.error(error); process.exitCode = 1; });

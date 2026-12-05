/* SUBSTRATE's standalone, zero-dependency API playground embed. */
(() => {
  const script = document.currentScript;
  if (!script) return;
  let config;
  try { config = JSON.parse(decodeURIComponent(script.dataset.config || '%7B%7D')); }
  catch (_) { script.after(document.createTextNode('Invalid SUBSTRATE embed configuration.')); return; }
  const box = document.createElement('div');
  box.style.cssText = 'font:14px monospace;background:#111;color:#eee;padding:20px;border:1px solid #555';
  const title = document.createElement('strong'); title.textContent = 'API PLAYGROUND'; box.append(title);
  const button = document.createElement('button'); button.textContent = 'Send request';
  button.style.cssText = 'display:block;margin:14px 0;background:#ff4f00;color:#fff;border:0;padding:10px;cursor:pointer'; box.append(button);
  const out = document.createElement('pre'); out.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere'; box.append(out);
  button.onclick = async () => {
    try {
      const url = new URL(config.url);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only HTTP(S) endpoints are supported');
      const method = config.method || 'GET';
      const options = { method, headers: config.headers || {} };
      if (!['GET', 'HEAD'].includes(method.toUpperCase())) options.body = config.body || '';
      const response = await fetch(url.href, options);
      out.textContent = response.status + ' ' + (await response.text()).slice(0, 10000);
    } catch (error) { out.textContent = 'Request failed: ' + error.message; }
  };
  if (!config.white) {
    const link = document.createElement('a'); link.textContent = 'Powered by SUBSTRATE';
    link.href = new URL('.', script.src).href; link.style.color = '#ff4f00'; box.append(link);
  }
  script.after(box);
})();

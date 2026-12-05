/* SUBSTRATE's standalone, zero-dependency API playground embed. */
(() => {
  const script = document.currentScript;
  if (!script) return;
  let config;
  try { config = JSON.parse(decodeURIComponent(script.dataset.config || '%7B%7D')); }
  catch (_) { script.after(document.createTextNode('Invalid SUBSTRATE embed configuration.')); return; }
  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const colors = dark
    ? { bg: '#223a32', text: '#e2eee5', border: '#3b5549', accent: '#a6ddbd', buttonText: '#17372a' }
    : { bg: '#f4f8f5', text: '#243c36', border: '#dce8df', accent: '#18725f', buttonText: '#ffffff' };
  const box = document.createElement('div');
  box.style.cssText = `font:14px monospace;background:${colors.bg};color:${colors.text};padding:20px;border:1px solid ${colors.border};border-radius:16px`;
  const title = document.createElement('strong'); title.textContent = 'API PLAYGROUND'; box.append(title);
  const button = document.createElement('button'); button.textContent = 'Send request';
  button.style.cssText = `display:block;margin:14px 0;background:${colors.accent};color:${colors.buttonText};border:0;border-radius:9px;padding:10px 14px;cursor:pointer`; box.append(button);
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
    link.href = new URL('.', script.src).href; link.style.color = colors.accent; box.append(link);
  }
  script.after(box);
})();

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (message, status = 400) => json({ error: message }, status);
const safeRepo = value => { const m = String(value || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git\/?$/, '').match(/^([\w.-]+)\/([\w.-]+)\/?$/); return m ? `${m[1]}/${m[2]}` : null; };
async function turnstile(request, env, token) {
  if (!env.TURNSTILE_SECRET) return false;
  if (!token) return false;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token });
  const ip = request.headers.get('CF-Connecting-IP'); if (ip) body.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  return r.ok && (await r.json()).success === true;
}
async function github(repo) {
  const headers = { 'User-Agent': 'SUBSTRATE-OSS', 'Accept': 'application/vnd.github+json' };
  const root = `https://api.github.com/repos/${repo}`;
  const [meta, commits, contributors] = await Promise.all([fetch(root, { headers }), fetch(`${root}/commits?per_page=30`, { headers }), fetch(`${root}/contributors?per_page=30`, { headers })]);
  if (!meta.ok) throw new Error(`GitHub returned ${meta.status}`);
  const data = await meta.json();
  return { repo: data.full_name, stars: data.stargazers_count, license: data.license?.spdx_id || 'Unknown', issues: data.open_issues_count, description: data.description || '', updated: data.pushed_at, language: data.language || 'Unknown', commits: commits.ok ? (await commits.json()).map(c => c.commit?.author?.date).filter(Boolean) : [], contributors: contributors.ok ? (await contributors.json()).map(c => ({ login: c.login, contributions: c.contributions })) : [] };
}
async function ai(body, env) {
  const prompt = String(body.prompt || '').slice(0, 6000); if (!prompt) throw new Error('Prompt required');
  if (body.geminiKey) try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', { method:'POST', headers:{ 'Content-Type':'application/json', 'x-goog-api-key':String(body.geminiKey) }, body:JSON.stringify({ contents:[{ parts:[{text:prompt}] }] }) });
    if (r.ok) { const d = await r.json(); const text = d.candidates?.[0]?.content?.parts?.map(p => p.text || '').join(''); if (text) return { provider:'GEMINI', text }; }
  } catch (_) {}
  if (body.groqKey) try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${body.groqKey}` }, body:JSON.stringify({ model:'llama-3.3-70b-versatile', messages:[{role:'user',content:prompt}], max_tokens:350 }) });
    if (r.ok) { const d = await r.json(); const text = d.choices?.[0]?.message?.content; if (text) return { provider:'GROQ', text }; }
  } catch (_) {}
  if (env.AI) try { const d = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', { messages:[{role:'user',content:prompt}], max_tokens:350 }); if (d.response) return { provider:'EDGE', text:d.response }; } catch (_) {}
  return { provider:'LOCAL', text:'No inference provider is available. Review the observed license, recent activity, and maintainer concentration before adopting this project.' };
}
const embed = `(()=>{const s=document.currentScript;const cfg=JSON.parse(decodeURIComponent(s.dataset.config||'%7B%7D'));const box=document.createElement('div');box.style.cssText='font:14px monospace;background:#111;color:#eee;padding:20px;border:1px solid #555';const title=document.createElement('strong');title.textContent='API PLAYGROUND';box.append(title);const button=document.createElement('button');button.textContent='Send request';button.style.cssText='display:block;margin:14px 0;background:#ff4f00;color:#fff;border:0;padding:10px;cursor:pointer';box.append(button);const out=document.createElement('pre');out.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';box.append(out);button.onclick=async()=>{try{const opts={method:cfg.method||'GET',headers:cfg.headers||{}};if(!['GET','HEAD'].includes(opts.method))opts.body=cfg.body||'';const r=await fetch(cfg.url,opts);out.textContent=r.status+' '+await r.text()}catch(e){out.textContent='Request failed: '+e.message}};if(!cfg.white){const a=document.createElement('a');a.textContent='Powered by SUBSTRATE';a.href=s.src.split('/embed.js')[0];a.style.color='#ff4f00';box.append(a)}s.after(box)})();`;
export default { async fetch(request, env) {
  const url = new URL(request.url), path = url.pathname;
  if (request.method === 'OPTIONS') return new Response(null, { status:204, headers:cors });
  if (path === '/embed.js') return new Response(embed, {headers:{...cors,'Content-Type':'application/javascript; charset=utf-8'}});
  if (!path.startsWith('/api/')) return env.ASSETS.fetch(request);
  try {
    if (path === '/api/config' && request.method === 'GET') return json({ stripeLink: env.STRIPE_PAYMENT_LINK || '', turnstileSiteKey: env.TURNSTILE_SITE_KEY || '' });
    if (path === '/api/github' && request.method === 'GET') { const repo = safeRepo(url.searchParams.get('repo')); if (!repo) return fail('Use owner/repo'); return json(await github(repo)); }
    if (path === '/api/ai' && request.method === 'POST') { const body = await request.json(); if (env.TURNSTILE_SECRET && !(await turnstile(request, env, body.token))) return fail('Turnstile verification required', 403); return json(await ai(body, env)); }
    const match = path.match(/^\/api\/relay\/([a-zA-Z0-9_-]{16,80})$/);
    if (match) {
      if (!env.DB) return fail('D1 storage is not configured', 503);
      // The unguessable relay URL is a bearer capability. Never share it publicly.
      if (request.method === 'GET') { const rows = await env.DB.prepare("SELECT id, method, headers, body, created_at FROM relay_events WHERE relay_id = ? AND created_at > datetime('now','-1 day') ORDER BY id DESC LIMIT 30").bind(match[1]).all(); return json({ events:rows.results }); }
      const text = await request.text(); if (text.length > 65536) return fail('Payload too large', 413);
      const headers = {}; for (const [key,value] of request.headers) if (!['authorization','cookie','proxy-authorization'].includes(key.toLowerCase())) headers[key] = value.slice(0, 1000);
      await env.DB.prepare('INSERT INTO relay_events (relay_id, method, headers, body) VALUES (?, ?, ?, ?)').bind(match[1],request.method,JSON.stringify(headers),text).run();
      await env.DB.prepare("DELETE FROM relay_events WHERE created_at < datetime('now','-1 day')").run(); return json({ captured:true }, 201);
    }
    if (path === '/api/submit' && request.method === 'POST') {
      const b = await request.json();
      if (!(await turnstile(request, env, b.token))) return fail('Turnstile verification required or not configured', 403);
      if (!env.DB) return fail('D1 storage is not configured', 503);
      const name = String(b.name || '').trim().slice(0,100), email = String(b.email || '').trim().slice(0,254), project = String(b.project || '').trim().slice(0,200), message = String(b.message || '').slice(0,2000);
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !project) return fail('Name, valid email and project are required');
      await env.DB.prepare('INSERT INTO sponsor_leads (name,email,project,message) VALUES (?,?,?,?)').bind(name,email,project,message).run(); return json({ok:true},201);
    }
    return fail('Not found', 404);
  } catch (error) { return fail(error.message || 'Request failed', 502); }
} };

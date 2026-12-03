// Nova Code Forge Cloud on Cloudflare Workers + KV — same API as cloud/server.mjs, nothing to keep running.
// Deploy: see ../README.md ("Cloudflare Workers"). Bindings: KV namespace NOVA; optional vars ALLOW_SIGNUP ("false" closes sign-ups), MAX_USERS.
const MAX_PROFILE = 8 * 1024 * 1024, MAX_PROFILES = 20, QUOTA = 50 * 1024 * 1024, SESSION_MS = 30 * 864e5, MAX_SESSIONS = 10, ITER = 100000;
const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), rnd = n => crypto.getRandomValues(new Uint8Array(n));
const b64u = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const pbkdf = async (pw, salt) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITER }, await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']), 256));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const validName = n => typeof n === 'string' && /^[a-z0-9][a-z0-9_.-]{2,31}$/.test(n), validPw = p => typeof p === 'string' && p.length >= 10 && p.length <= 200;
const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Content-Type': 'application/json' };
const send = (code, body) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status: code, headers: H });
const err = (code, e) => send(code, { error: e });
const readJson = async (req, max = 64 * 1024) => { const t = await req.text(); if (t.length > max) throw Object.assign(new Error('too large'), { code: 413 }); try { return JSON.parse(t || '{}'); } catch { throw Object.assign(new Error('bad json'), { code: 400 }); } };

export default {
  async fetch(req, env) {
    const kv = env.NOVA, url = new URL(req.url), path = url.pathname, ip = req.headers.get('CF-Connecting-IP') || 'x';
    const get = async k => { const v = await kv.get(k); return v ? JSON.parse(v) : null; }, put = (k, v, ttl) => kv.put(k, JSON.stringify(v), ttl ? { expirationTtl: ttl } : undefined);
    /* soft rate limit with KV counters (eventually consistent: a deterrent, not a guarantee) */
    const limited = async (key, max, sec) => { const k = 'rl:' + key, n = +(await kv.get(k)) || 0; if (n >= max) return true; await kv.put(k, String(n + 1), { expirationTtl: Math.max(60, sec) }); return false; };
    const pub = async u => { let used = 0, cur; do { const r = await kv.list({ prefix: `p:${u.id}:`, cursor: cur }); for (const k of r.keys) used += k.metadata?.size || 0; cur = r.list_complete ? null : r.cursor; } while (cur); return { id: u.id, username: u.username, created: u.created, used, quota: QUOTA }; };
    const token = async uid => { const t = b64u(rnd(32)), now = Date.now(), idx = (await get('si:' + uid)) || []; while (idx.length >= MAX_SESSIONS) await kv.delete('s:' + idx.shift()); const h = await sha(t); idx.push(h); await put('si:' + uid, idx); await put('s:' + h, { uid, exp: now + SESSION_MS }, SESSION_MS / 1000); return t; };
    try {
      if (req.method === 'OPTIONS') return send(204, '');
      if (path === '/health') return send(200, { ok: true, signup: env.ALLOW_SIGNUP !== 'false' });
      if (path === '/api/signup' && req.method === 'POST') {
        if (env.ALLOW_SIGNUP === 'false') return err(403, 'Sign-ups are closed on this server.');
        if (await limited('signup:' + ip, 5, 3600)) return err(429, 'Too many sign-ups from this address. Try later.');
        const { username, password } = await readJson(req), name = String(username || '').toLowerCase().trim();
        if (!validName(name)) return err(400, 'Username: 3–32 characters, a–z, 0–9, dot, dash or underscore.');
        if (!validPw(password)) return err(400, 'Password must be 10–200 characters.');
        if (await get('u:' + name)) return err(409, 'That username is taken.');
        const salt = hex(rnd(16)), u = { id: 'u' + hex(rnd(9)), username: name, salt, hash: await pbkdf(password, salt), created: Date.now() };
        await put('u:' + name, u); await put('id:' + u.id, name); return send(201, { token: await token(u.id), user: await pub(u) });
      }
      if (path === '/api/login' && req.method === 'POST') {
        if (await limited('login:' + ip, 20, 60)) return err(429, 'Too many sign-in attempts. Wait a minute.');
        const { username, password } = await readJson(req), name = String(username || '').toLowerCase().trim(), f = (await get('f:' + name)) || { n: 0, until: 0 };
        if (f.until > Date.now()) return err(429, `Too many wrong passwords. Try again in ${Math.ceil((f.until - Date.now()) / 1000)} s.`);
        const u = await get('u:' + name); const ok = u && typeof password === 'string' && same(await pbkdf(password, u.salt), u.hash);
        if (!ok) { const n = f.n + 1; await put('f:' + name, { n, until: n >= 5 ? Date.now() + Math.min(900, 15 * 2 ** (n - 5)) * 1000 : 0 }, 3600); return err(401, 'Wrong username or password.'); }
        await kv.delete('f:' + name); return send(200, { token: await token(u.id), user: await pub(u) });
      }
      const m0 = /^Bearer (\S{20,100})$/.exec(req.headers.get('Authorization') || ''); if (!m0) return err(401, 'Sign in required.');
      const th = await sha(m0[1]), s = await get('s:' + th); if (!s || s.exp < Date.now()) return err(401, 'Sign in required.');
      const uname = await get('id:' + s.uid), u = uname && await get('u:' + uname); if (!u) return err(401, 'Sign in required.');
      const dropSessions = async keep => { const idx = (await get('si:' + u.id)) || []; for (const h of idx) if (h !== keep) await kv.delete('s:' + h); await put('si:' + u.id, keep ? [keep] : []); };
      if (path === '/api/logout' && req.method === 'POST') { await kv.delete('s:' + th); return send(200, { ok: true }); }
      if (path === '/api/me' && req.method === 'GET') return send(200, { user: await pub(u) });
      if (path === '/api/password' && req.method === 'POST') {
        if (await limited('pw:' + u.id, 5, 600)) return err(429, 'Too many tries.');
        const { oldPassword, newPassword } = await readJson(req); if (!same(await pbkdf(String(oldPassword || ''), u.salt), u.hash)) return err(401, 'Current password is wrong.');
        if (!validPw(newPassword)) return err(400, 'New password must be 10–200 characters.');
        u.salt = hex(rnd(16)); u.hash = await pbkdf(newPassword, u.salt); await put('u:' + u.username, u); await dropSessions(th); return send(200, { ok: true });
      }
      if (path === '/api/me' && req.method === 'DELETE') {
        const { password } = await readJson(req); if (!same(await pbkdf(String(password || ''), u.salt), u.hash)) return err(401, 'Password is wrong.');
        let cur; do { const r = await kv.list({ prefix: `p:${u.id}:`, cursor: cur }); for (const k of r.keys) await kv.delete(k.name); cur = r.list_complete ? null : r.cursor; } while (cur);
        await dropSessions(null); await kv.delete('u:' + u.username); await kv.delete('id:' + u.id); await kv.delete('si:' + u.id); return send(200, { ok: true });
      }
      if (path === '/api/profiles' && req.method === 'GET') {
        const out = []; let cur; do { const r = await kv.list({ prefix: `p:${u.id}:`, cursor: cur }); for (const k of r.keys) out.push({ id: k.name.slice(`p:${u.id}:`.length), ...(k.metadata || {}) }); cur = r.list_complete ? null : r.cursor; } while (cur);
        return send(200, { profiles: out });
      }
      const m = /^\/api\/profiles\/([\w-]{1,64})$/.exec(path);
      if (m) {
        const key = `p:${u.id}:${m[1]}`;
        if (req.method === 'GET') { const v = await kv.get(key); return v ? send(200, v) : err(404, 'No such profile.'); }
        if (req.method === 'DELETE') { await kv.delete(key); return send(200, { ok: true }); }
        if (req.method === 'PUT') {
          const j = await readJson(req, MAX_PROFILE); if (j.format !== 'nova-profile' && j.format !== 'nova-profile-enc') return err(400, 'Not a Nova profile.');
          const list = await kv.list({ prefix: `p:${u.id}:` }); const have = list.keys.find(k => k.name === key);
          if (!have && list.keys.length >= MAX_PROFILES) return err(403, `Limit of ${MAX_PROFILES} profiles reached.`);
          const text = JSON.stringify(j), used = list.keys.reduce((a, k) => a + (k.name === key ? 0 : k.metadata?.size || 0), 0);
          if (used + text.length > QUOTA) return err(413, 'Storage quota (50 MB) exceeded.');
          await kv.put(key, text, { metadata: { name: String(j.name || '').slice(0, 24), avatar: String(j.avatar || '').slice(0, 8), updated: +j.updated || 0, size: text.length, encrypted: j.format === 'nova-profile-enc' } }); return send(200, { ok: true, size: text.length });
        }
      }
      return err(404, 'Not found.');
    } catch (e) { return e.code === 413 || e.code === 400 ? err(e.code, e.message) : err(500, 'Server error.'); }
  },
};

// Nova Code Forge Cloud — accounts + profile sync server. Zero dependencies, Node 18+.
//   PORT=8787 DATA=./cloud-data node cloud/server.mjs
// Env: PORT (8787) · HOST (127.0.0.1; the Docker image sets 0.0.0.0) · DATA (./cloud-data) · ALLOW_SIGNUP (true|false) · MAX_USERS (1000)
//      TRUST_PROXY (true when behind nginx/Caddy/a platform proxy: uses X-Forwarded-For for rate limits) · CORS_ORIGIN (* )
// Always serve it over HTTPS when it is reachable from the internet (the app refuses plain http except for localhost).
// API (JSON): POST /api/signup · POST /api/login · POST /api/logout · GET /api/me · POST /api/password · DELETE /api/me
//             GET /api/profiles · GET|PUT|DELETE /api/profiles/:id · GET /health
// Passwords: scrypt with a per-user salt. Session tokens: 256-bit random, only their SHA-256 is stored, 30-day expiry.
import http from 'node:http';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { mkdirSync, existsSync, readFileSync, writeFileSync, renameSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function createServer(opts = {}) {
  const cfg = {
    DATA: resolve(opts.DATA || process.env.DATA || './cloud-data'),
    ALLOW_SIGNUP: String(opts.ALLOW_SIGNUP ?? process.env.ALLOW_SIGNUP ?? 'true') !== 'false',
    MAX_USERS: +(opts.MAX_USERS ?? process.env.MAX_USERS ?? 1000),
    TRUST_PROXY: String(opts.TRUST_PROXY ?? process.env.TRUST_PROXY ?? 'false') === 'true',
    CORS: opts.CORS_ORIGIN ?? process.env.CORS_ORIGIN ?? '*',
    MAX_PROFILE: 8 * 1024 * 1024, MAX_PROFILES: 20, QUOTA: 50 * 1024 * 1024, SESSION_DAYS: 30, MAX_SESSIONS: 10,
  };
  mkdirSync(join(cfg.DATA, 'profiles'), { recursive: true });
  const F = { users: join(cfg.DATA, 'users.json'), sessions: join(cfg.DATA, 'sessions.json') };
  const load = (f, d) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return d; } };
  const save = (f, v) => { const t = f + '.tmp'; writeFileSync(t, JSON.stringify(v)); renameSync(t, f); };
  let users = load(F.users, {}), sessions = load(F.sessions, {});
  const sha = s => createHash('sha256').update(s).digest('hex');
  const hash = (pw, salt) => new Promise((ok, no) => scrypt(pw, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? no(e) : ok(k))));
  const cmp = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

  /* rate limits: sliding windows per key */
  const hits = new Map();
  const limited = (key, max, ms) => { const now = Date.now(), a = (hits.get(key) || []).filter(t => now - t < ms); a.push(now); hits.set(key, a); if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > 3600e3) hits.delete(k); return a.length > max; };
  const fails = new Map(); // username -> { n, until }

  const dirOf = uid => join(cfg.DATA, 'profiles', uid);
  const usedBytes = uid => { try { return readdirSync(dirOf(uid)).reduce((s, f) => s + statSync(join(dirOf(uid), f)).size, 0); } catch { return 0; } };
  const newToken = uid => {
    const t = randomBytes(32).toString('base64url'), now = Date.now();
    for (const [h, s] of Object.entries(sessions)) if (s.exp < now) delete sessions[h];
    const mine = Object.entries(sessions).filter(([, s]) => s.uid === uid).sort((a, b) => a[1].t - b[1].t);
    while (mine.length >= cfg.MAX_SESSIONS) delete sessions[mine.shift()[0]];
    sessions[sha(t)] = { uid, t: now, exp: now + cfg.SESSION_DAYS * 864e5 }; save(F.sessions, sessions); return t;
  };
  const authed = req => { const m = /^Bearer (\S{20,100})$/.exec(req.headers.authorization || ''); if (!m) return null; const s = sessions[sha(m[1])]; if (!s || s.exp < Date.now()) return null; const u = Object.values(users).find(x => x.id === s.uid); return u ? { u, h: sha(m[1]) } : null; };
  const pub = u => ({ id: u.id, username: u.username, created: u.created, used: usedBytes(u.id), quota: cfg.QUOTA });
  const validName = n => typeof n === 'string' && /^[a-z0-9][a-z0-9_.-]{2,31}$/.test(n);
  const validPw = p => typeof p === 'string' && p.length >= 10 && p.length <= 200;

  const server = http.createServer(async (req, res) => {
    const ip = cfg.TRUST_PROXY ? String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress : req.socket.remoteAddress;
    const cors = { 'Access-Control-Allow-Origin': cfg.CORS, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' };
    const send = (code, body) => { res.writeHead(code, { ...cors, 'Content-Type': 'application/json' }); res.end(typeof body === 'string' ? body : JSON.stringify(body)); };
    const err = (code, error) => send(code, { error });
    const body = (max = 64 * 1024) => new Promise((ok, no) => { const parts = []; let n = 0; req.on('data', c => { n += c.length; if (n > max) { no(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } else parts.push(c); }); req.on('end', () => { try { ok(JSON.parse(Buffer.concat(parts).toString() || '{}')); } catch { no(Object.assign(new Error('bad json'), { code: 400 })); } }); req.on('error', () => no(Object.assign(new Error('aborted'), { code: 400 }))); });
    try {
      if (req.method === 'OPTIONS') return send(204, '');
      const path = req.url.split('?')[0];
      if (path === '/health') return send(200, { ok: true, users: Object.keys(users).length, signup: cfg.ALLOW_SIGNUP });
      if (limited('all:' + ip, 600, 60e3)) return err(429, 'Too many requests. Slow down.');

      if (path === '/api/signup' && req.method === 'POST') {
        if (!cfg.ALLOW_SIGNUP) return err(403, 'Sign-ups are closed on this server.');
        if (limited('signup:' + ip, 5, 3600e3)) return err(429, 'Too many sign-ups from this address. Try later.');
        const { username, password } = await body(); const name = String(username || '').toLowerCase().trim();
        if (!validName(name)) return err(400, 'Username: 3–32 characters, a–z, 0–9, dot, dash or underscore.');
        if (!validPw(password)) return err(400, 'Password must be 10–200 characters.');
        if (users[name]) return err(409, 'That username is taken.');
        if (Object.keys(users).length >= cfg.MAX_USERS) return err(403, 'This server is full.');
        const salt = randomBytes(16).toString('hex'), u = { id: 'u' + randomBytes(9).toString('hex'), username: name, salt, hash: (await hash(password, salt)).toString('hex'), created: Date.now() };
        users[name] = u; save(F.users, users); mkdirSync(dirOf(u.id), { recursive: true });
        return send(201, { token: newToken(u.id), user: pub(u) });
      }
      if (path === '/api/login' && req.method === 'POST') {
        if (limited('login:' + ip, 20, 60e3)) return err(429, 'Too many sign-in attempts. Wait a minute.');
        const { username, password } = await body(); const name = String(username || '').toLowerCase().trim(), f = fails.get(name);
        if (f && f.until > Date.now()) return err(429, `Too many wrong passwords. Try again in ${Math.ceil((f.until - Date.now()) / 1000)} s.`);
        const u = users[name]; const ok = u && typeof password === 'string' && cmp((await hash(password, u.salt)).toString('hex'), u.hash);
        if (!ok) { const n = (f?.n || 0) + 1; fails.set(name, { n, until: n >= 5 ? Date.now() + Math.min(900, 15 * 2 ** (n - 5)) * 1000 : 0 }); return err(401, 'Wrong username or password.'); }
        fails.delete(name); return send(200, { token: newToken(u.id), user: pub(u) });
      }
      const a = authed(req); if (!a) return err(401, 'Sign in required.');
      const { u } = a;
      if (path === '/api/logout' && req.method === 'POST') { delete sessions[a.h]; save(F.sessions, sessions); return send(200, { ok: true }); }
      if (path === '/api/me' && req.method === 'GET') return send(200, { user: pub(u) });
      if (path === '/api/password' && req.method === 'POST') {
        if (limited('pw:' + u.id, 5, 600e3)) return err(429, 'Too many tries.');
        const { oldPassword, newPassword } = await body(); if (!cmp((await hash(String(oldPassword || ''), u.salt)).toString('hex'), u.hash)) return err(401, 'Current password is wrong.');
        if (!validPw(newPassword)) return err(400, 'New password must be 10–200 characters.');
        u.salt = randomBytes(16).toString('hex'); u.hash = (await hash(newPassword, u.salt)).toString('hex'); save(F.users, users);
        for (const [h, s] of Object.entries(sessions)) if (s.uid === u.id && h !== a.h) delete sessions[h]; save(F.sessions, sessions); return send(200, { ok: true });
      }
      if (path === '/api/me' && req.method === 'DELETE') {
        const { password } = await body(); if (!cmp((await hash(String(password || ''), u.salt)).toString('hex'), u.hash)) return err(401, 'Password is wrong.');
        delete users[u.username]; save(F.users, users); for (const [h, s] of Object.entries(sessions)) if (s.uid === u.id) delete sessions[h]; save(F.sessions, sessions);
        rmSync(dirOf(u.id), { recursive: true, force: true }); return send(200, { ok: true });
      }
      if (path === '/api/profiles' && req.method === 'GET') {
        const list = existsSync(dirOf(u.id)) ? readdirSync(dirOf(u.id)).filter(f => f.endsWith('.json')).map(f => { const j = load(join(dirOf(u.id), f), {}); return { id: f.slice(0, -5), name: j.name || '', avatar: j.avatar || '', updated: j.updated || 0, size: statSync(join(dirOf(u.id), f)).size, encrypted: j.format === 'nova-profile-enc' }; }) : [];
        return send(200, { profiles: list });
      }
      const m = /^\/api\/profiles\/([\w-]{1,64})$/.exec(path);
      if (m) {
        const file = join(dirOf(u.id), m[1] + '.json');
        if (req.method === 'GET') return existsSync(file) ? send(200, readFileSync(file, 'utf8')) : err(404, 'No such profile.');
        if (req.method === 'DELETE') { rmSync(file, { force: true }); return send(200, { ok: true }); }
        if (req.method === 'PUT') {
          const j = await body(cfg.MAX_PROFILE); if (j.format !== 'nova-profile' && j.format !== 'nova-profile-enc') return err(400, 'Not a Nova profile.');
          const have = existsSync(file); if (!have && readdirSync(dirOf(u.id)).length >= cfg.MAX_PROFILES) return err(403, `Limit of ${cfg.MAX_PROFILES} profiles reached.`);
          const text = JSON.stringify(j); if (usedBytes(u.id) - (have ? statSync(file).size : 0) + text.length > cfg.QUOTA) return err(413, 'Storage quota (50 MB) exceeded.');
          writeFileSync(file + '.tmp', text); renameSync(file + '.tmp', file); return send(200, { ok: true, size: text.length });
        }
      }
      return err(404, 'Not found.');
    } catch (e) { return err(e.code === 413 || e.code === 400 ? e.code : 500, e.code === 413 || e.code === 400 ? e.message : 'Server error.'); }
  });
  return { server, cfg };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const PORT = +process.env.PORT || 8787, HOST = process.env.HOST || '127.0.0.1', { server, cfg } = createServer();
  server.listen(PORT, HOST, () => console.log(`Nova Code Forge Cloud on ${HOST}:${PORT} · data ${cfg.DATA} · sign-ups ${cfg.ALLOW_SIGNUP ? 'open' : 'closed'}`));
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)));
}

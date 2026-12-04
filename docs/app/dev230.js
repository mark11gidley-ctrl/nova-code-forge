/* ===================== Nova Code Forge 23.0 "Cloud": Developer Mode (password-locked), toolbox, GitHub console, Gist sync, share links =====================
   Honest scope: the Developer Mode password is a LOCAL convenience lock (it keeps casual users out of the advanced tools). It is not a security boundary:
   anyone with access to this computer's browser storage can clear it. The password is never stored: only a salted PBKDF2 hash is kept on this computer. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  const enc = new TextEncoder(), dec = new TextDecoder();
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const b64 = u8 => btoa(String.fromCharCode(...u8)), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64u = u8 => b64(u8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), unb64u = s => unb64(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  function box(title, html, wide = true) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = wide ? 'box wide' : 'box';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x230">Close</button></div>';
    $('#x230').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const close = () => { $('#modal').style.display = 'none'; };
  const copy = t => navigator.clipboard.writeText(t).then(() => toast('Copied', 1500), () => toast('Copy failed', 2500));
  const hasD = () => typeof D !== 'undefined' && D && typeof D.http === 'function';
  /* One network helper: the desktop app's main-process client (no CORS limits) or the browser's fetch. */
  async function net(o) {
    if (hasD()) return D.http(o);
    const t0 = Date.now();
    try {
      const r = await fetch(o.url, { method: o.method || 'GET', headers: o.headers, body: ['GET', 'HEAD'].includes(o.method || 'GET') ? undefined : o.body, signal: AbortSignal.timeout(+o.timeout || 30000) });
      const body = await r.text();
      return { status: r.status, statusText: r.statusText, headers: Object.fromEntries(r.headers), body, size: body.length, ms: Date.now() - t0 };
    } catch (e) { return { error: e.name === 'TimeoutError' ? 'Request timed out' : e.message + ' (a browser may block this: CORS)', ms: Date.now() - t0 }; }
  }

  /* ---------- Developer Mode lock ---------- */
  const KEY = 'fc.dev230', IDLE_MS = 30 * 60 * 1000;
  let unlockedAt = 0, fails = 0, lockoutUntil = 0;
  const cfg = () => store.get(KEY, null);
  async function derive(pass, saltU8, iter) {
    const k = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: saltU8, iterations: iter }, k, 256));
  }
  const isUnlocked = () => unlockedAt && Date.now() - unlockedAt < IDLE_MS;
  const touch = () => { unlockedAt = Date.now(); };
  function gate(fn) {
    return () => {
      if (isUnlocked()) { touch(); return fn(); }
      unlockDialog(fn);
    };
  }
  function unlockDialog(after) {
    const c = cfg();
    if (!c) {
      const b = box('🔐 Create your Developer Mode password',
        '<p class="info">Developer Mode unlocks advanced tools: HTTP/GitHub consoles, Gist sync, encoders, hash and JWT tools, cron and CIDR calculators and config generators. Choose a password. It is <b>never stored</b>: only a salted hash stays on this computer.</p>'
        + '<p class="muted">This is a local convenience lock, not strong security. Anyone who can use this computer’s browser storage can reset it. If you forget the password, use <i>Dev: Reset Developer Mode</i>.</p>'
        + '<div class="row"><input id="dp1" type="password" placeholder="New password (8+ characters)" style="flex:1" autocomplete="new-password"></div><div class="row"><input id="dp2" type="password" placeholder="Repeat password" style="flex:1" autocomplete="new-password"></div><div class="row"><button id="dpok">Create and unlock</button></div><p id="dpm" class="muted"></p>');
      $('#dp1').focus();
      $('#dpok').onclick = async () => {
        const p1 = $('#dp1').value, p2 = $('#dp2').value;
        if (p1.length < 8) { $('#dpm').textContent = 'Use at least 8 characters.'; return; }
        if (p1 !== p2) { $('#dpm').textContent = 'The two passwords differ.'; return; }
        const salt = crypto.getRandomValues(new Uint8Array(16)), iter = 200000;
        store.set(KEY, { salt: b64(salt), iter, hash: await derive(p1, salt, iter) });
        touch(); close(); toast('🔓 Developer Mode unlocked (locks after 30 idle minutes)', 3500); if (after) after();
      };
      return;
    }
    const b = box('🔐 Developer Mode', '<p class="info">Enter your Developer Mode password to unlock the advanced tools.</p><div class="row"><input id="dpw" type="password" placeholder="Password" style="flex:1" autocomplete="current-password"></div><div class="row"><button id="dpok">Unlock</button></div><p id="dpm" class="muted"></p>', false);
    $('#dpw').focus();
    const go = async () => {
      const wait = lockoutUntil - Date.now();
      if (wait > 0) { $('#dpm').textContent = 'Too many tries. Wait ' + Math.ceil(wait / 1000) + ' s.'; return; }
      const h = await derive($('#dpw').value, unb64(c.salt), c.iter);
      if (h === c.hash) { fails = 0; touch(); close(); toast('🔓 Developer Mode unlocked', 2500); if (after) after(); return; }
      fails++; lockoutUntil = Date.now() + Math.min(300, 2 ** fails) * 1000; $('#dpm').textContent = 'Wrong password.'; $('#dpw').value = '';
    };
    $('#dpok').onclick = go; $('#dpw').onkeydown = e => { if (e.key === 'Enter') go(); };
  }
  add('Dev: Unlock Developer Mode…', () => { if (isUnlocked()) { touch(); toast('Developer Mode is already unlocked', 2500); } else unlockDialog(); });
  add('Dev: Lock Developer Mode', () => { unlockedAt = 0; toast('🔒 Developer Mode locked', 2000); });
  add('Dev: Change Developer Password…', gate(() => {
    box('🔑 Change password', '<div class="row"><input id="np1" type="password" placeholder="New password (8+ characters)" style="flex:1" autocomplete="new-password"></div><div class="row"><input id="np2" type="password" placeholder="Repeat" style="flex:1" autocomplete="new-password"></div><div class="row"><button id="npok">Change</button></div><p id="npm" class="muted"></p>', false);
    $('#npok').onclick = async () => {
      const a = $('#np1').value; if (a.length < 8 || a !== $('#np2').value) { $('#npm').textContent = 'Use 8+ characters, typed the same twice.'; return; }
      const salt = crypto.getRandomValues(new Uint8Array(16)), iter = 200000; store.set(KEY, { salt: b64(salt), iter, hash: await derive(a, salt, iter) }); close(); toast('Password changed', 2500);
    };
  }));
  add('Dev: Reset Developer Mode (forget password)', () => {
    if (!confirm('This forgets the Developer Mode password and the saved GitHub token on this computer. Your lessons and progress are not touched. Continue?')) return;
    localStorage.removeItem(KEY); localStorage.removeItem('fc.ghtoken230'); unlockedAt = 0; toast('Developer Mode reset. You can create a new password.', 3500);
  });
  setInterval(() => { if (unlockedAt && !isUnlocked()) { unlockedAt = 0; toast('🔒 Developer Mode locked (idle)', 2500); } }, 60000);

  /* ---------- Toolbox ---------- */
  const T = {};
  const sha = async (alg, text) => hex(await crypto.subtle.digest(alg, enc.encode(text)));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : [4, 2, 2, 2, 6].map(n => hex(rnd(n))).join('-');
  const ulid = () => { const C = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; let t = Date.now(), s = ''; for (let i = 0; i < 10; i++) { s = C[t % 32] + s; t = Math.floor(t / 32); } return s + [...rnd(16)].map(x => C[x % 32]).join(''); };
  const jsonOrErr = s => { try { return [JSON.parse(s), null]; } catch (e) { return [null, e.message]; } };
  const decodeJwt = t => { const p = t.trim().split('.'); if (p.length < 2) throw new Error('A JWT has three dot-separated parts'); const j = x => JSON.parse(dec.decode(unb64u(x))); return { header: j(p[0]), payload: j(p[1]), signature: p[2] ? p[2].slice(0, 12) + '…' : '(none)', note: 'Decoded only. The signature is NOT verified.' }; };
  /* cron: describe + next runs */
  function cronFieldMatch(field, v, lo, hi) { return field.split(',').some(part => { const [r, st] = part.split('/'); const step = st ? +st : 1; let a, b; if (r === '*') { a = lo; b = hi; } else if (r.includes('-')) { [a, b] = r.split('-').map(Number); } else { a = +r; b = step > 1 ? hi : a; } return v >= a && v <= b && (v - a) % step === 0; }); }
  function cronNext(expr, from, n) {
    const f = expr.trim().split(/\s+/); if (f.length !== 5) throw new Error('Use five fields: minute hour day-of-month month day-of-week');
    const out = []; const d = new Date(from.getTime()); d.setSeconds(0, 0);
    for (let i = 0; i < 366 * 24 * 60 && out.length < n; i++) {
      d.setMinutes(d.getMinutes() + 1);
      const v = [d.getMinutes(), d.getHours(), d.getDate(), d.getMonth() + 1, d.getDay()], r = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 6]];
      if (f.every((fld, k) => cronFieldMatch(fld, v[k], r[k][0], r[k][1]))) out.push(new Date(d.getTime()));
    }
    return out;
  }
  function cidrInfo(c) {
    const m = c.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/); if (!m) throw new Error('Use a form like 10.0.0.0/24');
    const o = m.slice(1, 5).map(Number), p = +m[5]; if (o.some(x => x > 255) || p > 32) throw new Error('Out of range');
    const ip = ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3], size = 2 ** (32 - p), mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0, net0 = (ip & mask) >>> 0, last = net0 + size - 1;
    const s = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    return { network: s(net0), broadcast: s(last), mask: s(mask), first: size > 2 ? s(net0 + 1) : s(net0), last: size > 2 ? s(last - 1) : s(last), addresses: size, 'usable (classic)': Math.max(0, size - 2), 'cloud-usable (about, 5 reserved)': Math.max(0, size - 5) };
  }
  const chmod = o => { const n = +o; if (!/^[0-7]{3}$/.test(o)) throw new Error('Use three octal digits, e.g. 755'); const r = d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-'); return [...o].map(Number).map(r).join('') + '  (owner ' + r(+o[0]) + ', group ' + r(+o[1]) + ', others ' + r(+o[2]) + ')'; };
  function curlParse(s) {
    const toks = []; s.replace(/\\\n/g, ' ').replace(/'([^']*)'|"([^"]*)"|(\S+)/g, (_, a, b, c) => { toks.push(a ?? b ?? c); });
    const o = { method: 'GET', url: '', headers: {}, body: '' };
    for (let i = 0; i < toks.length; i++) { const t = toks[i]; if (t === 'curl') continue; if (t === '-X' || t === '--request') o.method = toks[++i]; else if (t === '-H' || t === '--header') { const h = toks[++i], k = h.indexOf(':'); if (k > 0) o.headers[h.slice(0, k).trim()] = h.slice(k + 1).trim(); } else if (t === '-d' || t === '--data' || t === '--data-raw') { o.body = toks[++i]; if (o.method === 'GET') o.method = 'POST'; } else if (!t.startsWith('-')) o.url = t; }
    return o;
  }
  const curlBuild = o => { const q = s => "'" + String(s).replace(/'/g, "'\\''") + "'"; return ['curl', o.method !== 'GET' ? '-X ' + o.method : '', ...Object.entries(o.headers || {}).map(([k, v]) => '-H ' + q(k + ': ' + v)), o.body ? '-d ' + q(o.body) : '', q(o.url)].filter(Boolean).join(' \\\n  '); };
  const timeConv = s => { s = s.trim(); let d; if (/^\d{10}$/.test(s)) d = new Date(+s * 1000); else if (/^\d{13}$/.test(s)) d = new Date(+s); else d = new Date(s); if (isNaN(d)) throw new Error('Enter epoch seconds, epoch milliseconds or a date'); return { 'ISO (UTC)': d.toISOString(), 'Local': d.toString(), 'Epoch seconds': Math.floor(d / 1000), 'Epoch ms': +d, 'Relative': Math.round((d - Date.now()) / 60000) + ' minutes from now' }; };
  const lineDiff = (a, b) => { const A = a.split('\n'), B = b.split('\n'), n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]); const out = []; let i = 0, j = 0; while (i < n && j < m) { if (A[i] === B[j]) { out.push('  ' + A[i]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) out.push('- ' + A[i++]); else out.push('+ ' + B[j++]); } while (i < n) out.push('- ' + A[i++]); while (j < m) out.push('+ ' + B[j++]); return out.join('\n'); };
  const jsonPath = (obj, path) => { let cur = obj; for (const seg of path.replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean)) { if (cur == null) return undefined; cur = cur[seg]; } return cur; };
  const envDiff = (a, b) => { const p = t => Object.fromEntries(t.split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#' && l.includes('=')).map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()])); const x = p(a), y = p(b), ks = [...new Set([...Object.keys(x), ...Object.keys(y)])].sort(); return ks.map(k => !(k in x) ? '+ ' + k + ' (only in B)' : !(k in y) ? '- ' + k + ' (only in A)' : x[k] !== y[k] ? '~ ' + k + ' differs' : '  ' + k + ' same').join('\n'); };
  const TOOLS = [
    ...(window.DEV230_MORE_TOOLS ? window.DEV230_MORE_TOOLS({ enc, dec, hex, b64, esc }) : []),
    ['Base64', 'Text', async v => ({ 'Encoded': b64(enc.encode(v)), 'Decoded (if valid)': (() => { try { return dec.decode(unb64(v.trim())); } catch { return '(not valid Base64)'; } })() })],
    ['URL encode', 'Text', v => ({ 'Encoded': encodeURIComponent(v), 'Decoded': (() => { try { return decodeURIComponent(v); } catch { return '(not valid)'; } })() })],
    ['Hex', 'Text', v => ({ 'To hex': hex(enc.encode(v)), 'From hex (if valid)': (() => { try { return dec.decode(Uint8Array.from(v.trim().match(/../g).map(x => parseInt(x, 16)))); } catch { return '(not valid hex)'; } })() })],
    ['Hashes (SHA)', 'Text', async v => ({ 'SHA-1': await sha('SHA-1', v), 'SHA-256': await sha('SHA-256', v), 'SHA-384': await sha('SHA-384', v), 'SHA-512': await sha('SHA-512', v) })],
    ['JWT decode', 'Token', v => decodeJwt(v)],
    ['JSON format / validate', 'JSON', v => { const [o, e] = jsonOrErr(v); return e ? { Error: e } : { Pretty: JSON.stringify(o, null, 2), Minified: JSON.stringify(o) }; }],
    ['JSON path (a.b[0].c)', 'JSON', v => { const i = v.indexOf('\n'); const [o, e] = jsonOrErr(v.slice(i + 1)); if (e) return { Error: 'Line 1: path. Next lines: JSON. ' + e }; return { Result: JSON.stringify(jsonPath(o, v.slice(0, i).trim()), null, 2) ?? 'undefined' }; }],
    ['Cron: next runs', 'Time', v => ({ 'Next 8 runs': cronNext(v, new Date(), 8).map(d => d.toString()).join('\n') })],
    ['Timestamp converter', 'Time', v => timeConv(v)],
    ['CIDR calculator', 'Network', v => cidrInfo(v)],
    ['chmod calculator', 'Network', v => ({ Permissions: chmod(v.trim()) })],
    ['UUID / ULID / token', 'Generate', () => ({ 'UUID v4': uuid(), 'ULID': ulid(), 'Random token (32 bytes, hex)': hex(rnd(32)), 'Random token (24 bytes, base64url)': b64u(rnd(24)) })],
    ['Password generator', 'Generate', () => { const set = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#$%&*+-=?@'; const mk = n => [...rnd(n)].map(x => set[x % set.length]).join(''); return { '16 characters': mk(16), '24 characters': mk(24), '32 characters': mk(32) }; }],
    ['cURL → request', 'HTTP', v => curlParse(v)],
    ['Request → cURL', 'HTTP', v => { const [o, e] = jsonOrErr(v); return e ? { Error: 'Give JSON: {"method","url","headers","body"}. ' + e } : { cURL: curlBuild({ method: 'GET', headers: {}, ...o }) }; }],
    ['Text diff (A --- B)', 'Text', v => { const k = v.indexOf('\n---\n'); if (k < 0) return { Error: 'Put text A, a line containing only ---, then text B' }; return { Diff: lineDiff(v.slice(0, k), v.slice(k + 5)) }; }],
    ['.env diff (A --- B)', 'Config', v => { const k = v.indexOf('\n---\n'); if (k < 0) return { Error: 'Put .env A, a line containing only ---, then .env B' }; return { Diff: envDiff(v.slice(0, k), v.slice(k + 5)) }; }],
    ['Semver compare (A,B)', 'Config', v => { const [a, b] = v.split(/[ ,\n]+/).filter(Boolean); const p = s => s.replace(/^v/, '').split('.').map(Number), x = p(a), y = p(b || '0.0.0'); let c = 0; for (let i = 0; i < 3 && !c; i++) c = Math.sign((x[i] || 0) - (y[i] || 0)); return { Result: c > 0 ? a + ' is newer than ' + b : c < 0 ? a + ' is older than ' + b : 'equal' }; }],
    ['URL parser', 'HTTP', v => { const u = new URL(v.trim()); return { protocol: u.protocol, host: u.host, path: u.pathname, query: Object.fromEntries(u.searchParams), hash: u.hash }; }],
    ['HTTP status lookup', 'HTTP', v => { const S = { 200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified', 400: 'Bad Request', 401: 'Unauthorized (not authenticated)', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 410: 'Gone', 418: 'I’m a teapot', 422: 'Unprocessable Content', 429: 'Too Many Requests', 500: 'Internal Server Error', 502: 'Bad Gateway', 503: 'Service Unavailable', 504: 'Gateway Timeout' }; return { [v.trim()]: S[v.trim()] || 'unknown here' }; }]
  ];
  const showResult = o => Object.entries(o).map(([k, v]) => '<div style="margin:6px 0"><b>' + esc(k) + '</b><pre style="white-space:pre-wrap;word-break:break-all;margin:2px 0;padding:6px;background:#8881;border-radius:4px;user-select:all">' + esc(typeof v === 'string' ? v : JSON.stringify(v, null, 2)) + '</pre></div>').join('');
  add('Dev: Toolbox (encoders, JWT, hashes, cron, CIDR…)', gate(() => {
    const cats = [...new Set(TOOLS.map(t => t[1]))];
    const b = box('🧰 Developer toolbox', '<p class="info">' + TOOLS.length + ' tools. Everything runs on this computer; nothing you type is sent anywhere.</p><div class="row"><select id="tbs" style="flex:1">' + cats.map(c => '<optgroup label="' + c + '">' + TOOLS.map((t, i) => t[1] === c ? '<option value="' + i + '">' + esc(t[0]) + '</option>' : '').join('') + '</optgroup>').join('') + '</select><button id="tbr">Run</button></div><textarea id="tbi" rows="6" style="width:100%;font-family:monospace" placeholder="Input"></textarea><div id="tbo" style="max-height:34vh;overflow:auto"></div>');
    const run = async () => { touch(); try { $('#tbo').innerHTML = showResult(await TOOLS[+$('#tbs').value][2]($('#tbi').value)); } catch (e) { $('#tbo').innerHTML = '<p style="color:#e66">' + esc(e.message) + '</p>'; } };
    $('#tbr').onclick = run; $('#tbs').onchange = () => { $('#tbo').innerHTML = ''; };
  }));

  /* ---------- Config generators ---------- */
  const GEN = {
    'Dockerfile (Node)': () => 'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nUSER node\nEXPOSE 3000\nCMD ["node", "server.js"]\n',
    'Dockerfile (Python)': () => 'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd -m app\nUSER app\nEXPOSE 8000\nCMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]\n',
    'docker-compose (app + database)': () => 'services:\n  app:\n    build: .\n    ports: ["3000:3000"]\n    environment:\n      DATABASE_URL: postgres://app:${DB_PASSWORD}@db:5432/app\n    depends_on: [db]\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: ${DB_PASSWORD}\n      POSTGRES_DB: app\n    volumes: ["dbdata:/var/lib/postgresql/data"]\nvolumes:\n  dbdata:\n',
    'Kubernetes Deployment + Service': () => 'apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: web }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: web } }\n  template:\n    metadata: { labels: { app: web } }\n    spec:\n      containers:\n        - name: web\n          image: registry.example.com/web:1.0.0\n          ports: [{ containerPort: 3000 }]\n          resources:\n            requests: { cpu: 100m, memory: 128Mi }\n            limits: { cpu: 500m, memory: 256Mi }\n          readinessProbe: { httpGet: { path: /healthz, port: 3000 } }\n          livenessProbe: { httpGet: { path: /healthz, port: 3000 }, initialDelaySeconds: 10 }\n---\napiVersion: v1\nkind: Service\nmetadata: { name: web }\nspec:\n  selector: { app: web }\n  ports: [{ port: 80, targetPort: 3000 }]\n',
    'GitHub Actions: test on push': () => 'name: CI\non:\n  push: { branches: [main] }\n  pull_request:\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm test\n',
    'GitHub Actions: build and deploy Pages': () => 'name: Deploy site\non:\n  push: { branches: [main] }\npermissions:\n  contents: read\n  pages: write\n  id-token: write\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: { name: github-pages }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/upload-pages-artifact@v3\n        with: { path: docs }\n      - uses: actions/deploy-pages@v4\n',
    'nginx reverse proxy': () => 'server {\n  listen 80;\n  server_name example.com;\n  location / {\n    proxy_pass http://127.0.0.1:3000;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}\n',
    'systemd service': () => '[Unit]\nDescription=My app\nAfter=network.target\n\n[Service]\nUser=app\nWorkingDirectory=/opt/app\nExecStart=/usr/bin/node server.js\nRestart=on-failure\nEnvironmentFile=/etc/app.env\n\n[Install]\nWantedBy=multi-user.target\n',
    '.gitignore (general)': () => 'node_modules/\n__pycache__/\n*.pyc\n.venv/\n.env\n.env.*\n!.env.example\ndist/\nbuild/\n.DS_Store\n*.log\n',
    'cron job (crontab)': () => '# m h dom mon dow  command\n*/15 * * * * /opt/app/bin/sync.sh >> /var/log/sync.log 2>&1\n0 3 * * * /opt/app/bin/backup.sh\n'
  };
  add('Dev: Config Generators (Docker, Kubernetes, CI, nginx…)', gate(() => {
    const names = Object.keys(GEN);
    const b = box('🧾 Config generators', '<p class="info">Starter files with safe defaults (non-root user, health checks, resource limits, no secrets). Edit before use.</p><div class="row"><select id="cgs" style="flex:1">' + names.map((n, i) => '<option value="' + i + '">' + esc(n) + '</option>').join('') + '</select><button id="cgc">Copy</button><button id="cgn">Open in editor</button></div><pre id="cgo" style="max-height:44vh;overflow:auto;padding:8px;background:#8881;border-radius:4px"></pre>');
    const cur = () => GEN[names[+$('#cgs').value]]();
    const paint = () => { $('#cgo').textContent = cur(); touch(); };
    $('#cgs').onchange = paint; $('#cgc').onclick = () => copy(cur()); $('#cgn').onclick = () => { close(); openScratch(names[+$('#cgs').value].replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.txt', cur()); }; paint();
  }));
  async function openScratch(name, text) {
    if (S.rootPath || S.rootHandle) { copy(text); toast('A folder is open: the text was copied. Paste it into a new file.', 4000); return; }
    const sc = store.get('fc.scratch', typeof DEFAULT_SCRATCH !== 'undefined' ? DEFAULT_SCRATCH : {}); sc[name] = text; store.set('fc.scratch', sc); S.files.set(name, { src: 'scratch' }); await refreshTree(); openFile(name);
  }

  /* ---------- GitHub console ---------- */
  const GH = 'https://api.github.com', TKEY = 'fc.ghtoken230';
  const token = () => { try { return atob(localStorage.getItem(TKEY) || ''); } catch { return ''; } };
  async function gh(path, method = 'GET', body) {
    const t = token(); const r = await net({ url: path.startsWith('http') ? path : GH + path, method, headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(t ? { Authorization: 'Bearer ' + t } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    if (r.error) throw new Error(r.error);
    let j = null; try { j = JSON.parse(r.body); } catch { }
    if (r.status >= 400) throw new Error('GitHub ' + r.status + ': ' + ((j && j.message) || r.statusText));
    return { data: j, headers: r.headers || {} };
  }
  add('Dev: GitHub Console (repos, gists, issues)', gate(() => {
    const b = box('🐙 GitHub console', '<p class="info">Uses <b>your own</b> GitHub personal access token. It is kept only on this computer (lightly obscured, not encrypted) and sent only to api.github.com. Create a token with the least access you need (a <i>fine-grained</i> token with an expiry). Public data works without a token.</p>'
      + '<div class="row"><input id="ght" type="password" placeholder="GitHub token (optional)" style="flex:1" value="' + esc(token()) + '" autocomplete="off"><button id="ghs">Save token</button><button id="ghx">Forget</button></div>'
      + '<div class="row"><button data-a="me">Who am I</button><button data-a="repos">My repos</button><button data-a="gists">My gists</button><button data-a="rate">Rate limit</button></div>'
      + '<div class="row"><input id="ghq" placeholder="owner/repo or username" style="flex:1"><button data-a="repo">Repo info</button><button data-a="issues">Open issues</button><button data-a="rel">Latest release</button></div>'
      + '<div class="row"><input id="ghn" placeholder="Issue title" style="flex:1"><button data-a="newissue">Create issue in repo above</button></div><div id="gho" style="max-height:36vh;overflow:auto;margin-top:6px"></div>');
    const out = h => { $('#gho').innerHTML = h; touch(); };
    $('#ghs').onclick = () => { localStorage.setItem(TKEY, btoa($('#ght').value.trim())); toast('Token saved on this computer', 2500); };
    $('#ghx').onclick = () => { localStorage.removeItem(TKEY); $('#ght').value = ''; toast('Token forgotten', 2000); };
    const list = (items, fmt) => '<table>' + items.map(fmt).join('') + '</table>';
    const act = {
      me: async () => { const { data: d } = await gh('/user'); return '<p>Signed in as <b>' + esc(d.login) + '</b> · ' + d.public_repos + ' public repos · ' + d.followers + ' followers</p>'; },
      repos: async () => list((await gh('/user/repos?per_page=30&sort=updated')).data, r => '<tr><td><b>' + esc(r.full_name) + '</b>' + (r.private ? ' 🔒' : '') + '</td><td>★' + r.stargazers_count + '</td><td>' + esc((r.description || '').slice(0, 70)) + '</td></tr>'),
      gists: async () => list((await gh('/gists?per_page=30')).data, g => '<tr><td><b>' + esc(Object.keys(g.files)[0] || g.id) + '</b></td><td>' + (g.public ? 'public' : 'secret') + '</td><td>' + esc(g.updated_at) + '</td></tr>'),
      rate: async () => { const d = (await gh('/rate_limit')).data.resources.core; return '<p>Core API: <b>' + d.remaining + '</b> of ' + d.limit + ' left · resets ' + new Date(d.reset * 1000).toLocaleTimeString() + '</p>'; },
      repo: async () => { const d = (await gh('/repos/' + $('#ghq').value.trim())).data; return '<p><b>' + esc(d.full_name) + '</b> — ' + esc(d.description || '') + '<br>★' + d.stargazers_count + ' · forks ' + d.forks_count + ' · open issues ' + d.open_issues_count + ' · language ' + esc(d.language || '–') + ' · default branch ' + esc(d.default_branch) + '</p>'; },
      issues: async () => list((await gh('/repos/' + $('#ghq').value.trim() + '/issues?state=open&per_page=20')).data, i => '<tr><td>#' + i.number + '</td><td>' + esc(i.title) + '</td><td>' + esc(i.user.login) + '</td></tr>'),
      rel: async () => { const d = (await gh('/repos/' + $('#ghq').value.trim() + '/releases/latest')).data; return '<p><b>' + esc(d.tag_name) + '</b> · ' + esc(d.name || '') + ' · ' + esc(d.published_at) + ' · ' + (d.assets || []).length + ' assets</p>'; },
      newissue: async () => { const t = $('#ghn').value.trim(); if (!t) throw new Error('Type an issue title first'); if (!confirm('Create a public-visible issue in ' + $('#ghq').value.trim() + '?')) return 'Cancelled.'; const d = (await gh('/repos/' + $('#ghq').value.trim() + '/issues', 'POST', { title: t })).data; return '<p>Created issue #' + d.number + '</p>'; }
    };
    b.querySelectorAll('[data-a]').forEach(btn => { btn.onclick = async () => { out('<p class="muted">Working…</p>'); try { out(await act[btn.dataset.a]()); } catch (e) { out('<p style="color:#e66">' + esc(e.message) + '</p>'); } }; });
  }));

  /* ---------- Gist sync (your own GitHub, no server of ours) ---------- */
  const SYNC_RE = /^fc\.(snippets240|done|reviews|attempts|solveLog|achievements|lnotes|lhard|stars|myLevel|times|codetime|activity|leitner210|exams210|weak210|daily210|caps220|cards|bookmarks|journal|lastLesson|weekGoal|notes\.|note\.|lesson\.|todos\.)/;
  const SYNC_KEYS = () => Object.keys(localStorage).filter(k => SYNC_RE.test(k));
  const GID = 'fc.gistid230';
  async function gistPush() {
    if (!token()) throw new Error('Save a GitHub token with the “gist” permission in the GitHub console first');
    const snap = {}; for (const k of SYNC_KEYS()) snap[k] = localStorage.getItem(k);
    const content = JSON.stringify({ app: 'nova-code-forge', version: 1, saved: new Date().toISOString(), data: snap });
    const id = localStorage.getItem(GID);
    const r = await gh(id ? '/gists/' + id : '/gists', id ? 'PATCH' : 'POST', { description: 'Nova Code Forge progress (private sync)', public: false, files: { 'nova-code-forge-progress.json': { content } } });
    localStorage.setItem(GID, r.data.id); return Object.keys(snap).length;
  }
  async function gistPull() {
    const id = localStorage.getItem(GID); if (!id) throw new Error('No sync gist yet: push first from this or another device (then set its id), or use “Set gist id”');
    const r = await gh('/gists/' + id); const f = r.data.files['nova-code-forge-progress.json']; if (!f) throw new Error('That gist has no progress file');
    const j = JSON.parse(f.content || (await net({ url: f.raw_url })).body); if (j.app !== 'nova-code-forge') throw new Error('Not a Nova Code Forge progress file');
    let n = 0; for (const [k, v] of Object.entries(j.data || {})) { if (/^fc\./.test(k) && typeof v === 'string') { localStorage.setItem(k, v); n++; } } return n;
  }
  add('Dev: Sync Progress to my GitHub Gist (push)', gate(async () => { try { toast('Uploading to your private gist…', 2000); const n = await gistPush(); toast('☁ Saved ' + n + ' items to your private gist', 4000); } catch (e) { toast(e.message, 6000); } }));
  add('Dev: Sync Progress from my GitHub Gist (pull)', gate(async () => { if (!confirm('This overwrites matching progress on this device with the copy in your gist. Continue?')) return; try { const n = await gistPull(); toast('☁ Restored ' + n + ' items. Reload to see everything.', 5000); } catch (e) { toast(e.message, 6000); } }));
  add('Dev: Set Sync Gist Id…', gate(() => { const v = prompt('Paste the id of your progress gist (from another device):', localStorage.getItem(GID) || ''); if (v !== null) { localStorage.setItem(GID, v.trim()); toast('Gist id saved', 2000); } }));

  /* ---------- Cloud status checker and DNS over HTTPS ---------- */
  add('Dev: Cloud Status Checker (ping URLs)', gate(() => {
    const saved = store.get('fc.pings230', ['https://api.github.com', 'https://www.githubstatus.com/api/v2/status.json']);
    const b = box('📡 Status checker', '<p class="info">One URL per line. Each is requested once and the status code and time are shown. (In a browser, sites without CORS headers cannot be read; the desktop app has no such limit.)</p><textarea id="pgl" rows="5" style="width:100%;font-family:monospace">' + esc(saved.join('\n')) + '</textarea><div class="row"><button id="pgr">Check now</button></div><div id="pgo"></div>');
    $('#pgr').onclick = async () => {
      const urls = $('#pgl').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 12); store.set('fc.pings230', urls); touch();
      $('#pgo').innerHTML = '<table>' + (await Promise.all(urls.map(async u => { if (!/^https?:\/\//i.test(u)) return '<tr><td>' + esc(u) + '</td><td colspan="2">not an http(s) URL</td></tr>'; const r = await net({ url: u, method: 'GET', timeout: 10000 }); return '<tr><td>' + esc(u) + '</td><td>' + (r.error ? '<span style="color:#e66">' + esc(r.error) + '</span>' : (r.status < 400 ? '✅ ' : '⚠️ ') + r.status) + '</td><td>' + r.ms + ' ms</td></tr>'; }))).join('') + '</table>';
    };
  }));
  add('Dev: DNS Lookup (DNS over HTTPS)', gate(() => {
    box('🔎 DNS lookup', '<p class="info">Asks Cloudflare’s public DNS-over-HTTPS service (the name you type is sent to cloudflare-dns.com).</p><div class="row"><input id="dnn" placeholder="example.com" style="flex:1"><select id="dnt"><option>A</option><option>AAAA</option><option>CNAME</option><option>MX</option><option>TXT</option><option>NS</option></select><button id="dnr">Look up</button></div><div id="dno"></div>');
    $('#dnr').onclick = async () => {
      const n = $('#dnn').value.trim(); if (!/^[a-z0-9.-]+$/i.test(n)) { $('#dno').innerHTML = '<p style="color:#e66">Enter a plain domain name.</p>'; return; } touch();
      const r = await net({ url: 'https://cloudflare-dns.com/dns-query?name=' + encodeURIComponent(n) + '&type=' + $('#dnt').value, headers: { Accept: 'application/dns-json' } });
      if (r.error) { $('#dno').innerHTML = '<p style="color:#e66">' + esc(r.error) + '</p>'; return; }
      let j; try { j = JSON.parse(r.body); } catch { $('#dno').innerHTML = '<p style="color:#e66">Unexpected answer</p>'; return; }
      $('#dno').innerHTML = (j.Answer || []).length ? '<table>' + j.Answer.map(a => '<tr><td>' + esc(a.name) + '</td><td>TTL ' + a.TTL + '</td><td>' + esc(a.data) + '</td></tr>').join('') + '</table>' : '<p>No records (status ' + j.Status + ').</p>';
    };
  }));

  /* ---------- Share links (no account, no server) ---------- */
  async function zip(text) { if (!window.CompressionStream) return enc.encode(text); const cs = new CompressionStream('gzip'), w = cs.writable.getWriter(); w.write(enc.encode(text)); w.close(); return new Uint8Array(await new Response(cs.readable).arrayBuffer()); }
  async function unzip(u8) { if (!window.DecompressionStream) return dec.decode(u8); const ds = new DecompressionStream('gzip'), w = ds.writable.getWriter(); w.write(u8); w.close(); return dec.decode(await new Response(ds.readable).arrayBuffer()); }
  const base = () => location.origin + location.pathname;
  add('Share: Copy Link to This Lesson', () => { if (!S.lesson) return toast('Open a lesson first', 2500); const u = base() + '#lesson=' + encodeURIComponent(S.lesson.id); copy(u); });
  add('Share: Copy Code as a Link', async () => {
    if (!S.active) return toast('Open a file first', 2500);
    const text = ed().getModel().getValue(); if (text.length > 20000) return toast('Too long for a link (limit 20,000 characters). Use a Gist instead.', 4500);
    const name = S.active.split('/').pop(); const u = base() + '#code=' + b64u(await zip(JSON.stringify({ n: name, t: text }))); copy(u); toast('Link copied (' + u.length + ' characters). The code is inside the link; nothing is uploaded.', 4500);
  });
  add('Share: Publish Code as a Secret Gist', gate(async () => {
    if (!S.active) return toast('Open a file first', 2500); if (!token()) return toast('Save a GitHub token with the “gist” permission first (Dev: GitHub Console)', 5000);
    const name = S.active.split('/').pop(); if (!confirm('Upload “' + name + '” to a new SECRET gist on your GitHub account? Anyone with the link can read it.')) return;
    try { const r = await gh('/gists', 'POST', { description: 'Shared from Nova Code Forge', public: false, files: { [name]: { content: ed().getModel().getValue() || ' ' } } }); copy(r.data.html_url); toast('Gist created. Link copied.', 4000); } catch (e) { toast(e.message, 6000); }
  }));
  async function handleHash() {
    const h = location.hash || '';
    if (h.startsWith('#lesson=')) { const id = decodeURIComponent(h.slice(8)); if (LESSONS.some(l => l.id === id)) setTimeout(() => openLesson(id), 600); history.replaceState(null, '', location.pathname + location.search); return; }
    if (h.startsWith('#code=')) {
      try {
        const j = JSON.parse(await unzip(unb64u(h.slice(6)))); history.replaceState(null, '', location.pathname + location.search);
        const b = box('📥 Code shared with you', '<p class="info">Someone sent you this file: <b>' + esc(j.n || 'shared.txt') + '</b>. It was never run. Read it before you run anything you did not write.</p><pre style="max-height:40vh;overflow:auto;padding:8px;background:#8881;border-radius:4px">' + esc(j.t) + '</pre><div class="row"><button id="shc">Copy</button><button id="sho">Open as a scratch file</button></div>');
        $('#shc').onclick = () => copy(j.t); $('#sho').onclick = () => { close(); openScratch(String(j.n || 'shared.txt').replace(/[^\w.\-]/g, '_'), j.t); };
      } catch (e) { toast('That share link could not be read', 3500); }
    }
  }
  const prev = window.onForgeReady; window.onForgeReady = () => { prev?.(); setTimeout(handleHash, 400); };
  addEventListener('hashchange', handleHash);

  /* ---------- API collections (saved requests with {{variables}}) ---------- */
  const CK = 'fc.collections230';
  add('Dev: API Collections (saved requests)', gate(() => {
    const st = store.get(CK, { vars: '{\n  "baseUrl": "https://api.github.com"\n}', items: [{ name: 'GitHub: rate limit', method: 'GET', url: '{{baseUrl}}/rate_limit', headers: 'Accept: application/vnd.github+json', body: '' }] });
    let sel = 0;
    const b = box('📚 API collections', '<p class="info">Save requests and reuse them. <code>{{name}}</code> in the URL, headers or body is replaced from the variables JSON. Secrets you type here stay on this computer (not encrypted): do not save real production keys.</p>'
      + '<div class="row"><select id="acs" style="flex:1"></select><button id="acn">New</button><button id="acd">Delete</button></div>'
      + '<div class="row"><input id="acname" placeholder="Name" style="flex:1"><select id="acm"><option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option><option>HEAD</option></select></div>'
      + '<div class="row"><input id="acu" placeholder="URL, e.g. {{baseUrl}}/users" style="flex:1"></div>'
      + '<textarea id="ach" rows="3" style="width:100%;font-family:monospace" placeholder="Headers, one per line:  Name: value"></textarea>'
      + '<textarea id="acb" rows="3" style="width:100%;font-family:monospace" placeholder="Body (for POST, PUT, PATCH)"></textarea>'
      + '<details><summary>Variables (JSON)</summary><textarea id="acv" rows="4" style="width:100%;font-family:monospace"></textarea></details>'
      + '<div class="row"><button id="acr">Send</button><button id="acc">Copy as cURL</button></div><div id="aco" style="max-height:30vh;overflow:auto"></div>');
    const save = () => store.set(CK, st);
    const paintSel = () => { $('#acs').innerHTML = st.items.map((it, i) => '<option value="' + i + '">' + esc(it.name || '(unnamed)') + '</option>').join(''); $('#acs').value = sel; };
    const load = () => { const it = st.items[sel] || { name: '', method: 'GET', url: '', headers: '', body: '' }; $('#acname').value = it.name; $('#acm').value = it.method; $('#acu').value = it.url; $('#ach').value = it.headers; $('#acb').value = it.body; $('#acv').value = st.vars; };
    const grab = () => { if (!st.items[sel]) st.items[sel] = {}; Object.assign(st.items[sel], { name: $('#acname').value, method: $('#acm').value, url: $('#acu').value, headers: $('#ach').value, body: $('#acb').value }); st.vars = $('#acv').value; save(); };
    const subst = s => { let v = {}; try { v = JSON.parse(st.vars || '{}'); } catch { throw new Error('The variables are not valid JSON'); } return s.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, k) => k in v ? String(v[k]) : '{{' + k + '}}'); };
    const hdrs = t => Object.fromEntries(t.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : null; }).filter(Boolean));
    paintSel(); load();
    $('#acs').onchange = () => { grab(); sel = +$('#acs').value; paintSel(); load(); };
    $('#acn').onclick = () => { grab(); st.items.push({ name: 'New request', method: 'GET', url: '', headers: '', body: '' }); sel = st.items.length - 1; save(); paintSel(); load(); };
    $('#acd').onclick = () => { if (!st.items.length || !confirm('Delete this saved request?')) return; st.items.splice(sel, 1); sel = Math.max(0, sel - 1); save(); paintSel(); load(); };
    ['#acname', '#acm', '#acu', '#ach', '#acb', '#acv'].forEach(id => { $(id).addEventListener('change', () => { grab(); paintSel(); }); });
    $('#acc').onclick = () => { try { grab(); copy(curlBuild({ method: $('#acm').value, url: subst($('#acu').value), headers: hdrs(subst($('#ach').value)), body: subst($('#acb').value) })); } catch (e) { toast(e.message, 3500); } };
    $('#acr').onclick = async () => {
      grab(); touch(); const o = $('#aco'); o.innerHTML = '<p class="muted">Sending…</p>';
      try {
        const url = subst($('#acu').value).trim(); if (!/^https?:\/\//i.test(url)) throw new Error('The URL must start with http:// or https:// (after variables are filled in)');
        const r = await net({ url, method: $('#acm').value, headers: hdrs(subst($('#ach').value)), body: subst($('#acb').value) });
        if (r.error) throw new Error(r.error);
        let body = r.body || ''; try { body = JSON.stringify(JSON.parse(body), null, 2); } catch { }
        o.innerHTML = '<p>' + (r.status < 400 ? '✅ ' : '⚠️ ') + '<b>' + r.status + '</b> ' + esc(r.statusText || '') + ' · ' + r.ms + ' ms · ' + (r.size || body.length) + ' bytes</p><details><summary>Response headers</summary><pre style="white-space:pre-wrap">' + esc(Object.entries(r.headers || {}).map(([k, v]) => k + ': ' + v).join('\n')) + '</pre></details><pre style="white-space:pre-wrap;word-break:break-all;padding:6px;background:#8881;border-radius:4px">' + esc(body.slice(0, 20000)) + (body.length > 20000 ? '\n… (truncated)' : '') + '</pre>';
      } catch (e) { o.innerHTML = '<p style="color:#e66">' + esc(e.message) + '</p>'; }
    };
  }));

  /* ---------- Cloud learning shortcuts ---------- */
  add('Learn: Cloud and DevOps Labs (open first lesson)', () => { const l = LESSONS.find(x => x.track === 'Cloud and DevOps Labs · ' + (lang() === 'python' ? 'Python' : 'JavaScript')); if (l) openLesson(l.id); else toast('Cloud and DevOps Labs not found', 3000); });
  const lang = () => (S.lesson && S.lesson.lang === 'python') ? 'python' : 'javascript';
  add('Dev: Developer Mode Status', () => toast(isUnlocked() ? '🔓 Unlocked (locks after 30 idle minutes)' : cfg() ? '🔒 Locked' : 'Not set up yet: run “Dev: Unlock Developer Mode…” to create a password', 3500));
  window.DEV230_API = { gate, box, esc, copy, net, touch, close, showResult, GEN, openScratch, add };
})();

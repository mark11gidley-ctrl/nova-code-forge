// More developer tools (Nova Code Forge 10.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const b64u = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const enc = new TextEncoder();
  const words = s => { const out = []; let cur = '', q = null; for (const c of s) { if (q) { if (c === q) q = null; else cur += c; } else if (c === '"' || c === "'") q = c; else if (/\s/.test(c)) { if (cur) out.push(cur); cur = ''; } else cur += c; } if (cur) out.push(cur); return out; };
  const flat = (a, b, path, out) => {
    if (a === b) return;
    const ta = Array.isArray(a) ? 'array' : a === null ? 'null' : typeof a, tb = Array.isArray(b) ? 'array' : b === null ? 'null' : typeof b;
    if (ta === 'object' && tb === 'object' || ta === 'array' && tb === 'array') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = path + (ta === 'array' ? `[${k}]` : '.' + k); if (!(k in a)) out.push(`+ ${p} = ${JSON.stringify(b[k])}`); else if (!(k in b)) out.push(`- ${p} (was ${JSON.stringify(a[k])})`); else flat(a[k], b[k], p, out); } }
    else if (JSON.stringify(a) !== JSON.stringify(b)) out.push(`~ ${path || '(root)'}: ${JSON.stringify(a)} → ${JSON.stringify(b)}`);
  };

  window.FORGE_TOOLS.push(
    { id: 'jwtbuild', name: 'JWT builder (HS256)', icon: '🎟️', desc: 'Build and sign a JSON Web Token with a secret, in your browser. For testing only.',
      html: `<label class="tl">Payload (JSON)</label><textarea class="p" rows="5">{ "sub": "123", "name": "Ada", "iat": 1700000000 }</textarea><label class="tl">Secret</label><input class="k" value="my-secret"><pre class="out1" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre><div class="row"><button data-copy>Copy token</button></div>`,
      init(root, api) {
        let tok = '';
        const run = async () => { try { const head = b64u(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))), body = b64u(enc.encode(JSON.stringify(JSON.parse($(root, '.p').value)))); const key = await crypto.subtle.importKey('raw', enc.encode($(root, '.k').value || ' '), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); tok = head + '.' + body + '.' + b64u(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(head + '.' + body)))); $(root, '.out1').textContent = tok + '\n\nNever paste a real production secret into any website or tool you do not control.'; } catch (e) { $(root, '.out1').textContent = '✖ ' + e.message; } };
        root.querySelectorAll('input,textarea').forEach(i => (i.oninput = run)); run();
        $(root, '[data-copy]').onclick = () => api.copy(tok);
      } },
    { id: 'curl2fetch', name: 'curl → fetch converter', icon: '🔀', desc: 'Paste a curl command, get JavaScript fetch() and Python requests code.',
      html: `<textarea class="in" rows="4">curl -X POST https://api.example.com/items -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d '{"name":"Ada"}'</textarea><div class="row" style="padding:6px 0"><button data-copy-js>Copy JS</button><button data-copy-py>Copy Python</button></div><pre class="out1"></pre>`,
      init(root, api) {
        let js = '', py = '';
        live(root, () => {
          const w = words($(root, '.in').value.replace(/\\\n/g, ' ')); if (w[0] !== 'curl') throw new Error('Start with “curl”');
          let method = '', url = '', body = null; const headers = {};
          for (let i = 1; i < w.length; i++) { const t = w[i]; if (t === '-X' || t === '--request') method = w[++i]; else if (t === '-H' || t === '--header') { const [k, ...v] = w[++i].split(':'); headers[k.trim()] = v.join(':').trim(); } else if (t === '-d' || t === '--data' || t === '--data-raw') body = w[++i]; else if (!t.startsWith('-')) url = t; }
          method ||= body !== null ? 'POST' : 'GET';
          const opts = { method, ...(Object.keys(headers).length ? { headers } : {}), ...(body !== null ? { body } : {}) };
          js = `const res = await fetch(${JSON.stringify(url)}, ${JSON.stringify(opts, null, 2)});\nconst data = await res.json();\nconsole.log(res.status, data);`;
          py = `import requests\n\nres = requests.request(${JSON.stringify(method)}, ${JSON.stringify(url)}${Object.keys(headers).length ? `,\n    headers=${JSON.stringify(headers)}` : ''}${body !== null ? `,\n    data=${JSON.stringify(body)}` : ''}, timeout=10)\nprint(res.status_code, res.text)`;
          $(root, '.out1').textContent = '// JavaScript\n' + js + '\n\n# Python\n' + py;
        });
        $(root, '[data-copy-js]').onclick = () => api.copy(js); $(root, '[data-copy-py]').onclick = () => api.copy(py);
      } },
    { id: 'bigoplot', name: 'Big-O curve plotter', icon: '📉', desc: 'Draw how O(1), O(log n), O(n), O(n log n) and O(n²) grow as n increases.',
      html: `<div class="row"><label>max n <input class="n" type="number" value="30" style="width:80px"></label></div><canvas class="cv" width="560" height="300" style="width:100%;max-width:560px;background:var(--bg);border:1px solid var(--line);border-radius:6px"></canvas><pre class="out1"></pre>`,
      init(root) {
        const C = [['O(1)', '#7cc4ff', n => 1], ['O(log n)', '#2fbf71', n => Math.log2(n)], ['O(n)', '#ffb627', n => n], ['O(n log n)', '#ff8a4c', n => n * Math.log2(n)], ['O(n²)', '#ff2a6d', n => n * n]];
        live(root, () => {
          const N = Math.max(4, Math.min(200, +$(root, '.n').value || 30)), cv = $(root, '.cv'), g = cv.getContext('2d'), W = cv.width, H = cv.height, top = N * N / 2;
          g.clearRect(0, 0, W, H); g.strokeStyle = '#888'; g.beginPath(); g.moveTo(30, 10); g.lineTo(30, H - 20); g.lineTo(W - 10, H - 20); g.stroke();
          C.forEach(([name, col, f], k) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); for (let n = 1; n <= N; n++) { const x = 30 + (W - 40) * (n - 1) / (N - 1), y = H - 20 - Math.min(1, f(n) / top) * (H - 30); n === 1 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.fillStyle = col; g.fillRect(40 + k * 100, 14, 10, 10); g.fillStyle = '#999'; g.font = '12px sans-serif'; g.fillText(name, 54 + k * 100, 23); });
          $(root, '.out1').textContent = `At n = ${N}: ` + C.map(([nm, , f]) => `${nm} ≈ ${Math.round(f(N)).toLocaleString()}`).join(' · ') + '\n(vertical axis is cut at half of n²)';
        });
      } },
    { id: 'jsondiff', name: 'JSON diff', icon: '🧾', desc: 'Compare two JSON documents and list what was added, removed or changed.',
      html: `<div class="row"><textarea class="a" rows="8" style="flex:1">{ "name": "Ada", "tags": ["a", "b"], "age": 36 }</textarea><textarea class="b" rows="8" style="flex:1">{ "name": "Ada", "tags": ["a", "c"], "city": "London" }</textarea></div><pre class="out1"></pre>`,
      init(root) { live(root, () => { const out = []; flat(JSON.parse($(root, '.a').value), JSON.parse($(root, '.b').value), '', out); $(root, '.out1').textContent = out.length ? out.join('\n') : '✔ Identical'; }); } },
    { id: 'envconv', name: '.env converter', icon: '🔐', desc: 'Turn a .env file into JSON, shell exports, or a Python dict — and spot likely secrets.',
      html: `<textarea class="in" rows="7"># app settings\nPORT=3000\nDEBUG=true\nAPI_KEY="abc123"\nDB_URL=postgres://user:pass@localhost/db</textarea><select class="fmt"><option value="json">JSON</option><option value="sh">bash export</option><option value="ps">PowerShell</option><option value="py">Python dict</option></select><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const env = {}; for (const line of $(root, '.in').value.split('\n')) { const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][\w]*)\s*=\s*(.*)$/); if (m) env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2'); }
          const f = $(root, '.fmt').value, secrets = Object.keys(env).filter(k => /key|secret|token|pass|pwd|url/i.test(k) || /:\/\/[^/]*:[^/]*@/.test(env[k]));
          $(root, '.out1').textContent = (f === 'json' ? JSON.stringify(env, null, 2) : f === 'sh' ? Object.entries(env).map(([k, v]) => `export ${k}='${v.replace(/'/g, "'\\''")}'`).join('\n') : f === 'ps' ? Object.entries(env).map(([k, v]) => `$env:${k} = '${v.replace(/'/g, "''")}'`).join('\n') : 'ENV = ' + JSON.stringify(env, null, 4)) + (secrets.length ? `\n\n⚠ Looks secret: ${secrets.join(', ')} — keep .env out of Git (.gitignore).` : '');
        });
      } },
    { id: 'timers', name: 'Stopwatch & countdown', icon: '⏲️', desc: 'A stopwatch with laps and a countdown timer — handy for timing practice problems.',
      html: `<div class="row"><b class="sw" style="font:28px Consolas,monospace">00:00.0</b><button class="primary" data-sw="go">Start</button><button data-sw="lap">Lap</button><button data-sw="reset">Reset</button></div><div class="row" style="padding-top:10px"><label>countdown minutes <input class="m" type="number" value="5" style="width:70px"></label><button data-cd="go">Start</button><b class="cd" style="font:22px Consolas,monospace">05:00</b></div><pre class="out1"></pre>`,
      init(root) {
        let t0 = 0, acc = 0, run = false, id = 0, laps = [], end = 0, cid = 0;
        const fmt = ms => `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${Math.floor(ms / 100) % 10}`;
        const cur = () => acc + (run ? Date.now() - t0 : 0);
        const tick = () => { if (!root.isConnected) { clearInterval(id); clearInterval(cid); return; } $(root, '.sw').textContent = fmt(cur()); };
        root.querySelectorAll('[data-sw]').forEach(b => (b.onclick = () => {
          const a = b.dataset.sw;
          if (a === 'go') { if (run) { acc = cur(); run = false; clearInterval(id); b.textContent = 'Start'; } else { t0 = Date.now(); run = true; id = setInterval(tick, 100); b.textContent = 'Pause'; } }
          if (a === 'lap' && cur()) { laps.push(cur()); $(root, '.out1').textContent = laps.map((l, i) => `lap ${i + 1}   ${fmt(l)}${i ? '   (+' + fmt(l - laps[i - 1]) + ')' : ''}`).join('\n'); }
          if (a === 'reset') { run = false; acc = 0; laps = []; clearInterval(id); tick(); $(root, '.out1').textContent = ''; $(root, '[data-sw=go]').textContent = 'Start'; }
        }));
        $(root, '[data-cd]').onclick = e => {
          if (cid) { clearInterval(cid); cid = 0; e.target.textContent = 'Start'; return; }
          end = Date.now() + (+$(root, '.m').value || 1) * 60000; e.target.textContent = 'Stop';
          cid = setInterval(() => { const left = Math.max(0, end - Date.now()); $(root, '.cd').textContent = `${String(Math.floor(left / 60000)).padStart(2, '0')}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`; if (!left) { clearInterval(cid); cid = 0; e.target.textContent = 'Start'; try { new Notification('Timer finished'); } catch { /* no permission */ } } }, 250);
        };
      } },
  );
})();

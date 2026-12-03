// More developer tools (Nova Code Forge 6.0). Same shape as tools.js: { id, name, icon, desc, html, init(root, api) }.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const io = (inLabel, outLabel, buttons = '') => `<label class="tl">${inLabel}</label><textarea class="in" rows="8" spellcheck="false"></textarea>
    <div class="row" style="padding:6px 0">${buttons}<button data-copy>Copy output</button><button data-edit>Open output in editor</button></div>
    <label class="tl">${outLabel}</label><textarea class="out" rows="10" readonly spellcheck="false"></textarea>`;
  const wire = (root, api, ext, fn) => {
    $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
    $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, ext);
    root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { try { $(root, '.out').value = fn(b.dataset.a, $(root, '.in').value); } catch (e) { $(root, '.out').value = '✖ ' + e.message; } });
  };
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const lum = h => { const [r, g, b] = hex2rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const rint = n => { const lim = 4294967296 - (4294967296 % n); let x; do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= lim); return x % n; };
  const pick = a => a[rint(a.length)];
  const STATUS = { 100: 'Continue', 101: 'Switching Protocols', 200: 'OK', 201: 'Created', 202: 'Accepted', 204: 'No Content', 206: 'Partial Content', 301: 'Moved Permanently', 302: 'Found (temporary redirect)', 304: 'Not Modified (use your cached copy)', 307: 'Temporary Redirect (keep method)', 308: 'Permanent Redirect (keep method)', 400: 'Bad Request — the request is malformed', 401: 'Unauthorized — you are not logged in / no valid credentials', 403: 'Forbidden — logged in but not allowed', 404: 'Not Found', 405: 'Method Not Allowed', 408: 'Request Timeout', 409: 'Conflict — clashes with the current state', 410: 'Gone', 413: 'Payload Too Large', 415: 'Unsupported Media Type', 418: 'I’m a teapot (an April-fools RFC)', 422: 'Unprocessable Content — validation failed', 429: 'Too Many Requests — rate limited; slow down', 500: 'Internal Server Error — a bug on the server', 501: 'Not Implemented', 502: 'Bad Gateway — an upstream server failed', 503: 'Service Unavailable — overloaded or down for maintenance', 504: 'Gateway Timeout — an upstream server was too slow' };
  const REGEXES = [
    ['Email (simple)', '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'], ['URL (http/https)', 'https?:\\/\\/[^\\s/$.?#].[^\\s]*'], ['Whole number', '^-?\\d+$'], ['Decimal number', '^-?\\d+(\\.\\d+)?$'],
    ['ISO date (YYYY-MM-DD)', '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$'], ['24-hour time (HH:MM)', '^([01]\\d|2[0-3]):[0-5]\\d$'], ['Hex colour', '^#([0-9a-fA-F]{3}){1,2}$'],
    ['IPv4 address', '^((25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1?\\d?\\d)$'], ['UUID', '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'],
    ['Username (3–16, letters/digits/_)', '^\\w{3,16}$'], ['Strong password (8+, upper, lower, digit)', '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$'], ['Hashtag', '#\\w+'],
    ['Duplicate word', '\\b(\\w+)\\s+\\1\\b'], ['Leading/trailing spaces', '^\\s+|\\s+$'], ['HTML tag', '<\\/?[a-zA-Z][^>]*>'], ['Semantic version', '^\\d+\\.\\d+\\.\\d+(-[\\w.]+)?$'],
    ['US ZIP code', '^\\d{5}(-\\d{4})?$'], ['Slug', '^[a-z0-9]+(-[a-z0-9]+)*$'], ['Markdown link', '\\[([^\\]]+)\\]\\(([^)]+)\\)'], ['TODO comment', '(//|#)\\s*(TODO|FIXME)\\b.*'],
  ];
  const FIRST = ['Ava', 'Ben', 'Chloe', 'Dev', 'Elena', 'Finn', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena', 'Mateo', 'Nora', 'Omar', 'Priya', 'Quinn', 'Rosa', 'Sam', 'Tara', 'Uma', 'Victor', 'Wen', 'Yara', 'Zane'];
  const LAST = ['Adams', 'Baker', 'Chen', 'Diaz', 'Evans', 'Fischer', 'Garcia', 'Hughes', 'Ito', 'Jones', 'Khan', 'Lopez', 'Moreau', 'Nakamura', 'Okafor', 'Patel', 'Rossi', 'Silva', 'Taylor', 'Wright'];
  const CITIES = ['Austin', 'Berlin', 'Cairo', 'Denver', 'Dublin', 'Lagos', 'Lima', 'Lisbon', 'Mumbai', 'Osaka', 'Oslo', 'Perth', 'Seoul', 'Toronto', 'Vienna'];
  const sqlKw = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'JOIN', 'ON', 'AND', 'OR', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'UNION ALL', 'UNION', 'AS', 'DISTINCT', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'IN', 'NOT', 'NULL', 'IS', 'LIKE', 'BETWEEN', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'DESC', 'ASC', 'CREATE TABLE', 'PRIMARY KEY'];
  const BREAK = new Set(['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'JOIN', 'VALUES', 'SET', 'UNION', 'UNION ALL']);
  const toType = (v, lang, name, out) => {
    const cap = s => s.replace(/(^|[_\s-])(\w)/g, (_, __, c) => c.toUpperCase()) || 'Item';
    if (v === null) return lang === 'ts' ? 'null' : 'None';
    if (Array.isArray(v)) { const t = v.length ? toType(v[0], lang, name.replace(/(ies|s)$/, m => (m === 'ies' ? 'y' : '')), out) : (lang === 'ts' ? 'unknown' : 'Any'); return lang === 'ts' ? `${t}[]` : `list[${t}]`; }
    if (typeof v === 'object') {
      const n = cap(name);
      const fields = Object.entries(v).map(([k, x]) => [k, toType(x, lang, k, out)]);
      out.push(lang === 'ts' ? `export interface ${n} {\n${fields.map(([k, t]) => `  ${/^\w+$/.test(k) ? k : JSON.stringify(k)}: ${t};`).join('\n')}\n}` : `@dataclass\nclass ${n}:\n${fields.map(([k, t]) => `    ${k}: ${t}`).join('\n') || '    pass'}`);
      return n;
    }
    if (typeof v === 'string') return lang === 'ts' ? 'string' : 'str';
    if (typeof v === 'boolean') return lang === 'ts' ? 'boolean' : 'bool';
    return lang === 'ts' ? 'number' : Number.isInteger(v) ? 'int' : 'float';
  };

  window.FORGE_TOOLS.push(
    { id: 'escape', name: 'String escaper', icon: '🧷', desc: 'Escape text as a JSON / JavaScript / Python / SQL / regex / shell string literal.',
      html: io('Text', 'Escaped', ['json:JSON', 'js:JavaScript', 'py:Python', 'sql:SQL', 're:Regex', 'sh:Shell (bash)', 'ps:PowerShell', 'unjson:Unescape JSON'].map(x => `<button data-a="${x.split(':')[0]}">${x.split(':')[1]}</button>`).join('')),
      init(root, api) {
        wire(root, api, 'txt', (a, s) => ({
          json: () => JSON.stringify(s), js: () => "'" + JSON.stringify(s).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'") + "'",
          py: () => 'r"""' + s + '"""' + '   # or: ' + JSON.stringify(s), sql: () => "'" + s.replace(/'/g, "''") + "'",
          re: () => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), sh: () => "'" + s.replace(/'/g, "'\\''") + "'", ps: () => "'" + s.replace(/'/g, "''") + "'",
          unjson: () => JSON.parse(s.trim().startsWith('"') ? s : '"' + s + '"'),
        })[a]());
      } },
    { id: 'chmod', name: 'chmod calculator', icon: '🔐', desc: 'Linux file permissions: tick boxes ↔ octal (755) ↔ symbolic (rwxr-xr-x).',
      html: `<table class="grid"><tr><th></th><th>read</th><th>write</th><th>execute</th></tr>${['owner', 'group', 'others'].map((w, i) => `<tr><td>${w}</td>${[4, 2, 1].map(b => `<td><input type="checkbox" data-w="${i}" data-b="${b}"></td>`).join('')}</tr>`).join('')}</table>
        <div class="row" style="padding:8px 0"><input class="oct" value="755" style="width:90px" aria-label="Octal"></div><pre class="out1"></pre>`,
      init(root) {
        const boxes = [...root.querySelectorAll('[data-w]')], sym = o => [...o].map(d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
        const show = o => { $(root, '.out1').textContent = `octal     ${o}\nsymbolic  ${sym(o)}\ncommand   chmod ${o} file\n\n755 = programs & folders · 644 = normal files · 600 = private (keys) · 777 = never (anyone can write)`; };
        const fromOct = () => { const o = $(root, '.oct').value.replace(/\D/g, '').slice(-3).padStart(3, '0'); boxes.forEach(b => (b.checked = !!(+o[b.dataset.w] & +b.dataset.b))); show(o); };
        boxes.forEach(b => (b.onchange = () => { const o = [0, 1, 2].map(w => boxes.filter(x => x.dataset.w == w && x.checked).reduce((s, x) => s + +x.dataset.b, 0)).join(''); $(root, '.oct').value = o; show(o); }));
        $(root, '.oct').oninput = fromOct; fromOct();
      } },
    { id: 'status', name: 'HTTP status codes', icon: '🚦', desc: 'Look up what an HTTP status code means (type a number or a word).',
      html: `<input class="in1" placeholder="e.g. 404 or timeout"><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const q = $(root, '.in1').value.trim().toLowerCase(), cls = c => ['', 'ℹ️ informational', '✅ success', '↪️ redirect', '⚠️ client error', '💥 server error'][String(c)[0]];
          $(root, '.out1').textContent = Object.entries(STATUS).filter(([c, t]) => !q || c.startsWith(q) || t.toLowerCase().includes(q)).map(([c, t]) => `${c}  ${t.padEnd(62)} ${cls(c)}`).join('\n') || 'No match.';
        });
      } },
    { id: 'json2type', name: 'JSON → TypeScript / Python types', icon: '🏗️', desc: 'Paste a JSON sample and get TypeScript interfaces or Python dataclasses.',
      html: io('JSON sample', 'Types', '<button class="primary" data-a="ts">TypeScript</button><button data-a="py">Python dataclasses</button>'),
      init(root, api) {
        $(root, '.in').value = '{ "id": 1, "name": "Ada", "tags": ["admin"], "address": { "city": "London", "zip": "N1" } }';
        wire(root, api, 'ts', (a, s) => { const out = []; toType(JSON.parse(s), a, 'Root', out); return (a === 'py' ? 'from dataclasses import dataclass\n\n' : '') + out.join('\n\n'); });
      } },
    { id: 'cssgen', name: 'CSS generator', icon: '🖌️', desc: 'Build box-shadow, border-radius and gradients with a live preview, then copy the CSS.',
      html: `<div class="row"><label>Shadow X <input type="range" class="sx" min="-40" max="40" value="0"></label><label>Y <input type="range" class="sy" min="-40" max="40" value="8"></label><label>Blur <input type="range" class="sb" min="0" max="80" value="24"></label><label>Opacity <input type="range" class="so" min="0" max="100" value="25"></label></div>
        <div class="row"><label>Radius <input type="range" class="rr" min="0" max="80" value="12"></label><label>Gradient <input type="color" class="c1" value="#6a5cff"> → <input type="color" class="c2" value="#00d4aa"></label><label>Angle <input type="range" class="ga" min="0" max="360" value="135"></label></div>
        <div style="padding:24px;display:flex;justify-content:center"><div class="prev" style="width:180px;height:110px"></div></div><pre class="out1"></pre><button data-copy1>Copy CSS</button>`,
      init(root, api) {
        const v = c => $(root, '.' + c).value;
        live(root, () => {
          const css = `border-radius: ${v('rr')}px;\nbox-shadow: ${v('sx')}px ${v('sy')}px ${v('sb')}px rgba(0, 0, 0, ${v('so') / 100});\nbackground: linear-gradient(${v('ga')}deg, ${v('c1')}, ${v('c2')});`;
          $(root, '.prev').style.cssText = 'width:180px;height:110px;' + css.replace(/\n/g, '');
          $(root, '.out1').textContent = css;
        });
        $(root, '[data-copy1]').onclick = () => api.copy($(root, '.out1').textContent);
      } },
    { id: 'regexlib', name: 'Regex library', icon: '📚', desc: 'Ready-made regular expressions for emails, dates, IPs, colours… test them and copy.',
      html: `<input class="in1" placeholder="Test text" value="2024-05-01"><div class="out2"></div>`,
      init(root, api) {
        live(root, () => {
          const t = $(root, '.in1').value;
          $(root, '.out2').innerHTML = REGEXES.map(([n, r], i) => { let ok = false; try { ok = new RegExp(r, 'm').test(t); } catch {} return `<div class="card" data-rx="${i}" title="Click to copy">${ok ? '✅' : '▫️'} <b>${esc(n)}</b><small><code>${esc(r)}</code></small></div>`; }).join('');
          root.querySelectorAll('[data-rx]').forEach(d => (d.onclick = () => api.copy(REGEXES[d.dataset.rx][1])));
        });
      } },
    { id: 'ascii', name: 'ASCII table', icon: '🔡', desc: 'All 128 ASCII codes with decimal, hex, binary and the character / control name.',
      html: `<input class="in1" placeholder="Filter (e.g. 65, 0x41, A, tab)"><pre class="out1" style="max-height:60vh;overflow:auto"></pre>`,
      init(root) {
        const CTRL = 'NUL SOH STX ETX EOT ENQ ACK BEL BS TAB LF VT FF CR SO SI DLE DC1 DC2 DC3 DC4 NAK SYN ETB CAN EM SUB ESC FS GS RS US'.split(' ');
        const rows = Array.from({ length: 128 }, (_, i) => `${String(i).padStart(3)}  0x${i.toString(16).toUpperCase().padStart(2, '0')}  ${i.toString(2).padStart(7, '0')}  ${i < 32 ? CTRL[i] : i === 32 ? 'SPACE' : i === 127 ? 'DEL' : String.fromCharCode(i)}`);
        live(root, () => { const q = $(root, '.in1').value.trim().toLowerCase(); $(root, '.out1').textContent = 'dec  hex   binary   char\n' + rows.filter(r => !q || r.toLowerCase().includes(q)).join('\n'); });
      } },
    { id: 'bigo', name: 'Big-O growth calculator', icon: '📈', desc: 'See how many steps O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) take for your n.',
      html: `<label class="tl">n</label><input class="in1" type="number" value="1000"><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const n = Math.max(1, +$(root, '.in1').value || 1), fmt = x => (x > 1e15 ? x.toExponential(2) : Math.round(x).toLocaleString());
          const rows = [['O(1)', 1], ['O(log n)', Math.log2(n)], ['O(√n)', Math.sqrt(n)], ['O(n)', n], ['O(n log n)', n * Math.log2(n)], ['O(n²)', n * n], ['O(n³)', n ** 3], ['O(2ⁿ)', 2 ** n]];
          $(root, '.out1').textContent = rows.map(([k, v]) => `${k.padEnd(11)} ${fmt(v).padStart(22)} steps   ≈ ${v / 1e8 < 1e-3 ? 'instant' : (v / 1e8).toPrecision(3) + ' s'}`).join('\n') + '\n\n(assuming ~100 million simple steps per second)';
        });
      } },
    { id: 'bits', name: 'Bit visualizer', icon: '🧮', desc: 'Show two numbers in 32-bit binary with AND, OR, XOR, NOT and shifts.',
      html: `<div class="row"><input class="a" type="number" value="12" aria-label="a"><input class="b" type="number" value="10" aria-label="b"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const a = +$(root, '.a').value | 0, b = +$(root, '.b').value | 0, bin = x => (x >>> 0).toString(2).padStart(32, '0').replace(/(.{8})(?!$)/g, '$1 ');
          $(root, '.out1').textContent = [['a', a], ['b', b], ['a & b', a & b], ['a | b', a | b], ['a ^ b', a ^ b], ['~a', ~a], ['a << 1', a << 1], ['a >> 1', a >> 1], ['a >>> 1', a >>> 1]].map(([k, v]) => `${k.padEnd(8)} ${bin(v)}  = ${v}`).join('\n');
        });
      } },
    { id: 'morse', name: 'Morse & binary text', icon: '📡', desc: 'Translate text ↔ Morse code, and text → 8-bit binary.',
      html: io('Text or Morse (use / between words)', 'Result', '<button class="primary" data-a="to">Text → Morse</button><button data-a="from">Morse → Text</button><button data-a="bin">Text → Binary</button>'),
      init(root, api) {
        const M = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--' };
        const R = Object.fromEntries(Object.entries(M).map(([k, v]) => [v, k]));
        wire(root, api, 'txt', (a, s) => a === 'to' ? s.toUpperCase().split(/\s+/).map(w => [...w].map(c => M[c] || '').filter(Boolean).join(' ')).join(' / ')
          : a === 'from' ? s.trim().split(/\s*\/\s*/).map(w => w.split(/\s+/).map(c => R[c] || '?').join('')).join(' ')
          : [...new TextEncoder().encode(s)].map(x => x.toString(2).padStart(8, '0')).join(' '));
      } },
    { id: 'fakedata', name: 'Test data generator', icon: '🎲', desc: 'Random fake users as JSON, CSV or SQL INSERTs — for testing apps (all made up).',
      html: `<div class="row"><label>Rows <input class="n" type="number" value="10" style="width:70px"></label><button class="primary" data-g="json">JSON</button><button data-g="csv">CSV</button><button data-g="sql">SQL</button><button data-copy>Copy</button><button data-edit>Open in editor</button></div><textarea class="out" rows="14" readonly></textarea>`,
      init(root, api) {
        let ext = 'json';
        const gen = n => Array.from({ length: Math.min(1000, Math.max(1, n)) }, (_, i) => { const f = pick(FIRST), l = pick(LAST); return { id: i + 1, name: `${f} ${l}`, email: `${f}.${l}${i + 1}@example.com`.toLowerCase(), age: 18 + rint(60), city: pick(CITIES), active: rint(100) < 68 }; });
        root.querySelectorAll('[data-g]').forEach(b => (b.onclick = () => {
          const rows = gen(+$(root, '.n').value || 10), keys = Object.keys(rows[0]); ext = b.dataset.g;
          $(root, '.out').value = ext === 'json' ? JSON.stringify(rows, null, 2) : ext === 'csv' ? [keys.join(','), ...rows.map(r => keys.map(k => r[k]).join(','))].join('\n')
            : `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, age INTEGER, city TEXT, active INTEGER);\n` + rows.map(r => `INSERT INTO users VALUES (${r.id}, '${r.name}', '${r.email}', ${r.age}, '${r.city}', ${+r.active});`).join('\n');
        }));
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
        $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, ext);
        root.querySelector('[data-g]').click();
      } },
    { id: 'aspect', name: 'Aspect ratio calculator', icon: '📐', desc: 'Simplify a width × height to its ratio, and scale it to a new width.',
      html: `<div class="row"><input class="w" type="number" value="1920" aria-label="Width"> × <input class="h" type="number" value="1080" aria-label="Height"> → new width <input class="nw" type="number" value="1280" aria-label="New width"></div><pre class="out1"></pre>`,
      init(root) {
        const g = (a, b) => (b ? g(b, a % b) : a);
        live(root, () => { const w = +$(root, '.w').value, h = +$(root, '.h').value, nw = +$(root, '.nw').value, d = g(w, h) || 1; $(root, '.out1').textContent = `ratio       ${w / d}:${h / d}  (${(w / h).toFixed(4)})\nnew size    ${nw} × ${Math.round(nw * h / w)}\nCSS         aspect-ratio: ${w / d} / ${h / d};`; });
      } },
    { id: 'sqlfmt', name: 'SQL formatter', icon: '🗄️', desc: 'Uppercase SQL keywords and put each clause on its own line.',
      html: io('SQL', 'Formatted', '<button class="primary" data-a="fmt">Format</button><button data-a="min">One line</button>'),
      init(root, api) {
        $(root, '.in').value = "select name, count(*) as n from users u left join orders o on o.user_id = u.id where u.active = 1 and o.total > 10 group by name order by n desc limit 5";
        wire(root, api, 'sql', (a, s) => {
          const parts = s.split(/('(?:[^']|'')*')/);
          let t = parts.map((p, i) => (i % 2 ? p : p.replace(/\s+/g, ' ').replace(new RegExp('\\b(' + sqlKw.map(k => k.replace(' ', '\\s+')).join('|') + ')\\b', 'gi'), m => m.toUpperCase().replace(/\s+/, ' ')))).join('').trim();
          if (a === 'min') return t;
          t = t.replace(new RegExp(' (' + [...BREAK].sort((x, y) => y.length - x.length).join('|') + ')\\b', 'g'), '\n$1');
          return t.replace(/ (AND|OR) /g, '\n  $1 ');
        });
      } },
    { id: 'units', name: 'Data size & time units', icon: '⚖️', desc: 'Convert bytes ↔ KB/MB/GB (1000 and 1024) and seconds ↔ minutes/hours/days.',
      html: `<div class="row"><input class="v" type="number" value="1536"><select class="u">${['B', 'KB', 'MB', 'GB', 'TB', 'KiB', 'MiB', 'GiB', 'TiB', 'ms', 's', 'min', 'h', 'day', 'week'].map(u => `<option>${u}</option>`).join('')}</select></div><pre class="out1"></pre>`,
      init(root) {
        const SIZE = { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4 }, TIME = { ms: 1e-3, s: 1, min: 60, h: 3600, day: 86400, week: 604800 };
        live(root, () => {
          const v = +$(root, '.v').value, u = $(root, '.u').value, T = SIZE[u] ? SIZE : TIME, base = v * T[u];
          $(root, '.out1').textContent = Object.entries(T).map(([k, f]) => `${String(+(base / f).toPrecision(8)).padStart(20)} ${k}`).join('\n');
        });
      } },
    { id: 'keys', name: 'Keyboard event inspector', icon: '⌨️', desc: 'Press any key to see its key, code, keyCode and modifiers — handy for shortcuts and games.',
      html: `<input class="k1" placeholder="Click here and press keys" style="width:100%"><pre class="out1"></pre>`,
      init(root) {
        $(root, '.k1').onkeydown = e => { e.preventDefault(); $(root, '.out1').textContent = `event.key      ${JSON.stringify(e.key)}\nevent.code     ${JSON.stringify(e.code)}\nevent.keyCode  ${e.keyCode} (deprecated)\nmodifiers      ${['ctrlKey', 'shiftKey', 'altKey', 'metaKey'].filter(m => e[m]).join(', ') || 'none'}\nrepeat         ${e.repeat}\n\nif (e.key === ${JSON.stringify(e.key)}) { … }`; };
      } },
    { id: 'contrast', name: 'Contrast checker', icon: '🌗', desc: 'WCAG contrast ratio between a text colour and a background colour.',
      html: `<div class="row"><label>Text <input type="color" class="fg" value="#777777"></label><label>Background <input type="color" class="bg" value="#ffffff"></label></div><div class="prev" style="padding:16px;border-radius:6px;margin:8px 0"><b style="font-size:20px">Large text sample</b><br>Normal body text sample</div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const f = $(root, '.fg').value, b = $(root, '.bg').value, [L1, L2] = [lum(f), lum(b)].sort((x, y) => y - x), r = (L1 + 0.05) / (L2 + 0.05);
          Object.assign($(root, '.prev').style, { color: f, background: b });
          $(root, '.out1').textContent = `ratio ${r.toFixed(2)}:1\nnormal text  AA ${r >= 4.5 ? '✔' : '✖'}   AAA ${r >= 7 ? '✔' : '✖'}\nlarge text   AA ${r >= 3 ? '✔' : '✖'}   AAA ${r >= 4.5 ? '✔' : '✖'}`;
        });
      } },
    { id: 'gitignore', name: '.gitignore builder', icon: '🙈', desc: 'Tick what your project uses and get a ready .gitignore.',
      html: `<div class="row">${['Node', 'Python', 'Windows', 'macOS', 'VS Code / editors', 'Env & secrets', 'Logs', 'Build output'].map((n, i) => `<label><input type="checkbox" data-gi="${i}" ${i < 2 || i === 5 ? 'checked' : ''}> ${n}</label>`).join(' ')}</div><textarea class="out" rows="14" readonly></textarea><div class="row"><button data-copy>Copy</button><button data-edit>Open in editor</button></div>`,
      init(root, api) {
        const G = [['node_modules/', 'npm-debug.log*', '.npm/'], ['__pycache__/', '*.py[cod]', '.venv/', 'venv/', '.pytest_cache/'], ['Thumbs.db', 'Desktop.ini'], ['.DS_Store'], ['.vscode/', '.idea/', '*.swp'], ['.env', '.env.*', '!.env.example', '*.pem', '*.key'], ['*.log', 'logs/'], ['dist/', 'build/', 'out/', 'coverage/']];
        const upd = () => { $(root, '.out').value = [...root.querySelectorAll('[data-gi]')].filter(c => c.checked).map(c => `# ${c.parentNode.textContent.trim()}\n${G[c.dataset.gi].join('\n')}`).join('\n\n') + '\n'; };
        root.querySelectorAll('[data-gi]').forEach(c => (c.onchange = upd)); upd();
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
        $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, 'gitignore');
      } },
    { id: 'wordcount', name: 'Readability checker', icon: '📖', desc: 'Sentence length, long words and the Flesch reading-ease score for docs, READMEs and comments.',
      html: `<textarea class="in" rows="8" placeholder="Paste text"></textarea><pre class="out1"></pre>`,
      init(root) {
        const syl = w => Math.max(1, (w.toLowerCase().replace(/e$/, '').match(/[aeiouy]+/g) || []).length);
        live(root, () => {
          const t = $(root, '.in').value, words = t.match(/[A-Za-z']+/g) || [], sents = Math.max(1, (t.match(/[.!?]+/g) || []).length);
          if (!words.length) return ($(root, '.out1').textContent = 'Paste some English text.');
          const sy = words.reduce((s, w) => s + syl(w), 0), score = 206.835 - 1.015 * (words.length / sents) - 84.6 * (sy / words.length);
          $(root, '.out1').textContent = `words ${words.length} · sentences ${sents} · avg ${(words.length / sents).toFixed(1)} words/sentence\nFlesch reading ease ${score.toFixed(0)}  (${score > 80 ? 'very easy' : score > 60 ? 'plain English' : score > 40 ? 'fairly hard' : 'hard'})\nlong words (4+ syllables): ${[...new Set(words.filter(w => syl(w) >= 4))].slice(0, 20).join(', ') || 'none'}`;
        });
      } },
  );
})();

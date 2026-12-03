// Developer toolbox. Each tool: { id, name, icon, desc, html, init(root, api) } — api = { toast, copy, openInEditor(text, ext), diff(a, b) }.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64e = s => btoa(String.fromCharCode(...enc.encode(s)));
  const b64d = s => dec.decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0)));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const io = (inLabel = 'Input', outLabel = 'Output', buttons = '') => `<label class="tl">${inLabel}</label><textarea class="in" rows="8" spellcheck="false"></textarea>
    <div class="row" style="padding:6px 0">${buttons}<button data-copy>Copy output</button><button data-edit>Open output in editor</button></div>
    <label class="tl">${outLabel}</label><textarea class="out" rows="8" readonly spellcheck="false"></textarea>`;
  const wireIO = (root, api, ext = 'txt') => {
    $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
    $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, ext);
  };
  const toCase = (s, kind) => {
    const words = s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w.toLowerCase());
    const cap = w => w[0].toUpperCase() + w.slice(1);
    return { camel: words.map((w, i) => (i ? cap(w) : w)).join(''), pascal: words.map(cap).join(''), snake: words.join('_'), kebab: words.join('-'),
      constant: words.join('_').toUpperCase(), title: words.map(cap).join(' '), sentence: words.length ? cap(words.join(' ')) : '' }[kind];
  };
  const hexToRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
    }
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
  };
  const LOREM = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  const rand = n => { const lim = 4294967296 - (4294967296 % n); let x; do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= lim); return x % n; }; // rejection sampling: no modulo bias

  window.FORGE_TOOLS = [
    { id: 'json', name: 'JSON formatter', icon: '🧾', desc: 'Validate, pretty-print, minify or sort JSON keys.',
      html: io('JSON', 'Result', '<button class="primary" data-a="fmt">Format</button><button data-a="min">Minify</button><button data-a="sort">Sort keys</button>'),
      init(root, api) {
        wireIO(root, api, 'json');
        const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])])) : v;
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          try {
            const v = JSON.parse($(root, '.in').value);
            $(root, '.out').value = b.dataset.a === 'min' ? JSON.stringify(v) : JSON.stringify(b.dataset.a === 'sort' ? sortKeys(v) : v, null, 2);
          } catch (e) { $(root, '.out').value = '✖ Invalid JSON: ' + e.message; }
        });
      } },
    { id: 'regex', name: 'Regex tester', icon: '🔣', desc: 'Try a regular expression live: highlighted matches and capture groups.',
      html: `<div class="row" style="padding:0 0 6px"><input class="pat" placeholder="pattern, e.g. (\\w+)@(\\w+)\\.com" style="flex:3"><input class="flags" value="g" style="flex:1" placeholder="flags gimsuy"></div>
        <label class="tl">Test text</label><textarea class="in" rows="6" spellcheck="false">Contact ada@math.com or alan@code.com</textarea>
        <label class="tl">Matches</label><div class="hl"></div><pre class="groups"></pre>
        <label class="tl">Replace with (use $1, $2…)</label><input class="rep"><pre class="repout"></pre>`,
      init(root) {
        const upd = () => {
          const text = $(root, '.in').value; let re;
          try { re = new RegExp($(root, '.pat').value, $(root, '.flags').value.includes('g') ? $(root, '.flags').value : $(root, '.flags').value + 'g'); }
          catch (e) { $(root, '.hl').textContent = '✖ ' + e.message; return; }
          if (!$(root, '.pat').value) { $(root, '.hl').textContent = ''; $(root, '.groups').textContent = ''; return; }
          const ms = [...text.matchAll(re)].slice(0, 500);
          let html = '', last = 0;
          for (const m of ms) { html += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; last = m.index + m[0].length; if (!m[0]) break; }
          $(root, '.hl').innerHTML = html + esc(text.slice(last));
          $(root, '.groups').textContent = ms.length + ' match(es)\n' + ms.map((m, i) => `#${i + 1} "${m[0]}" at ${m.index}` + m.slice(1).map((g, j) => `\n   group ${j + 1}: ${g === undefined ? '(none)' : JSON.stringify(g)}`).join('') + (m.groups ? '\n   named: ' + JSON.stringify(m.groups) : '')).join('\n');
          $(root, '.repout').textContent = $(root, '.rep').value ? text.replace(re, $(root, '.rep').value) : '';
        };
        root.addEventListener('input', upd); upd();
      } },
    { id: 'base64', name: 'Base64', icon: '🔤', desc: 'Encode or decode Base64 (UTF-8 safe, accepts URL-safe input).',
      html: io('Text', 'Result', '<button class="primary" data-a="e">Encode</button><button data-a="d">Decode</button><button data-a="u">Encode URL-safe</button>'),
      init(root, api) {
        wireIO(root, api);
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const v = $(root, '.in').value;
          try { $(root, '.out').value = b.dataset.a === 'd' ? b64d(v) : b.dataset.a === 'u' ? b64e(v).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : b64e(v); }
          catch (e) { $(root, '.out').value = '✖ Not valid Base64'; }
        });
      } },
    { id: 'url', name: 'URL encode / decode', icon: '🔗', desc: 'Percent-encode text for URLs, or decode it. Also splits a full URL into parts.',
      html: io('Text or URL', 'Result', '<button class="primary" data-a="e">Encode component</button><button data-a="d">Decode</button><button data-a="p">Parse URL</button>'),
      init(root, api) {
        wireIO(root, api);
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const v = $(root, '.in').value;
          try {
            if (b.dataset.a === 'e') $(root, '.out').value = encodeURIComponent(v);
            else if (b.dataset.a === 'd') $(root, '.out').value = decodeURIComponent(v.replace(/\+/g, ' '));
            else { const u = new URL(v); $(root, '.out').value = JSON.stringify({ protocol: u.protocol, host: u.host, pathname: u.pathname, query: Object.fromEntries(u.searchParams), hash: u.hash }, null, 2); }
          } catch (e) { $(root, '.out').value = '✖ ' + e.message; }
        });
      } },
    { id: 'hash', name: 'Hash generator', icon: '#️⃣', desc: 'SHA-1 / SHA-256 / SHA-384 / SHA-512 of text (hex). Do not use plain hashes to store passwords.',
      html: io('Text', 'Hashes', '<button class="primary" data-a="h">Hash</button>'),
      init(root, api) {
        wireIO(root, api);
        $(root, '[data-a]').onclick = async () => {
          const data = enc.encode($(root, '.in').value), out = [];
          for (const alg of ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512']) out.push(alg + ': ' + [...new Uint8Array(await crypto.subtle.digest(alg, data))].map(b => b.toString(16).padStart(2, '0')).join(''));
          $(root, '.out').value = out.join('\n');
        };
      } },
    { id: 'uuid', name: 'UUID generator', icon: '🆔', desc: 'Random version-4 UUIDs from the secure random generator.',
      html: `<div class="row" style="padding:0 0 6px">How many <input class="n" type="number" value="5" min="1" max="1000" style="width:90px"><label class="chk"><input type="checkbox" class="up"> UPPERCASE</label><button class="primary" data-a>Generate</button><button data-copy>Copy</button><button data-edit>Open in editor</button></div><textarea class="out" rows="14" readonly></textarea>`,
      init(root, api) {
        wireIO(root, api);
        const gen = () => { const n = Math.min(1000, Math.max(1, +$(root, '.n').value || 1)); $(root, '.out').value = Array.from({ length: n }, () => crypto.randomUUID()).map(u => ($(root, '.up').checked ? u.toUpperCase() : u)).join('\n'); };
        $(root, '[data-a]').onclick = gen; gen();
      } },
    { id: 'password', name: 'Password generator', icon: '🔑', desc: 'Strong random passwords using crypto.getRandomValues. Nothing leaves your PC.',
      html: `<div class="row" style="padding:0 0 6px">Length <input class="len" type="number" value="20" min="4" max="256" style="width:80px">
        <label class="chk"><input type="checkbox" class="lo" checked> a-z</label><label class="chk"><input type="checkbox" class="upc" checked> A-Z</label><label class="chk"><input type="checkbox" class="dg" checked> 0-9</label><label class="chk"><input type="checkbox" class="sy" checked> symbols</label><label class="chk"><input type="checkbox" class="amb"> no look-alikes (Il1O0)</label>
        <button class="primary" data-a>Generate</button><button data-copy>Copy</button></div><textarea class="out" rows="6" readonly></textarea><p class="info ent"></p>`,
      init(root, api) {
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value.split('\n')[0]);
        const gen = () => {
          let set = ($(root, '.lo').checked ? 'abcdefghijklmnopqrstuvwxyz' : '') + ($(root, '.upc').checked ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '') + ($(root, '.dg').checked ? '0123456789' : '') + ($(root, '.sy').checked ? '!@#$%^&*()-_=+[]{};:,.?/~' : '');
          if ($(root, '.amb').checked) set = set.replace(/[Il1O0]/g, '');
          if (!set) return ($(root, '.out').value = 'Pick at least one character set.');
          const len = Math.min(256, Math.max(4, +$(root, '.len').value || 20));
          $(root, '.out').value = Array.from({ length: 5 }, () => Array.from({ length: len }, () => set[rand(set.length)]).join('')).join('\n');
          $(root, '.ent').textContent = `≈ ${Math.round(len * Math.log2(set.length))} bits of entropy each (80+ is strong).`;
        };
        $(root, '[data-a]').onclick = gen; gen();
      } },
    { id: 'color', name: 'Color converter', icon: '🎨', desc: 'HEX ↔ RGB ↔ HSL with a live preview and contrast check against black/white text.',
      html: `<div class="row" style="padding:0 0 6px"><input type="color" class="pick" value="#05d9e8"><input class="hex" value="#05d9e8" style="width:110px"></div><div class="swatch" style="height:60px;border-radius:6px;border:1px solid var(--line);display:flex;align-items:center;justify-content:space-around;font-weight:bold"><span style="color:#000">Black text</span><span style="color:#fff">White text</span></div><pre class="vals"></pre>`,
      init(root) {
        const lum = rgb => { const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        const upd = hex => {
          if (!/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return;
          const rgb = hexToRgb(hex), [h, s, l] = rgbToHsl(...rgb), full = '#' + rgb.map(x => x.toString(16).padStart(2, '0')).join(''), L = lum(rgb);
          $(root, '.pick').value = full; $(root, '.swatch').style.background = full;
          $(root, '.vals').textContent = `HEX  ${full}\nRGB  rgb(${rgb.join(', ')})\nHSL  hsl(${h}, ${s}%, ${l}%)\nContrast vs black: ${((L + 0.05) / 0.05).toFixed(2)}:1\nContrast vs white: ${(1.05 / (L + 0.05)).toFixed(2)}:1\n(WCAG AA needs 4.5:1 for normal text)`;
        };
        $(root, '.pick').oninput = e => { $(root, '.hex').value = e.target.value; upd(e.target.value); };
        $(root, '.hex').oninput = e => upd(e.target.value.trim());
        upd('#05d9e8');
      } },
    { id: 'time', name: 'Timestamp converter', icon: '⏱️', desc: 'Unix seconds / milliseconds ↔ ISO 8601, UTC and your local time.',
      html: `<div class="row" style="padding:0 0 6px"><input class="in1" placeholder="1700000000, 1700000000000, or 2024-05-01T12:00:00Z" style="flex:1"><button class="primary" data-a>Convert</button><button data-now>Now</button></div><pre class="out1"></pre>`,
      init(root) {
        const conv = () => {
          const v = $(root, '.in1').value.trim();
          const d = /^-?\d+$/.test(v) ? new Date(v.length > 11 ? +v : +v * 1000) : new Date(v);
          $(root, '.out1').textContent = isNaN(d) ? '✖ Unrecognised date' : `Unix seconds   ${Math.floor(d / 1000)}\nUnix ms        ${+d}\nISO 8601 (UTC) ${d.toISOString()}\nUTC            ${d.toUTCString()}\nLocal          ${d.toString()}\nRelative       ${Math.round((d - Date.now()) / 86400000)} days from now`;
        };
        $(root, '[data-a]').onclick = conv; $(root, '[data-now]').onclick = () => { $(root, '.in1').value = String(Math.floor(Date.now() / 1000)); conv(); };
        $(root, '.in1').onkeydown = e => e.key === 'Enter' && conv();
      } },
    { id: 'diff', name: 'Text diff', icon: '↔️', desc: 'Compare two blocks of text side by side in the diff editor.',
      html: `<div style="display:flex;gap:8px"><div style="flex:1"><label class="tl">Original</label><textarea class="a" rows="14"></textarea></div><div style="flex:1"><label class="tl">Changed</label><textarea class="b" rows="14"></textarea></div></div><div class="row" style="padding:6px 0"><button class="primary" data-a>Compare</button></div>`,
      init(root, api) { $(root, '[data-a]').onclick = () => api.diff($(root, '.a').value, $(root, '.b').value); } },
    { id: 'case', name: 'Case converter', icon: '🔠', desc: 'camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case…',
      html: `<input class="in1" placeholder="Type something like: user profile id" value="user profile id"><pre class="out1"></pre>`,
      init(root) {
        const upd = () => { const v = $(root, '.in1').value; $(root, '.out1').textContent = ['camel', 'pascal', 'snake', 'kebab', 'constant', 'title', 'sentence'].map(k => k.padEnd(9) + ' ' + toCase(v, k)).join('\n') + '\nupper     ' + v.toUpperCase() + '\nlower     ' + v.toLowerCase(); };
        $(root, '.in1').oninput = upd; upd();
      } },
    { id: 'lorem', name: 'Lorem ipsum', icon: '📜', desc: 'Placeholder text for layouts.',
      html: `<div class="row" style="padding:0 0 6px">Paragraphs <input class="n" type="number" value="3" min="1" max="50" style="width:70px"><button class="primary" data-a>Generate</button><button data-copy>Copy</button><button data-edit>Open in editor</button></div><textarea class="out" rows="14" readonly></textarea>`,
      init(root, api) {
        wireIO(root, api, 'md');
        const para = first => { const n = 40 + rand(40), w = Array.from({ length: n }, (_, i) => (first && i < 8 ? LOREM[i] : LOREM[rand(LOREM.length)])); return w.join(' ').replace(/^./, c => c.toUpperCase()) + '.'; };
        const gen = () => { $(root, '.out').value = Array.from({ length: Math.min(50, +$(root, '.n').value || 1) }, (_, i) => para(i === 0)).join('\n\n'); };
        $(root, '[data-a]').onclick = gen; gen();
      } },
    { id: 'jwt', name: 'JWT decoder', icon: '🎫', desc: 'Read a JSON Web Token’s header and payload. It does NOT verify the signature.',
      html: io('Token', 'Decoded', '<button class="primary" data-a>Decode</button>'),
      init(root, api) {
        wireIO(root, api, 'json');
        $(root, '[data-a]').onclick = () => {
          try {
            const [h, p] = $(root, '.in').value.trim().split('.');
            const payload = JSON.parse(b64d(p)), when = k => (payload[k] ? `\n${k}: ${new Date(payload[k] * 1000).toISOString()}` : '');
            $(root, '.out').value = 'HEADER\n' + JSON.stringify(JSON.parse(b64d(h)), null, 2) + '\n\nPAYLOAD\n' + JSON.stringify(payload, null, 2) + when('iat') + when('nbf') + when('exp') + (payload.exp ? (payload.exp * 1000 < Date.now() ? '  (EXPIRED)' : '  (valid time)') : '') + '\n\n⚠ Signature not verified.';
          } catch (e) { $(root, '.out').value = '✖ Not a valid JWT'; }
        };
      } },
    { id: 'base', name: 'Number base converter', icon: '🔢', desc: 'Binary / octal / decimal / hex, any size (BigInt), plus bit length.',
      html: `<div class="row" style="padding:0 0 6px"><input class="in1" value="255" style="flex:1"><select class="from"><option value="10">from decimal</option><option value="2">from binary</option><option value="8">from octal</option><option value="16">from hex</option></select></div><pre class="out1"></pre>`,
      init(root) {
        const upd = () => {
          const raw = $(root, '.in1').value.trim().replace(/^0[xbo]/i, '').replace(/[_\s]/g, ''), base = +$(root, '.from').value;
          const digits = '0123456789abcdef'.slice(0, base);
          if (!raw || ![...raw.toLowerCase()].every(c => digits.includes(c))) return ($(root, '.out1').textContent = '✖ Not a valid base-' + base + ' number');
          const n = [...raw.toLowerCase()].reduce((acc, c) => acc * BigInt(base) + BigInt(digits.indexOf(c)), 0n);
          $(root, '.out1').textContent = `decimal ${n.toString(10)}\nhex     0x${n.toString(16)}\noctal   0o${n.toString(8)}\nbinary  0b${n.toString(2)}\nbits    ${n.toString(2).length}`;
        };
        root.addEventListener('input', upd); upd();
      } },
    { id: 'stats', name: 'Text statistics', icon: '📊', desc: 'Characters, words, lines, UTF-8 bytes, reading time, most frequent words.',
      html: `<textarea class="in" rows="10" placeholder="Paste text…"></textarea><pre class="out1"></pre>`,
      init(root) {
        const upd = () => {
          const t = $(root, '.in').value, words = t.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
          const f = {}; for (const w of words) f[w] = (f[w] || 0) + 1;
          const top = Object.entries(f).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w, n]) => `${w} (${n})`).join(', ');
          $(root, '.out1').textContent = `characters ${[...t].length}\nno spaces  ${t.replace(/\s/g, '').length}\nwords      ${words.length}\nlines      ${t ? t.split('\n').length : 0}\nUTF-8 bytes ${enc.encode(t).length}\nreading    ~${Math.max(1, Math.round(words.length / 230))} min\ntop words  ${top}`;
        };
        $(root, '.in').oninput = upd; upd();
      } },
    { id: 'lines', name: 'Line tools', icon: '📃', desc: 'Sort, reverse, dedupe, trim, shuffle or number lines.',
      html: io('Lines', 'Result', ['sort A→Z', 'sort Z→A', 'sort numeric', 'dedupe', 'reverse', 'trim', 'remove empty', 'shuffle', 'number'].map(a => `<button data-a="${a}">${a}</button>`).join('')),
      init(root, api) {
        wireIO(root, api);
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          let L = $(root, '.in').value.split('\n');
          const a = b.dataset.a;
          if (a === 'sort A→Z') L.sort((x, y) => x.localeCompare(y));
          if (a === 'sort Z→A') L.sort((x, y) => y.localeCompare(x));
          if (a === 'sort numeric') L.sort((x, y) => parseFloat(x) - parseFloat(y));
          if (a === 'dedupe') L = [...new Set(L)];
          if (a === 'reverse') L.reverse();
          if (a === 'trim') L = L.map(l => l.trim());
          if (a === 'remove empty') L = L.filter(l => l.trim());
          if (a === 'shuffle') for (let i = L.length - 1; i > 0; i--) { const j = rand(i + 1); [L[i], L[j]] = [L[j], L[i]]; }
          if (a === 'number') L = L.map((l, i) => `${i + 1}. ${l}`);
          $(root, '.out').value = L.join('\n');
        });
      } },
    { id: 'entities', name: 'HTML entities', icon: '🏷️', desc: 'Escape text for safe HTML, or unescape entities.',
      html: io('Text', 'Result', '<button class="primary" data-a="e">Escape</button><button data-a="d">Unescape</button>'),
      init(root, api) {
        wireIO(root, api, 'html');
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const v = $(root, '.in').value;
          $(root, '.out').value = b.dataset.a === 'e' ? v.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
            : new DOMParser().parseFromString('<!doctype html><body>' + v.replace(/</g, '&lt;'), 'text/html').body.textContent;
        });
      } },
    { id: 'csv2md', name: 'CSV → Markdown / JSON', icon: '📑', desc: 'Turn CSV (handles quoted fields) into a Markdown table or JSON objects.',
      html: io('CSV (first row = headers)', 'Result', '<button class="primary" data-a="md">To Markdown table</button><button data-a="json">To JSON</button>'),
      init(root, api) {
        wireIO(root, api);
        const parse = text => {
          const rows = [[]]; let f = '', q = false;
          for (let i = 0; i < text.length; i++) {
            const c = text[i];
            if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
            else if (c === '"') q = true;
            else if (c === ',') { rows.at(-1).push(f); f = ''; }
            else if (c === '\n') { rows.at(-1).push(f.replace(/\r$/, '')); f = ''; rows.push([]); }
            else f += c;
          }
          rows.at(-1).push(f);
          return rows.filter(r => r.some(x => x !== ''));
        };
        root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          const [head = [], ...rows] = parse($(root, '.in').value);
          $(root, '.out').value = b.dataset.a === 'json' ? JSON.stringify(rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))), null, 2)
            : ['| ' + head.join(' | ') + ' |', '| ' + head.map(() => '---').join(' | ') + ' |', ...rows.map(r => '| ' + head.map((_, i) => (r[i] ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|')).join(' | ') + ' |')].join('\n');
        });
      } },
    { id: 'unicode', name: 'Character inspector', icon: '🔍', desc: 'See each character’s Unicode code point, UTF-8 bytes and escape sequences — great for invisible/odd characters.',
      html: `<input class="in1" value="Héllo 👋"><pre class="out1"></pre>`,
      init(root) {
        const upd = () => {
          $(root, '.out1').textContent = [...$(root, '.in1').value].slice(0, 300).map(ch => {
            const cp = ch.codePointAt(0);
            return `${JSON.stringify(ch).padEnd(6)} U+${cp.toString(16).toUpperCase().padStart(4, '0')}  dec ${String(cp).padEnd(7)} utf-8 ${[...enc.encode(ch)].map(b => b.toString(16).padStart(2, '0')).join(' ').padEnd(12)} js "\\u{${cp.toString(16)}}"  html &#${cp};`;
          }).join('\n');
        };
        $(root, '.in1').oninput = upd; upd();
      } },
    { id: 'cron', name: 'Cron explainer', icon: '🗓️', desc: 'Explain a 5-field cron expression (minute hour day month weekday).',
      html: `<input class="in1" value="*/15 9-17 * * 1-5"><pre class="out1"></pre>`,
      init(root) {
        const names = ['minute', 'hour', 'day of month', 'month', 'day of week'];
        const part = (f, i) => f === '*' ? `every ${names[i]}` : f.startsWith('*/') ? `every ${f.slice(2)} ${names[i]}s` : f.split(',').map(x => (x.includes('-') ? `${names[i]} ${x.replace('-', ' through ')}` : `${names[i]} ${x}`)).join(' and ');
        const upd = () => {
          const fs = $(root, '.in1').value.trim().split(/\s+/);
          $(root, '.out1').textContent = fs.length !== 5 ? '✖ Expected 5 fields: minute hour day-of-month month day-of-week' : fs.map((f, i) => `${names[i].padEnd(13)} ${f.padEnd(10)} → ${part(f, i)}`).join('\n') + '\n\nDay of week: 0 or 7 = Sunday, 1 = Monday … 6 = Saturday.';
        };
        $(root, '.in1').oninput = upd; upd();
      } },
  ];
})();

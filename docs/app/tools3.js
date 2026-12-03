// More developer tools (Nova Code Forge 7.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const rnd = n => { const lim = 4294967296 - (4294967296 % n); let x; do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= lim); return x % n; };
  const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const words3 = n => [n >= 100 ? ONES[Math.floor(n / 100)] + ' hundred' : '', n % 100 < 20 ? ONES[n % 100] : TENS[Math.floor(n % 100 / 10)] + (n % 10 ? '-' + ONES[n % 10] : '')].filter(Boolean).join(' and ');
  const toWords = n => {
    if (!Number.isSafeInteger(n)) throw new Error('whole numbers only');
    if (n === 0) return 'zero';
    if (n < 0) return 'minus ' + toWords(-n);
    const scale = ['', ' thousand', ' million', ' billion', ' trillion', ' quadrillion'], parts = [];
    for (let i = 0; n > 0; i++, n = Math.floor(n / 1000)) if (n % 1000) parts.unshift(words3(n % 1000) + scale[i]);
    return parts.join(', ');
  };
  const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const ZONES = ['UTC', 'America/Los_Angeles', 'America/Denver', 'America/Chicago', 'America/New_York', 'America/Sao_Paulo', 'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Africa/Lagos', 'Africa/Johannesburg', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Shanghai', 'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Auckland'];
  const hsl2hex = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))); return '#' + [f(0), f(8), f(4)].map(x => x.toString(16).padStart(2, '0')).join(''); };
  const hex2hsl = hex => { const n = parseInt(hex.slice(1), 16); let [r, g, b] = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; } return [h, s * 100, l * 100]; };
  const jsonPath = (obj, path) => {
    const toks = path.replace(/^\$\.?/, '').match(/[^.[\]]+|\[\*\]|\[\d+\]/g) || [];
    let cur = [obj];
    for (const t of toks) cur = cur.flatMap(v => (t === '[*]' || t === '*' ? (v && typeof v === 'object' ? Object.values(v) : []) : /^\[\d+\]$/.test(t) ? (Array.isArray(v) && t.slice(1, -1) < v.length ? [v[+t.slice(1, -1)]] : []) : v && typeof v === 'object' && t in v ? [v[t]] : []));
    return cur;
  };

  window.FORGE_TOOLS.push(
    { id: 'subnet', name: 'IP subnet calculator', icon: '🌐', desc: 'CIDR like 192.168.1.0/24 → network, broadcast, host range, mask and host count.',
      html: `<input class="in1" value="192.168.1.10/24"><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const m = $(root, '.in1').value.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/);
          if (!m || m.slice(1, 5).some(x => +x > 255) || +m[5] > 32) throw new Error('Use the form a.b.c.d/n, e.g. 10.0.0.0/8');
          const ip = m.slice(1, 5).reduce((a, x) => a * 256 + +x, 0), bits = +m[5], mask = bits ? (2 ** 32 - 2 ** (32 - bits)) : 0;
          const net = Math.floor(ip / 2 ** (32 - bits)) * 2 ** (32 - bits), bc = net + 2 ** (32 - bits) - 1, q = v => [24, 16, 8, 0].map(s => Math.floor(v / 2 ** s) % 256).join('.');
          const hosts = bits >= 31 ? 2 ** (32 - bits) : 2 ** (32 - bits) - 2;
          $(root, '.out1').textContent = `network     ${q(net)}/${bits}\nmask        ${q(mask)}\nbroadcast   ${q(bc)}\nhosts       ${bits >= 31 ? q(net) + ' – ' + q(bc) : q(net + 1) + ' – ' + q(bc - 1)}\nusable      ${hosts.toLocaleString()}\nprivate     ${/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(q(ip)) ? 'yes (RFC 1918)' : 'no'}`;
        });
      } },
    { id: 'tz', name: 'Time zone converter', icon: '🕰️', desc: 'See one moment in many time zones — for scheduling calls and reading logs.',
      html: `<div class="row"><input type="datetime-local" class="dt"><select class="z">${ZONES.map(z => `<option>${z}</option>`).join('')}</select></div><pre class="out1"></pre>`,
      init(root) {
        const d = new Date(); d.setSeconds(0, 0); $(root, '.dt').value = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
        $(root, '.z').value = Intl.DateTimeFormat().resolvedOptions().timeZone; if (!$(root, '.z').value) $(root, '.z').value = 'UTC';
        live(root, () => {
          const v = $(root, '.dt').value, z = $(root, '.z').value; if (!v) return;
          const guess = new Date(v + 'Z'), off = d2 => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d2).map(x => [x.type, x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - d2; };
          const t = new Date(guess - off(guess));
          $(root, '.out1').textContent = ZONES.map(zz => `${zz.padEnd(22)} ${t.toLocaleString('en-GB', { timeZone: zz, weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}`).join('\n') + `\n\nISO (UTC)              ${t.toISOString()}`;
        });
      } },
    { id: 'datediff', name: 'Date calculator', icon: '📆', desc: 'Days between two dates, weekdays only, and add/subtract days.',
      html: `<div class="row"><input type="date" class="a"><input type="date" class="b"><label>± days <input type="number" class="n" value="30" style="width:80px"></label></div><pre class="out1"></pre>`,
      init(root) {
        const t = new Date().toISOString().slice(0, 10); $(root, '.a').value = t; $(root, '.b').value = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
        live(root, () => {
          const a = new Date($(root, '.a').value + 'T00:00:00Z'), b = new Date($(root, '.b').value + 'T00:00:00Z'), n = +$(root, '.n').value || 0;
          if (isNaN(a) || isNaN(b)) throw new Error('Pick two dates');
          const days = Math.round((b - a) / 864e5); let wd = 0;
          for (let d = new Date(Math.min(a, b)); d < Math.max(a, b); d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() % 6) wd++;
          const add = new Date(+a + n * 864e5);
          $(root, '.out1').textContent = `between     ${days} days (${(days / 7).toFixed(1)} weeks)\nweekdays    ${wd} (Mon–Fri, end date excluded)\nstart + ${n}   ${add.toISOString().slice(0, 10)} (${add.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' })})`;
        });
      } },
    { id: 'roman', name: 'Roman numerals', icon: '🏛️', desc: 'Number ↔ Roman numerals (1–3999), with validation.',
      html: `<input class="in1" value="2026"><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const v = $(root, '.in1').value.trim().toUpperCase();
          if (/^\d+$/.test(v)) { let n = +v; if (n < 1 || n > 3999) throw new Error('1 to 3999 only'); let r = ''; for (const [k, s] of ROMAN) while (n >= k) { r += s; n -= k; } return ($(root, '.out1').textContent = r); }
          if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(v) || !v) throw new Error('Not a valid Roman numeral');
          let n = 0, s = v; for (const [k, r] of ROMAN) while (s.startsWith(r)) { n += k; s = s.slice(r.length); }
          $(root, '.out1').textContent = String(n);
        });
      } },
    { id: 'palette', name: 'Colour palette generator', icon: '🎨', desc: 'From one colour make complementary, triadic, analogous palettes and tints/shades, with CSS variables.',
      html: `<div class="row"><input type="color" class="c" value="#3b82f6"><select class="m"><option>analogous</option><option>complementary</option><option>triadic</option><option>tints & shades</option></select></div><div class="sw" style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const [h, s, l] = hex2hsl($(root, '.c').value), m = $(root, '.m').value;
          const cols = m === 'analogous' ? [-40, -20, 0, 20, 40].map(d => hsl2hex((h + d + 360) % 360, s, l)) : m === 'complementary' ? [0, 180].flatMap(d => [hsl2hex((h + d) % 360, s, Math.min(90, l + 15)), hsl2hex((h + d) % 360, s, l)]) : m === 'triadic' ? [0, 120, 240].map(d => hsl2hex((h + d) % 360, s, l)) : [90, 75, 60, 45, 30, 15].map(L => hsl2hex(h, s, L));
          $(root, '.sw').innerHTML = cols.map(c => `<div title="${c}" style="width:64px;height:48px;border-radius:6px;background:${c};border:1px solid #0003"></div>`).join('');
          $(root, '.out1').textContent = ':root {\n' + cols.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n') + '\n}';
        });
      } },
    { id: 'cssunits', name: 'CSS unit converter', icon: '📏', desc: 'px ↔ rem/em ↔ pt ↔ % with your root font size.',
      html: `<div class="row"><input class="v" type="number" value="24"><select class="u"><option>px</option><option>rem</option><option>pt</option><option>%</option></select><label>root font <input class="r" type="number" value="16" style="width:70px">px</label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const v = +$(root, '.v').value, r = +$(root, '.r').value || 16, u = $(root, '.u').value;
          const px = u === 'px' ? v : u === 'rem' ? v * r : u === 'pt' ? v * 4 / 3 : v / 100 * r;
          $(root, '.out1').textContent = `${+px.toFixed(3)} px\n${+(px / r).toFixed(4)} rem (and em at the root)\n${+(px * 0.75).toFixed(3)} pt\n${+(px / r * 100).toFixed(2)} %  (of the root font size)\n\nTip: use rem for font sizes so text respects the user’s browser setting.`;
        });
      } },
    { id: 'md2html', name: 'Markdown → HTML', icon: '🔄', desc: 'Convert Markdown to HTML with a live preview.',
      html: `<textarea class="in" rows="8"># Hello\n\nSome **bold** text and a [link](https://example.com).\n\n- one\n- two</textarea><div class="row" style="padding:6px 0"><button data-copy>Copy HTML</button><button data-edit>Open HTML in editor</button></div><div class="pv" style="border:1px solid var(--line);border-radius:6px;padding:10px;max-height:240px;overflow:auto"></div><textarea class="out" rows="6" readonly></textarea>`,
      init(root, api) {
        const upd = () => { const h = window.marked ? marked.parse($(root, '.in').value) : esc($(root, '.in').value); $(root, '.out').value = h; if (!$(root, '.pv').firstElementChild) $(root, '.pv').innerHTML = '<iframe sandbox style="width:100%;height:260px;border:0;background:#fff" title="Markdown preview"></iframe>'; $(root, '.pv').firstElementChild.srcdoc = '<meta charset="utf-8"><style>body{font:14px/1.5 system-ui;margin:8px;color:#222}</style>' + h; };
        $(root, '.in').oninput = upd; upd();
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
        $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, 'html');
      } },
    { id: 'pwcheck', name: 'Password strength meter', icon: '🛡️', desc: 'Estimate how long a password would take to guess. Nothing is stored or sent.',
      html: `<input class="in1" type="password" placeholder="Type a password" autocomplete="off"><label><input type="checkbox" class="show"> show</label><pre class="out1"></pre>`,
      init(root) {
        $(root, '.show').onchange = e => ($(root, '.in1').type = e.target.checked ? 'text' : 'password');
        live(root, () => {
          const p = $(root, '.in1').value; if (!p) return ($(root, '.out1').textContent = 'Type something to test it.');
          const pool = (/[a-z]/.test(p) ? 26 : 0) + (/[A-Z]/.test(p) ? 26 : 0) + (/\d/.test(p) ? 10 : 0) + (/[^a-zA-Z\d]/.test(p) ? 33 : 0);
          let bits = p.length * Math.log2(pool || 1);
          const weak = /^(password|123456|qwerty|letmein|admin|welcome|iloveyou)/i.test(p) || /(.)\1{3,}/.test(p) || /(0123|1234|2345|abcd|qwer)/i.test(p);
          if (weak) bits = Math.min(bits, 20);
          const secs = 2 ** bits / 1e10, t = secs < 1 ? 'instantly' : secs < 3600 ? Math.round(secs / 60) + ' minutes' : secs < 86400 * 365 ? Math.round(secs / 86400) + ' days' : secs < 3.15e7 * 1e6 ? Math.round(secs / 3.15e7).toLocaleString() + ' years' : 'millions of years+';
          $(root, '.out1').textContent = `length ${p.length} · character pool ${pool} · about ${Math.round(bits)} bits\n${bits < 40 ? '🔴 weak' : bits < 60 ? '🟠 fair' : bits < 80 ? '🟢 strong' : '💪 very strong'} — a fast offline attack (10 billion guesses/s) needs ${t}${weak ? '\n⚠ contains a common pattern' : ''}\n\nBest: a long passphrase of 4+ random words, unique per site, in a password manager.`;
        });
      } },
    { id: 'picker', name: 'Random picker & dice', icon: '🎲', desc: 'Pick from a list, shuffle it, roll dice (e.g. 2d6+1) or flip a coin — cryptographically random.',
      html: `<textarea class="in" rows="5">Ada\nGrace\nLinus\nMargaret</textarea><div class="row" style="padding:6px 0"><button class="primary" data-p="pick">Pick one</button><button data-p="shuffle">Shuffle</button><input class="dice" value="2d6" style="width:80px"><button data-p="roll">Roll</button><button data-p="coin">Flip coin</button></div><pre class="out1"></pre>`,
      init(root) {
        root.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => {
          const items = $(root, '.in').value.split('\n').map(s => s.trim()).filter(Boolean), o = $(root, '.out1');
          if (b.dataset.p === 'pick') o.textContent = items.length ? '👉 ' + items[rnd(items.length)] : 'Add some lines first.';
          if (b.dataset.p === 'shuffle') { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } o.textContent = a.map((x, i) => `${i + 1}. ${x}`).join('\n'); }
          if (b.dataset.p === 'coin') o.textContent = rnd(2) ? '🪙 Heads' : '🪙 Tails';
          if (b.dataset.p === 'roll') { const m = $(root, '.dice').value.trim().match(/^(\d*)d(\d+)([+-]\d+)?$/i); if (!m || +m[2] < 2 || +(m[1] || 1) > 100) return (o.textContent = 'Use NdS+M, e.g. 3d6 or d20+2'); const rolls = Array.from({ length: +(m[1] || 1) }, () => 1 + rnd(+m[2])); o.textContent = `🎲 ${rolls.join(' + ')}${m[3] ? ' ' + m[3] : ''} = ${rolls.reduce((a, c) => a + c, 0) + +(m[3] || 0)}`; }
        }));
      } },
    { id: 'rxreplace', name: 'Regex find & replace', icon: '🪄', desc: 'Replace with a regular expression, using $1, $2… for groups. Shows a live result.',
      html: `<div class="row"><input class="re" value="(\\w+)@(\\w+)\\.com" placeholder="pattern"><input class="fl" value="g" style="width:60px" placeholder="flags"><input class="rp" value="$1 at $2" placeholder="replacement"></div><textarea class="in" rows="6">ada@example.com, grace@navy.com</textarea><pre class="out1"></pre>`,
      init(root) { live(root, () => { const re = new RegExp($(root, '.re').value, $(root, '.fl').value); const t = $(root, '.in').value; $(root, '.out1').textContent = t.replace(re, $(root, '.rp').value) + `\n\n${(t.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')) || []).length} match(es)`; }); } },
    { id: 'numwords', name: 'Number to words', icon: '🔢', desc: 'Write numbers out in English words (cheques, accessibility, practice).',
      html: `<input class="in1" value="1234567"><pre class="out1"></pre>`,
      init(root) { live(root, () => { const v = $(root, '.in1').value.replace(/[,\s_]/g, ''); if (!/^-?\d+$/.test(v)) throw new Error('Whole numbers only'); $(root, '.out1').textContent = toWords(+v); }); } },
    { id: 'jsonpath', name: 'JSON path query', icon: '🧭', desc: 'Pull values out of JSON with paths like $.users[*].name or items[0].price.',
      html: `<input class="p" value="$.users[*].name"><textarea class="in" rows="8">{ "users": [ { "name": "Ada", "age": 36 }, { "name": "Linus", "age": 28 } ] }</textarea><pre class="out1"></pre>`,
      init(root) { live(root, () => { const r = jsonPath(JSON.parse($(root, '.in').value), $(root, '.p').value.trim()); $(root, '.out1').textContent = `${r.length} result(s)\n` + JSON.stringify(r, null, 2); }); } },
  );
})();

// More developer tools (Nova Code Forge 8.0). Same shape as tools.js.
(() => {
  const stripAll = (s, re) => { let p; do { p = s; s = s.replace(re, ''); } while (s !== p); return s; }; // repeat until stable
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const RX = [
    [/^\\d/, 'a digit 0–9'], [/^\\D/, 'any non-digit'], [/^\\w/, 'a word character (letter, digit or _)'], [/^\\W/, 'any non-word character'], [/^\\s/, 'whitespace (space, tab, newline)'], [/^\\S/, 'any non-whitespace'],
    [/^\\b/, 'a word boundary'], [/^\\./, 'a literal "."'], [/^\\(.)/, m => `a literal "${m[1]}"`], [/^\^/, 'start of the text (or line with m)'], [/^\$/, 'end of the text (or line with m)'], [/^\./, 'any character except newline'],
    [/^\[\^([^\]]*)\]/, m => `any character NOT in [${m[1]}]`], [/^\[([^\]]*)\]/, m => `one character from [${m[1]}]`], [/^\(\?:/, 'start of a non-capturing group'], [/^\(\?=/, 'lookahead: followed by…'], [/^\(\?!/, 'negative lookahead: not followed by…'],
    [/^\(\?<(\w+)>/, m => `start of capture group "${m[1]}"`], [/^\(/, 'start of a capture group'], [/^\)/, 'end of group'], [/^\|/, 'OR'],
    [/^\{(\d+)\}/, m => `…exactly ${m[1]} times`], [/^\{(\d+),\}/, m => `…${m[1]} or more times`], [/^\{(\d+),(\d+)\}/, m => `…between ${m[1]} and ${m[2]} times`],
    [/^\*\?/, '…zero or more times (as few as possible)'], [/^\+\?/, '…one or more times (as few as possible)'], [/^\*/, '…zero or more times'], [/^\+/, '…one or more times'], [/^\?/, '…optional (zero or one)'],
  ];
  const explainRx = src => { const out = []; let s = src; while (s) { let hit = false; for (const [re, d] of RX) { const m = s.match(re); if (m) { out.push([m[0], typeof d === 'function' ? d(m) : d]); s = s.slice(m[0].length); hit = true; break; } } if (!hit) { out.push([s[0], `the letter/character "${s[0]}"`]); s = s.slice(1); } } return out; };
  const nextCron = (expr, count) => {
    const f = expr.trim().split(/\s+/); if (f.length !== 5) throw new Error('need 5 fields');
    const parse = (v, lo, hi) => { const set = new Set(); for (const part of v.split(',')) { const [r, st] = part.split('/'); const step = +st || 1; let [a, b] = r === '*' ? [lo, hi] : r.split('-').map(Number); if (b === undefined) b = st ? hi : a; if (isNaN(a) || isNaN(b)) throw new Error('bad field ' + v); for (let x = a; x <= b; x += step) set.add(x); } return set; };
    const [mi, ho, dm, mo, dw] = [parse(f[0], 0, 59), parse(f[1], 0, 23), parse(f[2], 1, 31), parse(f[3], 1, 12), parse(f[4], 0, 7)];
    if (dw.has(7)) dw.add(0);
    const out = [], d = new Date(); d.setSeconds(0, 0); d.setMinutes(d.getMinutes() + 1);
    for (let i = 0; i < 600000 && out.length < count; i++, d.setMinutes(d.getMinutes() + 1)) {
      const dayOk = (f[2] === '*' || f[4] === '*') ? dm.has(d.getDate()) && dw.has(d.getDay()) : dm.has(d.getDate()) || dw.has(d.getDay());
      if (mi.has(d.getMinutes()) && ho.has(d.getHours()) && mo.has(d.getMonth() + 1) && dayOk) out.push(new Date(d));
    }
    return out;
  };
  const GIT = [
    ['Start tracking a new project', 'git init\ngit add .\ngit commit -m "First commit"', 'Creates the repository and the first snapshot.'],
    ['Copy a project from GitHub', 'git clone https://github.com/user/repo.git', 'Downloads it with full history.'],
    ['Save my changes', 'git add -A\ngit commit -m "Describe the change"', 'Stage everything, then snapshot it.'],
    ['Upload my commits', 'git push', 'First time on a new branch: git push -u origin branch-name.'],
    ['Get the latest from others', 'git pull', 'Fetch + merge from the remote.'],
    ['Start a new feature branch', 'git switch -c feature/name', 'Work in isolation; merge later.'],
    ['Undo changes to one file (not committed)', 'git restore path/to/file', '⚠ Throws away your uncommitted edits to that file.'],
    ['Unstage a file', 'git restore --staged path/to/file', 'Keeps the edits, just removes them from the next commit.'],
    ['Fix the last commit message', 'git commit --amend -m "Better message"', 'Only before pushing.'],
    ['Undo the last commit, keep the changes', 'git reset --soft HEAD~1', 'The changes go back to staged.'],
    ['Undo a commit that is already pushed', 'git revert <commit-sha>', 'Makes a new commit that reverses it — safe for shared branches.'],
    ['Put work aside temporarily', 'git stash\n# … later …\ngit stash pop', 'Shelves uncommitted changes.'],
    ['See what changed', 'git status\ngit diff', 'status lists files; diff shows lines.'],
    ['See history as a graph', 'git log --oneline --graph --all', 'Compact view of every branch.'],
    ['Find who changed a line', 'git blame path/to/file', 'Shows the commit for each line.'],
    ['Delete a merged branch', 'git branch -d branch-name\ngit push origin --delete branch-name', 'Local, then remote.'],
  ];
  const bigOp = (a, op, b) => op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? (b === 0n ? (() => { throw new Error('divide by zero'); })() : a / b) : op === '%' ? a % b : op === '**' ? (b > 100000n ? (() => { throw new Error('exponent too big'); })() : a ** b) : (() => { throw new Error('use + - * / % **'); })();

  window.FORGE_TOOLS.push(
    { id: 'regexplain', name: 'Regex explainer', icon: '🧩', desc: 'Breaks a regular expression into pieces and explains each one in plain English.',
      html: `<input class="in1" value="^\\w+@[a-z]+\\.(com|org)$"><table class="grid out2"></table>`,
      init(root) { live(root, () => { const parts = explainRx($(root, '.in1').value); $(root, '.out2').innerHTML = parts.map(([t, d]) => `<tr><td><code>${esc(t)}</code></td><td>${esc(d)}</td></tr>`).join(''); }); } },
    { id: 'cronbuild', name: 'Cron builder', icon: '⏰', desc: 'Pick a schedule and get the cron expression, plus the next run times.',
      html: `<div class="row"><select class="preset"><option value="*/5 * * * *">every 5 minutes</option><option value="0 * * * *">every hour</option><option value="0 9 * * 1-5" selected>weekdays at 09:00</option><option value="30 2 * * *">every night at 02:30</option><option value="0 0 1 * *">first of every month</option><option value="0 18 * * 5">Fridays at 18:00</option></select><input class="in1" value="0 9 * * 1-5"></div><pre class="out1"></pre>`,
      init(root) {
        $(root, '.preset').onchange = e => { $(root, '.in1').value = e.target.value; $(root, '.in1').oninput(); };
        live(root, () => { const runs = nextCron($(root, '.in1').value, 6); $(root, '.out1').textContent = 'Next runs (your local time):\n' + (runs.map(d => d.toLocaleString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })).join('\n') || 'none in the next year'); });
      } },
    { id: 'img64', name: 'Image → data URI', icon: '🖼️', desc: 'Turn an image file into a Base64 data URI for CSS or HTML (good for small icons).',
      html: `<input type="file" class="f" accept="image/*"><div class="pv" style="margin:8px 0"></div><textarea class="out" rows="6" readonly></textarea><div class="row"><button data-copy>Copy</button><button data-css>Copy as CSS</button></div><pre class="out1"></pre>`,
      init(root, api) {
        $(root, '.f').onchange = e => { const file = e.target.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { $(root, '.out').value = r.result; $(root, '.pv').innerHTML = `<img src="${r.result}" style="max-height:120px;border:1px solid var(--line)">`; $(root, '.out1').textContent = `${file.name} · ${(file.size / 1024).toFixed(1)} KB → ${(r.result.length / 1024).toFixed(1)} KB as text${file.size > 20480 ? '\n⚠ Over ~20 KB: a normal image file is usually better.' : ''}`; }; r.readAsDataURL(file); };
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
        $(root, '[data-css]').onclick = () => api.copy(`background-image: url("${$(root, '.out').value}");`);
      } },
    { id: 'svgview', name: 'SVG viewer & minifier', icon: '✒️', desc: 'Preview SVG code and minify it (drops comments, metadata and extra whitespace).',
      html: `<textarea class="in" rows="7"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <!-- a sun -->\n  <circle cx="50" cy="50" r="30" fill="#ffb627"/>\n</svg></textarea><div class="pv" style="width:140px;height:140px;border:1px solid var(--line);border-radius:6px;margin:8px 0;background:repeating-conic-gradient(#8882 0 25%,transparent 0 50%) 0 0/16px 16px"></div><div class="row"><button data-copy>Copy minified</button></div><pre class="out1"></pre>`,
      init(root, api) {
        let min = '';
        live(root, () => {
          const src = $(root, '.in').value;
          min = stripAll(stripAll(src, /<!--[\s\S]*?-->/g), /<metadata[\s\S]*?<\/metadata>/gi).replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
          const img = new Image(); img.style.cssText = 'width:100%;height:100%'; img.alt = 'SVG preview'; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
          $(root, '.pv').replaceChildren(img);
          $(root, '.out1').textContent = `${src.length} → ${min.length} characters (${Math.round(100 - 100 * min.length / Math.max(1, src.length))}% smaller)\n\n${min}`;
        });
        $(root, '[data-copy]').onclick = () => api.copy(min);
      } },
    { id: 'hmac', name: 'HMAC signature', icon: '✍️', desc: 'HMAC-SHA256/512 of a message with a secret key — used to sign and verify API webhooks.',
      html: `<input class="k" placeholder="secret key" value="my-secret"><select class="alg"><option>SHA-256</option><option>SHA-512</option></select><textarea class="in" rows="4">{"event":"payment.succeeded","id":42}</textarea><pre class="out1"></pre>`,
      init(root) {
        const run = async () => {
          const enc = new TextEncoder(), key = await crypto.subtle.importKey('raw', enc.encode($(root, '.k').value || ' '), { name: 'HMAC', hash: $(root, '.alg').value }, false, ['sign']);
          const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode($(root, '.in').value)));
          $(root, '.out1').textContent = `hex     ${[...sig].map(b => b.toString(16).padStart(2, '0')).join('')}\nbase64  ${btoa(String.fromCharCode(...sig))}\n\nNever put the real secret in front-end code. Compare signatures with a constant-time check on the server.`;
        };
        root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = run)); run();
      } },
    { id: 'textlimits', name: 'Text length checker', icon: '📏', desc: 'Check text against common limits: SMS segments, posts, page titles, meta descriptions, commit subjects.',
      html: `<textarea class="in" rows="5">Fix crash when the shopping cart is empty</textarea><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const t = $(root, '.in').value, n = [...t].length, gsm = /^[\x20-\x7E\n]*$/.test(t), seg = n === 0 ? 0 : gsm ? (n <= 160 ? 1 : Math.ceil(n / 153)) : (n <= 70 ? 1 : Math.ceil(n / 67));
          const L = [['Git commit subject', 50], ['Page <title>', 60], ['Meta description', 160], ['Short social post', 280], ['SMS (one segment)', gsm ? 160 : 70]];
          $(root, '.out1').textContent = `${n} characters · ${(t.match(/\S+/g) || []).length} words · SMS ${seg} segment(s)${gsm ? '' : ' (Unicode text: shorter segments)'}\n\n` + L.map(([k, max]) => `${n <= max ? '✔' : '✖'} ${k.padEnd(20)} ${n}/${max}`).join('\n');
        });
      } },
    { id: 'clampgen', name: 'Fluid size (clamp) generator', icon: '🌊', desc: 'Make a CSS clamp() that scales a font or spacing smoothly between two screen widths.',
      html: `<div class="row"><label>min px <input class="a" type="number" value="16" style="width:70px"></label><label>max px <input class="b" type="number" value="32" style="width:70px"></label><label>from screen <input class="w1" type="number" value="400" style="width:80px"></label><label>to screen <input class="w2" type="number" value="1200" style="width:80px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const v = c => +$(root, '.' + c).value, [a, b, w1, w2] = ['a', 'b', 'w1', 'w2'].map(v); if (w2 <= w1) throw new Error('“to screen” must be wider');
          const slope = (b - a) / (w2 - w1), inter = a - slope * w1, r = x => +x.toFixed(4);
          $(root, '.out1').textContent = `font-size: clamp(${r(a / 16)}rem, ${r(inter / 16)}rem + ${r(slope * 100)}vw, ${r(b / 16)}rem);\n\n${a}px at ≤${w1}px wide → ${b}px at ≥${w2}px wide. Using rem keeps the user’s font-size setting working.`;
        });
      } },
    { id: 'gitcmd', name: 'Git command finder', icon: '🌿', desc: 'Say what you want to do; get the Git command and what it does.',
      html: `<input class="in1" placeholder="e.g. undo, branch, upload…"><div class="out2"></div>`,
      init(root, api) {
        live(root, () => {
          const q = $(root, '.in1').value.toLowerCase().trim();
          $(root, '.out2').innerHTML = GIT.filter(([t, c]) => !q || (t + ' ' + c).toLowerCase().includes(q)).map(([t, c, d], i) => `<div class="card" data-g="${GIT.indexOf(GIT.find(x => x[0] === t))}" title="Click to copy"><b>${esc(t)}</b><pre style="margin:4px 0">${esc(c)}</pre><small>${esc(d)}</small></div>`).join('') || '<p class="muted">No match — try “undo”, “branch” or “history”.</p>';
          root.querySelectorAll('[data-g]').forEach(el => (el.onclick = () => api.copy(GIT[el.dataset.g][1])));
        });
      } },
    { id: 'json2csv', name: 'JSON → CSV', icon: '🔁', desc: 'Turn a JSON array of objects into CSV (columns from every key; quotes handled).',
      html: `<textarea class="in" rows="7">[{"name":"Ada","city":"London"},{"name":"Linus","city":"Helsinki, FI","age":28}]</textarea><div class="row" style="padding:6px 0"><button data-copy>Copy CSV</button><button data-edit>Open in editor</button></div><textarea class="out" rows="7" readonly></textarea>`,
      init(root, api) {
        const upd = () => { try { const a = JSON.parse($(root, '.in').value); if (!Array.isArray(a)) throw new Error('Expected an array of objects'); const keys = [...new Set(a.flatMap(o => Object.keys(o || {})))], q = v => { const s = v === undefined || v === null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }; $(root, '.out').value = [keys.join(','), ...a.map(o => keys.map(k => q(o?.[k])).join(','))].join('\n'); } catch (e) { $(root, '.out').value = '✖ ' + e.message; } };
        $(root, '.in').oninput = upd; upd();
        $(root, '[data-copy]').onclick = () => api.copy($(root, '.out').value);
        $(root, '[data-edit]').onclick = () => api.openInEditor($(root, '.out').value, 'csv');
      } },
    { id: 'bigcalc', name: 'Big integer calculator', icon: '♾️', desc: 'Exact arithmetic on huge whole numbers (BigInt): + − × ÷ % and powers.',
      html: `<div class="row"><input class="a" value="123456789012345678901234567890"><select class="op"><option>*</option><option>+</option><option>-</option><option>/</option><option>%</option><option>**</option></select><input class="b" value="987654321"></div><pre class="out1" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>`,
      init(root) { live(root, () => { const a = BigInt($(root, '.a').value.replace(/[,_\s]/g, '')), b = BigInt($(root, '.b').value.replace(/[,_\s]/g, '')), r = bigOp(a, $(root, '.op').value, b), s = r.toString(); $(root, '.out1').textContent = `${s}\n\n${s.replace('-', '').length} digits${$(root, '.op').value === '/' ? ' (whole-number division)' : ''}`; }); } },
  );
})();

// Visual learning tools (Nova Code Forge 11.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };

  window.FORGE_TOOLS.push(
    { id: 'rectree', name: 'Recursion tree visualizer', icon: '🌲', desc: 'See every call a recursive function makes: Fibonacci, factorial, power and more — with and without memoization.',
      html: `<div class="row"><select class="fn"><option value="fib">fib(n)</option><option value="fact">factorial(n)</option><option value="pow">2ⁿ by halving</option><option value="sum">sum 1..n</option></select><label>n <input class="n" type="number" value="5" min="0" max="8" style="width:70px"></label><label><input type="checkbox" class="memo"> memoize</label></div><div class="pv" style="overflow:auto;max-height:340px"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const n = Math.max(0, Math.min(8, +$(root, '.n').value || 0)), kind = $(root, '.fn').value, memo = $(root, '.memo').checked, cache = new Map(); let calls = 0, nodes = [], maxD = 0, nextX = 0;
          const go = (k, d) => {
            const key = k, node = { label: `${kind === 'pow' ? 'p' : kind === 'sum' ? 's' : kind === 'fact' ? 'f' : 'fib'}(${k})`, d, kids: [], hit: false }; nodes.push(node); calls++; maxD = Math.max(maxD, d);
            if (memo && cache.has(key)) { node.hit = true; node.val = cache.get(key); return node; }
            let v;
            if (kind === 'fib') { if (k < 2) v = k; else { const a = go(k - 1, d + 1), b = go(k - 2, d + 1); node.kids.push(a, b); v = a.val + b.val; } }
            else if (kind === 'fact') { if (k <= 1) v = 1; else { const a = go(k - 1, d + 1); node.kids.push(a); v = k * a.val; } }
            else if (kind === 'sum') { if (k <= 0) v = 0; else { const a = go(k - 1, d + 1); node.kids.push(a); v = k + a.val; } }
            else { if (k === 0) v = 1; else { const a = go(Math.floor(k / 2), d + 1); node.kids.push(a); v = k % 2 ? 2 * a.val * a.val : a.val * a.val; } }
            node.val = v; if (memo) cache.set(key, v); return node;
          };
          const root0 = go(n, 0), W = 64, H = 54, pos = new Map();
          const layout = nd => { if (!nd.kids.length) { pos.set(nd, nextX++); return; } nd.kids.forEach(layout); pos.set(nd, nd.kids.reduce((s, c) => s + pos.get(c), 0) / nd.kids.length); };
          layout(root0);
          let svg = ''; const draw = nd => { for (const c of nd.kids) { svg += `<line x1="${pos.get(nd) * W + 34}" y1="${nd.d * H + 24}" x2="${pos.get(c) * W + 34}" y2="${c.d * H + 24}" stroke="#888"/>`; draw(c); } svg += `<rect x="${pos.get(nd) * W + 4}" y="${nd.d * H + 8}" width="60" height="32" rx="6" fill="${nd.hit ? '#1f8a4c' : '#ff5a14'}"/><text x="${pos.get(nd) * W + 34}" y="${nd.d * H + 22}" text-anchor="middle" fill="#fff" font-size="11">${esc(nd.label)}</text><text x="${pos.get(nd) * W + 34}" y="${nd.d * H + 35}" text-anchor="middle" fill="#fff" font-size="11">= ${nd.val}</text>`; };
          draw(root0);
          $(root, '.pv').innerHTML = `<svg width="${Math.max(1, nextX) * W + 8}" height="${(maxD + 1) * H + 8}" role="img" aria-label="Call tree">${svg}</svg>`;
          $(root, '.out1').textContent = `${calls} function call${calls === 1 ? '' : 's'}, result ${root0.val}, depth ${maxD + 1}.${memo ? '\nGreen boxes were answered from the memo (no recomputing).' : ''}${kind === 'fib' && !memo && n >= 5 ? '\nTick “memoize” to watch the repeated work disappear.' : ''}`;
        });
      } },
    { id: 'dsplay', name: 'Data structure playground', icon: '🧱', desc: 'Push, pop, enqueue and dequeue on a stack and a queue and see exactly what happens.',
      html: `<div class="row"><select class="kind"><option value="stack">Stack (last in, first out)</option><option value="queue">Queue (first in, first out)</option></select><input class="v" value="A" style="width:70px"><button class="primary" data-op="add">push / enqueue</button><button data-op="take">pop / dequeue</button><button data-op="peek">peek</button><button data-op="clear">clear</button></div><div class="pv" style="display:flex;gap:6px;min-height:60px;align-items:center;padding:10px;border:1px dashed var(--line);border-radius:8px;margin:8px 0;overflow:auto"></div><pre class="out1"></pre>`,
      init(root) {
        let items = [], log = [];
        const draw = () => { const q = $(root, '.kind').value === 'queue'; $(root, '.pv').innerHTML = (q ? '<small>front →</small>' : '<small>bottom →</small>') + items.map((x, i) => `<div style="min-width:44px;text-align:center;padding:10px;border-radius:6px;background:${(q ? i === 0 : i === items.length - 1) ? '#ff5a14' : '#3a2a1e'};color:#fff">${esc(x)}</div>`).join('') + (q ? '<small>← back</small>' : '<small>← top</small>'); $(root, '.out1').textContent = log.slice(-8).join('\n') || 'Use the buttons.'; };
        root.querySelectorAll('[data-op]').forEach(b => (b.onclick = () => {
          const q = $(root, '.kind').value === 'queue', op = b.dataset.op, v = $(root, '.v').value || '?';
          if (op === 'add') { items.push(v); log.push(`${q ? 'enqueue' : 'push'}(${v})  → ${q ? 'added at the back' : 'placed on top'}`); }
          else if (op === 'take') { if (!items.length) log.push('✖ empty: nothing to remove'); else { const x = q ? items.shift() : items.pop(); log.push(`${q ? 'dequeue' : 'pop'}() → ${x}   (${q ? 'first in is first out' : 'last in is first out'})`); } }
          else if (op === 'peek') log.push(items.length ? `peek() → ${q ? items[0] : items.at(-1)}` : '✖ empty');
          else { items = []; log.push('cleared'); }
          draw();
        }));
        $(root, '.kind').onchange = () => { items = []; log = []; draw(); };
        draw();
      } },
    { id: 'searchrace', name: 'Search race: linear vs binary', icon: '🏁', desc: 'Count how many steps linear search and binary search need on a sorted list.',
      html: `<div class="row"><label>list size <input class="n" type="number" value="1000" style="width:90px"></label><label>look for <input class="t" type="number" value="731" style="width:90px"></label></div><pre class="out1"></pre><div class="pv"></div>`,
      init(root) {
        live(root, () => {
          const n = Math.max(2, Math.min(1e7, +$(root, '.n').value || 100)), t = +$(root, '.t').value; let lin = 0, found = false;
          for (let i = 1; i <= n; i++) { lin++; if (i === t) { found = true; break; } }
          let lo = 1, hi = n, bin = 0, path = []; while (lo <= hi) { const m = Math.floor((lo + hi) / 2); bin++; path.push(m); if (m === t) break; if (m < t) lo = m + 1; else hi = m - 1; }
          $(root, '.out1').textContent = `The list is 1, 2, 3 … ${n} (sorted).\nLinear search: ${lin.toLocaleString()} step${lin === 1 ? '' : 's'}${found ? '' : ' (not found)'}\nBinary search: ${bin} step${bin === 1 ? '' : 's'}   (guesses: ${path.slice(0, 12).join(' → ')}${path.length > 12 ? ' …' : ''})\n\nBinary search needs about log₂(n) = ${Math.ceil(Math.log2(n))} steps at most — doubling the list adds just ONE step.`;
          const w = Math.max(4, Math.min(100, 100 * bin / Math.max(1, lin))); $(root, '.pv').innerHTML = `<div style="margin-top:8px"><small>linear</small><div style="background:#ff5a14;height:12px;width:100%;border-radius:6px"></div><small>binary</small><div style="background:#2fbf71;height:12px;width:${w}%;border-radius:6px"></div></div>`;
        });
      } },
    { id: 'truthtable', name: 'Truth table generator', icon: '🔣', desc: 'Type a logic expression with a, b, c (and, or, not, xor) and see every combination.',
      html: `<input class="in1" value="(a and b) or not c"><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const src = $(root, '.in1').value.trim(); if (!src) throw new Error('Type an expression, e.g. a and (b or not c)');
          const vars = [...new Set(src.match(/\b[a-e]\b/g) || [])].sort(); if (!vars.length || vars.length > 5) throw new Error('Use between 1 and 5 variables named a–e');
          const js = src.replace(/\band\b/gi, '&&').replace(/\bor\b/gi, '||').replace(/\bnot\b/gi, '!').replace(/\bxor\b/gi, '!==').replace(/\b(true|false)\b/g, '$1'); if (/[^a-e\s()!&|=01,truefalsa]/.test(js)) throw new Error('Only a–e, and, or, not, xor and brackets are allowed');
          const f = new Function(...vars, `return !!(${js});`), rows = []; let ones = 0;
          for (let i = 0; i < 1 << vars.length; i++) { const vals = vars.map((_, k) => !!((i >> (vars.length - 1 - k)) & 1)); const r = f(...vals); if (r) ones++; rows.push(vals.map(x => (x ? 1 : 0)).join(' ') + '  │  ' + (r ? 1 : 0)); }
          $(root, '.out1').textContent = vars.join(' ') + '  │  result\n' + '─'.repeat(vars.length * 2 + 11) + '\n' + rows.join('\n') + `\n\n${ones} of ${rows.length} rows are true${ones === rows.length ? ' — a tautology (always true)' : ones === 0 ? ' — a contradiction (never true)' : ''}.`;
        });
      } },
  );
})();

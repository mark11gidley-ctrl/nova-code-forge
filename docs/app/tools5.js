// More developer tools (Nova Code Forge 9.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const nums = s => s.split(/[\s,;]+/).filter(Boolean);
  const CVD = { protanopia: [[0.567, 0.433, 0], [0.558, 0.442, 0], [0, 0.242, 0.758]], deuteranopia: [[0.625, 0.375, 0], [0.7, 0.3, 0], [0, 0.3, 0.7]], tritanopia: [[0.95, 0.05, 0], [0, 0.433, 0.567], [0, 0.475, 0.525]] };
  const toHex = v => '#' + v.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
  const fromHex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); if (isNaN(n) || h.length !== 6) throw new Error('Use colours like #3b82f6'); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

  window.FORGE_TOOLS.push(
    { id: 'setops', name: 'Set operations', icon: '⭕', desc: 'Union, intersection and differences of two lists (one item per line or comma-separated).',
      html: `<div class="row"><textarea class="a" rows="5" style="flex:1">apple\nbanana\ncherry</textarea><textarea class="b" rows="5" style="flex:1">banana\ncherry\ndate</textarea></div><pre class="out1"></pre>`,
      init(root) { live(root, () => { const A = new Set(nums($(root, '.a').value)), B = new Set(nums($(root, '.b').value)), l = s => [...s].sort().join(', ') || '(none)'; $(root, '.out1').textContent = `A ∪ B (union)         ${l(new Set([...A, ...B]))}\nA ∩ B (both)          ${l(new Set([...A].filter(x => B.has(x))))}\nA − B (only in A)     ${l(new Set([...A].filter(x => !B.has(x))))}\nB − A (only in B)     ${l(new Set([...B].filter(x => !A.has(x))))}\nA △ B (in exactly one) ${l(new Set([...A, ...B].filter(x => A.has(x) !== B.has(x))))}\n\n|A| = ${A.size}   |B| = ${B.size}`; }); } },
    { id: 'bench', name: 'Mini benchmark', icon: '🏎️', desc: 'Time two JavaScript snippets side by side — see why Big-O matters.',
      html: `<div class="row"><textarea class="a" rows="5" style="flex:1">let s = 0; for (let i = 0; i < 1e5; i++) s += i;</textarea><textarea class="b" rows="5" style="flex:1">const s = (1e5 - 1) * 1e5 / 2;</textarea></div><div class="row" style="padding:6px 0"><label>runs <input class="n" type="number" value="200" style="width:80px"></label><button class="primary" data-run>Run</button></div><pre class="out1">Press Run.</pre>`,
      init(root) {
        $(root, '[data-run]').onclick = () => {
          const out = $(root, '.out1'), n = Math.max(1, Math.min(100000, +$(root, '.n').value || 100)), res = [];
          for (const k of ['a', 'b']) {
            try { const f = new Function($(root, '.' + k).value); f(); const t0 = performance.now(); for (let i = 0; i < n; i++) f(); res.push((performance.now() - t0) / n); } catch (e) { return (out.textContent = `✖ Snippet ${k.toUpperCase()}: ${e.message}`); }
          }
          const [a, b] = res, fmt = x => (x < 0.001 ? (x * 1000).toFixed(2) + ' µs' : x.toFixed(4) + ' ms');
          out.textContent = `A  ${fmt(a)} per run\nB  ${fmt(b)} per run\n\n${a === b ? 'Same speed.' : (a < b ? 'A' : 'B') + ' is ' + (Math.max(a, b) / Math.max(1e-9, Math.min(a, b))).toFixed(1) + '× faster'}\n(results vary: run it a few times)`;
        };
      } },
    { id: 'cvd', name: 'Colour-blindness simulator', icon: '👁️', desc: 'See how colours look to people with common colour-vision differences (approximate).',
      html: `<div class="row"><input class="c" value="#e63946, #2a9d8f, #f4a261, #264653"></div><div class="out2"></div>`,
      init(root) {
        live(root, () => {
          const cols = $(root, '.c').value.split(/[\s,]+/).filter(Boolean).map(fromHex);
          const row = (name, f) => `<div style="margin:8px 0"><small>${name}</small><div style="display:flex;gap:6px">${cols.map(c => { const h = toHex(f(c)); return `<div title="${h}" style="width:70px;height:46px;border-radius:6px;background:${h};border:1px solid #0003"></div>`; }).join('')}</div></div>`;
          $(root, '.out2').innerHTML = row('Normal vision', c => c) + Object.entries(CVD).map(([k, m]) => row(k, c => m.map(r => r[0] * c[0] + r[1] * c[1] + r[2] * c[2]))).join('') + '<p class="info">If two colours look the same in a row, add another cue (text, icon or pattern) so everyone can tell them apart.</p>';
        });
      } },
    { id: 'treeviz', name: 'Binary tree visualizer', icon: '🌳', desc: 'Paste a tree as JSON {"v":1,"l":{…},"r":{…}} and see it drawn, with traversals.',
      html: `<textarea class="in" rows="4">{"v":5,"l":{"v":3,"l":{"v":2},"r":{"v":4}},"r":{"v":8,"r":{"v":9}}}</textarea><div class="pv" style="overflow:auto"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const t = JSON.parse($(root, '.in').value), pos = [], order = { pre: [], ino: [], post: [] }; let x = 0, maxD = 0;
          const walk = (n, d) => { if (!n) return null; order.pre.push(n.v); const l = walk(n.l, d + 1); order.ino.push(n.v); const px = x++; const r = walk(n.r, d + 1); order.post.push(n.v); maxD = Math.max(maxD, d); const o = { v: n.v, x: px, d, l, r }; pos.push(o); return o; };
          const top = walk(t, 0), W = Math.max(1, x) * 50 + 20, H = (maxD + 1) * 60 + 20; let svg = '';
          for (const o of pos) for (const c of [o.l, o.r]) if (c) svg += `<line x1="${o.x * 50 + 30}" y1="${o.d * 60 + 30}" x2="${c.x * 50 + 30}" y2="${c.d * 60 + 30}" stroke="#888"/>`;
          for (const o of pos) svg += `<circle cx="${o.x * 50 + 30}" cy="${o.d * 60 + 30}" r="18" fill="#ff5a14"/><text x="${o.x * 50 + 30}" y="${o.d * 60 + 35}" text-anchor="middle" fill="#fff" font-size="14">${esc(o.v)}</text>`;
          $(root, '.pv').innerHTML = top ? `<svg width="${W}" height="${H}" role="img" aria-label="Tree drawing">${svg}</svg>` : '';
          $(root, '.out1').textContent = `pre-order   ${order.pre.join(' ')}\nin-order    ${order.ino.join(' ')}\npost-order  ${order.post.join(' ')}\nnodes ${pos.length} · height ${maxD + 1}`;
        });
      } },
    { id: 'compound', name: 'Savings growth calculator', icon: '🌱', desc: 'See how regular saving plus interest grows over the years.',
      html: `<div class="row"><label>start <input class="p" type="number" value="1000" style="width:90px"></label><label>monthly <input class="m" type="number" value="100" style="width:90px"></label><label>rate % <input class="r" type="number" value="5" step="0.1" style="width:70px"></label><label>years <input class="y" type="number" value="20" style="width:70px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const v = c => +$(root, '.' + c).value, years = Math.min(60, Math.max(1, v('y'))), r = v('r') / 1200; let bal = v('p'), put = v('p'); const rows = [];
          for (let y = 1; y <= years; y++) { for (let m = 0; m < 12; m++) { bal = bal * (1 + r) + v('m'); put += v('m'); } if (y <= 5 || y % 5 === 0 || y === years) rows.push(`year ${String(y).padStart(2)}   balance ${bal.toFixed(0).padStart(10)}   put in ${put.toFixed(0).padStart(9)}`); }
          $(root, '.out1').textContent = rows.join('\n') + `\n\ninterest earned ${(bal - put).toFixed(0)} (${put ? ((bal - put) / put * 100).toFixed(0) : 0}% on top of what you put in)\nAn estimate: real returns vary. Not financial advice.`;
        });
      } },
    { id: 'percent', name: 'Percentage calculator', icon: '％', desc: 'X% of Y, what percent is A of B, and percentage change.',
      html: `<div class="row"><input class="a1" type="number" value="15" style="width:90px"> % of <input class="b1" type="number" value="240" style="width:90px"></div><div class="row"><input class="a2" type="number" value="30" style="width:90px"> is what % of <input class="b2" type="number" value="120" style="width:90px"></div><div class="row">from <input class="a3" type="number" value="80" style="width:90px"> to <input class="b3" type="number" value="100" style="width:90px"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => { const v = c => +$(root, '.' + c).value, r = x => +x.toFixed(4); $(root, '.out1').textContent = `${v('a1')}% of ${v('b1')} = ${r(v('a1') / 100 * v('b1'))}\n${v('a2')} is ${r(v('a2') / v('b2') * 100)}% of ${v('b2')}\nchange from ${v('a3')} to ${v('b3')} = ${r((v('b3') - v('a3')) / v('a3') * 100)}%`; });
      } },
  );
})();

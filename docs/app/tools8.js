// Algorithm & number tools (Nova Code Forge 13.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };

  window.FORGE_TOOLS.push(
    { id: 'graphwalk', name: 'Graph walk: BFS vs DFS', icon: '🕸️', desc: 'Type edges like A-B, pick a start, and see the exact visiting order of breadth-first and depth-first search.',
      html: `<textarea class="edges" rows="5" style="width:100%">A-B\nA-C\nB-D\nC-D\nD-E</textarea><div class="row"><label>Start <input class="start" value="A" style="width:60px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const adj = new Map(); const add = (a, b) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push(b); };
          for (const line of $(root, '.edges').value.split('\n')) { const m = line.trim().match(/^(\S+?)\s*-\s*(\S+)$/); if (m) { add(m[1], m[2]); add(m[2], m[1]); } }
          for (const v of adj.values()) v.sort();
          const s = $(root, '.start').value.trim();
          if (!adj.has(s)) { $(root, '.out1').textContent = 'Start node "' + s + '" is not in the graph. Nodes: ' + [...adj.keys()].sort().join(', '); return; }
          const bfs = [], seen = new Set([s]), q = [s];
          while (q.length) { const v = q.shift(); bfs.push(v); for (const w of adj.get(v) || []) if (!seen.has(w)) { seen.add(w); q.push(w); } }
          const dfs = [], seen2 = new Set(), rec = v => { seen2.add(v); dfs.push(v); for (const w of adj.get(v) || []) if (!seen2.has(w)) rec(w); }; rec(s);
          $(root, '.out1').textContent = `BFS (queue, level by level): ${bfs.join(' → ')}\nDFS (stack/recursion, as deep as possible first): ${dfs.join(' → ')}\n\nReachable nodes: ${bfs.length} of ${adj.size}. Neighbours are visited in alphabetical order.`;
        });
      } },
    { id: 'sieve', name: 'Prime sieve', icon: '🔢', desc: 'Watch the Sieve of Eratosthenes cross out multiples. Primes stay highlighted.',
      html: `<div class="row"><label>Up to <input class="n" type="number" value="100" min="2" max="400" style="width:80px"></label></div><div class="pv" style="display:flex;flex-wrap:wrap;gap:3px;max-height:260px;overflow:auto"></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const n = Math.max(2, Math.min(400, +$(root, '.n').value || 2)), comp = new Array(n + 1).fill(false), by = {};
          for (let i = 2; i * i <= n; i++) if (!comp[i]) for (let j = i * i; j <= n; j += i) if (!comp[j]) { comp[j] = true; by[j] = i; }
          const primes = []; for (let i = 2; i <= n; i++) if (!comp[i]) primes.push(i);
          $(root, '.pv').innerHTML = Array.from({ length: n - 1 }, (_, k) => { const i = k + 2; return `<span title="${comp[i] ? i + ' = ' + by[i] + ' × …' : 'prime'}" style="min-width:34px;text-align:center;padding:2px 4px;border-radius:4px;${comp[i] ? 'opacity:.35;text-decoration:line-through' : 'background:var(--acc);color:#fff'}">${i}</span>`; }).join('');
          $(root, '.out1').textContent = `${primes.length} primes up to ${n}. Only multiples of primes up to √${n} (≈${Math.floor(Math.sqrt(n))}) need crossing out.\nLargest: ${primes[primes.length - 1]}`;
        });
      } },
    { id: 'float754', name: 'Floating-point inspector', icon: '🧮', desc: 'See the 64-bit pattern behind a number and why 0.1 + 0.2 is not 0.3.',
      html: `<div class="row"><label>Number <input class="x" value="0.1" style="width:160px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const x = Number($(root, '.x').value);
          if (Number.isNaN(x) && $(root, '.x').value.trim().toLowerCase() !== 'nan') throw new Error('Type a number.');
          const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, x);
          const bits = [...Array(8).keys()].map(i => dv.getUint8(i).toString(2).padStart(8, '0')).join('');
          const sign = bits[0], exp = bits.slice(1, 12), man = bits.slice(12);
          $(root, '.out1').textContent = `sign      ${sign}  (${sign === '1' ? 'negative' : 'positive'})\nexponent  ${exp}  (${parseInt(exp, 2)} − 1023 = ${parseInt(exp, 2) - 1023})\nmantissa  ${man}\n\nStored exactly as: ${x.toPrecision(25)}\n\n0.1 + 0.2 = ${(0.1 + 0.2).toPrecision(20)}  (not exactly 0.3)\nCompare with a tolerance: Math.abs(a - b) < 1e-9`;
        });
      } },
    { id: 'matrixcalc', name: 'Matrix calculator', icon: '🧱', desc: 'Add, multiply, transpose and take determinants of small matrices (rows on new lines, numbers separated by spaces).',
      html: `<div class="row"><textarea class="a" rows="4" style="width:48%">1 2\n3 4</textarea><textarea class="b" rows="4" style="width:48%">5 6\n7 8</textarea></div><div class="row"><select class="op"><option value="add">A + B</option><option value="mul">A × B</option><option value="ta">transpose A</option><option value="det">determinant of A</option></select></div><pre class="out1"></pre>`,
      init(root) {
        const parse = t => { const m = t.trim().split('\n').map(r => r.trim().split(/\s+/).map(Number)); if (m.some(r => r.length !== m[0].length || r.some(Number.isNaN))) throw new Error('Rows must have the same count of numbers.'); return m; };
        const det = m => { if (m.length !== m[0].length) throw new Error('Determinant needs a square matrix.'); if (m.length === 1) return m[0][0]; return m[0].reduce((s, v, c) => s + (c % 2 ? -1 : 1) * v * det(m.slice(1).map(r => r.filter((_, i) => i !== c))), 0); };
        live(root, () => {
          const A = parse($(root, '.a').value), op = $(root, '.op').value; let R;
          if (op === 'ta') R = A[0].map((_, c) => A.map(r => r[c]));
          else if (op === 'det') { $(root, '.out1').textContent = 'det(A) = ' + det(A); return; }
          else { const B = parse($(root, '.b').value);
            if (op === 'add') { if (A.length !== B.length || A[0].length !== B[0].length) throw new Error('A and B must be the same size.'); R = A.map((r, i) => r.map((v, j) => v + B[i][j])); }
            else { if (A[0].length !== B.length) throw new Error('Columns of A must equal rows of B (A is ' + A.length + '×' + A[0].length + ', B is ' + B.length + '×' + B[0].length + ').'); R = A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0))); } }
          $(root, '.out1').textContent = R.map(r => r.join('\t')).join('\n');
        });
      } },
    { id: 'gcdmod', name: 'GCD, LCM & modular arithmetic', icon: '➗', desc: 'Euclid’s algorithm step by step, plus LCM, modular inverse and fast powers.',
      html: `<div class="row"><label>a <input class="a" type="number" value="84" style="width:100px"></label><label>b <input class="b" type="number" value="36" style="width:100px"></label><label>mod m <input class="m" type="number" value="7" style="width:80px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          let a = Math.abs(Math.trunc(+$(root, '.a').value)), b = Math.abs(Math.trunc(+$(root, '.b').value)); const m = Math.trunc(+$(root, '.m').value), A = a, B = b, steps = [];
          if (!A && !B) throw new Error('Use at least one non-zero number.');
          while (b) { steps.push(`${a} = ${Math.floor(a / b)} × ${b} + ${a % b}`); [a, b] = [b, a % b]; }
          const g = a, lcm = A / g * B, ext = (x, y) => (y === 0 ? [x, 1, 0] : (([d, s, t]) => [d, t, s - Math.floor(x / y) * t])(ext(y, x % y)));
          let inv = 'needs m ≥ 2'; if (m >= 2) { const [d, x] = ext(((A % m) + m) % m, m); inv = d === 1 ? String(((x % m) + m) % m) : 'none (a and m share a factor)'; }
          let pw = 'needs m ≥ 2'; if (m >= 2) { let r = 1n, base = BigInt(A) % BigInt(m), e = BigInt(B), M = BigInt(m); while (e > 0n) { if (e & 1n) r = r * base % M; base = base * base % M; e >>= 1n; } pw = String(r); }
          $(root, '.out1').textContent = `Euclid:\n  ${steps.join('\n  ')}\ngcd(${A}, ${B}) = ${g}\nlcm(${A}, ${B}) = ${lcm}\n\nmodular inverse of ${A} mod ${m}: ${inv}\n${A}^${B} mod ${m}: ${pw}  (square-and-multiply, no huge numbers)`;
        });
      } },
    { id: 'combo', name: 'Permutations & combinations', icon: '🎲', desc: 'n!, nPr and nCr with exact big-integer results, plus the first few arrangements.',
      html: `<div class="row"><label>n <input class="n" type="number" value="5" min="0" max="60" style="width:80px"></label><label>r <input class="r" type="number" value="2" min="0" max="60" style="width:80px"></label></div><pre class="out1"></pre>`,
      init(root) {
        live(root, () => {
          const n = Math.trunc(+$(root, '.n').value), r = Math.trunc(+$(root, '.r').value);
          if (n < 0 || r < 0 || n > 60 || r > n) throw new Error('Use 0 ≤ r ≤ n ≤ 60.');
          const f = k => { let x = 1n; for (let i = 2n; i <= BigInt(k); i++) x *= i; return x; };
          const nPr = f(n) / f(n - r), nCr = nPr / f(r);
          let sample = ''; if (n <= 6) { const out = [], pick = (cur, used) => { if (cur.length === r) return out.push(cur.join('')); for (let i = 0; i < n; i++) if (!used.has(i)) { used.add(i); pick([...cur, String.fromCharCode(65 + i)], used); used.delete(i); } }; pick([], new Set()); sample = `\n\nArrangements of ${r} from ${'ABCDEF'.slice(0, n)}: ${out.slice(0, 20).join(' ')}${out.length > 20 ? ' …' : ''}`; }
          $(root, '.out1').textContent = `${n}! = ${f(n)}\nP(${n},${r}) = ${nPr}  (order matters)\nC(${n},${r}) = ${nCr}  (order does not matter)${sample}`;
        });
      } },
  );
})();

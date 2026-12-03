// App-building tools (Nova Code Forge 15.0): database schema designer, design-token generator.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const ident = s => s.trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
  const pascal = s => s.split('_').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('');
  const SQL = { text: 'TEXT', integer: 'INTEGER', real: 'REAL', bool: 'INTEGER', date: 'TEXT' };
  const PY = { text: 'str', integer: 'int', real: 'float', bool: 'bool', date: 'str' };
  const JS = { text: 'string', integer: 'number', real: 'number', bool: 'boolean', date: 'string' };

  function parse(text) {
    const tables = []; let cur = null;
    for (const raw of text.split('\n')) {
      const line = raw.trim(); if (!line) continue;
      if (!raw.startsWith(' ') && !raw.startsWith('\t')) { const n = ident(line.replace(/:$/, '')); if (!n) throw new Error('Bad table name: ' + line); cur = { name: n, fields: [] }; tables.push(cur); }
      else {
        if (!cur) throw new Error('Put a table name first (no indent).');
        const [fn, ft = 'text'] = line.split(/[\s:]+/); const f = ident(fn), t = ft.toLowerCase();
        if (!f) throw new Error('Bad field: ' + line); if (!SQL[t] && !/_id$/.test(f)) throw new Error(`Unknown type "${ft}" for ${f}. Use text, integer, real, bool or date.`);
        cur.fields.push({ name: f, type: SQL[t] ? t : 'integer' });
      }
    }
    if (!tables.length) throw new Error('Describe at least one table.');
    return tables;
  }

  window.FORGE_TOOLS.push(
    { id: 'schemadesign', name: 'Database schema designer', icon: '🗄️', desc: 'Describe tables and fields in plain text; get SQL, Python dataclasses and JS shapes.',
      html: `<p class="info">One table per line (no indent), its fields indented below as <code>name type</code>. Types: text, integer, real, bool, date. A field ending in <code>_id</code> becomes a foreign key to that table.</p><textarea class="src" rows="8" style="width:100%;font-family:monospace">user\n  name text\n  email text\ntask\n  user_id integer\n  title text\n  done bool\n  due date</textarea><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const tables = parse($(root, '.src').value), names = new Set(tables.map(t => t.name));
          const sql = tables.map(t => `CREATE TABLE ${t.name} (\n  id INTEGER PRIMARY KEY,\n` + t.fields.map(f => `  ${f.name} ${SQL[f.type]}${f.type === 'bool' ? ' NOT NULL DEFAULT 0' : ''}`).concat(t.fields.filter(f => f.name.endsWith('_id') && names.has(f.name.slice(0, -3))).map(f => `  FOREIGN KEY (${f.name}) REFERENCES ${f.name.slice(0, -3)}(id)`)).join(',\n') + '\n);').join('\n\n');
          const py = 'from dataclasses import dataclass\n\n' + tables.map(t => `@dataclass\nclass ${pascal(t.name)}:\n    id: int\n` + t.fields.map(f => `    ${f.name}: ${PY[f.type]}`).join('\n')).join('\n\n');
          const js = tables.map(t => `/** @typedef {{ id: number, ${t.fields.map(f => `${f.name}: ${JS[f.type]}`).join(', ')} }} ${pascal(t.name)} */`).join('\n');
          $(root, '.out1').textContent = `-- SQL (SQLite)\nPRAGMA foreign_keys = ON;\n${sql}\n\n# Python\n${py}\n\n// JavaScript (JSDoc)\n${js}\n\nTip: create parents first (user before task), and always query with ? placeholders.`;
        });
      } },
    { id: 'designtokens', name: 'Design token generator', icon: '🎨', desc: 'Pick a brand colour and get a matching palette, spacing scale and CSS variables.',
      html: `<div class="row"><label>Brand colour <input class="c" type="color" value="#4f46e5"></label><label>Base size (px) <input class="b" type="number" value="16" min="12" max="22" style="width:70px"></label><label>Radius (px) <input class="r" type="number" value="8" min="0" max="30" style="width:70px"></label></div><div class="sw" style="display:flex;gap:4px;margin:8px 0"></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        const hsl = h => { const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let hh = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh = (hh * 60 + 360) % 360; } return [Math.round(hh), Math.round(s * 100), Math.round(l * 100)]; };
        live(root, () => {
          const [h, s] = hsl($(root, '.c').value), base = +$(root, '.b').value || 16, rad = +$(root, '.r').value || 0;
          const steps = [[50, 96], [100, 91], [200, 82], [300, 70], [400, 60], [500, 50], [600, 42], [700, 34], [800, 25], [900, 16]];
          $(root, '.sw').innerHTML = steps.map(([, l]) => `<div style="flex:1;height:34px;border-radius:4px;background:hsl(${h} ${s}% ${l}%)"></div>`).join('');
          const sp = [0.25, 0.5, 1, 1.5, 2, 3, 4].map((m, i) => `  --space-${i + 1}: ${m * base / 16}rem;`).join('\n');
          $(root, '.out1').textContent = `:root {\n${steps.map(([n, l]) => `  --brand-${n}: hsl(${h} ${s}% ${l}%);`).join('\n')}\n  --font-base: ${base}px;\n  --radius: ${rad}px;\n${sp}\n  --shadow: 0 4px 14px rgb(0 0 0 / .12);\n}\n\n/* Use them */\n.button { background: var(--brand-600); color: white; padding: var(--space-2) var(--space-4); border-radius: var(--radius); }\n.button:hover { background: var(--brand-700); }\n\nTip: text on brand-500 and darker is white; on brand-300 and lighter use dark text. Check contrast with the contrast tool.`;
        });
      } },
  );
})();

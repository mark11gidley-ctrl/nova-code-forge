// Nova Code Forge 15.0: App Blueprint wizard + UI component gallery.
(() => {
  const q = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const modal = (html, wide) => { q('#modal').style.display = 'flex'; const box = q('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const slug = s => (s || 'my-app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-app';

  /* ---- App Blueprint ---- */
  const KINDS = { web: ['Website / web app', 'HTML + CSS + JavaScript in the browser'], api: ['API / server', 'Routes, a database and tests'], cli: ['Command-line tool', 'Run from a terminal'], desktop: ['Desktop app', 'Electron or similar'], ext: ['Browser extension', 'Chrome / Edge add-on'], game: ['Game', 'Canvas or terminal game'] };
  const FEATS = ['User accounts / login', 'Saves data (database or file)', 'Search', 'Works offline / installable', 'Settings page', 'Import / export data', 'Notifications / reminders', 'Dark mode'];
  const STACK = { web: 'Vanilla JS first (see the PWA and Component starters); add a framework only if it earns its place.', api: 'Node + Express or Python + Flask (see the API starters), SQLite to start.', cli: 'Python (argparse) or Node; keep logic in testable functions.', desktop: 'Electron (see the Desktop app starter) with the same logic/UI split.', ext: 'Manifest V3 (see the Chrome extension starter).', game: 'Canvas + a pure logic module (see the Snake starter).' };

  function blueprintForm() {
    const box = modal(`<h2 style="margin-top:0">🧭 App Blueprint</h2><p class="info">Answer four questions and get a plan: README, SPEC, DATA model and TODO files in their own folder. Planning for ten minutes saves hours.</p>
      <div class="row"><label>App name <input id="bpName" value="My App" style="width:200px"></label></div>
      <div class="row"><label>Who is it for, and what does it do? <input id="bpWhat" placeholder="Students track homework so they never miss a due date" style="width:100%"></label></div>
      <div class="row"><label>Kind <select id="bpKind">${Object.entries(KINDS).map(([k, [n, d]]) => `<option value="${k}">${n} — ${d}</option>`).join('')}</select></label></div>
      <div class="row"><label>Main thing it stores (singular) <input id="bpThing" value="task" style="width:140px"></label><label>Fields (comma-separated) <input id="bpFields" value="title, done, due" style="width:220px"></label></div>
      <p><b>Features for later versions:</b></p>${FEATS.map((f, i) => `<label style="display:block"><input type="checkbox" class="bpF" value="${i}"> ${f}</label>`).join('')}
      <div class="row" style="padding-top:10px"><button id="bpGo" class="primary">Create blueprint</button></div>`, true);
    box.querySelector('#bpGo').onclick = createBlueprint;
  }
  async function createBlueprint() {
    const v = id => q('#' + id).value.trim(), name = v('bpName') || 'My App', what = v('bpWhat') || 'Describe who it is for and what it does.', kind = v('bpKind');
    const thing = slug(v('bpThing')).replace(/-/g, '_') || 'item', fields = v('bpFields').split(',').map(s => slug(s).replace(/-/g, '_')).filter(Boolean);
    const feats = [...document.querySelectorAll('.bpF:checked')].map(c => FEATS[+c.value]);
    const dir = slug(name) + '-blueprint', title = name;
    const files = {
      [`${dir}/README.md`]: `# ${title}\n\n${what}\n\n## Kind\n${KINDS[kind][0]} — ${KINDS[kind][1]}\n\n## Plan\n- SPEC.md: what version 1 does\n- DATA.md: what the app stores\n- TODO.md: the build order\n\n## Suggested stack\n${STACK[kind]}\n`,
      [`${dir}/SPEC.md`]: `# ${title} — version 1 spec\n\n**One sentence:** ${what}\n\n## Must do (version 1)\n1. Add a ${thing}\n2. Show all ${thing}s\n3. Change and delete a ${thing}\n\n## Later (not in version 1)\n${feats.length ? feats.map(f => `- ${f}`).join('\n') : '- (nothing yet)'}\n\n## Out of scope\n- Anything not listed above. Write ideas here instead of building them.\n\n## Done means\n- A new person can run it from the README\n- The logic has tests that pass\n`,
      [`${dir}/DATA.md`]: `# Data model\n\n## ${thing}\n| field | type | notes |\n|---|---|---|\n| id | integer | unique, automatic |\n${fields.map(f => `| ${f} | text | TODO choose a type |`).join('\n')}\n\n## Actions (write each as a plain function and test it)\n- add_${thing}(...)\n- list_${thing}s()\n- update_${thing}(id, ...)\n- remove_${thing}(id)\n`,
      [`${dir}/TODO.md`]: `# Build order\n\n- [ ] Pick a starter: Ctrl+Alt+B\n- [ ] Write the data functions from DATA.md\n- [ ] Write one test per function\n- [ ] Build the simplest screen that uses them\n- [ ] Save and load data\n${feats.map(f => `- [ ] (later) ${f}`).join('\n')}\n- [ ] Run Project Health Check and Ship Checklist\n- [ ] Put it on GitHub\n`,
    };
    q('#modal').style.display = 'none';
    const r = await window.appBuilder.writeFiles(files);
    toast(`Blueprint created: ${r.made} file(s) in ${dir}/${r.skipped ? ` (${r.skipped} already existed)` : ''}`, 5000);
    if (r.first) window.openFile(`${dir}/SPEC.md`);
  }

  /* ---- Component gallery ---- */
  const G = {
    navbar: ['Navigation bar', `<nav class="nav"><a class="brand" href="#">Brand</a><a href="#">Home</a><a href="#">About</a><a href="#">Contact</a></nav>`, `.nav{display:flex;gap:16px;align-items:center;padding:12px 20px;background:#1f2937}\n.nav a{color:#e5e7eb;text-decoration:none}\n.nav .brand{font-weight:700;margin-right:auto;color:#fff}\n.nav a:hover{color:#60a5fa}`],
    hero: ['Hero section', `<header class="hero"><h1>Build something great</h1><p>A short line that says what this does.</p><a class="btn" href="#">Get started</a></header>`, `.hero{text-align:center;padding:72px 20px;background:linear-gradient(135deg,#4f46e5,#9333ea);color:#fff}\n.hero h1{font-size:2.4rem;margin:0 0 8px}\n.btn{display:inline-block;margin-top:16px;padding:10px 22px;border-radius:8px;background:#fff;color:#4f46e5;font-weight:600;text-decoration:none}`],
    card: ['Card', `<div class="card"><h3>Card title</h3><p>Some helpful text goes here.</p><button>Action</button></div>`, `.card{max-width:300px;padding:18px;border-radius:12px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12);transition:transform .15s}\n.card:hover{transform:translateY(-3px)}\n.card button{padding:8px 14px;border:0;border-radius:6px;background:#4f46e5;color:#fff;cursor:pointer}`],
    form: ['Login form', `<form class="form"><label>Email<input type="email" required></label><label>Password<input type="password" required minlength="8"></label><button>Sign in</button></form>`, `.form{display:grid;gap:12px;max-width:320px}\n.form label{display:grid;gap:4px;font-size:.9rem}\n.form input{padding:9px;border:1px solid #cbd5e1;border-radius:6px}\n.form input:focus{outline:2px solid #6366f1}\n.form button{padding:10px;border:0;border-radius:6px;background:#4f46e5;color:#fff;cursor:pointer}`],
    table: ['Data table', `<table class="tbl"><thead><tr><th>Name</th><th>Role</th></tr></thead><tbody><tr><td>Ada</td><td>Engineer</td></tr><tr><td>Linus</td><td>Maintainer</td></tr></tbody></table>`, `.tbl{border-collapse:collapse;width:100%}\n.tbl th,.tbl td{padding:10px 12px;text-align:left;border-bottom:1px solid #e5e7eb}\n.tbl th{background:#f3f4f6}\n.tbl tbody tr:hover{background:#f9fafb}`],
    modal: ['Modal dialog', `<dialog id="dlg"><h3>Are you sure?</h3><p>This cannot be undone.</p><form method="dialog"><button>Cancel</button><button value="ok">Delete</button></form></dialog>\n<button onclick="dlg.showModal()">Open</button>`, `dialog{border:0;border-radius:12px;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.3)}\ndialog::backdrop{background:rgba(0,0,0,.5)}\ndialog button{margin:8px 8px 0 0}`],
    grid: ['Responsive grid', `<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, `.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}\n.grid>div{padding:30px;background:#e0e7ff;border-radius:10px;text-align:center}`],
    toast: ['Toast message', `<div class="toast" role="status">Saved!</div>`, `.toast{position:fixed;bottom:20px;right:20px;padding:12px 18px;border-radius:8px;background:#111827;color:#fff;animation:in .25s ease}\n@keyframes in{from{opacity:0;transform:translateY(10px)}}`],
    tabs: ['Tabs', `<div class="tabs"><button class="on">One</button><button>Two</button><button>Three</button></div>`, `.tabs{display:flex;gap:4px;border-bottom:2px solid #e5e7eb}\n.tabs button{padding:8px 16px;border:0;background:none;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px}\n.tabs .on{border-color:#4f46e5;color:#4f46e5;font-weight:600}`],
    toggle: ['Toggle switch', `<label class="sw"><input type="checkbox"><span></span></label>`, `.sw{position:relative;display:inline-block;width:46px;height:26px}\n.sw input{opacity:0;width:0;height:0}\n.sw span{position:absolute;inset:0;background:#cbd5e1;border-radius:26px;transition:.2s;cursor:pointer}\n.sw span::before{content:"";position:absolute;width:20px;height:20px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s}\n.sw input:checked+span{background:#4f46e5}\n.sw input:checked+span::before{transform:translateX(20px)}`],
    spinner: ['Loading spinner', `<div class="spin" aria-label="Loading"></div>`, `.spin{width:36px;height:36px;border:4px solid #e5e7eb;border-top-color:#4f46e5;border-radius:50%;animation:s .8s linear infinite}\n@keyframes s{to{transform:rotate(360deg)}}`],
    footer: ['Footer', `<footer class="foot">© 2026 Your Name · <a href="#">Privacy</a></footer>`, `.foot{padding:20px;text-align:center;color:#6b7280;font-size:.9rem;border-top:1px solid #e5e7eb}\n.foot a{color:inherit}`],
  };
  const snippet = k => `<!-- ${G[k][0]} -->\n${G[k][1]}\n\n/* CSS */\n${G[k][2]}\n`;
  function gallery() {
    const box = modal(`<h2 style="margin-top:0">🧩 UI component gallery</h2><p class="info">Click <b>Insert</b> to paste HTML + CSS into the open editor, or <b>New file</b> to make a page that previews it.</p>` + Object.entries(G).map(([k, [n, html, css]]) => `<div class="card" style="cursor:default"><b>${n}</b><div style="background:#fff;color:#111;padding:12px;border-radius:8px;margin:8px 0;overflow:auto"><style>.gal-${k} ${''}{}</style><iframe sandbox style="width:100%;height:110px;border:0" srcdoc="${esc(`<style>body{font-family:sans-serif;margin:8px}${G[k][2]}</style>${G[k][1]}`)}"></iframe></div><button data-gins="${k}">Insert</button> <button data-gnew="${k}">New file</button></div>`).join(''), true);
    box.onclick = async e => {
      const t = e.target; if (!t.dataset) return;
      if (t.dataset.gins) {
        const ed = window.editor || window.monaco?.editor?.getEditors?.()[0]; if (!ed) return toast('Open a file first.');
        ed.executeEdits('gallery', [{ range: ed.getSelection(), text: snippet(t.dataset.gins) }]); q('#modal').style.display = 'none'; toast('Inserted.');
      } else if (t.dataset.gnew) {
        const k = t.dataset.gnew, p = `components/${k}.html`;
        const r = await window.appBuilder.writeFiles({ [p]: `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${G[k][0]}</title>\n<style>\nbody{font-family:system-ui,sans-serif;margin:24px}\n${G[k][2]}\n</style></head><body>\n${G[k][1]}\n</body></html>\n` });
        q('#modal').style.display = 'none'; toast(r.made ? `Created ${p}` : `${p} already exists — left unchanged.`); window.openFile(p);
      }
    };
  }

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('App: Blueprint a New App (plan first)…', '', blueprintForm);
  add('App: UI Component Gallery…', '', gallery);
  window.appBlueprint = { blueprintForm, gallery, G };
})();

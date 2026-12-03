// Nova Code Forge 14.0: the App Builder — tested project starters, project files (.gitignore, Dockerfile, CI…), a health check and a ship checklist.
(() => {
  const q = s => document.querySelector(s);
  const modal = (html, wide) => { q('#modal').style.display = 'flex'; const box = q('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const SC = window.APP_SCAFFOLDS || {};
  const RUN = {
    pwa: 'Serve the folder (e.g. `npx serve` or `py -m http.server`) and open http://localhost:8000 — service workers need http(s) or localhost, not file://.',
    component: 'Serve the folder (ES modules need http, not file://): `py -m http.server`, then open http://localhost:8000.',
    nodeapi: '`npm test` to run the tests, `npm start` to run the API on http://localhost:3000/notes. Needs Node 18+.',
    pyapi: '`py -m unittest` runs the tests; `py api.py` serves http://localhost:8000/tasks.',
    pycli: '`py -m unittest` runs the tests; try `py todo.py add "buy milk"` then `py todo.py list`.',
    sqlnotes: '`py -m unittest` runs the tests; `py app.py` starts the menu.',
    chromeext: 'Open chrome://extensions, turn on Developer mode, choose Load unpacked and select this folder.',
    electron: '`npm install`, then `npm start`. Package for sharing with electron-builder.',
    notesmd: 'Open index.html in a browser. `node --test` runs the tests.',
    ssg: '`node build.js` writes the site to dist/. `npm test` runs the tests.',
    dash: 'Open index.html in a browser. Replace data.js with a fetch() to your own API.',
    snake: 'Open index.html in a browser. `node --test` runs the logic tests.',
    tictactoe: 'Serve the folder (`py -m http.server`) and open http://localhost:8000. `node --test` runs the logic tests.',
    calc: '`node calc.js "2*(3+4)"` prints 14. `node --test` runs the tests.',
    kanban: 'Serve the folder (`py -m http.server`) and open http://localhost:8000. `node --test` runs the logic tests.',
    adventure: '`py game.py` to play (type quit to leave). `py -m unittest` runs the tests.',
    urlshort: '`node server.js`, then POST {"url":"https://example.com"} to /shorten. `node --test` runs the tests.',
    quiz: 'Serve the folder (`py -m http.server`) and open http://localhost:8000. Edit questions.json to make your own quiz.',
  };
  const slug = k => ({ pwa: 'pwa-app', component: 'component-app', nodeapi: 'notes-api', pyapi: 'tasks-api', pycli: 'todo-cli', sqlnotes: 'sql-notes', chromeext: 'word-counter-ext', electron: 'desktop-app', notesmd: 'markdown-notes', ssg: 'my-site', dash: 'dashboard', snake: 'snake-game' }[k] || k);

  async function writeFiles(files) {
    let made = 0, skipped = 0, first = null;
    for (const [p, text] of Object.entries(files)) {
      if (S.files.has(p)) { skipped++; continue; } // never overwrite existing work
      if (S.rootPath) { await D.write(abs(p), text); S.files.set(p, { src: 'fs' }); }
      else if (S.rootHandle) { let dir = S.rootHandle; const parts = p.split('/'); for (const d of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(d, { create: true }); const h = await dir.getFileHandle(parts.at(-1), { create: true }); const w = await h.createWritable(); await w.write(text); await w.close(); S.files.set(p, { src: 'disk', handle: h }); }
      else { const sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc); S.files.set(p, { src: 'scratch' }); }
      made++; first ||= p;
    }
    await refreshTree();
    return { made, skipped, first };
  }

  function scaffoldMenu() {
    modal(`<h2 style="margin-top:0">🏗️ Build an app</h2><p class="info">Every starter was run and tested before it shipped. Files go in their own folder in ${S.rootName ? 'the open folder' : 'the scratch workspace'}; existing files are never overwritten. Each includes a README with run steps.</p>` +
      Object.entries(SC).map(([k, [name, files]]) => `<div class="card" data-scaffold="${k}"><b>${name}</b><small>${Object.keys(files).join(', ')}</small></div>`).join(''), true);
  }
  async function makeScaffold(key) {
    const [name, files] = SC[key]; q('#modal').style.display = 'none';
    const dir = slug(key), out = {};
    for (const [p, t] of Object.entries(files)) out[dir + '/' + p] = t;
    out[dir + '/README.md'] = `# ${name}\n\nCreated by Nova Code Forge → Build an app.\n\n## Run it\n\n${RUN[key] || ''}\n\n## Make it yours\n\n- Change the names and text, run it, and see what breaks.\n- Add a feature, then add a test for it.\n- Put it on GitHub when it works (see the guide “Ship your app”).\n`;
    const r = await writeFiles(out);
    toast(`${name}: created ${r.made} file(s) in ${dir}/${r.skipped ? ` (${r.skipped} already existed)` : ''}. Read ${dir}/README.md to run it.`, 6000);
    if (r.first) window.openFile(`${dir}/README.md`);
  }

  /* ---- project files ---- */
  const PROJECT_FILES = {
    gitignore: ['.gitignore', '# dependencies\nnode_modules/\n__pycache__/\n*.pyc\n.venv/\n\n# builds\ndist/\nbuild/\n*.egg-info/\n\n# secrets and local settings\n.env\n.env.local\n\n# editors and OS\n.vscode/\n.idea/\n.DS_Store\nThumbs.db\n\n# data and logs\n*.log\n*.sqlite\n*.db\n'],
    license: ['LICENSE', `MIT License\n\nCopyright (c) ${new Date().getFullYear()} YOUR NAME\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n`],
    env: ['.env.example', '# Copy this file to .env and fill in real values. Never commit .env.\nPORT=3000\nDATABASE_URL=sqlite:///app.db\nAPI_KEY=replace-me\n'],
    dockerfile: ['Dockerfile', '# Node example. For Python use python:3.12-slim and `pip install -r requirements.txt`.\nFROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production\nEXPOSE 3000\nUSER node\nCMD ["node", "server.js"]\n'],
    ci: ['.github/workflows/ci.yml', 'name: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm test\n'],
    readme: ['README.md', '# Project name\n\nOne sentence: what it does and who it is for.\n\n## Run it\n\n```\nnpm install\nnpm start\n```\n\n## Test it\n\n```\nnpm test\n```\n\n## How it works\n\nA short paragraph and, if you can, a screenshot.\n\n## License\n\nMIT\n'],
  };
  const LABELS = { gitignore: '.gitignore (ignore dependencies, builds and secrets)', license: 'LICENSE (MIT)', env: '.env.example (settings template; keep real secrets out of Git)', dockerfile: 'Dockerfile (Node, runs as a non-root user)', ci: 'GitHub Actions workflow (runs your tests on every push)', readme: 'README.md (run, test, how it works)' };
  async function addProjectFile(key) {
    const [path, text] = PROJECT_FILES[key]; q('#modal').style.display = 'none';
    const r = await writeFiles({ [path]: text });
    toast(r.made ? `Added ${path}` : `${path} already exists — left unchanged.`); if (r.made) window.openFile(path);
  }
  function projectFilesMenu() {
    modal(`<h2 style="margin-top:0">📁 Add a project file</h2><p class="info">Added to ${S.rootName ? 'the open folder' : 'the scratch workspace'}. Existing files are never overwritten.</p>` + Object.keys(PROJECT_FILES).map(k => `<div class="card" data-projfile="${k}"><b>${LABELS[k]}</b></div>`).join(''));
  }

  /* ---- project health ---- */
  function health() {
    const paths = [...S.files.keys()], has = re => paths.some(p => re.test(p));
    const checks = [
      ['README with run instructions', has(/(^|\/)README(\.md)?$/i), 'Add a README (📁 Add a project file).'],
      ['.gitignore', has(/(^|\/)\.gitignore$/), 'Keep node_modules, .env and builds out of Git.'],
      ['Automated tests', has(/(^|\/)(test_.*\.py|.*_test\.py|.*\.test\.[mc]?js|.*\.spec\.[mc]?js)$/), 'Write at least a few tests; they are your safety net.'],
      ['Dependencies declared', has(/(^|\/)(package\.json|requirements\.txt|pyproject\.toml)$/), 'List what the project needs so others can install it.'],
      ['Settings kept out of code (.env.example)', has(/(^|\/)\.env\.example$/), 'Use environment variables and commit only a template.'],
      ['No secrets committed (.env not tracked)', !has(/(^|\/)\.env$/) || has(/(^|\/)\.gitignore$/), 'A real .env must be listed in .gitignore.'],
      ['License', has(/(^|\/)LICENSE(\.md|\.txt)?$/i), 'Say how others may use your code.'],
      ['Continuous integration', has(/\.github\/workflows\/.+\.ya?ml$/), 'Run the tests automatically on every push.'],
    ];
    const ok = checks.filter(c => c[1]).length;
    modal(`<h2 style="margin-top:0">🩺 Project health: ${ok}/${checks.length}</h2><p class="info">A quick look at the open folder (or scratch workspace). Not every project needs everything.</p>` + checks.map(([n, pass, tip]) => `<div style="padding:4px 0">${pass ? '✅' : '⬜'} <b>${n}</b>${pass ? '' : `<br><small style="color:var(--dim)">${tip}</small>`}</div>`).join(''), true);
  }

  /* ---- ship checklist ---- */
  const SHIP = ['The main feature works from a clean start (fresh clone, fresh install)', 'Tests pass', 'Error cases are handled (bad input, no network, empty data)', 'No secrets or API keys in the code or Git history', 'Settings come from environment variables', 'README explains how to install, run and test', 'Dependencies are pinned or locked (package-lock.json / requirements.txt)', 'You tried it on a second device or browser', 'Logs/errors give you enough to debug a problem in production', 'A backup or way to roll back exists', 'A license is chosen', 'You know how you will hear about bugs (issues, email)'];
  function shipChecklist() {
    const done = store.get('fc.ship', []);
    modal(`<h2 style="margin-top:0">🚀 Ship checklist</h2><p class="info">Tick things off as you go; it is saved on this device.</p>` + SHIP.map((t, i) => `<label style="display:block;padding:3px 0"><input type="checkbox" data-ship="${i}" ${done.includes(i) ? 'checked' : ''}> ${t}</label>`).join(''), true);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-scaffold],[data-projfile]'); if (!t) return;
    if (t.dataset.scaffold) return makeScaffold(t.dataset.scaffold);
    return addProjectFile(t.dataset.projfile);
  });
  document.addEventListener('change', e => {
    if (e.target.dataset?.ship === undefined) return;
    const s = new Set(store.get('fc.ship', [])), i = +e.target.dataset.ship; e.target.checked ? s.add(i) : s.delete(i); store.set('fc.ship', [...s]);
  });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('App: Build an App from a Starter…', 'Ctrl+Alt+B', scaffoldMenu);
  add('App: Add a Project File (.gitignore, Dockerfile, CI…)', '', projectFilesMenu);
  add('App: Project Health Check', '', health);
  add('App: Ship Checklist', '', shipChecklist);
  window.appBuilder = { scaffoldMenu, makeScaffold, addProjectFile, health, shipChecklist, SC, PROJECT_FILES, writeFiles };
})();

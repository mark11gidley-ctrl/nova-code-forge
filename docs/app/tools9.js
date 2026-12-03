// App-building tools (Nova Code Forge 14.0). Same shape as tools.js.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  window.FORGE_TOOLS.push(
    { id: 'restplan', name: 'REST API planner', icon: '🧭', desc: 'Name a resource and get the standard routes, status codes and a starter handler in Express or Flask.',
      html: `<div class="row"><label>Resource (plural) <input class="r" value="notes" style="width:140px"></label><select class="fw"><option value="express">Express (Node)</option><option value="flask">Flask (Python)</option></select></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const r = $(root, '.r').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''); if (!r) throw new Error('Type a resource name, like notes.');
          const one = r.endsWith('s') ? r.slice(0, -1) : r, fw = $(root, '.fw').value;
          const table = `GET    /${r}        list all           → 200\nPOST   /${r}        create one         → 201 (400 if invalid)\nGET    /${r}/:id    read one           → 200 (404 if missing)\nPUT    /${r}/:id    replace one        → 200 (404, 400)\nDELETE /${r}/:id    remove one         → 204 (404 if missing)\n`;
          const code = fw === 'express'
            ? `import express from "express";\nconst app = express();\napp.use(express.json());\nconst ${r} = [];\nlet nextId = 1;\n\napp.get("/${r}", (req, res) => res.json(${r}));\napp.post("/${r}", (req, res) => {\n  if (!req.body.name) return res.status(400).json({ error: "name is required" });\n  const ${one} = { id: nextId++, name: req.body.name };\n  ${r}.push(${one});\n  res.status(201).json(${one});\n});\napp.get("/${r}/:id", (req, res) => {\n  const ${one} = ${r}.find((x) => x.id === Number(req.params.id));\n  ${one} ? res.json(${one}) : res.status(404).json({ error: "not found" });\n});\napp.delete("/${r}/:id", (req, res) => {\n  const i = ${r}.findIndex((x) => x.id === Number(req.params.id));\n  if (i < 0) return res.status(404).json({ error: "not found" });\n  ${r}.splice(i, 1);\n  res.status(204).end();\n});\napp.listen(3000);`
            : `from flask import Flask, jsonify, request, abort\napp = Flask(__name__)\n${r} = []\nnext_id = 1\n\n@app.get("/${r}")\ndef list_${r}():\n    return jsonify(${r})\n\n@app.post("/${r}")\ndef create_${one}():\n    global next_id\n    data = request.get_json(silent=True) or {}\n    if not data.get("name"):\n        return jsonify(error="name is required"), 400\n    ${one} = {"id": next_id, "name": data["name"]}\n    next_id += 1\n    ${r}.append(${one})\n    return jsonify(${one}), 201\n\n@app.get("/${r}/<int:item_id>")\ndef get_${one}(item_id):\n    for x in ${r}:\n        if x["id"] == item_id:\n            return jsonify(x)\n    abort(404)\n\n@app.delete("/${r}/<int:item_id>")\ndef delete_${one}(item_id):\n    for i, x in enumerate(${r}):\n        if x["id"] == item_id:\n            ${r}.pop(i)\n            return "", 204\n    abort(404)`;
          $(root, '.out1').textContent = `Routes for ${cap(r)}:\n\n${table}\n${fw === 'express' ? 'Needs: npm i express' : 'Needs: pip install flask'}\n\n${code}`;
        });
      } },
    { id: 'dockerbuild', name: 'Dockerfile builder', icon: '🐳', desc: 'Pick a language and get a sensible Dockerfile plus a .dockerignore.',
      html: `<div class="row"><select class="lang"><option value="node">Node.js</option><option value="python">Python</option><option value="static">Static site (nginx)</option></select><label>Port <input class="port" type="number" value="3000" style="width:80px"></label><label>Start file <input class="entry" value="server.js" style="width:120px"></label></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const l = $(root, '.lang').value, port = +$(root, '.port').value || 3000, entry = $(root, '.entry').value.trim() || 'server.js';
          const df = { node: `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production\nEXPOSE ${port}\nUSER node\nCMD ["node", "${entry}"]`,
            python: `FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE ${port}\nRUN useradd -m app\nUSER app\nCMD ["python", "${entry}"]`,
            static: `FROM nginx:alpine\nCOPY . /usr/share/nginx/html\nEXPOSE 80` }[l];
          $(root, '.out1').textContent = `# Dockerfile\n${df}\n\n# .dockerignore\nnode_modules\n.git\n.env\n*.log\n__pycache__\n\n# Build and run\ndocker build -t myapp .\ndocker run -p ${l === 'static' ? '8080:80' : port + ':' + port} myapp\n\nWhy this order? Copying the dependency list first lets Docker reuse the cached install layer when only your code changes.`;
        });
      } },
    { id: 'ghaction', name: 'GitHub Actions CI builder', icon: '⚙️', desc: 'Generate a workflow that tests your project on every push.',
      html: `<div class="row"><select class="lang"><option value="node">Node.js</option><option value="python">Python</option></select><label><input type="checkbox" class="matrix" checked> test on several versions</label><label><input type="checkbox" class="lint"> run a linter</label></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const l = $(root, '.lang').value, m = $(root, '.matrix').checked, lint = $(root, '.lint').checked;
          const vers = l === 'node' ? ['20', '22'] : ['3.11', '3.12'], key = l === 'node' ? 'node-version' : 'python-version';
          const y = [`name: CI`, `on:`, `  push:`, `  pull_request:`, `jobs:`, `  test:`, `    runs-on: ubuntu-latest`];
          if (m) y.push(`    strategy:`, `      matrix:`, `        version: [${vers.map(v => `"${v}"`).join(', ')}]`);
          y.push(`    steps:`, `      - uses: actions/checkout@v4`, `      - uses: actions/setup-${l === 'node' ? 'node' : 'python'}@v5`, `        with:`, `          ${key}: ${m ? '${{ matrix.version }}' : `"${vers[1]}"`}`);
          if (l === 'node') y.push(`      - run: npm ci`, ...(lint ? [`      - run: npm run lint`] : []), `      - run: npm test`);
          else y.push(`      - run: pip install -r requirements.txt`, ...(lint ? [`      - run: pip install ruff && ruff check .`] : []), `      - run: python -m unittest`);
          $(root, '.out1').textContent = `# Save as .github/workflows/ci.yml\n` + y.join('\n') + `\n\nTip: add a status badge to your README after the first run.`;
        });
      } },
    { id: 'pkgjson', name: 'package.json builder', icon: '📦', desc: 'Fill in the basics and get a valid package.json with useful scripts.',
      html: `<div class="row"><label>Name <input class="n" value="my-app" style="width:130px"></label><label>Entry <input class="e" value="index.js" style="width:110px"></label><select class="t"><option value="module">ES modules</option><option value="commonjs">CommonJS</option></select></div><div class="row"><label><input type="checkbox" class="test" checked> test script (node --test)</label><label><input type="checkbox" class="dev" checked> dev script (node --watch)</label></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const name = $(root, '.n').value.trim().toLowerCase().replace(/[^a-z0-9._~-]+/g, '-').replace(/^[-._]+/, '');
          if (!name) throw new Error('Name needs letters or numbers.');
          const e = $(root, '.e').value.trim() || 'index.js', scripts = { start: `node ${e}` };
          if ($(root, '.dev').checked) scripts.dev = `node --watch ${e}`;
          if ($(root, '.test').checked) scripts.test = 'node --test';
          $(root, '.out1').textContent = JSON.stringify({ name, version: '1.0.0', description: '', type: $(root, '.t').value, main: e, scripts, license: 'MIT' }, null, 2) + '\n\nVersions in dependencies use ^ (compatible updates). Commit package-lock.json too.';
        });
      } },
  );
})();

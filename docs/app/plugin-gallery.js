// Example plugins offered in the Plugins → Browse gallery. Each is { id, files: { 'plugin.json', 'main.js' } } written to <userData>/plugins/<id>/.
(() => {
  const P = (id, name, description, code) => ({ id, files: { 'plugin.json': JSON.stringify({ id, name, version: '1.0.0', description, author: 'Nova Code Forge examples', main: 'main.js' }, null, 2) + '\n', 'main.js': code.trim() + '\n' } });
  window.PLUGIN_GALLERY = [
    P('hello-world', 'Hello World', 'The smallest useful plugin: one command and one status-bar item. Start here.', `
// A command appears in F1 as "Hello World: Say hello".
forge.commands.register("Say hello", () => {
  forge.ui.toast("👋 Hello! This message comes from a plugin.");
});

// A status-bar item you can click.
let clicks = forge.storage.get("clicks", 0);
const item = forge.statusBar.add("👋 " + clicks, {
  title: "Hello World plugin — click me",
  onClick: () => { clicks++; forge.storage.set("clicks", clicks); item.set("👋 " + clicks); },
});
`),
    P('word-goal', 'Word Goal', 'Shows words written in the current file against a goal you set — great for READMEs and notes.', `
let goal = forge.storage.get("goal", 500);
const item = forge.statusBar.add("", { title: "Word goal (click to change)", onClick: changeGoal });

function update() {
  const words = (forge.editor.getText().match(/\\S+/g) || []).length;
  const pct = Math.min(100, Math.round(100 * words / goal));
  item.set((pct >= 100 ? "🏁 " : "✍️ ") + words + "/" + goal + " words");
}
async function changeGoal() {
  const v = await forge.ui.input("Word goal for this file", String(goal));
  if (v && +v > 0) { goal = +v; forge.storage.set("goal", goal); update(); }
}
forge.editor.onDidChange(update);
forge.editor.onDidOpen(update);
forge.commands.register("Set word goal…", changeGoal);
update();
`),
    P('emoji-picker', 'Emoji Picker', 'Insert emoji into your code or Markdown from a searchable grid (Ctrl+Alt+Shift+J).', `
const EMOJI = "😀 😂 😊 😍 🤔 😎 😴 😭 😡 👍 👎 👏 🙏 💪 👀 🎉 🔥 ✨ ⭐ 💡 ✅ ❌ ⚠️ 🐛 🚀 📦 📝 📌 🔒 🔑 🧪 🧩 🛠️ ⚙️ 📊 📈 💾 🗑️ 🔍 🌍 💬 ❤️ 🧡 💛 💚 💙 💜 🖤".split(" ");
function open() {
  const box = forge.ui.modal('<h2 style="margin-top:0">Insert emoji</h2><div id="emo" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px"></div>');
  const grid = box.querySelector("#emo");
  for (const e of EMOJI) {
    const b = document.createElement("button");
    b.textContent = e; b.style.fontSize = "22px"; b.title = "Insert " + e;
    b.onclick = () => { forge.ui.close(); forge.editor.insert(e); };
    grid.append(b);
  }
}
forge.commands.register("Insert emoji…", open, "Ctrl+Alt+Shift+J");
`),
    P('js-snippets', 'JavaScript Snippets Pack', 'Adds autocomplete snippets for JavaScript: log, fn, afn, fetchjson, tryc, forof, cls.', `
const items = [
  { label: "log", insertText: "console.log($1);", snippet: true, detail: "console.log()" },
  { label: "fn", insertText: "function \${1:name}(\${2:args}) {\\n\\t$0\\n}", snippet: true, detail: "function" },
  { label: "afn", insertText: "const \${1:name} = (\${2:args}) => {\\n\\t$0\\n};", snippet: true, detail: "arrow function" },
  { label: "fetchjson", insertText: "const res = await fetch(\${1:url});\\nif (!res.ok) throw new Error('HTTP ' + res.status);\\nconst \${2:data} = await res.json();", snippet: true, detail: "fetch + JSON" },
  { label: "tryc", insertText: "try {\\n\\t$1\\n} catch (err) {\\n\\tconsole.error(err);\\n}", snippet: true, detail: "try / catch" },
  { label: "forof", insertText: "for (const \${1:item} of \${2:items}) {\\n\\t$0\\n}", snippet: true, detail: "for…of loop" },
  { label: "cls", insertText: "class \${1:Name} {\\n\\tconstructor(\${2}) {\\n\\t\\t$0\\n\\t}\\n}", snippet: true, detail: "class" },
];
forge.languages.registerCompletions("javascript", items);
forge.languages.registerCompletions("typescript", items);
`),
    P('focus-panel', 'Focus Panel', 'A sidebar panel with a 25-minute focus timer and a session counter — shows how plugins add their own views.', `
let left = 0, timer = null, sessions = forge.storage.get("sessions", 0);
const panel = forge.panel("Focus timer", "⏳", el => {
  const m = String(Math.floor(left / 60)).padStart(2, "0"), s = String(left % 60).padStart(2, "0");
  el.innerHTML = '<p style="font-size:44px;text-align:center;margin:16px 0">' + (timer ? m + ":" + s : "25:00") + '</p>' +
    '<div class="row"><button class="primary" id="fpGo">' + (timer ? "Stop" : "Start 25 min") + '</button></div>' +
    '<p class="info">Finished sessions: ' + sessions + '</p>';
  el.querySelector("#fpGo").onclick = () => (timer ? stop() : start());
});
function start() {
  left = 25 * 60;
  timer = setInterval(() => {
    left--;
    if (left <= 0) { stop(); sessions++; forge.storage.set("sessions", sessions); forge.ui.toast("⏰ Focus session done — take a break!"); }
    panel.refresh();
  }, 1000);
  panel.refresh();
}
function stop() { clearInterval(timer); timer = null; panel.refresh(); }
forge.onDeactivate(() => clearInterval(timer));   // clean up when disabled or reloaded
forge.commands.register("Open focus panel", () => panel.show());
`),
    P('todo-counter', 'TODO Counter', 'Counts TODO and FIXME comments in the open file and lists them with line numbers.', `
function scan() {
  return forge.editor.getText().split("\\n").map((line, i) => [i + 1, line]).filter(([, l]) => /\\b(TODO|FIXME)\\b/.test(l));
}
const item = forge.statusBar.add("", { title: "TODOs in this file (click to list)", onClick: list });
function update() { const n = scan().length; item.set(n ? "📌 " + n : ""); }
function list() {
  const rows = scan().map(([n, l]) => "<tr><td>" + n + "</td><td><code>" + l.trim().replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])) + "</code></td></tr>").join("");
  forge.ui.modal("<h2 style='margin-top:0'>📌 TODOs</h2>" + (rows ? "<table class='grid'>" + rows + "</table>" : "<p>None in this file 🎉</p>"), true);
}
forge.editor.onDidChange(update);
forge.editor.onDidOpen(update);
forge.commands.register("List TODOs in this file", list);
update();
`),
    P('uuid-tool', 'Slug & ID Tool', 'Adds a tool to the 🧰 Tools view that turns text into URL slugs and random IDs — shows tools.register().', `
forge.tools.register({
  id: "slug",
  name: "Slug & ID maker",
  icon: "🏷️",
  desc: "Text → url-friendly slug, plus short random IDs.",
  html: '<input class="in1" value="Hello World! Nova Code Forge"><pre class="out1"></pre>',
  init(root) {
    const input = root.querySelector(".in1"), out = root.querySelector(".out1");
    const upd = () => {
      const slug = input.value.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const id = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
      out.textContent = "slug   " + slug + "\\nid     " + id() + "\\nid     " + id();
    };
    input.oninput = upd; upd();
  },
});
`),
  ];
})();

window.GUIDES.push({ id: 'plugins', cat: 'Tools', title: 'Writing plugins for Nova Code Forge', html: `
<p>A plugin is a folder with two files, kept in the plugins folder (🧩 Plugins → <i>Open plugins folder</i>):</p>
<pre><code>my-plugin/
  plugin.json   { "id": "my-plugin", "name": "My Plugin", "version": "1.0.0",
                  "description": "What it does", "main": "main.js" }
  main.js       // runs with one variable: forge (the API below)</code></pre>
<p>Fastest start: 🧩 Plugins → <b>New plugin…</b>, then <b>Edit</b> to open its folder. After changing the code press <b>Reload</b> — no restart needed. Errors appear on the plugin’s card.</p>
<h3>API</h3>
<table class="keys">
<tr><td>forge.commands.register(title, fn, key?)</td><td>add a command to F1 (and optionally a shortcut like "Ctrl+Alt+Shift+K")</td></tr>
<tr><td>forge.commands.run(fullTitle)</td><td>run any command by its palette name</td></tr>
<tr><td>forge.statusBar.add(text, { title, onClick })</td><td>status-bar item → { set(text), remove() }</td></tr>
<tr><td>forge.panel(title, icon, render(el))</td><td>your own sidebar view → { refresh(), show() }</td></tr>
<tr><td>forge.tools.register({ id, name, icon, desc, html, init(root, api) })</td><td>add a tool to 🧰 Tools</td></tr>
<tr><td>forge.editor.getText() / setText(t) / getSelection() / insert(t)</td><td>read and change the open file</td></tr>
<tr><td>forge.editor.language() / path()</td><td>what is open</td></tr>
<tr><td>forge.editor.onDidSave(fn) / onDidOpen(fn) / onDidChange(fn)</td><td>react to the editor</td></tr>
<tr><td>forge.languages.registerCompletions(lang, items)</td><td>autocomplete: [{ label, insertText, detail, snippet: true }]</td></tr>
<tr><td>forge.languages.registerHover(lang, (word, line) =&gt; text)</td><td>hover help</td></tr>
<tr><td>forge.ui.toast(msg) / modal(html) / close() / input(label, value)</td><td>talk to the user (input returns a Promise)</td></tr>
<tr><td>forge.storage.get(key, default) / set(key, value)</td><td>saved settings, private to your plugin</td></tr>
<tr><td>forge.workspace.root() / readFile(rel) / writeFile(rel, text)</td><td>files in the open folder</td></tr>
<tr><td>forge.workspace.list() / exists(rel) / open(rel, line?)</td><td>every file in the open folder (needs "files"); open one in the editor</td></tr>
<tr><td>forge.terminal.run(commandLine)</td><td>run a command in the terminal</td></tr>
<tr><td>forge.editor.lineCount() / getLine(n) / cursor() / goTo(line) / replaceSelection(t)</td><td>finer control of the open file</td></tr>
<tr><td>forge.editor.onDidChangeSelection(fn)</td><td>react when the selection changes (fn gets the selected text)</td></tr>
<tr><td>forge.menus.editorContext(title, fn)</td><td>add an item to the editor’s right-click menu (fn gets the selected text)</td></tr>
<tr><td>forge.snippets.register(lang, [{ prefix, body, description }])</td><td>snippet completions with $1 and \${1:name} placeholders</td></tr>
<tr><td>forge.settings.register([{ key, label, type, default, options }]) / get(key) / set(key, v)</td><td>a ⚙ Settings form on your plugin card (type: bool, number, text or select)</td></tr>
<tr><td>forge.timer.every(ms, fn) / after(ms, fn)</td><td>timers that stop automatically when the plugin is disabled or reloaded</td></tr>
<tr><td>forge.lessons.solved() / total() / today() / goal() / current() / onDidSolve(fn)</td><td>read learning progress and react to solved lessons</td></tr>
<tr><td>forge.i18n.lang() / t(text, { es, ja }) / onChange(fn)</td><td>speak the user’s language (en, es or ja)</td></tr>
<tr><td>forge.theme.get() / list() / set(name)</td><td>read or switch the colour theme</td></tr>
<tr><td>forge.clipboard.readText() / writeText(t)</td><td>needs the "clipboard" permission</td></tr>
<tr><td>forge.http.fetch(url, { method, headers, body })</td><td>needs the "network" permission; https only (or http://localhost); returns { ok, status, text(), json() }</td></tr>
<tr><td>forge.monaco</td><td>the full Monaco editor API, for anything else</td></tr>
<tr><td>forge.onDeactivate(fn)</td><td>clean up timers etc. when disabled or reloaded</td></tr></table>
<h3>Permissions</h3>
<p>Add <code>"permissions": ["files", "terminal", "network", "clipboard"]</code> to plugin.json (use only what you need; <code>[]</code> means none). Then the plugin can use only those APIs, and its card in the gallery shows badges so people know what it does. A plugin without a <code>permissions</code> list keeps full access, as before, and is marked “Full access”.</p>
<p>Optional gallery fields: <code>"category"</code> (Productivity, Writing, Learning, Developer, Security, Data, Web, Fun, Appearance), <code>"keywords"</code> and <code>"l10n": { "es": { "name", "description" }, "ja": { … } }</code> for translated names.</p>
<h3>Example</h3>
<pre><code>forge.commands.register("Insert today’s date", () =&gt; {
  forge.editor.insert(new Date().toISOString().slice(0, 10));
}, "Ctrl+Alt+Shift+D");</code></pre>
<p>Everything you register is removed automatically when the plugin is disabled, removed or reloaded. Share a plugin by zipping its folder; others use <i>Install from folder…</i>. Settings → Plugins has a safe-mode switch that turns all plugins off.</p>
<p><b>Safety:</b> plugins run with the same access as the app (your files, the terminal), just like VS Code extensions. Only install plugins from people you trust, and read the code — it is just one file.</p>` });
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

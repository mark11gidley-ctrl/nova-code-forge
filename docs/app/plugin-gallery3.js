// Plugin gallery 19.5 (part 1): productivity, writing, snippet packs, learning. Each entry carries category, permissions and es/ja names.
(() => {
  const C = String.raw;
  window.pgP = (id, cat, perms, name, desc, es, ja, code, keywords = []) => ({ id, files: {
    'plugin.json': JSON.stringify({ id, name, version: '1.0.0', description: desc, author: 'Nova Code Forge examples', main: 'main.js', category: cat, permissions: perms, keywords,
      l10n: { es: { name: es[0], description: es[1] }, ja: { name: ja[0], description: ja[1] } } }, null, 2) + '\n',
    'main.js': code.replace(/@\{(\d)/g, (m, d) => '$' + '{' + d).trim() + '\n' } });
  const P = window.pgP;
  window.PLUGIN_GALLERY.push(
    P('case-cycler', 'Productivity', [], 'Case Cycler', 'Cycles the selected identifier through camelCase, snake_case, kebab-case, PascalCase and UPPER_SNAKE.',
      ['Cambiar mayúsculas', 'Cambia el identificador seleccionado entre camelCase, snake_case, kebab-case, PascalCase y UPPER_SNAKE.'], ['ケース切り替え', '選択した識別子を camelCase・snake_case・kebab-case・PascalCase・UPPER_SNAKE に順に変換します。'], C`
const words = s => s.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[\s_\-]+/).filter(Boolean).map(w => w.toLowerCase());
const cap = w => w[0].toUpperCase() + w.slice(1);
const forms = [
  w => w[0] + w.slice(1).map(cap).join(""), w => w.join("_"), w => w.join("-"), w => w.map(cap).join(""), w => w.join("_").toUpperCase(),
];
function cycle() {
  const sel = forge.editor.getSelection(); if (!sel) return forge.ui.toast("Select an identifier first");
  const w = words(sel); if (!w.length) return;
  const cur = forms.findIndex(f => f(w) === sel);
  forge.editor.replaceSelection(forms[(cur + 1) % forms.length](w));
}
forge.commands.register("Cycle case of selection", cycle, "Ctrl+Alt+Shift+C");
forge.menus.editorContext("Cycle case", cycle);
`, ['camel', 'snake', 'rename']),

    P('text-wrapper', 'Productivity', [], 'Text Wrapper', 'Wraps the selection in quotes, brackets, parentheses or backticks.',
      ['Envolver texto', 'Envuelve la selección entre comillas, corchetes, paréntesis o comillas invertidas.'], ['テキスト囲み', '選択範囲を引用符・括弧・バッククォートで囲みます。'], C`
const bt = String.fromCharCode(96);
const pairs = { "Double quotes": ['"', '"'], "Single quotes": ["'", "'"], "Backticks": [bt, bt], "Parentheses": ["(", ")"], "Brackets": ["[", "]"], "Braces": ["{", "}"], "Angle brackets": ["<", ">"] };
for (const [name, [a, b]] of Object.entries(pairs)) forge.commands.register("Wrap in " + name.toLowerCase(), () => {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select some text first");
  forge.editor.replaceSelection(a + s + b);
});
`, ['quotes', 'surround']),

    P('line-tools-plus', 'Productivity', [], 'Line Tools', 'Sort, de-duplicate, reverse and number the selected lines (or the whole file).',
      ['Herramientas de líneas', 'Ordena, elimina duplicados, invierte y numera las líneas seleccionadas (o todo el archivo).'], ['行ツール', '選択した行 (または全体) を並べ替え・重複削除・反転・番号付けします。'], C`
function apply(name, fn) {
  forge.commands.register(name, () => {
    const sel = forge.editor.getSelection(), text = sel || forge.editor.getText();
    const out = fn(text.split("\n")).join("\n");
    sel ? forge.editor.replaceSelection(out) : forge.editor.setText(out);
  });
}
apply("Sort lines A→Z", l => [...l].sort((a, b) => a.localeCompare(b)));
apply("Sort lines Z→A", l => [...l].sort((a, b) => b.localeCompare(a)));
apply("Remove duplicate lines", l => [...new Set(l)]);
apply("Reverse lines", l => [...l].reverse());
apply("Trim trailing spaces", l => l.map(x => x.replace(/\s+$/, "")));
apply("Number lines", l => l.map((x, i) => (i + 1) + ". " + x));
apply("Remove blank lines", l => l.filter(x => x.trim()));
`, ['sort', 'unique']),

    P('todo-scanner', 'Productivity', [], 'TODO Scanner', 'A sidebar panel listing every TODO, FIXME and HACK in the open file — click one to jump to it.',
      ['Buscador de TODO', 'Un panel lateral que lista los TODO, FIXME y HACK del archivo abierto; haz clic para saltar a la línea.'], ['TODO スキャナー', '開いているファイルの TODO・FIXME・HACK を一覧表示。クリックでその行へ移動します。'], C`
const re = /\b(TODO|FIXME|HACK)\b[:\s-]*(.*)/;
const scan = () => { const out = []; for (let i = 1; i <= forge.editor.lineCount(); i++) { const m = re.exec(forge.editor.getLine(i)); if (m) out.push({ line: i, tag: m[1], text: m[2].trim() }); } return out; };
const view = forge.panel("TODO Scanner", "📌", el => {
  const items = scan();
  el.innerHTML = items.length ? items.map(x => '<div class="card" data-l="' + x.line + '" style="cursor:pointer"><b>' + x.tag + '</b> <span class="info">line ' + x.line + '</span><small></small></div>').join("") : '<p class="muted" style="padding:8px">Nothing to do here. 🎉</p>';
  el.querySelectorAll(".card").forEach((c, i) => { c.querySelector("small").textContent = items[i].text; c.onclick = () => forge.editor.goTo(+c.dataset.l); });
});
const badge = forge.statusBar.add("", { title: "TODO / FIXME in this file", onClick: () => view.show() });
const upd = () => { const n = scan().length; badge.set(n ? "📌 " + n : ""); view.refresh(); };
forge.editor.onDidSave(upd); forge.editor.onDidOpen(upd); upd();
`, ['todo', 'fixme']),

    P('pomodoro', 'Productivity', [], 'Pomodoro Timer', 'A focus timer in the status bar: 25 minutes of work, 5 of rest. Click to start or pause. Minutes are configurable.',
      ['Temporizador Pomodoro', 'Un temporizador de enfoque en la barra de estado: 25 minutos de trabajo y 5 de descanso. Clic para iniciar o pausar.'], ['ポモドーロ タイマー', 'ステータス バーの集中タイマー: 作業 25 分、休憩 5 分。クリックで開始/一時停止。分数は設定可能です。'], C`
forge.settings.register([
  { key: "work", label: "Work minutes", type: "number", default: 25 },
  { key: "rest", label: "Rest minutes", type: "number", default: 5 },
]);
let phase = "work", left = forge.settings.get("work") * 60, running = false;
const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
const item = forge.statusBar.add("🍅 " + fmt(left), { title: "Pomodoro — click to start/pause", onClick: () => { running = !running; draw(); } });
function draw() { item.set((phase === "work" ? "🍅 " : "☕ ") + fmt(left) + (running ? "" : " ⏸")); }
forge.timer.every(1000, () => {
  if (!running) return;
  if (--left <= 0) {
    phase = phase === "work" ? "rest" : "work"; left = forge.settings.get(phase) * 60;
    forge.ui.toast(phase === "rest" ? "🍅 Time for a break!" : "☕ Back to work!", 8000);
  }
  draw();
});
forge.commands.register("Reset timer", () => { phase = "work"; left = forge.settings.get("work") * 60; running = false; draw(); });
`, ['focus', 'timer']),

    P('quick-notes', 'Productivity', [], 'Quick Notes', 'A scratch-pad panel that saves as you type — for ideas, links and reminders while you code.',
      ['Notas rápidas', 'Un bloc de notas que se guarda mientras escribes: ideas, enlaces y recordatorios mientras programas.'], ['クイック メモ', '入力中に自動保存されるメモ パネル。コーディング中のアイデアやリンクの書き留めに。'], C`
forge.panel("Quick Notes", "🗒️", el => {
  const ta = document.createElement("textarea");
  ta.style.cssText = "width:100%;height:60vh;box-sizing:border-box;margin:6px 0";
  ta.placeholder = "Type here — it saves automatically.";
  ta.value = forge.storage.get("text", "");
  ta.oninput = () => forge.storage.set("text", ta.value);
  el.append(ta);
});
`, ['notes', 'scratch']),

    P('bookmark-lines', 'Productivity', [], 'Line Bookmarks', 'Bookmark lines in a file and jump between them from a sidebar list.',
      ['Marcadores de línea', 'Marca líneas de un archivo y salta entre ellas desde una lista lateral.'], ['行ブックマーク', 'ファイルの行にブックマークを付け、サイドバーの一覧からジャンプします。'], C`
const key = () => "bm:" + (forge.editor.path() || "");
const get = () => forge.storage.get(key(), []);
const view = forge.panel("Bookmarks", "🔖", el => {
  const list = get();
  el.innerHTML = list.length ? "" : '<p class="muted" style="padding:8px">No bookmarks. Use “Toggle bookmark” (F1).</p>';
  list.forEach(n => { const b = document.createElement("div"); b.className = "card"; b.style.cursor = "pointer"; b.textContent = n + ": " + forge.editor.getLine(n).trim().slice(0, 60); b.onclick = () => forge.editor.goTo(n); el.append(b); });
});
forge.commands.register("Toggle bookmark", () => {
  const c = forge.editor.cursor(); if (!c) return;
  const l = get(), i = l.indexOf(c.line); i >= 0 ? l.splice(i, 1) : l.push(c.line);
  forge.storage.set(key(), l.sort((a, b) => a - b)); view.refresh(); forge.ui.toast(i >= 0 ? "Bookmark removed" : "🔖 Bookmarked line " + c.line);
}, "Ctrl+Alt+Shift+B");
forge.commands.register("Next bookmark", () => { const l = get(), c = forge.editor.cursor(); const n = l.find(x => x > (c?.line || 0)) ?? l[0]; if (n) forge.editor.goTo(n); });
forge.editor.onDidOpen(() => view.refresh());
`, ['bookmark']),

    P('markdown-toc', 'Writing', [], 'Markdown Table of Contents', 'Builds a linked table of contents from the headings and inserts it at the cursor.',
      ['Índice de Markdown', 'Genera un índice con enlaces a partir de los encabezados y lo inserta en el cursor.'], ['Markdown 目次', '見出しからリンク付きの目次を作り、カーソル位置に挿入します。'], C`
forge.commands.register("Insert table of contents", () => {
  const out = []; let fence = false;
  for (let i = 1; i <= forge.editor.lineCount(); i++) {
    const l = forge.editor.getLine(i); if (/^\s*(\x60{3}|~{3})/.test(l)) fence = !fence; if (fence) continue;
    const m = /^(#{1,4})\s+(.+?)\s*#*$/.exec(l); if (!m) continue;
    const slug = m[2].toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    out.push("  ".repeat(m[1].length - 1) + "- [" + m[2] + "](#" + slug + ")");
  }
  if (!out.length) return forge.ui.toast("No headings found");
  forge.editor.insert(out.join("\n") + "\n");
});
`, ['markdown', 'headings']),

    P('reading-time-md', 'Writing', [], 'Reading Time', 'Shows the words and estimated reading time of the open Markdown or text file in the status bar.',
      ['Tiempo de lectura', 'Muestra las palabras y el tiempo estimado de lectura del archivo Markdown o de texto abierto.'], ['読了時間', '開いている Markdown/テキストの単語数と推定読了時間をステータス バーに表示します。'], C`
const item = forge.statusBar.add("", { title: "Words · reading time (200 wpm)" });
function upd() {
  if (!["markdown", "plaintext"].includes(forge.editor.language())) return item.set("");
  const n = (forge.editor.getText().match(/\S+/g) || []).length; item.set("📖 " + n + " w · " + Math.max(1, Math.round(n / 200)) + " min");
}
forge.editor.onDidChange(upd); forge.editor.onDidOpen(upd); upd();
`, ['words', 'markdown']),

    P('lorem-inserter', 'Writing', [], 'Lorem Ipsum Inserter', 'Inserts placeholder paragraphs or sentences at the cursor.',
      ['Insertar Lorem Ipsum', 'Inserta párrafos o frases de relleno en el cursor.'], ['Lorem Ipsum 挿入', 'ダミーの段落や文をカーソル位置に挿入します。'], C`
const base = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat".split(" ");
const sentence = () => { const n = 6 + Math.floor(Math.random() * 8), w = Array.from({ length: n }, () => base[Math.floor(Math.random() * base.length)]); return w[0][0].toUpperCase() + w.join(" ").slice(1) + "."; };
const para = () => Array.from({ length: 4 }, sentence).join(" ");
forge.commands.register("Insert 1 sentence", () => forge.editor.insert(sentence()));
forge.commands.register("Insert 1 paragraph", () => forge.editor.insert(para() + "\n"));
forge.commands.register("Insert 3 paragraphs", () => forge.editor.insert([para(), para(), para()].join("\n\n") + "\n"));
`, ['placeholder', 'dummy text']),

    P('csv-to-markdown', 'Writing', [], 'CSV → Markdown Table', 'Turns selected CSV (or tab-separated) text into a Markdown table.',
      ['CSV → tabla Markdown', 'Convierte texto CSV (o separado por tabuladores) seleccionado en una tabla Markdown.'], ['CSV → Markdown 表', '選択した CSV (またはタブ区切り) テキストを Markdown の表に変換します。'], C`
forge.commands.register("Convert selection to Markdown table", () => {
  const sel = forge.editor.getSelection().trim(); if (!sel) return forge.ui.toast("Select CSV text first");
  const sep = sel.includes("\t") ? "\t" : ",";
  const rows = sel.split("\n").map(r => r.split(sep).map(c => c.trim().replace(/\|/g, "\\|")));
  const w = Math.max(...rows.map(r => r.length)), pad = r => Array.from({ length: w }, (_, i) => r[i] ?? "");
  const line = r => "| " + pad(r).join(" | ") + " |";
  forge.editor.replaceSelection([line(rows[0]), "| " + Array(w).fill("---").join(" | ") + " |", ...rows.slice(1).map(line)].join("\n"));
});
`, ['table', 'csv']),

    P('snippets-python', 'Developer', [], 'Python Snippets', 'Type a short prefix like main, def, class, try, with, lc and press Tab/Enter to expand it.',
      ['Fragmentos de Python', 'Escribe un prefijo corto como main, def, class, try, with o lc y pulsa Tab/Enter para expandirlo.'], ['Python スニペット', 'main・def・class・try・with・lc などの短いプレフィックスを入力し、Tab/Enter で展開します。'], C`
forge.snippets.register("python", [
  { prefix: "main", description: "if __name__ == '__main__'", body: "if __name__ == \"__main__\":\n\t@{1:main()}" },
  { prefix: "def", description: "function", body: "def @{1:name}(@{2:args}):\n\t@{3:pass}" },
  { prefix: "class", description: "class with __init__", body: "class @{1:Name}:\n\tdef __init__(self@{2:, args}):\n\t\t@{3:pass}" },
  { prefix: "try", description: "try / except", body: "try:\n\t@{1:pass}\nexcept @{2:Exception} as e:\n\t@{3:print(e)}" },
  { prefix: "with", description: "with open(...)", body: "with open(@{1:\"file.txt\"}) as f:\n\t@{2:data = f.read()}" },
  { prefix: "lc", description: "list comprehension", body: "[@{1:x} for @{1:x} in @{2:items} if @{3:True}]" },
  { prefix: "for", description: "for in range", body: "for @{1:i} in range(@{2:10}):\n\t@{3:pass}" },
  { prefix: "dc", description: "dataclass", body: "from dataclasses import dataclass\n\n@dataclass\nclass @{1:Name}:\n\t@{2:field}: @{3:str}" },
]);
`, ['snippets', 'python']),

    P('snippets-javascript', 'Developer', [], 'JavaScript Snippets', 'Handy JavaScript/TypeScript snippets: fn, afn, cl, fetch, map, filter, tc, imp.',
      ['Fragmentos de JavaScript', 'Fragmentos útiles de JavaScript/TypeScript: fn, afn, cl, fetch, map, filter, tc, imp.'], ['JavaScript スニペット', '便利な JavaScript/TypeScript スニペット: fn・afn・cl・fetch・map・filter・tc・imp。'], C`
const list = [
  { prefix: "fn", description: "function", body: "function @{1:name}(@{2:args}) {\n\t$0\n}" },
  { prefix: "afn", description: "async function", body: "async function @{1:name}(@{2:args}) {\n\t$0\n}" },
  { prefix: "cl", description: "console.log", body: "console.log(@{1:value});" },
  { prefix: "fetch", description: "fetch JSON", body: "const res = await fetch(@{1:url});\nif (!res.ok) throw new Error(res.status);\nconst data = await res.json();" },
  { prefix: "map", description: "array map", body: "@{1:items}.map(@{2:x} => @{3:x})" },
  { prefix: "filter", description: "array filter", body: "@{1:items}.filter(@{2:x} => @{3:x})" },
  { prefix: "tc", description: "try / catch", body: "try {\n\t$1\n} catch (err) {\n\tconsole.error(err);\n}" },
  { prefix: "imp", description: "import", body: "import { @{2:name} } from \"@{1:module}\";" },
];
forge.snippets.register("javascript", list); forge.snippets.register("typescript", list);
`, ['snippets', 'javascript', 'typescript']),

    P('snippets-html', 'Developer', [], 'HTML Snippets', 'Type html5, link, script, form, table, nav or img and expand to ready-made markup.',
      ['Fragmentos de HTML', 'Escribe html5, link, script, form, table, nav o img y expándelo a marcado listo para usar.'], ['HTML スニペット', 'html5・link・script・form・table・nav・img と入力して、すぐ使えるマークアップに展開します。'], C`
forge.snippets.register("html", [
  { prefix: "html5", description: "HTML5 page", body: "<!DOCTYPE html>\n<html lang=\"@{1:en}\">\n<head>\n\t<meta charset=\"utf-8\">\n\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n\t<title>@{2:Title}</title>\n</head>\n<body>\n\t$0\n</body>\n</html>" },
  { prefix: "link", description: "stylesheet", body: "<link rel=\"stylesheet\" href=\"@{1:style.css}\">" },
  { prefix: "script", description: "script tag", body: "<script src=\"@{1:app.js}\"></script>" },
  { prefix: "form", description: "form", body: "<form action=\"@{1:/submit}\" method=\"post\">\n\t<label>@{2:Name} <input name=\"@{3:name}\"></label>\n\t<button>@{4:Send}</button>\n</form>" },
  { prefix: "table", description: "table", body: "<table>\n\t<thead><tr><th>@{1:Head}</th></tr></thead>\n\t<tbody><tr><td>@{2:Cell}</td></tr></tbody>\n</table>" },
  { prefix: "nav", description: "nav list", body: "<nav>\n\t<ul>\n\t\t<li><a href=\"@{1:#}\">@{2:Home}</a></li>\n\t</ul>\n</nav>" },
  { prefix: "img", description: "image with alt", body: "<img src=\"@{1:image.png}\" alt=\"@{2:describe the image}\">" },
]);
`, ['snippets', 'html']),

    P('snippets-sql', 'Developer', [], 'SQL Snippets', 'Expand sel, ins, upd, del, join, cte, idx and ct into common SQL statements.',
      ['Fragmentos de SQL', 'Expande sel, ins, upd, del, join, cte, idx y ct en sentencias SQL habituales.'], ['SQL スニペット', 'sel・ins・upd・del・join・cte・idx・ct をよく使う SQL 文に展開します。'], C`
forge.snippets.register("sql", [
  { prefix: "sel", description: "SELECT", body: "SELECT @{1:*}\nFROM @{2:table}\nWHERE @{3:1 = 1};" },
  { prefix: "ins", description: "INSERT", body: "INSERT INTO @{1:table} (@{2:col})\nVALUES (@{3:value});" },
  { prefix: "upd", description: "UPDATE (with WHERE!)", body: "UPDATE @{1:table}\nSET @{2:col} = @{3:value}\nWHERE @{4:id = 1};" },
  { prefix: "del", description: "DELETE (with WHERE!)", body: "DELETE FROM @{1:table}\nWHERE @{2:id = 1};" },
  { prefix: "join", description: "INNER JOIN", body: "SELECT a.*, b.*\nFROM @{1:a} a\nJOIN @{2:b} b ON b.@{3:a_id} = a.id;" },
  { prefix: "cte", description: "WITH (CTE)", body: "WITH @{1:name} AS (\n\tSELECT @{2:*} FROM @{3:table}\n)\nSELECT * FROM @{1:name};" },
  { prefix: "idx", description: "CREATE INDEX", body: "CREATE INDEX idx_@{1:table}_@{2:col} ON @{1:table} (@{2:col});" },
  { prefix: "ct", description: "CREATE TABLE", body: "CREATE TABLE @{1:table} (\n\tid INTEGER PRIMARY KEY,\n\t@{2:name} TEXT NOT NULL\n);" },
]);
`, ['snippets', 'sql']),

    P('snippets-lua', 'Developer', [], 'Lua Snippets', 'Expand fn, lfn, for, fori, tbl, class and pcall into Lua patterns.',
      ['Fragmentos de Lua', 'Expande fn, lfn, for, fori, tbl, class y pcall en patrones de Lua.'], ['Lua スニペット', 'fn・lfn・for・fori・tbl・class・pcall を Lua のパターンに展開します。'], C`
forge.snippets.register("lua", [
  { prefix: "fn", description: "function", body: "function @{1:name}(@{2:args})\n\t$0\nend" },
  { prefix: "lfn", description: "local function", body: "local function @{1:name}(@{2:args})\n\t$0\nend" },
  { prefix: "for", description: "pairs loop", body: "for @{1:k}, @{2:v} in pairs(@{3:t}) do\n\t$0\nend" },
  { prefix: "fori", description: "numeric for", body: "for @{1:i} = @{2:1}, @{3:10} do\n\t$0\nend" },
  { prefix: "tbl", description: "table", body: "local @{1:t} = {\n\t@{2:key} = @{3:value},\n}" },
  { prefix: "class", description: "class via metatable", body: "local @{1:Class} = {}\n@{1:Class}.__index = @{1:Class}\n\nfunction @{1:Class}.new(@{2:args})\n\treturn setmetatable({}, @{1:Class})\nend" },
  { prefix: "pcall", description: "protected call", body: "local ok, err = pcall(function()\n\t$0\nend)\nif not ok then print(err) end" },
]);
`, ['snippets', 'lua']),

    P('snippets-markdown', 'Writing', [], 'Markdown Snippets', 'Expand link, img, code, table, task and details into Markdown building blocks.',
      ['Fragmentos de Markdown', 'Expande link, img, code, table, task y details en bloques de Markdown.'], ['Markdown スニペット', 'link・img・code・table・task・details を Markdown の部品に展開します。'], C`
forge.snippets.register("markdown", [
  { prefix: "link", description: "link", body: "[@{1:text}](@{2:https://})" },
  { prefix: "img", description: "image", body: "![@{1:alt text}](@{2:path})" },
  { prefix: "code", description: "fenced code block", body: "\x60\x60\x60@{1:js}\n$0\n\x60\x60\x60" },
  { prefix: "table", description: "table", body: "| @{1:A} | @{2:B} |\n| --- | --- |\n| @{3:1} | @{4:2} |" },
  { prefix: "task", description: "task list", body: "- [ ] @{1:todo}\n- [x] @{2:done}" },
  { prefix: "details", description: "collapsible section", body: "<details>\n<summary>@{1:Summary}</summary>\n\n$0\n\n</details>" },
]);
`, ['snippets', 'markdown']),

    P('daily-goal-nudge', 'Learning', [], 'Daily Goal Nudge', 'Shows today’s solved lessons against your daily goal in the status bar and cheers when you reach it.',
      ['Recordatorio de meta diaria', 'Muestra las lecciones resueltas hoy frente a tu meta diaria en la barra de estado y te felicita al lograrla.'], ['デイリー目標リマインダー', '今日解いたレッスン数を日次目標と比べてステータス バーに表示し、達成時にお祝いします。'], C`
const item = forge.statusBar.add("", { title: "Lessons solved today / daily goal" });
const upd = () => { const t = forge.lessons.today(), g = forge.lessons.goal(); item.set((t >= g ? "🎯✅ " : "🎯 ") + t + "/" + g); };
forge.lessons.onDidSolve(() => {
  upd(); const t = forge.lessons.today(), g = forge.lessons.goal();
  if (t === g) forge.ui.toast(forge.i18n.t("Daily goal reached — great work! 🎉", { es: "¡Meta diaria alcanzada, buen trabajo! 🎉", ja: "今日の目標を達成しました。お疲れさまです 🎉" }), 7000);
});
forge.i18n.onChange(upd); upd();
`, ['goal', 'streak', 'lessons']),

    P('celebrate-solves', 'Learning', [], 'Celebrate Solves', 'A little toast with a milestone message every time you solve a lesson: 1st, 10th, 50th, 100th…',
      ['Celebrar soluciones', 'Un aviso con mensaje de hito cada vez que resuelves una lección: 1.ª, 10.ª, 50.ª, 100.ª…'], ['クリアを祝う', 'レッスンを解くたびに、1・10・50・100 件目などの節目メッセージをお知らせします。'], C`
const marks = { 1: "First lesson solved! 🌱", 10: "10 solved — you’re on a roll! 🔥", 25: "25 lessons! 🚀", 50: "50 solved — half a century! 🏅", 100: "100 lessons! 💯", 250: "250! You’re a machine. ⚙️", 500: "500 lessons — legendary! 👑", 1000: "1000. Wow. 🏆" };
forge.lessons.onDidSolve(l => {
  const n = forge.lessons.solved();
  forge.ui.toast(marks[n] || "✅ " + l.title + " — " + n + " of " + forge.lessons.total(), marks[n] ? 8000 : 2500);
});
`, ['confetti', 'milestone']),

    P('flashcard-maker', 'Learning', [], 'Flashcard Maker', 'Select lines like “term: meaning”, add them as cards, then flip through them in a sidebar panel.',
      ['Creador de tarjetas', 'Selecciona líneas como «término: significado», añádelas como tarjetas y repásalas en un panel lateral.'], ['フラッシュカード作成', '「用語: 意味」の行を選んでカードに追加し、サイドバーでめくって復習します。'], C`
const cards = () => forge.storage.get("cards", []);
let i = 0, shown = false;
const view = forge.panel("Flashcards", "🃏", el => {
  const c = cards(); if (!c.length) { el.innerHTML = '<p class="muted" style="padding:8px">No cards yet. Select lines like “term: meaning” and run “Add selection as cards” (F1).</p>'; return; }
  i %= c.length;
  el.innerHTML = '<div class="card" style="text-align:center;padding:24px 8px"><div id="fc-t" style="font-size:1.2em"></div></div><div class="row" style="padding:6px"><button id="fc-flip">Flip</button><button id="fc-next">Next</button><button id="fc-del">Delete</button></div><p class="info" style="padding:0 8px">' + (i + 1) + ' / ' + c.length + '</p>';
  el.querySelector("#fc-t").textContent = shown ? c[i][1] : c[i][0];
  el.querySelector("#fc-flip").onclick = () => { shown = !shown; view.refresh(); };
  el.querySelector("#fc-next").onclick = () => { i++; shown = false; view.refresh(); };
  el.querySelector("#fc-del").onclick = () => { const l = cards(); l.splice(i, 1); forge.storage.set("cards", l); shown = false; view.refresh(); };
});
forge.commands.register("Add selection as cards", () => {
  const added = forge.editor.getSelection().split("\n").map(l => l.split(/:\s+/)).filter(p => p.length >= 2 && p[0].trim()).map(p => [p[0].trim(), p.slice(1).join(": ").trim()]);
  if (!added.length) return forge.ui.toast("Select lines like  term: meaning");
  forge.storage.set("cards", cards().concat(added)); view.refresh(); view.show(); forge.ui.toast("🃏 Added " + added.length);
});
`, ['study', 'memorize']),

    P('typing-speed', 'Learning', [], 'Typing Speed', 'A live words-per-minute meter in the status bar, based on how fast you add characters.',
      ['Velocidad de escritura', 'Un medidor de palabras por minuto en la barra de estado según la rapidez con que añades caracteres.'], ['タイピング速度', '文字を追加する速さから、1 分あたりの単語数をステータス バーにリアルタイム表示します。'], C`
const item = forge.statusBar.add("⌨ –", { title: "Typing speed (words per minute)" });
let events = [], last = forge.editor.getText().length;
forge.editor.onDidChange(() => { const n = forge.editor.getText().length, d = n - last; last = n; if (d > 0 && d < 20) events.push([Date.now(), d]); });
forge.timer.every(2000, () => {
  const now = Date.now(); events = events.filter(e => now - e[0] < 30000);
  const chars = events.reduce((a, e) => a + e[1], 0); item.set(events.length ? "⌨ " + Math.round(chars / 5 / 0.5) + " wpm" : "⌨ –");
});
forge.editor.onDidOpen(() => { last = forge.editor.getText().length; });
`, ['wpm']),

    P('vocab-trainer', 'Learning', [], 'Dev Vocabulary Trainer', 'A quick multiple-choice quiz on programming words (closure, mutex, idempotent…). Great for a two-minute break.',
      ['Entrenador de vocabulario', 'Un cuestionario rápido de opción múltiple sobre términos de programación (closure, mutex, idempotente…).'], ['開発用語トレーナー', 'プログラミング用語 (クロージャ、ミューテックス、冪等など) の 4 択クイズ。2 分の休憩にぴったり。'], C`
const words = [
  ["closure", "A function that remembers variables from where it was created"], ["mutex", "A lock that lets only one thread use a resource at a time"], ["idempotent", "Doing it twice has the same effect as doing it once"],
  ["recursion", "A function that calls itself on a smaller problem"], ["refactor", "Improving code structure without changing behaviour"], ["regression", "A bug that breaks something that used to work"],
  ["latency", "The delay before a response starts"], ["throttle", "Limit how often something is allowed to run"], ["debounce", "Wait until calls stop before running once"],
  ["immutable", "Cannot be changed after it is created"], ["cache", "Stored results kept for faster reuse"], ["API", "A defined way for programs to talk to each other"],
];
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
function ask() {
  const [w, d] = words[Math.floor(Math.random() * words.length)], opts = shuffle([d, ...shuffle(words.filter(x => x[0] !== w)).slice(0, 3).map(x => x[1])]);
  const box = forge.ui.modal('<h3 style="margin-top:0">What does <code id="vt-w"></code> mean?</h3>' + opts.map((o, i) => '<div class="row"><button data-i="' + i + '" style="width:100%;text-align:left"></button></div>').join(""));
  box.querySelector("#vt-w").textContent = w;
  box.querySelectorAll("button[data-i]").forEach((b, i) => { b.textContent = opts[i]; b.onclick = () => { forge.ui.close(); forge.ui.toast(opts[i] === d ? "✅ Correct!" : "❌ " + w + ": " + d, 4500); }; });
}
forge.commands.register("Quiz me", ask);
`, ['quiz', 'terms'])
  );
})();

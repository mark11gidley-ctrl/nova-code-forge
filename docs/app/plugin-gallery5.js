// Plugin gallery 19.6: advanced project-level plugins (use forge.workspace.list/readFile, timers, lessons, settings).
(() => {
  const C = String.raw, P = window.pgP;
  window.PLUGIN_GALLERY.push(
    P('project-todo-report', 'Developer', ['files'], 'Project TODO Report', 'Scans every text file in the open folder for TODO / FIXME / HACK and shows one grouped report you can click through.',
      ['Informe de TODO del proyecto', 'Busca TODO / FIXME / HACK en todos los archivos de texto de la carpeta abierta y muestra un informe agrupado en el que puedes hacer clic.'], ['プロジェクト TODO レポート', '開いているフォルダー内のすべてのテキスト ファイルから TODO・FIXME・HACK を探し、クリックで移動できる一覧にまとめます。'], C`
const SKIP = /\.(png|jpe?g|gif|ico|zip|exe|dll|pdf|woff2?|ttf|mp3|mp4|bin|lock)$|(^|\/)(node_modules|\.git|dist|build)\//i;
forge.commands.register("Scan project for TODOs", async () => {
  const files = (await forge.workspace.list()).filter(f => !SKIP.test(f)).slice(0, 800), hits = [];
  for (const f of files) { let t; try { t = await forge.workspace.readFile(f); } catch { continue; } if (t.length > 400000) continue;
    t.split("\n").forEach((l, i) => { const m = /\b(TODO|FIXME|HACK)\b[:\s-]*(.*)/.exec(l); if (m) hits.push({ f, line: i + 1, tag: m[1], text: m[2].trim().slice(0, 120) }); }); }
  const box = forge.ui.modal('<h3 style="margin-top:0">📌 ' + hits.length + ' in ' + files.length + ' files</h3><div id="pt" style="max-height:55vh;overflow:auto"></div>');
  const by = {}; hits.forEach(h => (by[h.f] = by[h.f] || []).push(h));
  for (const [f, list] of Object.entries(by)) { const d = document.createElement("div"); d.className = "card"; const b = document.createElement("b"); b.textContent = f + "  (" + list.length + ")"; d.append(b);
    list.forEach(h => { const r = document.createElement("div"); r.textContent = h.tag + " · line " + h.line + " · " + h.text; r.style.cursor = "pointer"; r.onclick = () => { forge.ui.close(); forge.workspace.open(h.f, h.line); }; d.append(r); }); box.querySelector("#pt").append(d); }
  if (!hits.length) box.querySelector("#pt").textContent = "Nothing to do. 🎉";
});
`, ['todo', 'scan', 'report']),

    P('project-stats', 'Data', ['files'], 'Project Stats', 'Counts files and lines of code per file type in the open folder, with a simple bar chart.',
      ['Estadísticas del proyecto', 'Cuenta archivos y líneas de código por tipo de archivo en la carpeta abierta, con un gráfico de barras sencillo.'], ['プロジェクト統計', '開いているフォルダー内のファイル数とコード行数を種類別に集計し、簡単な棒グラフで表示します。'], C`
forge.commands.register("Show project statistics", async () => {
  const files = (await forge.workspace.list()).filter(f => /\.(js|ts|jsx|tsx|py|lua|sql|html|css|json|md|c|cpp|h|java|go|rs|sh|yml|yaml)$/i.test(f)).slice(0, 1500), by = {};
  for (const f of files) { let t; try { t = await forge.workspace.readFile(f); } catch { continue; } const ext = f.split(".").pop().toLowerCase(), e = by[ext] = by[ext] || { files: 0, lines: 0, blank: 0 };
    e.files++; t.split("\n").forEach(l => { e.lines++; if (!l.trim()) e.blank++; }); }
  const rows = Object.entries(by).sort((a, b) => b[1].lines - a[1].lines), max = rows[0]?.[1].lines || 1, total = rows.reduce((a, r) => a + r[1].lines, 0);
  const box = forge.ui.modal('<h3 style="margin-top:0">📊 ' + total.toLocaleString() + ' lines in ' + files.length + ' files</h3><div id="ps"></div>');
  rows.forEach(([ext, e]) => { const d = document.createElement("div"); d.className = "row"; d.style.alignItems = "center"; d.innerHTML = '<span style="width:60px"></span><div style="height:10px;border-radius:5px;background:var(--acc,#0f9)"></div><span class="info"></span>';
    d.children[0].textContent = "." + ext; d.children[1].style.width = Math.max(4, Math.round(260 * e.lines / max)) + "px"; d.children[2].textContent = e.lines.toLocaleString() + " lines · " + e.files + " files · " + Math.round(100 * e.blank / Math.max(1, e.lines)) + "% blank"; box.querySelector("#ps").append(d); });
  if (!rows.length) box.querySelector("#ps").textContent = "No code files found in this folder.";
});
`, ['loc', 'lines of code', 'chart']),

    P('code-metrics', 'Developer', [], 'Code Metrics', 'Status-bar estimate of the open file’s complexity (branches, nesting depth, longest function) with a plain-English verdict.',
      ['Métricas de código', 'Estimación en la barra de estado de la complejidad del archivo abierto (ramas, anidamiento, función más larga) con un veredicto claro.'], ['コード メトリクス', '開いているファイルの複雑さ (分岐数・ネストの深さ・最長関数) の目安をステータス バーに表示し、分かりやすい判定を付けます。'], C`
forge.settings.register([{ key: "warn", label: "Warn when the complexity score is above", type: "number", default: 25 }]);
const item = forge.statusBar.add("", { title: "Complexity estimate — click for details", onClick: details });
let last = null;
function measure() {
  const t = forge.editor.getText(), lang = forge.editor.language(); if (!["javascript", "typescript", "python", "lua", "java", "c", "cpp", "go", "rust"].includes(lang)) return null;
  const lines = t.split("\n"), branches = (t.match(/\b(if|elif|else if|for|while|case|catch|except|&&|\|\||\?)\b|&&|\|\|/g) || []).length;
  let depth = 0, maxDepth = 0; const py = lang === "python" || lang === "lua";
  lines.forEach(l => { if (!l.trim()) return; if (py) { const d = Math.floor((l.match(/^[ \t]*/)[0].replace(/\t/g, "    ").length) / 4); maxDepth = Math.max(maxDepth, d); } else { depth += (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length; maxDepth = Math.max(maxDepth, depth); } });
  let longest = 0, cur = 0; lines.forEach(l => { if (/^\s*(async\s+)?(function|def|local function|func|fn)\b|=>\s*\{\s*$/.test(l)) { longest = Math.max(longest, cur); cur = 0; } cur++; }); longest = Math.max(longest, cur);
  return { lines: lines.length, branches, maxDepth, longest, score: branches + maxDepth * 3 + Math.floor(longest / 20) };
}
function details() { if (!last) return forge.ui.toast("Open a JavaScript, Python or similar file"); forge.ui.toast("🧮 " + last.lines + " lines · " + last.branches + " branches · nesting " + last.maxDepth + " · longest block " + last.longest + " lines" + (last.score > forge.settings.get("warn") ? " — consider splitting this file into smaller functions" : " — looks manageable"), 9000); }
function update() { last = measure(); item.set(last ? (last.score > forge.settings.get("warn") ? "🧮⚠ " : "🧮 ") + last.score : ""); }
forge.editor.onDidSave(update); forge.editor.onDidOpen(update); update();
`, ['complexity', 'quality']),

    P('duplicate-finder', 'Developer', [], 'Duplicate Code Finder', 'Finds blocks of 4+ identical lines repeated in the open file — a hint that a helper function would simplify things.',
      ['Buscador de código duplicado', 'Encuentra bloques de 4 o más líneas idénticas repetidos en el archivo abierto; una pista de que una función auxiliar lo simplificaría.'], ['重複コード検出', '開いているファイル内で 4 行以上同じブロックが繰り返されている箇所を探します。ヘルパー関数にまとめるヒントになります。'], C`
forge.commands.register("Find duplicate code blocks", () => {
  const raw = forge.editor.getText().split("\n"), L = raw.map(l => l.trim()), N = 4, seen = new Map(), dups = [];
  for (let i = 0; i + N <= L.length; i++) { const blk = L.slice(i, i + N); if (blk.some(x => x.length < 4) || blk.every(x => /^[{}()\[\];,]*$/.test(x))) continue; const k = blk.join("\n");
    if (seen.has(k)) dups.push([seen.get(k), i + 1]); else seen.set(k, i + 1); }
  if (!dups.length) return forge.ui.toast("✅ No repeated blocks of " + N + "+ lines");
  const box = forge.ui.modal('<h3 style="margin-top:0">♻️ ' + dups.length + ' repeated block(s)</h3><div id="dd"></div><p class="info">Tip: extract the repeated lines into one function and call it from each place.</p>');
  dups.slice(0, 40).forEach(([a, b]) => { const d = document.createElement("div"); d.className = "card"; d.style.cursor = "pointer"; d.textContent = "Lines " + a + "–" + (a + N - 1) + " repeat at " + b + "–" + (b + N - 1); d.onclick = () => { forge.ui.close(); forge.editor.goTo(b); }; box.querySelector("#dd").append(d); });
});
`, ['dry', 'refactor']),

    P('env-guard', 'Security', ['files'], 'Env File Guard', 'Warns when the open folder has a .env (or key/cert) file that is not listed in .gitignore — the most common way secrets leak into Git.',
      ['Guardia de archivos .env', 'Avisa cuando la carpeta abierta tiene un archivo .env (o de claves/certificados) que no figura en .gitignore, la forma más común de filtrar secretos a Git.'], ['.env ガード', '開いているフォルダーに .gitignore に載っていない .env (または鍵・証明書) ファイルがあると警告します。Git に秘密情報が漏れる最も多い原因を防ぎます。'], C`
async function check(quiet) {
  let files; try { files = await forge.workspace.list(); } catch { return; }
  const sens = files.filter(f => /(^|\/)(\.env(\..+)?|.*\.(pem|key|p12|pfx)|id_rsa|credentials\.json)$/i.test(f) && !/\.example$|\.sample$/i.test(f));
  if (!sens.length) return quiet || forge.ui.toast("✅ No .env, key or certificate files found");
  let ign = ""; try { ign = await forge.workspace.readFile(".gitignore"); } catch {}
  const rules = ign.split("\n").map(x => x.trim()).filter(x => x && !x.startsWith("#"));
  const covered = f => rules.some(r => { const g = r.replace(/^\//, "").replace(/\/$/, ""); return f === g || f.endsWith("/" + g) || (g.startsWith("*") && f.endsWith(g.slice(1))) || (g.endsWith("*") && f.split("/").pop().startsWith(g.slice(0, -1))) || f.startsWith(g + "/"); });
  const bad = sens.filter(f => !covered(f));
  if (!bad.length) return quiet || forge.ui.toast("✅ " + sens.length + " sensitive file(s), all ignored by Git");
  forge.ui.toast("🔐 Not in .gitignore: " + bad.slice(0, 4).join(", ") + (bad.length > 4 ? " …" : "") + ". Add them before you commit.", 12000);
}
forge.commands.register("Check for unignored secret files", () => check(false));
forge.timer.after(4000, () => check(true));
`, ['gitignore', 'secrets', 'defensive']),

    P('lesson-streak-saver', 'Learning', [], 'Streak Saver', 'In the evening, if you have not solved a lesson today, a gentle reminder helps you keep your streak. You choose the hour.',
      ['Salvavidas de racha', 'Por la tarde, si hoy no has resuelto ninguna lección, un recordatorio amable te ayuda a mantener tu racha. Tú eliges la hora.'], ['連続記録セーバー', '今日まだレッスンを解いていなければ、夕方にそっとリマインド。連続記録を守る手助けをします。時刻は選べます。'], C`
forge.settings.register([{ key: "hour", label: "Remind me at hour (0–23)", type: "number", default: 19 }, { key: "on", label: "Reminders on", type: "bool", default: true }]);
let shown = "";
forge.timer.every(60000, () => {
  const d = new Date().toDateString(); if (!forge.settings.get("on") || shown === d || new Date().getHours() < forge.settings.get("hour") || forge.lessons.today() > 0) return;
  shown = d; forge.ui.toast(forge.i18n.t("🔥 One quick lesson keeps your streak alive!", { es: "🔥 ¡Una lección rápida mantiene viva tu racha!", ja: "🔥 レッスンを 1 つ解いて、連続記録を守りましょう！" }), 10000);
});
`, ['reminder', 'habit']),

    P('clipboard-history', 'Productivity', ['clipboard'], 'Clipboard History', 'Keeps the last 20 things you copied inside the editor (while it is open) and lets you paste any of them again.',
      ['Historial del portapapeles', 'Guarda lo último que copiaste (20 elementos) mientras el editor está abierto y te deja volver a pegar cualquiera.'], ['クリップボード履歴', 'エディターを開いている間にコピーした直近 20 件を保持し、好きなものをもう一度貼り付けられます。'], C`
let hist = forge.storage.get("h", []);
document.addEventListener("copy", () => forge.timer.after(50, async () => { try { const t = (await forge.clipboard.readText()).slice(0, 4000); if (t.trim() && hist[0] !== t) { hist = [t, ...hist.filter(x => x !== t)].slice(0, 20); forge.storage.set("h", hist); } } catch {} }));
forge.commands.register("Paste from history…", () => {
  if (!hist.length) return forge.ui.toast("Nothing copied yet");
  const box = forge.ui.modal('<h3 style="margin-top:0">📋 Clipboard history</h3><div id="ch" style="max-height:50vh;overflow:auto"></div>');
  hist.forEach(t => { const d = document.createElement("div"); d.className = "card"; d.style.cssText = "cursor:pointer;white-space:pre-wrap"; d.textContent = t.length > 160 ? t.slice(0, 160) + "…" : t; d.onclick = () => { forge.ui.close(); forge.editor.replaceSelection(t); }; box.querySelector("#ch").append(d); });
}, "Ctrl+Alt+Shift+V");
forge.commands.register("Clear clipboard history", () => { hist = []; forge.storage.set("h", []); forge.ui.toast("Cleared"); });
`, ['paste', 'history']),

    P('api-tester', 'Web', ['network'], 'API Tester', 'A small tool to send a GET or POST request to an HTTPS (or localhost) address and view the status and pretty-printed JSON.',
      ['Probador de API', 'Una pequeña herramienta para enviar una petición GET o POST a una dirección HTTPS (o localhost) y ver el estado y el JSON formateado.'], ['API テスター', 'HTTPS (または localhost) のアドレスに GET/POST リクエストを送り、ステータスと整形済み JSON を確認する小さなツールです。'], C`
forge.tools.register({ id: "api-tester", name: "API tester", icon: "📡", desc: "Send a request and read the response (https or localhost only).",
  html: '<div class="row"><select class="m"><option>GET</option><option>POST</option></select><input class="u" placeholder="https://api.github.com/zen" style="width:70%"><button class="go primary">Send</button></div><textarea class="b" rows="3" style="width:100%" placeholder="POST body (JSON)"></textarea><pre class="out" style="max-height:40vh;overflow:auto"></pre>',
  init(root) {
    const $ = s => root.querySelector(s);
    $(".go").onclick = async () => {
      $(".out").textContent = "…"; const t0 = performance.now();
      try { const r = await forge.http.fetch($(".u").value.trim(), { method: $(".m").value, headers: { "Content-Type": "application/json" }, body: $(".m").value === "POST" ? $(".b").value : undefined });
        let body = r.text(); try { body = JSON.stringify(r.json(), null, 2); } catch {}
        $(".out").textContent = "HTTP " + r.status + (r.ok ? " ✅" : " ⚠") + "  ·  " + Math.round(performance.now() - t0) + " ms\n\n" + body.slice(0, 20000); }
      catch (e) { $(".out").textContent = "⚠ " + e.message; }
    };
  } });
`, ['http', 'rest', 'fetch']),

    P('goto-anything', 'Productivity', ['files'], 'Go to File', 'Press Ctrl+Alt+Shift+O, type a few letters of any file name in the open folder, and jump straight to it.',
      ['Ir a archivo', 'Pulsa Ctrl+Alt+Shift+O, escribe unas letras del nombre de cualquier archivo de la carpeta abierta y salta directamente.'], ['ファイルへ移動', 'Ctrl+Alt+Shift+O を押し、開いているフォルダー内のファイル名の一部を入力するとすぐに移動できます。'], C`
forge.commands.register("Go to file…", async () => {
  const q = ((await forge.ui.input("File name contains…", "")) || "").toLowerCase().replace(/\s+/g, ""); if (!q) return;
  const sc = f => { const n = f.toLowerCase(); let i = 0; for (const c of n) if (c === q[i]) i++; return i === q.length ? n.split("/").pop().includes(q) ? 2 : 1 : 0; };
  const hits = (await forge.workspace.list()).map(f => [sc(f), f]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].length - b[1].length).slice(0, 15);
  if (!hits.length) return forge.ui.toast("No file matches “" + q + "”");
  const box = forge.ui.modal('<h3 style="margin-top:0">📄 ' + hits.length + ' match(es)</h3><div id="gf"></div>');
  hits.forEach(([, f]) => { const d = document.createElement("div"); d.className = "card"; d.style.cursor = "pointer"; d.textContent = f; d.onclick = () => { forge.ui.close(); forge.workspace.open(f); }; box.querySelector("#gf").append(d); });
}, "Ctrl+Alt+Shift+O");
`, ['quick open', 'fuzzy'])
  );
})();

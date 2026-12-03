// Plugin gallery 19.8: twelve everyday editing and wellbeing plugins (none needs files, terminal or network).
(() => {
  const C = String.raw, P = window.pgP;
  window.PLUGIN_GALLERY.push(
    P('sort-lines-plus', 'Developer', [], 'Sort & Clean Lines', 'Sort the selected lines (or the whole file) A–Z, Z–A, by length or by number; remove duplicates, reverse or shuffle them.',
      ['Ordenar y limpiar líneas', 'Ordena las líneas seleccionadas (o todo el archivo) de la A a la Z, al revés, por longitud o por número; quita duplicados, invierte o mezcla.'], ['行の並べ替えと整理', '選択した行 (または全体) を A–Z・Z–A・長さ順・数値順に並べ替え、重複の削除、反転、シャッフルができます。'], C`
function run(name, fn) {
  forge.commands.register(name, () => {
    const sel = forge.editor.getSelection(), src = sel || forge.editor.getText();
    const out = fn(src.split("\n")).join("\n");
    sel ? forge.editor.replaceSelection(out) : forge.editor.setText(out);
    forge.ui.toast("✅ " + name);
  });
}
const num = s => { const m = /-?\d+(\.\d+)?/.exec(s); return m ? parseFloat(m[0]) : Infinity; };
run("Lines: Sort A → Z", l => l.slice().sort((a, b) => a.localeCompare(b)));
run("Lines: Sort Z → A", l => l.slice().sort((a, b) => b.localeCompare(a)));
run("Lines: Sort by length", l => l.slice().sort((a, b) => a.length - b.length));
run("Lines: Sort by first number", l => l.slice().sort((a, b) => num(a) - num(b)));
run("Lines: Remove duplicates", l => l.filter((x, i) => l.indexOf(x) === i));
run("Lines: Remove empty lines", l => l.filter(x => x.trim() !== ""));
run("Lines: Reverse order", l => l.slice().reverse());
run("Lines: Shuffle", l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
run("Lines: Trim trailing spaces", l => l.map(x => x.replace(/\s+$/, "")));
`, 'sort lines unique duplicate shuffle reverse trim clean'),

    P('case-converter', 'Developer', [], 'Case Converter', 'Turn the selected text into camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case or sentence case.',
      ['Conversor de mayúsculas', 'Convierte el texto seleccionado a camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case o tipo oración.'], ['大文字・小文字の変換', '選択したテキストを camelCase・PascalCase・snake_case・kebab-case・CONSTANT_CASE・Title Case などに変換します。'], C`
const words = s => s.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_\-]+/g, " ").trim().split(/\s+/).filter(Boolean).map(w => w.toLowerCase());
const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
const forms = {
  "camelCase": w => w.map((x, i) => i ? cap(x) : x).join(""),
  "PascalCase": w => w.map(cap).join(""),
  "snake_case": w => w.join("_"),
  "kebab-case": w => w.join("-"),
  "CONSTANT_CASE": w => w.join("_").toUpperCase(),
  "Title Case": w => w.map(cap).join(" "),
  "Sentence case": w => cap(w.join(" "))
};
for (const [name, fn] of Object.entries(forms)) forge.commands.register("Case: " + name, () => {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select some text first");
  forge.editor.replaceSelection(s.split("\n").map(line => fn(words(line))).join("\n"));
});
`, 'case camel snake kebab pascal constant title'),

    P('text-stats', 'Writing', [], 'Live Text Stats', 'Shows words, characters and reading time of the open file in the status bar, with a click for the longest lines and most-used words.',
      ['Estadísticas de texto', 'Muestra palabras, caracteres y tiempo de lectura del archivo abierto en la barra de estado; al hacer clic ves las líneas más largas y las palabras más usadas.'], ['テキスト統計', '開いているファイルの単語数・文字数・読了時間をステータスバーに表示します。クリックで長い行や頻出単語を確認できます。'], C`
forge.settings.register([{ key: "wpm", label: "Reading speed (words per minute)", type: "number", default: 220 }]);
const item = forge.statusBar.add("", { title: "Click for details", onClick: () => details() });
const stats = () => { const t = forge.editor.getText() || ""; const w = (t.match(/\S+/g) || []); return { t, words: w.length, chars: t.length, lines: t.split("\n").length, mins: Math.max(1, Math.round(w.length / (forge.settings.get("wpm") || 220))) }; };
const show = () => { const s = stats(); item.set("📝 " + s.words + " words · ~" + s.mins + " min"); };
function details() {
  const s = stats(), freq = {};
  (s.t.toLowerCase().match(/[a-z']{4,}/g) || []).forEach(w => freq[w] = (freq[w] || 0) + 1);
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w, n]) => w + " ×" + n).join(", ") || "—";
  const long = s.t.split("\n").map((l, i) => [i + 1, l.length]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([i, n]) => "line " + i + " (" + n + ")").join(", ");
  forge.ui.modal("<h3 style='margin-top:0'>📝 Text stats</h3><p>" + s.words + " words · " + s.chars + " characters · " + s.lines + " lines · about " + s.mins + " min to read</p><p><b>Most-used words:</b> " + top + "</p><p><b>Longest lines:</b> " + long + "</p><button onclick='forge_close_stats()'>Close</button>");
  window.forge_close_stats = () => forge.ui.close();
}
forge.commands.register("Text stats: details", details);
forge.editor.onDidChange(show); forge.editor.onDidOpen(show); show();
`, 'words count reading time statistics writing'),

    P('encode-decode-tools', 'Developer', [], 'Encode & Decode Tools', 'Base64, URL and HTML encode / decode, plus text to hex and back, on the selected text.',
      ['Herramientas de codificación', 'Codifica y decodifica Base64, URL y HTML, y convierte texto a hexadecimal y de vuelta, sobre el texto seleccionado.'], ['エンコード・デコード', '選択したテキストを Base64・URL・HTML でエンコード/デコードし、16進数との相互変換もできます。'], C`
const u8 = s => Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join("");
const un8 = b => new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)));
const tools = {
  "Base64 encode": s => btoa(u8(s)),
  "Base64 decode": s => un8(atob(s.trim())),
  "URL encode": s => encodeURIComponent(s),
  "URL decode": s => decodeURIComponent(s),
  "HTML escape": s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"),
  "HTML unescape": s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&"),
  "Text to hex": s => Array.from(new TextEncoder().encode(s), b => b.toString(16).padStart(2, "0")).join(" "),
  "Hex to text": s => new TextDecoder().decode(Uint8Array.from(s.trim().split(/\s+/).map(h => parseInt(h, 16))))
};
for (const [name, fn] of Object.entries(tools)) forge.commands.register("Encode: " + name, () => {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select some text first");
  try { forge.editor.replaceSelection(fn(s)); } catch (e) { forge.ui.toast("❌ " + name + " failed: " + e.message, 5000); }
});
`, 'base64 url html hex encode decode escape'),

    P('number-crunch', 'Data', [], 'Number Cruncher', 'Select numbers (one per line or separated by spaces/commas) and see the sum, average, min, max and median; insert the sum below.',
      ['Calculadora de números', 'Selecciona números (uno por línea o separados por espacios o comas) y ve la suma, el promedio, el mínimo, el máximo y la mediana; inserta la suma debajo.'], ['数値集計', '選択した数値 (1行に1つ、またはスペース・カンマ区切り) の合計・平均・最小・最大・中央値を表示し、合計を下に挿入できます。'], C`
const nums = s => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const round = x => Math.round(x * 1e6) / 1e6;
function stats(list) { const a = list.slice().sort((x, y) => x - y), sum = a.reduce((s, x) => s + x, 0); return { n: a.length, sum: round(sum), avg: round(sum / a.length), min: a[0], max: a[a.length - 1], median: a.length % 2 ? a[(a.length - 1) / 2] : round((a[a.length / 2 - 1] + a[a.length / 2]) / 2) }; }
forge.commands.register("Numbers: Show statistics of selection", () => {
  const l = nums(forge.editor.getSelection()); if (!l.length) return forge.ui.toast("Select some numbers first");
  const s = stats(l); forge.ui.toast("Σ " + s.sum + " · avg " + s.avg + " · min " + s.min + " · max " + s.max + " · median " + s.median + " (" + s.n + " numbers)", 9000);
});
forge.commands.register("Numbers: Insert sum below selection", () => {
  const sel = forge.editor.getSelection(), l = nums(sel); if (!l.length) return forge.ui.toast("Select some numbers first");
  forge.editor.replaceSelection(sel + "\n= " + stats(l).sum);
});
`, 'sum average median min max statistics numbers'),

    P('lorem-ipsum', 'Writing', [], 'Lorem Ipsum Maker', 'Insert placeholder paragraphs, sentences or words at the cursor.',
      ['Generador de Lorem Ipsum', 'Inserta párrafos, frases o palabras de relleno en el cursor.'], ['ダミーテキスト生成', 'カーソル位置にダミーの段落・文・単語を挿入します。'], C`
const W = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur".split(" ");
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const word = () => W[Math.floor(rnd() * W.length)];
const sentence = () => { const n = 6 + Math.floor(rnd() * 8), w = Array.from({ length: n }, word); w[0] = w[0][0].toUpperCase() + w[0].slice(1); return w.join(" ") + "."; };
const para = () => Array.from({ length: 3 + Math.floor(rnd() * 3) }, sentence).join(" ");
const ask = async (label, def) => { const v = parseInt(await forge.ui.input(label, def), 10); return v > 0 && v <= 200 ? v : null; };
forge.commands.register("Lorem: Insert paragraphs", async () => { const n = await ask("How many paragraphs (1–200)?", "3"); if (n) forge.editor.insert(Array.from({ length: n }, para).join("\n\n")); });
forge.commands.register("Lorem: Insert sentences", async () => { const n = await ask("How many sentences (1–200)?", "5"); if (n) forge.editor.insert(Array.from({ length: n }, sentence).join(" ")); });
forge.commands.register("Lorem: Insert words", async () => { const n = await ask("How many words (1–200)?", "20"); if (n) forge.editor.insert(Array.from({ length: n }, word).join(" ")); });
`, 'lorem ipsum placeholder dummy text'),

    P('color-converter', 'Web', [], 'Color Converter', 'Select a color written as #hex, rgb() or hsl() and convert it to the other forms, with a preview swatch.',
      ['Conversor de colores', 'Selecciona un color escrito como #hex, rgb() o hsl() y conviértelo a las otras formas, con una muestra de vista previa.'], ['カラー変換', '#hex・rgb()・hsl() で書かれた色を選択して他の形式に変換し、プレビューも表示します。'], C`
function parse(s) {
  s = s.trim(); let m;
  if ((m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s))) { let h = m[1]; if (h.length === 3) h = h.split("").map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
  if ((m = /^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/i.exec(s))) return [m[1], m[2], m[3]].map(x => Math.min(255, +x));
  if ((m = /^hsl\(\s*(\d+)[\s,]+(\d+)%[\s,]+(\d+)%\s*\)$/i.exec(s))) { const h = +m[1] / 360, sat = +m[2] / 100, l = +m[3] / 100, q = l < .5 ? l * (1 + sat) : l + sat - l * sat, p = 2 * l - q;
    const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return sat === 0 ? [l, l, l].map(x => Math.round(x * 255)) : [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(x => Math.round(x * 255)); }
  return null;
}
function toHsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; }
const hex = rgb => "#" + rgb.map(x => x.toString(16).padStart(2, "0")).join("");
function show() {
  const rgb = parse(forge.editor.getSelection()); if (!rgb) return forge.ui.toast("Select a color like #ff8800, rgb(255, 136, 0) or hsl(32, 100%, 50%)", 6000);
  const h = toHsl(rgb), a = hex(rgb), b = "rgb(" + rgb.join(", ") + ")", c = "hsl(" + h[0] + ", " + h[1] + "%, " + h[2] + "%)";
  forge.ui.modal("<h3 style='margin-top:0'>🎨 Color</h3><div style='height:48px;border-radius:8px;background:" + a + ";border:1px solid #888'></div><p><code>" + a + "</code><br><code>" + b + "</code><br><code>" + c + "</code></p><button id='cc1'>Replace with hex</button> <button id='cc2'>Replace with rgb</button> <button id='cc3'>Replace with hsl</button> <button id='cc4'>Close</button>");
  const put = t => () => { forge.editor.replaceSelection(t); forge.ui.close(); };
  document.getElementById("cc1").onclick = put(a); document.getElementById("cc2").onclick = put(b); document.getElementById("cc3").onclick = put(c); document.getElementById("cc4").onclick = () => forge.ui.close();
}
forge.commands.register("Color: Convert selected color", show);
`, 'color hex rgb hsl css convert'),

    P('timestamp-tools', 'Developer', [], 'Timestamp Tools', 'Insert the current date, time, ISO timestamp or Unix time, and turn a selected Unix time into a readable date.',
      ['Herramientas de fecha y hora', 'Inserta la fecha, hora, marca ISO o tiempo Unix actuales y convierte un tiempo Unix seleccionado en una fecha legible.'], ['タイムスタンプ ツール', '現在の日付・時刻・ISO 形式・Unix 時間を挿入し、選択した Unix 時間を読みやすい日付に変換します。'], C`
const pad = n => String(n).padStart(2, "0");
forge.commands.register("Time: Insert date (YYYY-MM-DD)", () => { const d = new Date(); forge.editor.insert(d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate())); });
forge.commands.register("Time: Insert time (HH:MM)", () => { const d = new Date(); forge.editor.insert(pad(d.getHours()) + ":" + pad(d.getMinutes())); });
forge.commands.register("Time: Insert ISO timestamp (UTC)", () => forge.editor.insert(new Date().toISOString()));
forge.commands.register("Time: Insert Unix time (seconds)", () => forge.editor.insert(String(Math.floor(Date.now() / 1000))));
forge.commands.register("Time: Convert selected Unix time to date", () => {
  const s = forge.editor.getSelection().trim(); if (!/^\d{9,13}$/.test(s)) return forge.ui.toast("Select a Unix time like 1700000000");
  const n = s.length > 11 ? Number(s) : Number(s) * 1000;
  forge.editor.replaceSelection(new Date(n).toISOString());
});
`, 'date time timestamp unix iso insert'),

    P('wrap-selection', 'Developer', [], 'Wrap & Unwrap Selection', 'Wrap the selection in brackets or quotes — ( ) [ ] { } " \' ` < > — or remove the pair around it.',
      ['Envolver selección', 'Envuelve la selección entre paréntesis, corchetes o comillas, o quita el par que la rodea.'], ['選択範囲を囲む', '選択範囲を括弧や引用符で囲む、または囲んでいるペアを外します。'], C`
const pairs = { "Parentheses ( )": ["(", ")"], "Square brackets [ ]": ["[", "]"], "Braces { }": ["{", "}"], "Double quotes": ['"', '"'], "Single quotes": ["'", "'"], "Backticks": ["\x60", "\x60"], "Angle brackets < >": ["<", ">"] };
for (const [name, [a, b]] of Object.entries(pairs)) forge.commands.register("Wrap in " + name, () => {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select some text first");
  forge.editor.replaceSelection(a + s + b);
});
forge.commands.register("Unwrap selection (remove outer pair)", () => {
  const s = forge.editor.getSelection(); if (s.length < 2) return forge.ui.toast("Select the text with its brackets or quotes");
  const ok = Object.values(pairs).some(([a, b]) => s[0] === a && s[s.length - 1] === b);
  ok ? forge.editor.replaceSelection(s.slice(1, -1)) : forge.ui.toast("No matching pair around the selection");
});
`, 'wrap brackets quotes parentheses surround unwrap'),

    P('break-reminder', 'Wellbeing', [], 'Break Reminder', 'A gentle reminder to stand up, rest your eyes and drink water. You choose how often; it never nags more than once per interval.',
      ['Recordatorio de descanso', 'Un recordatorio amable para levantarte, descansar la vista y beber agua. Tú eliges la frecuencia.'], ['休憩リマインダー', '立ち上がる・目を休める・水を飲むためのやさしいリマインダーです。間隔は自分で決められます。'], C`
forge.settings.register([{ key: "minutes", label: "Remind me every (minutes, 10–180)", type: "number", default: 45 }]);
const tips = ["🧍 Stand up and stretch for a minute.", "👀 Look at something far away for 20 seconds.", "💧 Drink some water.", "🤲 Shake out your hands and roll your shoulders.", "🌬️ Take three slow breaths."];
let i = 0, last = Date.now(), snoozed = false;
const every = () => Math.min(180, Math.max(10, Number(forge.settings.get("minutes")) || 45)) * 60000;
forge.timer.every(30000, () => { if (Date.now() - last >= every()) { last = Date.now(); forge.ui.toast(tips[i++ % tips.length], 9000); } });
forge.commands.register("Break: Remind me now", () => forge.ui.toast(tips[i++ % tips.length], 9000));
forge.commands.register("Break: I just took a break (reset timer)", () => { last = Date.now(); forge.ui.toast("Nice — timer reset."); });
`, 'break rest eyes water health reminder wellbeing pomodoro'),

    P('quick-notes-jar', 'Productivity', [], 'Idea Jar', 'Capture quick ideas without leaving your code. Everything stays on this device; open the jar to read, copy or delete notes.',
      ['Tarro de ideas', 'Anota ideas rápidas sin salir de tu código. Todo se queda en este dispositivo; abre el tarro para leer, copiar o borrar notas.'], ['アイデアの瓶', 'コードを離れずにアイデアをすばやくメモします。データはこの端末にだけ保存され、一覧で読む・コピー・削除ができます。'], C`
const KEY = "jar", load = () => forge.storage.get(KEY) || [], save = l => forge.storage.set(KEY, l.slice(-300));
forge.commands.register("Jar: Add an idea", async () => { const t = await forge.ui.input("Your idea", forge.editor.getSelection() || ""); if (!t) return; const l = load(); l.push({ t: t.slice(0, 500), at: Date.now() }); save(l); forge.ui.toast("🫙 Saved (" + l.length + " in the jar)"); });
forge.commands.register("Jar: Open", () => {
  const l = load().slice().reverse();
  const rows = l.map((n, i) => "<div class='card'><span>" + new Date(n.at).toLocaleDateString() + "</span> — <span id='jt" + i + "'></span> <button data-i='" + i + "'>Delete</button></div>").join("") || "<p>The jar is empty.</p>";
  forge.ui.modal("<h3 style='margin-top:0'>🫙 Idea Jar (" + l.length + ")</h3><div style='max-height:50vh;overflow:auto'>" + rows + "</div><button id='jc'>Close</button>");
  l.forEach((n, i) => { const el = document.getElementById("jt" + i); if (el) el.textContent = n.t; });
  document.querySelectorAll("button[data-i]").forEach(b => b.onclick = () => { const all = load(), idx = all.length - 1 - Number(b.dataset.i); all.splice(idx, 1); save(all); b.closest(".card").remove(); });
  document.getElementById("jc").onclick = () => forge.ui.close();
});
`, 'notes ideas jar capture todo productivity'),

    P('duplicate-line-tools', 'Developer', [], 'Line Mover & Duplicator', 'Duplicate the current line, delete it, or move it up or down, and join the next line — with shortcuts.',
      ['Mover y duplicar líneas', 'Duplica la línea actual, bórrala o muévela arriba o abajo, y une la línea siguiente, con atajos.'], ['行の移動と複製', '現在の行の複製・削除・上下移動・次の行との結合を、ショートカット付きで行います。'], C`
function lines() { return forge.editor.getText().split("\n"); }
function withLine(fn) { const pos = forge.editor.cursor(); if (!pos) return; const l = lines(), i = pos.line - 1; const next = fn(l, i); if (next === null) return; forge.editor.setText(l.join("\n")); forge.editor.goTo(next + 1, pos.column); }
forge.commands.register("Line: Duplicate", () => withLine((l, i) => { l.splice(i + 1, 0, l[i]); return i + 1; }), "Ctrl+Alt+D");
forge.commands.register("Line: Delete", () => withLine((l, i) => { l.splice(i, 1); return Math.min(i, l.length - 1); }), "Ctrl+Alt+Backspace");
forge.commands.register("Line: Move up", () => withLine((l, i) => { if (i === 0) return null; [l[i - 1], l[i]] = [l[i], l[i - 1]]; return i - 1; }), "Ctrl+Alt+Up");
forge.commands.register("Line: Move down", () => withLine((l, i) => { if (i >= l.length - 1) return null; [l[i + 1], l[i]] = [l[i], l[i + 1]]; return i + 1; }), "Ctrl+Alt+Down");
forge.commands.register("Line: Join with next", () => withLine((l, i) => { if (i >= l.length - 1) return null; l.splice(i, 2, l[i].replace(/\s+$/, "") + " " + l[i + 1].replace(/^\s+/, "")); return i; }));
`, 'line duplicate move delete join shortcuts'),

    P('markdown-table-maker', 'Writing', [], 'Markdown Table Maker', 'Insert an empty Markdown table of any size, or tidy up a rough table so the columns line up.',
      ['Creador de tablas Markdown', 'Inserta una tabla Markdown vacía del tamaño que quieras, o ordena una tabla desalineada para que las columnas queden alineadas.'], ['Markdown 表メーカー', '好きなサイズの空の Markdown 表を挿入したり、乱れた表を整えて列をそろえたりします。'], C`
forge.commands.register("Table: Insert new table", async () => {
  const v = await forge.ui.input("Columns x rows (like 3x4)", "3x3"); const m = /^(\d{1,2})\s*[x×]\s*(\d{1,3})$/i.exec(v || ""); if (!m) return;
  const c = +m[1], r = +m[2], row = a => "| " + a.join(" | ") + " |";
  const head = Array.from({ length: c }, (_, i) => "Column " + (i + 1));
  forge.editor.insert([row(head), row(head.map(() => "---")), ...Array.from({ length: r }, () => row(head.map(() => "   ")))].join("\n") + "\n");
});
forge.commands.register("Table: Align selected table", () => {
  const s = forge.editor.getSelection(); if (!s.includes("|")) return forge.ui.toast("Select the table first");
  const rows = s.trim().split("\n").map(l => l.trim().replace(/^\||\|$/g, "").split("|").map(x => x.trim()));
  const w = []; rows.forEach(r => r.forEach((x, i) => { if (!/^:?-{2,}:?$/.test(x)) w[i] = Math.max(w[i] || 3, x.length); }));
  forge.editor.replaceSelection(rows.map(r => "| " + r.map((x, i) => /^:?-{2,}:?$/.test(x) ? "-".repeat(w[i] || 3) : x.padEnd(w[i] || 3)).join(" | ") + " |").join("\n"));
});
`, 'markdown table align format insert')
  );
})();

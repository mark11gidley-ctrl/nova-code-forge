// Plugin gallery 19.5 (part 2): developer, security (defensive), data, web, fun, appearance.
(() => {
  const C = String.raw, P = window.pgP;
  window.PLUGIN_GALLERY.push(
    P('log-wrapper', 'Developer', [], 'Log Wrapper', 'Wraps the selected expression in console.log / print / echo for the current language, labelled with its own text.',
      ['Envolver en log', 'Envuelve la expresión seleccionada en console.log / print / echo según el lenguaje, con su propio texto como etiqueta.'], ['ログで囲む', '選択した式を、現在の言語に合わせて console.log / print / echo で囲み、式自体をラベルにします。'], C`
const forms = { python: s => 'print("' + s + '", ' + s + ')', lua: s => 'print("' + s + '", ' + s + ')', go: s => 'fmt.Println("' + s + '", ' + s + ')', java: s => 'System.out.println("' + s + ': " + ' + s + ');', rust: s => 'println!("' + s + ' = {:?}", ' + s + ');', shell: s => 'echo "' + s + '=$' + s + '"' };
function wrap() {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select an expression first");
  const clean = s.replace(/["\\]/g, ""); forge.editor.replaceSelection((forms[forge.editor.language()] || (x => 'console.log("' + clean + '", ' + x + ');'))(s).replace(/^(print|fmt|System)\("(.*)"/, (m) => m.replace(s, clean)));
}
forge.commands.register("Wrap selection in a log call", wrap, "Ctrl+Alt+Shift+L");
forge.menus.editorContext("Log this", wrap);
`, ['debug', 'print']),

    P('try-wrapper', 'Developer', [], 'Try/Catch Wrapper', 'Wraps the selected lines in try/catch (JavaScript) or try/except (Python) and keeps the indentation tidy.',
      ['Envolver en try/catch', 'Envuelve las líneas seleccionadas en try/catch (JavaScript) o try/except (Python) manteniendo la sangría.'], ['try/catch で囲む', '選択行を try/catch (JavaScript) または try/except (Python) で囲み、インデントを整えます。'], C`
forge.commands.register("Wrap selection in try/catch", () => {
  const s = forge.editor.getSelection(); if (!s) return forge.ui.toast("Select some lines first");
  const py = forge.editor.language() === "python", body = s.split("\n").map(l => "\t" + l).join("\n");
  forge.editor.replaceSelection(py ? "try:\n" + body + "\nexcept Exception as e:\n\tprint(e)" : "try {\n" + body + "\n} catch (err) {\n\tconsole.error(err);\n}");
});
`, ['error handling']),

    P('import-sorter', 'Developer', [], 'Import Sorter', 'Sorts the contiguous block of import lines under the cursor (JavaScript, TypeScript or Python).',
      ['Ordenar imports', 'Ordena el bloque contiguo de líneas import bajo el cursor (JavaScript, TypeScript o Python).'], ['インポート整列', 'カーソル位置の連続した import 行を並べ替えます (JavaScript・TypeScript・Python)。'], C`
forge.commands.register("Sort imports", () => {
  const lines = forge.editor.getText().split("\n"), isImp = l => /^\s*(import\s|from\s+\S+\s+import\s)/.test(l);
  const c = (forge.editor.cursor() || { line: 1 }).line - 1; let a = c; if (!isImp(lines[c] || "")) a = lines.findIndex(isImp); if (a < 0) return forge.ui.toast("No import lines found");
  let s = a, e = a; while (s > 0 && isImp(lines[s - 1])) s--; while (e < lines.length - 1 && isImp(lines[e + 1])) e++;
  const sorted = lines.slice(s, e + 1).sort((x, y) => x.trim().toLowerCase().localeCompare(y.trim().toLowerCase()));
  lines.splice(s, e - s + 1, ...sorted); forge.editor.setText(lines.join("\n")); forge.ui.toast("Sorted " + sorted.length + " imports");
});
`, ['imports']),

    P('color-hover', 'Developer', [], 'Colour Hover', 'Hover a #hex colour in CSS, HTML or JavaScript to see its RGB, HSL and a colour swatch.',
      ['Color al pasar el cursor', 'Pasa el cursor sobre un color #hex en CSS, HTML o JavaScript para ver su RGB, HSL y una muestra.'], ['カラー ホバー', 'CSS・HTML・JavaScript の #hex 色にカーソルを合わせると、RGB・HSL と色見本を表示します。'], C`
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0;
  if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return Math.round(h) + "°, " + Math.round(s * 100) + "%, " + Math.round(l * 100) + "%"; };
const tip = (word, line) => { const m = /#([0-9a-f]{6}|[0-9a-f]{3})\b/i.exec(line); if (!m || !m[0].toLowerCase().includes(word.toLowerCase())) return; let h = m[1]; if (h.length === 3) h = h.replace(/./g, "$&$&");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4), 16); return "🎨 #" + h + "  ·  rgb(" + r + ", " + g + ", " + b + ")  ·  hsl(" + hsl(r, g, b) + ")"; };
for (const l of ["css", "scss", "html", "javascript", "typescript"]) forge.languages.registerHover(l, tip);
`, ['css', 'colors']),

    P('http-status-hover', 'Web', [], 'HTTP Status Hover', 'Hover a status code like 404 or 503 in your code to see its name and what it means.',
      ['Estados HTTP al pasar el cursor', 'Pasa el cursor sobre un código como 404 o 503 para ver su nombre y significado.'], ['HTTP ステータス ホバー', 'コード中の 404 や 503 などにカーソルを合わせると、名前と意味を表示します。'], C`
const S = { 200: "OK — success", 201: "Created — a new resource was made", 204: "No Content — success, nothing to return", 301: "Moved Permanently — use the new URL from now on", 302: "Found — temporary redirect", 304: "Not Modified — use your cached copy",
  400: "Bad Request — the request was malformed", 401: "Unauthorized — log in first", 403: "Forbidden — logged in but not allowed", 404: "Not Found — no such resource", 405: "Method Not Allowed", 409: "Conflict — clashes with current state", 418: "I’m a teapot ☕",
  422: "Unprocessable Content — valid syntax, invalid data", 429: "Too Many Requests — slow down (rate limit)", 500: "Internal Server Error — a bug on the server", 502: "Bad Gateway — upstream gave a bad reply", 503: "Service Unavailable — overloaded or down", 504: "Gateway Timeout — upstream too slow" };
for (const l of ["javascript", "typescript", "python", "go", "java", "lua", "markdown", "json", "plaintext"]) forge.languages.registerHover(l, w => /^[1-5]\d\d$/.test(w) && S[w] ? "🌐 HTTP " + w + " — " + S[w] : undefined);
`, ['http', 'status codes']),

    P('epoch-hover', 'Developer', [], 'Timestamp Hover', 'Hover a Unix timestamp (10 or 13 digits) to see it as a readable date in your time zone and in UTC.',
      ['Marca de tiempo al pasar el cursor', 'Pasa el cursor sobre una marca de tiempo Unix (10 o 13 dígitos) para verla como fecha legible en tu zona horaria y en UTC.'], ['タイムスタンプ ホバー', 'Unix タイムスタンプ (10 桁または 13 桁) にカーソルを合わせると、現地時間と UTC の日時を表示します。'], C`
for (const l of ["javascript", "typescript", "python", "json", "go", "java", "lua", "sql", "plaintext", "yaml"]) forge.languages.registerHover(l, w => {
  if (!/^\d{10}(\d{3})?$/.test(w)) return; const d = new Date(w.length === 10 ? +w * 1000 : +w);
  return "🕒 " + d.toString() + "\nUTC: " + d.toISOString();
});
`, ['unix time']),

    P('comment-banner', 'Developer', [], 'Comment Banner', 'Turns the selected text into a boxed section banner using the right comment style for the language.',
      ['Banner de comentario', 'Convierte el texto seleccionado en un banner de sección enmarcado con el estilo de comentario del lenguaje.'], ['コメント バナー', '選択したテキストを、言語に合ったコメント形式の枠付きセクション見出しにします。'], C`
const styles = { python: "#", shell: "#", ruby: "#", yaml: "#", lua: "--", sql: "--", html: null, css: null };
forge.commands.register("Make comment banner", () => {
  const t = (forge.editor.getSelection() || "SECTION").trim().toUpperCase(), lang = forge.editor.language(), p = lang in styles ? styles[lang] : "//";
  const bar = "=".repeat(Math.max(24, t.length + 6));
  if (p === null) return forge.editor.replaceSelection("/* " + bar + "\n   " + t + "\n   " + bar + " */");
  forge.editor.replaceSelection([p + " " + bar, p + "  " + t, p + " " + bar].join("\n"));
});
`, ['section', 'header']),

    P('readme-starter', 'Developer', ['files'], 'README Starter', 'Creates a README.md in the open folder with the project name, setup and usage sections to fill in.',
      ['Iniciador de README', 'Crea un README.md en la carpeta abierta con el nombre del proyecto y secciones de instalación y uso por completar.'], ['README スターター', '開いているフォルダーに README.md を作成します。プロジェクト名と、記入用のセットアップ/使い方の見出し付き。'], C`
forge.commands.register("Create README.md", async () => {
  const root = forge.workspace.root(); if (!root) return forge.ui.toast("Open a folder first");
  const name = await forge.ui.input("Project name", root.split(/[\\/]/).pop()); if (!name) return;
  try { await forge.workspace.readFile("README.md"); return forge.ui.toast("README.md already exists — not overwritten"); } catch {}
  await forge.workspace.writeFile("README.md", "# " + name + "\n\nOne sentence about what this does.\n\n## Setup\n\n1. Install …\n2. Run …\n\n## Usage\n\n    example command\n\n## License\n\nMIT\n");
  forge.ui.toast("📄 README.md created");
});
`, ['docs']),

    P('secret-scanner', 'Security', [], 'Secret Scanner', 'Scans the open file for things that look like API keys, tokens or private keys before you commit — values are masked in the report.',
      ['Buscador de secretos', 'Busca en el archivo abierto cosas que parecen claves de API, tokens o claves privadas antes de confirmar; los valores se enmascaran en el informe.'], ['シークレット スキャナー', 'コミット前に、開いているファイルから API キー・トークン・秘密鍵らしき文字列を検出します。値はマスクして表示します。'], C`
const rules = [["AWS access key id", /\bAKIA[0-9A-Z]{16}\b/], ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/], ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/], ["Private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["Generic secret assignment", /\b(api[_-]?key|secret|passw(?:or)?d|token)\b\s*[:=]\s*["'][^"'\s]{8,}["']/i], ["JWT", /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/]];
const mask = s => s.length <= 8 ? "****" : s.slice(0, 3) + "…" + "*".repeat(5) + s.slice(-2);
function scan() {
  const hits = []; for (let i = 1; i <= forge.editor.lineCount(); i++) { const l = forge.editor.getLine(i); for (const [n, re] of rules) { const m = re.exec(l); if (m) hits.push({ n, line: i, v: mask(m[0]) }); } }
  const box = forge.ui.modal('<h3 style="margin-top:0">🔐 Secret scan</h3>' + (hits.length ? hits.map(h => '<div class="card"><b></b> <span class="info">line ' + h.line + '</span><small></small><button data-l="' + h.line + '">Go to line</button></div>').join("") + '<p class="info">Move these into environment variables or a secrets manager, and rotate any that were ever committed.</p>' : "<p>✅ Nothing suspicious found in this file.</p>"));
  box.querySelectorAll(".card").forEach((c, i) => { c.querySelector("b").textContent = hits[i].n; c.querySelector("small").textContent = hits[i].v; c.querySelector("button").onclick = () => { forge.ui.close(); forge.editor.goTo(hits[i].line); }; });
}
forge.commands.register("Scan this file for secrets", scan);
forge.editor.onDidSave(() => { const t = forge.editor.getText(); if (rules.some(r => r[1].test(t))) forge.ui.toast("🔐 This file may contain a secret — run “Secret Scanner: Scan this file”", 6000); });
`, ['credentials', 'api key', 'defensive']),

    P('ioc-extractor', 'Security', [], 'IOC Extractor', 'Pulls IP addresses, domains, URLs and file hashes out of a log or report so a defender can review or block them.',
      ['Extractor de IOC', 'Extrae direcciones IP, dominios, URL y hashes de un registro o informe para que un defensor pueda revisarlos o bloquearlos.'], ['IOC 抽出', 'ログやレポートから IP アドレス・ドメイン・URL・ファイル ハッシュを抽出し、防御担当者が確認・遮断できるようにします。'], C`
function run() {
  const t = forge.editor.getSelection() || forge.editor.getText(), uniq = a => [...new Set(a)];
  const sets = { "IPv4": uniq(t.match(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g) || []), "URLs": uniq(t.match(/\bhttps?:\/\/[^\s"'<>)]+/gi) || []),
    "Domains": uniq((t.match(/\b(?:[a-z0-9-]+\.)+(?:com|net|org|io|dev|info|biz|ru|cn|xyz|top|gov|edu|co|uk|de)\b/gi) || []).map(x => x.toLowerCase())), "SHA-256": uniq(t.match(/\b[a-f0-9]{64}\b/gi) || []), "SHA-1": uniq(t.match(/\b[a-f0-9]{40}\b/gi) || []), "MD5": uniq(t.match(/\b[a-f0-9]{32}\b/gi) || []) };
  const box = forge.ui.modal('<h3 style="margin-top:0">🔎 Indicators found</h3><pre id="ioc" style="white-space:pre-wrap;max-height:50vh;overflow:auto"></pre><p class="info">Defensive use: review, then add to your blocklist or SIEM watchlist. Internal addresses are listed too — check before blocking.</p>');
  box.querySelector("#ioc").textContent = Object.entries(sets).filter(e => e[1].length).map(([k, v]) => "## " + k + " (" + v.length + ")\n" + v.join("\n")).join("\n\n") || "No indicators found.";
}
forge.commands.register("Extract indicators", run);
`, ['ioc', 'log', 'blue team', 'defensive']),

    P('url-defanger', 'Security', [], 'URL Defanger', 'Makes suspicious links and addresses safe to paste into tickets and chats (hxxp://evil[.]example) — and reverses it.',
      ['Neutralizador de URL', 'Hace seguros los enlaces y direcciones sospechosos para pegarlos en tickets y chats (hxxp://evil[.]example) y lo revierte.'], ['URL 無害化', '不審なリンクやアドレスを、チケットやチャットに貼っても安全な形 (hxxp://evil[.]example) に変換し、元にも戻せます。'], C`
const defang = s => s.replace(/https?/gi, m => m.toLowerCase() === "https" ? "hxxps" : "hxxp").replace(/\./g, "[.]").replace(/@/g, "[@]");
const refang = s => s.replace(/hxxp/gi, "http").replace(/\[\.\]/g, ".").replace(/\[@\]/g, "@");
const run = f => () => { const s = forge.editor.getSelection(); s ? forge.editor.replaceSelection(f(s)) : forge.ui.toast("Select the text first"); };
forge.commands.register("Defang selection", run(defang)); forge.commands.register("Refang selection", run(refang));
`, ['phishing', 'defensive']),

    P('hash-selection', 'Security', [], 'Hash Selection', 'Shows the SHA-256, SHA-1 and SHA-512 of the selected text (or the whole file) — handy for checking integrity.',
      ['Hash de la selección', 'Muestra el SHA-256, SHA-1 y SHA-512 del texto seleccionado (o de todo el archivo); útil para comprobar integridad.'], ['選択範囲のハッシュ', '選択したテキスト (または全体) の SHA-256・SHA-1・SHA-512 を表示します。整合性の確認に便利です。'], C`
const hex = async (algo, text) => Array.from(new Uint8Array(await crypto.subtle.digest(algo, new TextEncoder().encode(text))), b => b.toString(16).padStart(2, "0")).join("");
forge.commands.register("Hash selection", async () => {
  const t = forge.editor.getSelection() || forge.editor.getText(), out = [];
  for (const a of ["SHA-256", "SHA-1", "SHA-512"]) out.push(a + "\n" + await hex(a, t));
  const box = forge.ui.modal('<h3 style="margin-top:0">#️⃣ Hashes</h3><pre style="white-space:pre-wrap;word-break:break-all"></pre><p class="info">MD5 and SHA-1 are not safe for security — prefer SHA-256 or better.</p>');
  box.querySelector("pre").textContent = out.join("\n\n");
});
`, ['sha', 'checksum']),

    P('password-checker', 'Security', [], 'Password Strength Checker', 'A tool that rates a password’s strength locally (nothing is sent anywhere) and explains how to improve it.',
      ['Comprobador de contraseñas', 'Una herramienta que valora la fortaleza de una contraseña de forma local (no se envía nada) y explica cómo mejorarla.'], ['パスワード強度チェッカー', 'パスワードの強度をローカルで評価し (外部送信なし)、改善方法を説明するツールです。'], C`
const common = ["password", "123456", "qwerty", "letmein", "admin", "welcome", "iloveyou", "abc123", "monkey", "dragon"];
forge.tools.register({ id: "pw-strength", name: "Password strength", icon: "🔑", desc: "Rate a password locally — nothing leaves your computer.",
  html: '<input class="pw" type="password" placeholder="Type a password to test" style="width:100%"><label><input type="checkbox" class="sh"> show</label><pre class="out"></pre>',
  init(root) {
    const pw = root.querySelector(".pw"), out = root.querySelector(".out");
    root.querySelector(".sh").onchange = e => { pw.type = e.target.checked ? "text" : "password"; };
    pw.oninput = () => {
      const p = pw.value; if (!p) return (out.textContent = "");
      let pool = 0; if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26; if (/\d/.test(p)) pool += 10; if (/[^A-Za-z0-9]/.test(p)) pool += 33;
      let bits = Math.round(p.length * Math.log2(pool || 1)); const tips = [];
      if (common.some(c => p.toLowerCase().includes(c))) { bits = Math.min(bits, 20); tips.push("contains a very common password"); }
      if (/(.)\1{2,}/.test(p)) { bits -= 8; tips.push("repeated characters"); } if (p.length < 12) tips.push("use 12+ characters (a passphrase of 4 random words is great)");
      const label = bits < 40 ? "🔴 weak" : bits < 60 ? "🟠 fair" : bits < 80 ? "🟡 good" : "🟢 strong";
      out.textContent = label + "  (~" + Math.max(bits, 0) + " bits)\n" + (tips.length ? "• " + tips.join("\n• ") : "Looks good. Use a unique one per site, in a password manager, with 2-factor on.");
    };
  } });
`, ['password', 'entropy', 'defensive']),

    P('dependency-pin-check', 'Security', [], 'Dependency Pin Check', 'Flags unpinned or wildcard versions in requirements.txt and package.json — the first step to reproducible, auditable builds.',
      ['Revisor de versiones fijadas', 'Marca versiones sin fijar o con comodín en requirements.txt y package.json: el primer paso hacia compilaciones reproducibles y auditables.'], ['依存バージョン固定チェック', 'requirements.txt や package.json の未固定・ワイルドカード バージョンを指摘します。再現可能で監査しやすいビルドへの第一歩です。'], C`
forge.commands.register("Check dependency pinning", () => {
  const path = forge.editor.path() || "", t = forge.editor.getText(), bad = [];
  if (/requirements.*\.txt$/.test(path)) t.split("\n").forEach((l, i) => { if (l.trim() && !/^\s*(#|-)/.test(l) && !/==/.test(l)) bad.push([i + 1, l.trim(), "not pinned with =="]); });
  else if (/package\.json$/.test(path)) t.split("\n").forEach((l, i) => { const m = /"([^"]+)"\s*:\s*"([\^~*]|latest|>=)/.exec(l); if (m && !/^(name|version|description|main)$/.test(m[1])) bad.push([i + 1, l.trim(), "range or wildcard version"]); });
  else return forge.ui.toast("Open requirements.txt or package.json first");
  if (!bad.length) return forge.ui.toast("✅ All dependencies are pinned");
  const box = forge.ui.modal('<h3 style="margin-top:0">📌 ' + bad.length + ' not pinned</h3><div id="dp"></div><p class="info">Pin exact versions (and commit a lockfile) so builds are repeatable and each update is a reviewed change.</p>');
  bad.forEach(b => { const d = document.createElement("div"); d.className = "card"; d.style.cursor = "pointer"; d.textContent = "line " + b[0] + ": " + b[1] + " — " + b[2]; d.onclick = () => { forge.ui.close(); forge.editor.goTo(b[0]); }; box.querySelector("#dp").append(d); });
});
`, ['supply chain', 'defensive']),

    P('json-tools', 'Data', [], 'JSON Tools', 'Format, minify, sort keys and validate the open JSON file or selection.',
      ['Herramientas JSON', 'Formatea, minimiza, ordena claves y valida el archivo JSON abierto o la selección.'], ['JSON ツール', '開いている JSON ファイルまたは選択範囲を整形・圧縮・キー並べ替え・検証します。'], C`
const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])])) : v;
function apply(name, fn) { forge.commands.register(name, () => {
  const sel = forge.editor.getSelection(), src = sel || forge.editor.getText();
  try { const out = fn(JSON.parse(src)); sel ? forge.editor.replaceSelection(out) : forge.editor.setText(out); } catch (e) { forge.ui.toast("❌ Not valid JSON: " + e.message, 6000); }
}); }
apply("Format JSON", v => JSON.stringify(v, null, 2)); apply("Minify JSON", v => JSON.stringify(v)); apply("Sort JSON keys", v => JSON.stringify(sortKeys(v), null, 2));
forge.commands.register("Validate JSON", () => { try { JSON.parse(forge.editor.getSelection() || forge.editor.getText()); forge.ui.toast("✅ Valid JSON"); } catch (e) { forge.ui.toast("❌ " + e.message, 6000); } });
`, ['format', 'minify']),

    P('unit-converter', 'Data', [], 'Unit Converter', 'A tool for length, weight, temperature and data-size conversions.',
      ['Conversor de unidades', 'Una herramienta para conversiones de longitud, peso, temperatura y tamaño de datos.'], ['単位換算', '長さ・重さ・温度・データ サイズを換算するツールです。'], C`
const U = { length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 }, weight: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523125 }, data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 } };
forge.tools.register({ id: "unit-conv", name: "Unit converter", icon: "📏", desc: "Length, weight, data size, temperature.",
  html: '<div class="row"><input class="v" type="number" value="1" style="width:90px"><select class="k"></select><select class="a"></select> → <select class="b"></select></div><pre class="out"></pre>',
  init(root) {
    const $ = s => root.querySelector(s), kinds = [...Object.keys(U), "temperature"]; $(".k").innerHTML = kinds.map(k => "<option>" + k + "</option>").join("");
    const fill = () => { const us = $(".k").value === "temperature" ? ["°C", "°F", "K"] : Object.keys(U[$(".k").value]); $(".a").innerHTML = $(".b").innerHTML = us.map(u => "<option>" + u + "</option>").join(""); $(".b").selectedIndex = Math.min(1, us.length - 1); calc(); };
    const calc = () => {
      const v = +$(".v").value, a = $(".a").value, b = $(".b").value; let r;
      if ($(".k").value === "temperature") { const c = a === "°C" ? v : a === "°F" ? (v - 32) * 5 / 9 : v - 273.15; r = b === "°C" ? c : b === "°F" ? c * 9 / 5 + 32 : c + 273.15; }
      else r = v * U[$(".k").value][a] / U[$(".k").value][b];
      $(".out").textContent = v + " " + a + " = " + +r.toPrecision(10) + " " + b;
    };
    $(".k").onchange = fill; root.querySelectorAll(".v,.a,.b").forEach(e => (e.oninput = e.onchange = calc)); fill();
  } });
`, ['convert', 'units']),

    P('world-clock', 'Data', [], 'World Clock', 'Shows the time in several cities in a sidebar panel — handy when working with a distributed team. Cities are configurable.',
      ['Reloj mundial', 'Muestra la hora de varias ciudades en un panel lateral, útil para trabajar con equipos distribuidos. Las ciudades se pueden configurar.'], ['世界時計', '複数の都市の現在時刻をサイドバーに表示します。分散チームとの作業に便利。都市は設定で変更できます。'], C`
forge.settings.register([{ key: "zones", label: "Time zones (comma separated, e.g. America/New_York, Europe/Madrid, Asia/Tokyo)", type: "text", default: "America/New_York, Europe/London, Europe/Madrid, Asia/Tokyo, Australia/Sydney" }]);
const view = forge.panel("World Clock", "🌍", el => {
  const draw = () => { el.innerHTML = ""; forge.settings.get("zones").split(",").map(z => z.trim()).filter(Boolean).forEach(z => { const d = document.createElement("div"); d.className = "card";
    try { d.textContent = z.split("/").pop().replace(/_/g, " ") + " — " + new Date().toLocaleTimeString(forge.i18n.lang(), { timeZone: z, hour: "2-digit", minute: "2-digit", weekday: "short" }); } catch { d.textContent = z + " — unknown time zone"; } el.append(d); }); };
  draw(); forge.timer.every(15000, draw);
});
`, ['time zones']),

    P('regex-tester', 'Developer', [], 'Regex Tester', 'A tool to try a regular expression against sample text and see every match highlighted in the list.',
      ['Probador de regex', 'Una herramienta para probar una expresión regular con un texto de ejemplo y ver todas las coincidencias.'], ['正規表現テスター', '正規表現をサンプル テキストに対して試し、すべての一致を一覧で確認できるツールです。'], C`
forge.tools.register({ id: "regex-lab", name: "Regex tester", icon: "🔍", desc: "Try a pattern and see every match.",
  html: '<input class="re" placeholder="pattern, e.g. \\d+" style="width:70%"> <input class="fl" value="g" style="width:50px"><textarea class="tx" rows="5" style="width:100%">Order 66 shipped on 2026-12-03 for $19.99</textarea><pre class="out"></pre>',
  init(root) {
    const $ = s => root.querySelector(s), run = () => {
      try { const re = new RegExp($(".re").value, $(".fl").value.replace(/[^dgimsuy]/g, "")), all = [...$(".tx").value.matchAll(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"))];
        $(".out").textContent = all.length ? all.length + " match(es)\n" + all.slice(0, 50).map(m => "• " + JSON.stringify(m[0]) + " @" + m.index + (m.length > 1 ? "  groups: " + JSON.stringify(m.slice(1)) : "")).join("\n") : "no matches"; }
      catch (e) { $(".out").textContent = "⚠ " + e.message; }
    }; root.querySelectorAll("input,textarea").forEach(e => (e.oninput = run)); run();
  } });
`, ['regexp']),

    P('programmer-quotes', 'Fun', [], 'Programmer Quotes', 'A new programming quote each day in the status bar; click it for another.',
      ['Citas de programadores', 'Una cita de programación nueva cada día en la barra de estado; haz clic para ver otra.'], ['プログラマーの名言', '毎日ひとつ、プログラミングの名言をステータス バーに表示します。クリックで別の名言に。'], C`
const q = [["Talk is cheap. Show me the code.", "Linus Torvalds"], ["Premature optimization is the root of all evil.", "Donald Knuth"], ["Simplicity is prerequisite for reliability.", "Edsger Dijkstra"], ["Programs must be written for people to read.", "Abelson & Sussman"],
  ["First, solve the problem. Then, write the code.", "John Johnson"], ["Make it work, make it right, make it fast.", "Kent Beck"], ["Debugging is twice as hard as writing the code in the first place.", "Brian Kernighan"], ["Code is like humor. When you have to explain it, it’s bad.", "Cory House"], ["The best error message is the one that never shows up.", "Thomas Fuchs"]];
let i = Math.floor(Date.now() / 864e5) % q.length;
const item = forge.statusBar.add("", { title: "Click for another quote", onClick: () => { i = (i + 1) % q.length; show(); forge.ui.toast("“" + q[i][0] + "” — " + q[i][1], 7000); } });
const show = () => item.set("💬 " + q[i][0].slice(0, 38) + (q[i][0].length > 38 ? "…" : ""));
show();
`, ['inspiration']),

    P('dice-roller', 'Fun', [], 'Dice Roller', 'Rolls dice in standard notation (2d6+3, d20) — handy for games and for testing your own probability code.',
      ['Lanzador de dados', 'Lanza dados con notación estándar (2d6+3, d20); útil para juegos y para probar tu código de probabilidad.'], ['ダイス ローラー', '標準表記 (2d6+3、d20 など) でサイコロを振ります。ゲームや確率コードの検証に便利です。'], C`
forge.commands.register("Roll dice", async () => {
  const s = await forge.ui.input("Dice (like 2d6+3 or d20)", "d20"); const m = /^\s*(\d*)d(\d+)\s*([+-]\s*\d+)?\s*$/i.exec(s || ""); if (!m) return s && forge.ui.toast("Use a format like 2d6+3");
  const n = Math.min(+m[1] || 1, 100), f = Math.min(+m[2], 1000), bonus = +(m[3] || "0").replace(/\s/g, ""), r = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * f));
  forge.ui.toast("🎲 " + s.trim() + " → " + (r.reduce((a, b) => a + b, 0) + bonus) + "   [" + r.join(", ") + "]" + (bonus ? " " + (bonus > 0 ? "+" : "") + bonus : ""), 7000);
});
`, ['game', 'random']),

    P('memory-game', 'Fun', [], 'Memory Match', 'A small card-matching game in a sidebar panel for a quick brain break.',
      ['Juego de memoria', 'Un pequeño juego de parejas en un panel lateral para un descanso mental rápido.'], ['神経衰弱', 'サイドバーで遊べる小さな神経衰弱ゲーム。ちょっとした頭の休憩に。'], C`
const view = forge.panel("Memory Match", "🧠", el => {
  const faces = ["🐍", "☕", "🦀", "🐹", "💎", "🐘", "🐧", "🦄"], deck = [...faces, ...faces].map(f => [Math.random(), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let open = [], done = new Set(), moves = 0, lock = false;
  const draw = () => {
    el.innerHTML = '<p class="info" style="padding:4px 8px">Moves: ' + moves + (done.size === 16 ? " — 🎉 you won!" : "") + '</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px"></div><div class="row"><button id="mm-new">New game</button></div>';
    const g = el.querySelector("div[style]"); deck.forEach((f, i) => { const b = document.createElement("button"); b.style.cssText = "font-size:22px;height:48px"; b.textContent = done.has(i) || open.includes(i) ? f : "?"; b.onclick = () => click(i); g.append(b); });
    el.querySelector("#mm-new").onclick = () => view.refresh && (deck.length = 0, view.refresh());
  };
  const click = i => { if (lock || done.has(i) || open.includes(i)) return; open.push(i); if (open.length === 2) { moves++; const [a, b] = open; if (deck[a] === deck[b]) { done.add(a); done.add(b); open = []; } else { lock = true; draw(); forge.timer.after(800, () => { open = []; lock = false; draw(); }); return; } } draw(); };
  draw();
});
`, ['game', 'puzzle']),

    P('theme-by-time', 'Appearance', [], 'Theme by Time of Day', 'Switches to a light theme during the day and a dark one at night, automatically. Hours are configurable.',
      ['Tema según la hora', 'Cambia automáticamente a un tema claro de día y uno oscuro de noche. Las horas se pueden configurar.'], ['時間帯でテーマ切替', '昼は明るいテーマ、夜は暗いテーマに自動で切り替えます。時間帯は設定できます。'], C`
forge.settings.register([{ key: "dayStart", label: "Day starts at hour (0–23)", type: "number", default: 7 }, { key: "nightStart", label: "Night starts at hour (0–23)", type: "number", default: 19 }]);
const pick = day => { const all = forge.theme.list(), want = day ? /light|paper|mint|day/i : /dark|graphite|night|aurora/i; return all.find(n => want.test(n)); };
function check() {
  const h = new Date().getHours(), day = h >= forge.settings.get("dayStart") && h < forge.settings.get("nightStart"), t = pick(day);
  if (t && forge.theme.get() !== t && forge.storage.get("last") !== t) { forge.storage.set("last", t); try { forge.theme.set(t); } catch {} }
  if (t) forge.storage.set("last", t);
}
forge.timer.every(60000, check); forge.timer.after(1500, check);
`, ['dark mode', 'light mode']),

    P('accent-cycler', 'Appearance', [], 'Theme Cycler', 'One command to step through every colour theme — find a look you love in seconds.',
      ['Selector de temas', 'Un solo comando para recorrer todos los temas de color; encuentra el que más te guste en segundos.'], ['テーマ切り替え', 'コマンド 1 つですべてのカラー テーマを順番に切り替え。お気に入りの見た目がすぐ見つかります。'], C`
forge.commands.register("Next colour theme", () => {
  const l = forge.theme.list(); if (!l.length) return; const i = l.indexOf(forge.theme.get()), n = l[(i + 1) % l.length]; forge.theme.set(n); forge.ui.toast("🎨 " + n);
}, "Ctrl+Alt+Shift+T");
`, ['themes'])
  );

  const L = {
    'hello-world': [['Hola mundo', 'El plugin útil más pequeño: un comando y un elemento en la barra de estado. Empieza aquí.'], ['ハロー ワールド', '最小の実用プラグイン: コマンド 1 つとステータス バー項目 1 つ。ここから始めましょう。']],
    'word-goal': [['Meta de palabras', 'Muestra las palabras escritas en el archivo actual frente a una meta que defines; ideal para READMEs y notas.'], ['文字数目標', '現在のファイルの単語数を、設定した目標と比べて表示します。README やメモに最適。']],
    'emoji-picker': [['Selector de emojis', 'Busca e inserta emojis en el cursor.'], ['絵文字ピッカー', '絵文字を検索してカーソル位置に挿入します。']],
    'js-snippets': [['Fragmentos de JavaScript (básicos)', 'Fragmentos de autocompletado de JavaScript.'], ['JavaScript スニペット (基本)', 'JavaScript の入力補完スニペット。']],
    'focus-panel': [['Panel de enfoque', 'Un panel lateral de enfoque con tareas y un temporizador.'], ['フォーカス パネル', 'タスクとタイマー付きの集中用サイドバー パネル。']],
    'todo-counter': [['Contador de TODO', 'Cuenta los TODO del archivo en la barra de estado.'], ['TODO カウンター', 'ファイル内の TODO の数をステータス バーに表示します。']],
    'uuid-tool': [['Herramienta de slugs e IDs', 'Convierte texto en slugs de URL e IDs aleatorios; muestra tools.register().'], ['スラッグ & ID ツール', 'テキストを URL スラッグやランダム ID に変換するツール。tools.register() の例です。']],
    'selection-stats': [['Estadísticas de selección', 'Muestra palabras, caracteres y líneas del texto seleccionado en la barra de estado.'], ['選択範囲の統計', '選択したテキストの単語数・文字数・行数をステータス バーに表示します。']],
    'quote-of-the-day': [['Cita del día', 'Una cita de programación en la barra de estado.'], ['今日の名言', 'プログラミングの名言をステータス バーに表示します。']],
    'line-tools': [['Líneas: ordenar y limpiar', 'Ordena y limpia las líneas del archivo.'], ['行ツール (基本)', 'ファイルの行を並べ替え・整理します。']],
    'reading-time': [['Tiempo de lectura (básico)', 'Estima el tiempo de lectura del texto.'], ['読了時間 (基本)', 'テキストの読了時間を推定します。']],
  };
  /* categories for the older example plugins */
  const cat = { 'hello-world': 'Productivity', 'word-goal': 'Writing', 'uuid-tool': 'Developer' };
  for (const p of window.PLUGIN_GALLERY) {
    const m = JSON.parse(p.files['plugin.json']); if (m.category) continue;
    m.category = cat[p.id] || (/learn|lesson|xp|streak|quiz/i.test(m.name + m.description) ? 'Learning' : /secur|hash|secret|password/i.test(m.name + m.description) ? 'Security' : /writ|word|markdown|text|prose|spell/i.test(m.name + m.description) ? 'Writing' : /theme|colou?r|font/i.test(m.name) ? 'Appearance' : 'Productivity');
    p.files['plugin.json'] = JSON.stringify(m, null, 2) + '\n';
  }
  for (const p of window.PLUGIN_GALLERY) {
    const m = JSON.parse(p.files['plugin.json']); if (m.l10n || !L[p.id]) continue;
    m.l10n = { es: { name: L[p.id][0][0], description: L[p.id][0][1] }, ja: { name: L[p.id][1][0], description: L[p.id][1][1] } };
    p.files['plugin.json'] = JSON.stringify(m, null, 2) + '\n';
  }
})();

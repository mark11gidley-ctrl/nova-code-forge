// More example plugins for the gallery (Nova Code Forge 10.0).
(() => {
  const P = (id, name, description, code) => ({ id, files: { 'plugin.json': JSON.stringify({ id, name, version: '1.0.0', description, author: 'Nova Code Forge examples', main: 'main.js' }, null, 2) + '\n', 'main.js': code.trim() + '\n' } });
  window.PLUGIN_GALLERY.push(
    P('selection-stats', 'Selection Stats', 'Shows words, characters and lines of the selected text in the status bar.', `
const item = forge.statusBar.add("", { title: "Selection statistics" });
function update() {
  const t = forge.editor.getSelection();
  item.set(t ? "✂ " + (t.match(/\\S+/g) || []).length + " words · " + t.length + " chars · " + t.split("\\n").length + " lines" : "");
}
setInterval(update, 500);
forge.onDeactivate(() => item.remove());
`),
    P('quote-of-the-day', 'Quote of the Day', 'A command that shows a motivating programming quote and inserts it as a comment if you like.', `
const QUOTES = [
  ["Programs must be written for people to read.", "Abelson & Sussman"],
  ["Make it work, make it right, make it fast.", "Kent Beck"],
  ["Simplicity is prerequisite for reliability.", "Edsger Dijkstra"],
  ["First, solve the problem. Then, write the code.", "John Johnson"],
  ["Debugging is twice as hard as writing the code in the first place.", "Brian Kernighan"],
];
forge.commands.register("Show a quote", () => {
  const [q, who] = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  forge.ui.toast("💬 " + q + " — " + who, 9000);
});
forge.commands.register("Insert a quote as a comment", () => {
  const [q, who] = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  forge.editor.insert("// " + q + " — " + who + "\\n");
});
`),
    P('line-tools', 'Line Tools', 'Commands to number lines, wrap them in quotes, and make a comma-separated list from the selection.', `
const lines = () => forge.editor.getSelection().split("\\n");
forge.commands.register("Quote each selected line", () => forge.editor.insert(lines().map(l => JSON.stringify(l)).join(",\\n")));
forge.commands.register("Selected lines → one comma-separated line", () => forge.editor.insert(lines().map(l => l.trim()).filter(Boolean).join(", ")));
forge.commands.register("Number selected lines", () => forge.editor.insert(lines().map((l, i) => (i + 1) + ". " + l).join("\\n")));
`),
    P('reading-time', 'Reading Time', 'Shows the minutes needed to read the open file (230 words per minute) — good for READMEs and notes.', `
const item = forge.statusBar.add("", { title: "Reading time" });
function update() {
  const words = (forge.editor.getText().match(/\\S+/g) || []).length;
  item.set(words > 50 ? "⏱ " + Math.max(1, Math.round(words / 230)) + " min read" : "");
}
forge.editor.onDidChange(update);
forge.editor.onDidOpen(update);
update();
`),
  );
})();

// Guide & cheat-sheet library: { id, title, cat, html }. Static, offline.
window.GUIDES = [
{ id: 'start', cat: 'Start here', title: 'How to learn to code with Nova Code Forge', html: `
<ol><li><b>Do the Foundations track first</b> (🎓 Learn). Each lesson: read → write code → <b>Check</b>. Use <b>Hint</b> before <b>Solution</b>.</li>
<li><b>Practise daily.</b> 20–30 minutes every day beats 4 hours once a week. The Practice tracks have 450+ problems in JavaScript and Python — same problems in both languages, so you can compare.</li>
<li><b>Type, don’t paste.</b> Muscle memory matters early on.</li>
<li><b>Break things on purpose.</b> Change a line, predict what happens, run it. Predicting is how you build a mental model.</li>
<li><b>Use the debugger</b> (🐞) to watch your code run line by line when something surprises you.</li>
<li><b>Build small projects</b> as soon as you finish Foundations: File → <i>New from Template</i>.</li>
<li><b>Read error messages from the top.</b> The first line says what went wrong and the line number says where.</li></ol>
<h3>Suggested path</h3><table class="keys">
<tr><td>Weeks 1–2</td><td>Foundations + Core skills (JS), Practice: Math, Strings</td></tr>
<tr><td>Weeks 3–4</td><td>Practice: Arrays, Objects, Loops; first web project (HTML + CSS + JS)</td></tr>
<tr><td>Weeks 5–6</td><td>Modern JavaScript, Recursion, Sorting & Searching; Git basics</td></tr>
<tr><td>Weeks 7–8</td><td>Python track + Python Practice; SQL track</td></tr>
<tr><td>Weeks 9–12</td><td>Data Structures, Trees & Graphs, Dynamic Programming; a bigger project you care about</td></tr></table>` },

{ id: 'js-cheat', cat: 'Languages', title: 'JavaScript cheat sheet', html: `
<h3>Values & variables</h3><pre>const x = 1;        // can't be reassigned (prefer this)
let y = 2;          // can be reassigned
typeof 42 // "number"   typeof "a" // "string"   typeof null // "object" (historic quirk)
null ?? "default"   // "default" (only null/undefined trigger ??)
0 || "default"      // "default" (any falsy value triggers ||)
1 === "1"           // false — always use === and !==</pre>
<h3>Strings</h3><pre>\`Hi \${name}\`  s.length  s.slice(1, 3)  s.split(",")  s.trim()
s.toUpperCase()  s.includes("x")  s.startsWith("a")  s.replaceAll("a", "b")  s.padStart(3, "0")</pre>
<h3>Arrays</h3><pre>a.push(x) a.pop()  a.unshift(x) a.shift()  a.slice(i, j)  a.splice(i, n)
a.map(f) a.filter(f) a.reduce((acc, x) => acc + x, 0)  a.find(f) a.some(f) a.every(f)
a.includes(x) a.indexOf(x)  a.sort((p, q) => p - q)   // sorts IN PLACE; default sort compares strings!
[...a, ...b]  a.flat()  Array.from({ length: 3 }, (_, i) => i)  // [0, 1, 2]</pre>
<h3>Objects</h3><pre>const o = { a: 1, "b-c": 2 };  o.a  o["b-c"]  "a" in o  delete o.a
Object.keys(o) Object.values(o) Object.entries(o) Object.fromEntries(pairs)
const { a, b = 5 } = o;   const copy = { ...o, a: 9 };   o?.deep?.prop</pre>
<h3>Functions</h3><pre>function f(a, b = 1, ...rest) { return a + b; }
const g = (x) => x * 2;          // arrow function
const h = async () => { const r = await fetch(url); return r.json(); };</pre>
<h3>Control flow</h3><pre>if (a) {} else if (b) {} else {}
for (let i = 0; i < n; i++) {}   for (const x of array) {}   for (const k in object) {}
while (cond) {}   switch (v) { case 1: ...; break; default: ... }
try { risky(); } catch (err) { console.error(err.message); } finally { cleanup(); }</pre>
<h3>Classes</h3><pre>class Animal {
  #secret = 1;                 // private field
  constructor(name) { this.name = name; }
  speak() { return this.name + " makes a sound"; }
  static create(n) { return new Animal(n); }
}
class Dog extends Animal { speak() { return super.speak() + " (woof)"; } }</pre>
<h3>Modules</h3><pre>export function util() {}     export default App;
import App, { util } from "./app.js";</pre>` },

{ id: 'py-cheat', cat: 'Languages', title: 'Python cheat sheet', html: `
<h3>Basics</h3><pre>x = 1            # no let/const; indentation defines blocks (4 spaces)
type(x)          # &lt;class 'int'&gt;
None, True, False
7 / 2  # 3.5     7 // 2  # 3     7 % 2  # 1     2 ** 10  # 1024
f"{name} is {age:>3} years, pi={3.14159:.2f}"</pre>
<h3>Strings</h3><pre>s[0] s[-1] s[1:4] s[::-1]  len(s)  s.split(",")  ", ".join(items)
s.strip() s.lower() s.upper() s.replace("a", "b") s.startswith("x") "sub" in s</pre>
<h3>Lists, tuples, sets, dicts</h3><pre>xs = [1, 2, 3]; xs.append(4); xs.extend([5]); xs.pop(); xs.insert(0, 9)
sorted(xs, key=len, reverse=True)   xs.sort()   [x * 2 for x in xs if x > 1]
t = (1, 2)   a, b = t              # tuples are immutable; unpacking
s = {1, 2}; s.add(3); s & other; s | other; s - other
d = {"a": 1}; d["b"] = 2; d.get("z", 0); d.items(); {k: v for k, v in pairs}</pre>
<h3>Control flow</h3><pre>if a: ... elif b: ... else: ...
for i, x in enumerate(xs): ...     for a, b in zip(xs, ys): ...
for i in range(0, 10, 2): ...      while cond: ...     # break / continue
match command:                     # Python 3.10+
    case "quit": ...
    case _: ...</pre>
<h3>Functions</h3><pre>def f(a, b=1, *args, **kwargs) -&gt; int:
    """Docstring explains what it does."""
    return a + b
lambda x: x * 2</pre>
<h3>Errors & files</h3><pre>try:
    n = int(text)
except ValueError as e:
    print("not a number:", e)
finally:
    ...
with open("data.txt", encoding="utf-8") as f:   # closes automatically
    for line in f: ...</pre>
<h3>Classes</h3><pre>from dataclasses import dataclass
@dataclass
class Point:
    x: float
    y: float = 0.0
    def dist(self) -&gt; float:
        return (self.x ** 2 + self.y ** 2) ** 0.5</pre>
<h3>Useful standard library</h3><pre>collections: Counter, defaultdict, deque     itertools: permutations, combinations, groupby
functools: lru_cache, reduce     math, random, statistics, datetime, pathlib, json, csv, re, sqlite3</pre>` },

{ id: 'html-css', cat: 'Web', title: 'HTML & CSS essentials', html: `
<h3>Page skeleton</h3><pre>&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;My page&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;&lt;nav&gt;…&lt;/nav&gt;&lt;/header&gt;
  &lt;main&gt;&lt;h1&gt;Title&lt;/h1&gt;&lt;p&gt;Text&lt;/p&gt;&lt;/main&gt;
  &lt;footer&gt;…&lt;/footer&gt;
  &lt;script src="app.js"&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<p>Tip: type <code>html5</code> in an .html file and pick the snippet. Press <b>F5</b> to preview.</p>
<h3>Semantic elements</h3><p><code>header nav main section article aside footer h1–h6 p ul/ol/li a img figure table form label input button</code>. Use them for meaning — screen readers and search engines rely on them. Every <code>img</code> needs <code>alt</code>; every input needs a <code>label</code>.</p>
<h3>CSS selectors</h3><pre>p            /* element */      .card       /* class */      #main  /* id */
.card p      /* descendant */   .card &gt; p   /* direct child */
a:hover  input:focus  li:nth-child(2n)  .btn::before</pre>
<h3>Box model</h3><pre>* { box-sizing: border-box; }   /* width includes padding + border */
.box { margin: 16px; padding: 8px 12px; border: 1px solid #ccc; border-radius: 8px; }</pre>
<h3>Flexbox (one dimension)</h3><pre>.row { display: flex; gap: 12px; justify-content: space-between; align-items: center; flex-wrap: wrap; }
.grow { flex: 1; }</pre>
<h3>Grid (two dimensions)</h3><pre>.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
.layout { display: grid; grid-template-columns: 240px 1fr; grid-template-rows: auto 1fr auto; }</pre>
<h3>Responsive</h3><pre>@media (max-width: 600px) { .layout { grid-template-columns: 1fr; } }
img { max-width: 100%; height: auto; }   font-size: clamp(1rem, 2.5vw, 2rem);</pre>
<h3>Variables & dark mode</h3><pre>:root { --accent: #05d9e8; }   button { background: var(--accent); }
@media (prefers-color-scheme: dark) { :root { --bg: #111; } }</pre>` },

{ id: 'dom', cat: 'Web', title: 'The DOM: JavaScript in the browser', html: `
<pre>const btn = document.querySelector("#save");        // first match (CSS selector)
const items = document.querySelectorAll(".item");    // all matches
btn.addEventListener("click", (event) =&gt; { ... });
el.textContent = "Safe text";    // never put user input into innerHTML (XSS risk)
el.classList.add("active"); el.classList.toggle("open");
el.style.color = "red"; el.dataset.id   // reads data-id="…"
const li = document.createElement("li"); li.textContent = "New"; list.append(li);
el.remove();
form.addEventListener("submit", e =&gt; { e.preventDefault(); const data = new FormData(form); });
localStorage.setItem("key", JSON.stringify(value)); JSON.parse(localStorage.getItem("key"));</pre>
<h3>Fetching data</h3><pre>async function load() {
  const res = await fetch("https://api.example.com/items");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}</pre>
<h3>Event delegation</h3><p>Attach one listener to a parent and check <code>event.target.closest(".item")</code> — it works for items added later too.</p>` },

{ id: 'git', cat: 'Tools', title: 'Git cheat sheet', html: `
<h3>Setup (once per PC)</h3><pre>git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main</pre>
<h3>Everyday</h3><pre>git init                    # start a repo here
git status                  # what changed?
git add file.js / git add -A   # stage changes
git commit -m "Explain why"  # save a snapshot
git log --oneline --graph    # history
git diff                     # unstaged changes   (git diff --staged for staged)</pre>
<h3>Branches</h3><pre>git switch -c feature-x      # create + switch
git switch main              # go back
git merge feature-x          # bring its commits in
git branch -d feature-x      # delete merged branch</pre>
<h3>Remotes (GitHub)</h3><pre>git clone https://github.com/user/repo.git
git remote add origin https://github.com/user/repo.git
git push -u origin main      # first push, then just: git push
git pull                     # fetch + merge</pre>
<h3>Undo</h3><pre>git restore file.js          # discard unstaged edits to a file
git restore --staged file.js # unstage
git commit --amend           # fix the last commit (only if not pushed)
git revert &lt;hash&gt;            # new commit that undoes an old one (safe for shared history)
git stash / git stash pop    # shelve work temporarily</pre>
<h3>.gitignore</h3><pre>node_modules/
__pycache__/
.env
dist/</pre><p><b>Never commit secrets</b> (API keys, passwords, .env). If you did, rotate the secret — deleting it from a later commit doesn’t remove it from history.</p>` },

{ id: 'terminal', cat: 'Tools', title: 'Terminal & PowerShell', html: `
<p>Nova Code Forge’s terminal runs <b>PowerShell</b>. Many Unix names work as aliases.</p>
<pre>pwd                      # current folder
ls  (Get-ChildItem)      # list files; ls -Force shows hidden
cd folder / cd .. / cd ~ # move around
mkdir name               # new folder
ni file.txt              # new empty file (New-Item)
cat file.txt             # print a file (Get-Content)
cp a.txt b.txt / mv a.txt dir\\ / rm file.txt
rm -Recurse folder       # delete a folder (careful — no Recycle Bin)
echo "hi" &gt; a.txt        # write;  &gt;&gt; appends
Select-String "TODO" *.js   # grep-like search
$env:PATH                # environment variables
Get-Command python       # where is a program?
cls                      # clear</pre>
<h3>Running code</h3><pre>py script.py     node app.js     npm install     npm run dev     pip install requests</pre>
<h3>Tips</h3><ul><li>↑ / ↓ cycles your history.</li><li><b>Stop</b> or Ctrl+C kills a running program.</li><li>Quote paths with spaces: <code>cd "C:\\My Projects"</code>.</li><li>Text you type while a program runs is sent to it (for <code>input()</code>).</li></ul>` },

{ id: 'regex', cat: 'Reference', title: 'Regex cheat sheet', html: `
<table class="keys">
<tr><td><code>.</code></td><td>any character except newline</td></tr>
<tr><td><code>\\d \\w \\s</code></td><td>digit, word char [A-Za-z0-9_], whitespace</td></tr>
<tr><td><code>\\D \\W \\S</code></td><td>NOT digit / word / whitespace</td></tr>
<tr><td><code>[abc] [^abc] [a-z]</code></td><td>one of, none of, range</td></tr>
<tr><td><code>* + ?</code></td><td>0+, 1+, 0 or 1 (greedy)</td></tr>
<tr><td><code>*? +?</code></td><td>lazy versions (as few as possible)</td></tr>
<tr><td><code>{3} {2,5} {2,}</code></td><td>exact, range, at least</td></tr>
<tr><td><code>^ $</code></td><td>start / end of string (of line with the m flag)</td></tr>
<tr><td><code>\\b</code></td><td>word boundary</td></tr>
<tr><td><code>(…) (?:…) (?&lt;name&gt;…)</code></td><td>capture, non-capture, named group</td></tr>
<tr><td><code>a|b</code></td><td>a or b</td></tr>
<tr><td><code>(?=…) (?!…)</code></td><td>lookahead / negative lookahead</td></tr>
<tr><td><code>(?&lt;=…) (?&lt;!…)</code></td><td>lookbehind / negative lookbehind</td></tr>
<tr><td><code>\\. \\* \\(</code></td><td>escape special characters</td></tr></table>
<h3>Flags</h3><p>JS: <code>g</code> all, <code>i</code> ignore case, <code>m</code> multiline, <code>s</code> dot matches newline, <code>u</code> Unicode. Python: <code>re.I re.M re.S</code>.</p>
<h3>Common patterns</h3><pre>^\\d{5}(-\\d{4})?$              US ZIP
^#?([0-9a-f]{3}|[0-9a-f]{6})$   hex colour (i flag)
\\b\\d{4}-\\d{2}-\\d{2}\\b          YYYY-MM-DD
^\\s+|\\s+$                      leading/trailing whitespace</pre>
<p>Try patterns live in 🧰 Tools → <b>Regex tester</b>.</p>` },

{ id: 'sql', cat: 'Reference', title: 'SQL cheat sheet', html: `
<pre>SELECT name, age FROM people WHERE age &gt;= 18 AND city IN ('Oslo', 'Rome')
ORDER BY age DESC, name LIMIT 10 OFFSET 20;

SELECT city, COUNT(*) AS n, AVG(age) FROM people GROUP BY city HAVING COUNT(*) &gt; 1;

SELECT p.name, o.item FROM orders o
JOIN people p ON p.id = o.person_id;            -- INNER JOIN: only matches
LEFT JOIN … WHERE o.id IS NULL                  -- rows with NO match

INSERT INTO people (name, age) VALUES ('Ada', 36);
UPDATE people SET age = age + 1 WHERE id = 3;   -- always use WHERE!
DELETE FROM people WHERE id = 3;

CREATE TABLE people (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_people_city ON people(city);</pre>
<h3>Order of execution</h3><p>FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. That’s why you can’t use a SELECT alias in WHERE.</p>
<h3>Security</h3><p><b>Never build SQL by gluing strings with user input</b> — that’s SQL injection. Use parameters: Python <code>db.execute("SELECT * FROM t WHERE id = ?", (user_id,))</code>.</p>` },

{ id: 'http', cat: 'Reference', title: 'HTTP & REST APIs', html: `
<h3>Methods</h3><table class="keys">
<tr><td>GET</td><td>read (no body, safe to repeat)</td></tr><tr><td>POST</td><td>create / submit</td></tr>
<tr><td>PUT</td><td>replace whole resource</td></tr><tr><td>PATCH</td><td>update part of it</td></tr><tr><td>DELETE</td><td>remove</td></tr></table>
<h3>Status codes</h3><table class="keys">
<tr><td>200 OK</td><td>success</td></tr><tr><td>201 Created</td><td>new resource made</td></tr><tr><td>204 No Content</td><td>success, empty body</td></tr>
<tr><td>301 / 302 / 304</td><td>moved permanently / found (redirect) / not modified (cache)</td></tr>
<tr><td>400 Bad Request</td><td>your input is wrong</td></tr><tr><td>401 Unauthorized</td><td>not logged in</td></tr><tr><td>403 Forbidden</td><td>logged in but not allowed</td></tr>
<tr><td>404 Not Found</td><td>no such resource</td></tr><tr><td>409 Conflict</td><td>clashes with current state</td></tr><tr><td>422</td><td>valid format, invalid data</td></tr><tr><td>429 Too Many Requests</td><td>rate limited — slow down</td></tr>
<tr><td>500 Internal Server Error</td><td>server bug</td></tr><tr><td>502 / 503 / 504</td><td>bad gateway / unavailable / gateway timeout</td></tr></table>
<h3>Calling an API</h3><pre>// JavaScript
const res = await fetch("https://api.example.com/items", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "pen" }),
});
if (!res.ok) throw new Error(res.status);
const data = await res.json();

# Python (pip install requests)
import requests
r = requests.post(url, json={"name": "pen"}, timeout=10)
r.raise_for_status()
data = r.json()</pre>
<p>Keep API keys out of code you share: read them from environment variables.</p>` },

{ id: 'bigo', cat: 'Computer science', title: 'Big-O & data structures', html: `
<p>Big-O describes how work grows as input size n grows (ignoring constants).</p>
<table class="keys">
<tr><td>O(1)</td><td>constant — array index, hash map lookup</td></tr>
<tr><td>O(log n)</td><td>binary search, balanced tree ops</td></tr>
<tr><td>O(n)</td><td>one pass over the data</td></tr>
<tr><td>O(n log n)</td><td>good sorting (merge sort, built-in sort)</td></tr>
<tr><td>O(n²)</td><td>nested loops over the data</td></tr>
<tr><td>O(2ⁿ) / O(n!)</td><td>all subsets / all orderings — only for tiny n</td></tr></table>
<h3>Operations</h3><table class="keys">
<tr><td><b>Structure</b></td><td><b>Access</b></td><td><b>Search</b></td><td><b>Insert/Delete</b></td></tr>
<tr><td>Array / list</td><td>O(1)</td><td>O(n)</td><td>O(1) at end, O(n) elsewhere</td></tr>
<tr><td>Hash map / set</td><td>—</td><td>O(1) avg</td><td>O(1) avg</td></tr>
<tr><td>Stack / queue (deque)</td><td>top/front O(1)</td><td>O(n)</td><td>O(1)</td></tr>
<tr><td>Linked list</td><td>O(n)</td><td>O(n)</td><td>O(1) with a node reference</td></tr>
<tr><td>Balanced BST</td><td>O(log n)</td><td>O(log n)</td><td>O(log n)</td></tr>
<tr><td>Binary heap</td><td>min/max O(1)</td><td>O(n)</td><td>O(log n)</td></tr></table>
<h3>Problem-solving patterns</h3><ul><li><b>Hash map</b> to remember what you’ve seen (two-sum, counting).</li><li><b>Two pointers</b> on sorted data.</li><li><b>Sliding window</b> for contiguous subarrays/substrings.</li><li><b>Stack</b> for matching brackets and “next greater”.</li><li><b>BFS</b> for shortest paths in unweighted graphs; <b>DFS</b> for exploring/connected parts.</li><li><b>Dynamic programming</b> when sub-problems repeat.</li><li><b>Binary search</b> whenever the answer space is sorted/monotonic.</li></ul>` },

{ id: 'debugging', cat: 'Tools', title: 'Using the debugger', html: `
<ol><li>Open a <b>.js</b> (needs Node.js) or <b>.py</b> file in a folder or scratch.</li>
<li>Click in the gutter left of a line number (or press <b>F9</b>) to set a <span style="color:#e51400">●</span> breakpoint.</li>
<li>Press <b>F6</b> (or 🐞 → Start). The program runs until it hits a breakpoint and the line is highlighted.</li>
<li>Inspect <b>Variables</b>, add <b>Watch</b> expressions, read the <b>Call stack</b>, and type expressions into the <b>Debug console</b> — they run in the paused scope.</li>
<li>Step: <b>F10</b> over (run the line), <b>F11</b> into (enter the function call), <b>Shift+F11</b> out, <b>F8</b> continue, <b>Shift+F5</b> stop.</li></ol>
<p>Program output and <code>input()</code> prompts appear in the Terminal panel. In Python, set breakpoints before starting or while paused.</p>
<h3>Debugging strategy</h3><ul><li>Form a hypothesis (“total is wrong after the loop”), set a breakpoint where you can test it.</li><li>Watch the values you <i>think</i> are right — bugs hide in assumptions.</li><li>Step into the function where a value first becomes wrong.</li><li>When fixed, add a test so it stays fixed.</li></ul>` },

{ id: 'node-npm', cat: 'Tools', title: 'Node.js & npm', html: `
<pre>node --version             # check install (get it from nodejs.org, LTS)
npm init -y                # create package.json
npm install express        # add a dependency (saved to package.json)
npm install -D vitest      # dev-only dependency
npm run dev                # run a script from package.json "scripts"
npx create-vite@latest     # run a package without installing it globally</pre>
<p><code>node_modules/</code> is rebuilt from <code>package.json</code> + <code>package-lock.json</code> by <code>npm install</code> — never commit it. Use 🧰 → <b>Run Task</b> (Ctrl+Shift+B) to run your package.json scripts from the editor.</p>
<h3>Tiny web server</h3><pre>// server.mjs — run with: node server.mjs
import http from "node:http";
http.createServer((req, res) =&gt; {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ hello: "world", path: req.url }));
}).listen(3000, () =&gt; console.log("http://localhost:3000"));</pre>` },

{ id: 'python-env', cat: 'Tools', title: 'Python: pip & virtual environments', html: `
<pre>py --version                     # Windows launcher (python.org installer)
py -m venv .venv                 # create a virtual environment for this project
.venv\\Scripts\\Activate.ps1       # activate (PowerShell); 'deactivate' to leave
pip install requests             # install into the venv
pip freeze &gt; requirements.txt    # record versions
pip install -r requirements.txt  # recreate elsewhere
py -m pytest                     # run tests (pip install pytest)</pre>
<p>One venv per project keeps versions from clashing. Add <code>.venv/</code> to .gitignore. If PowerShell blocks Activate.ps1, run <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code> once.</p>
<h3>Script template</h3><pre>def main() -&gt; None:
    ...

if __name__ == "__main__":
    main()</pre>` },

{ id: 'testing', cat: 'Craft', title: 'Testing your code', html: `
<p>A test calls your code with known input and checks the output — exactly what the lesson <b>Check</b> button does.</p>
<h3>Python (pytest)</h3><pre># test_math.py
from mymath import add
def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0</pre><p>Run: <code>py -m pytest</code></p>
<h3>JavaScript (built into Node 20+)</h3><pre>// math.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { add } from "./math.mjs";
test("add", () =&gt; { assert.equal(add(2, 3), 5); });</pre><p>Run: <code>node --test</code></p>
<h3>What to test</h3><ul><li>Normal cases, edge cases (empty, zero, negative, one item, huge), and invalid input.</li><li>Every bug you fix — write the failing test first.</li><li>Keep tests fast and independent of each other.</li></ul>` },

{ id: 'clean-code', cat: 'Craft', title: 'Writing clean code', html: `
<ul><li><b>Names say what, not how:</b> <code>activeUsers</code>, not <code>arr2</code>. Functions are verbs: <code>sendInvoice()</code>.</li>
<li><b>Small functions</b> that do one thing. If you need “and” to describe it, split it.</li>
<li><b>Return early</b> to avoid deep nesting: <code>if (!user) return;</code></li>
<li><b>No magic numbers:</b> <code>const MAX_RETRIES = 3</code>.</li>
<li><b>Comments explain why</b>, the code explains what.</li>
<li><b>Don’t repeat yourself</b> — but don’t abstract until you’ve seen the pattern 2–3 times.</li>
<li><b>Handle errors where you can do something useful</b>; don’t swallow them silently.</li>
<li><b>Format consistently</b> — Shift+Alt+F formats the file; turn on Format on Save in ⚙️.</li>
<li><b>Delete dead code.</b> Git remembers it for you.</li></ul>` },

{ id: 'security', cat: 'Craft', title: 'Security basics every coder needs', html: `
<ul><li><b>Never trust input.</b> Validate type, length and format on the server, not only in the browser.</li>
<li><b>SQL injection:</b> always use parameterised queries.</li>
<li><b>XSS:</b> put user text into pages with <code>textContent</code>, not <code>innerHTML</code>; escape on output.</li>
<li><b>Passwords:</b> never store them plainly or with a fast hash (SHA-256). Use bcrypt, scrypt or Argon2.</li>
<li><b>Secrets:</b> keep API keys in environment variables / .env files that are git-ignored. Rotate anything you leaked.</li>
<li><b>HTTPS everywhere</b>; set cookies <code>HttpOnly; Secure; SameSite</code>.</li>
<li><b>Least privilege:</b> give programs and accounts only the access they need.</li>
<li><b>Update dependencies</b> (<code>npm audit</code>, <code>pip list --outdated</code>).</li>
<li><b>Randomness for security</b> must come from <code>crypto.getRandomValues</code> (JS) or <code>secrets</code> (Python) — not <code>Math.random</code>/<code>random</code>.</li></ul>` },

{ id: 'async', cat: 'Languages', title: 'Async JavaScript explained', html: `
<p>JavaScript runs one thing at a time on an <b>event loop</b>. Slow work (network, timers, files) is started, and its result arrives later as a <b>Promise</b>.</p>
<pre>// callbacks → promises → async/await (same thing, nicer syntax)
fetch(url).then(r =&gt; r.json()).then(data =&gt; show(data)).catch(err =&gt; …);

async function load() {
  try {
    const r = await fetch(url);   // pauses THIS function only
    return await r.json();
  } catch (err) { … }
}

await Promise.all([a(), b()]);        // run together, fail fast
await Promise.allSettled([a(), b()]); // run together, collect every outcome
await Promise.race([work(), timeout(5000)]);</pre>
<h3>Order of execution</h3><pre>console.log(1);
setTimeout(() =&gt; console.log(4), 0);   // macrotask: after current work + microtasks
Promise.resolve().then(() =&gt; console.log(3)); // microtask
console.log(2);
// prints 1 2 3 4</pre>
<p>Common bug: forgetting <code>await</code> — you get a Promise instead of a value. Another: <code>array.forEach(async …)</code> doesn’t wait; use <code>for…of</code> with <code>await</code>, or <code>Promise.all(array.map(…))</code>.</p>` },

{ id: 'projects', cat: 'Start here', title: '50 project ideas, easy → hard', html: `
<h3>Beginner</h3><ol><li>Tip calculator</li><li>Temperature converter</li><li>Random quote generator</li><li>Counter with + / − / reset</li><li>To-do list with localStorage</li><li>Rock-paper-scissors</li><li>Guess the number</li><li>Dice roller</li><li>BMI calculator</li><li>Countdown timer</li><li>Color palette generator</li><li>Word counter</li><li>Digital clock</li><li>Flashcards</li><li>Mad libs</li></ol>
<h3>Intermediate</h3><ol start="16"><li>Weather app using a public API</li><li>Markdown previewer</li><li>Pomodoro timer with stats</li><li>Expense tracker with charts</li><li>Quiz app with scoring</li><li>Hangman</li><li>Snake game (canvas)</li><li>Memory card game</li><li>Kanban board (drag & drop)</li><li>URL shortener (Node + SQLite)</li><li>Recipe finder</li><li>Habit tracker</li><li>File organiser script (Python)</li><li>Web scraper → CSV (respect robots.txt)</li><li>Password manager CLI (with real encryption)</li><li>Chat bot with rules</li><li>Budget calculator CLI</li><li>Typing speed test</li><li>Image gallery with filters</li><li>REST API for a notes app</li></ol>
<h3>Advanced</h3><ol start="36"><li>Real-time chat (WebSockets)</li><li>Multiplayer tic-tac-toe</li><li>Personal blog engine</li><li>Static site generator</li><li>Interpreter for a tiny language</li><li>Sudoku solver + generator</li><li>Pathfinding visualiser (BFS / A*)</li><li>Sorting algorithm visualiser</li><li>Spreadsheet with formulas</li><li>Git-like version control (toy)</li><li>Physics sandbox</li><li>Discord/Telegram bot</li><li>Inventory system with auth</li><li>Desktop app with Electron</li><li>Your own code editor 😉</li></ol>` },

{ id: 'shortcuts', cat: 'Start here', title: 'Nova Code Forge features & shortcuts', html: `
<p>Press <b>F1</b> for the command palette — every command is there. Key shortcuts:</p>
<table class="keys"><tr><td>Ctrl+P</td><td>go to file</td></tr><tr><td>Ctrl+Shift+F / H</td><td>search / replace in files</td></tr><tr><td>F5</td><td>run file or check lesson</td></tr><tr><td>F6</td><td>start debugging</td></tr><tr><td>F9</td><td>toggle breakpoint</td></tr><tr><td>F10 / F11 / Shift+F11</td><td>step over / into / out</td></tr><tr><td>F8</td><td>continue</td></tr><tr><td>Shift+F5</td><td>stop</td></tr><tr><td>Ctrl+&#96;</td><td>terminal</td></tr><tr><td>Ctrl+\\</td><td>split editor</td></tr><tr><td>Ctrl+Shift+B</td><td>run task (npm scripts…)</td></tr><tr><td>Ctrl+Alt+Z</td><td>zen mode</td></tr><tr><td>Ctrl+= / Ctrl+-</td><td>font size</td></tr><tr><td>Shift+Alt+F</td><td>format document</td></tr><tr><td>F2 / F12</td><td>rename symbol / go to definition</td></tr><tr><td>Ctrl+Shift+O</td><td>go to symbol in file</td></tr><tr><td>Alt+Click / Ctrl+D</td><td>multi-cursor</td></tr></table>
<p>Views: 📁 Explorer · 🔍 Search · 🌿 Source control · 🐞 Debug · 🎓 Learn · 📚 Guides · 🧰 Tools · ⚙️ Settings.</p>` },
];

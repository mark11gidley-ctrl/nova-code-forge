// More guides (Nova Code Forge 8.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'unit-tests', cat: 'Craft', title: 'Write your first tests (Jest & pytest)', html: `
<p>A test calls your code with an input and checks the output. Write one for every bug you fix.</p>
<pre><code>// sum.js
export const sum = (a, b) =&gt; a + b;

// sum.test.js   — run: npx jest  (npm i -D jest)
import { sum } from "./sum.js";
test("adds two numbers", () =&gt; { expect(sum(2, 3)).toBe(5); });
test("handles negatives", () =&gt; { expect(sum(-2, 2)).toBe(0); });</code></pre>
<pre><code># calc.py
def divide(a, b):
    if b == 0:
        raise ValueError("divide by zero")
    return a / b

# test_calc.py   — run: py -m pytest   (pip install pytest)
import pytest
from calc import divide
def test_divide():
    assert divide(6, 3) == 2
def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(1, 0)</code></pre>
<p>Test the normal case, the edge cases (empty, zero, huge, negative) and the error case. Every lesson in 🎓 Learn is itself a set of tests — read them!</p>` },
{ id: 'readme', cat: 'Career', title: 'Write a great README', html: `
<pre><code># Project name
One sentence: what it does and who it is for.

![Screenshot](docs/screenshot.png)

## Features
- …

## Getting started
1. Install X (link)
2. git clone …
3. npm install &amp;&amp; npm start

## Usage
Example commands or code.

## How it works
A short paragraph or diagram.

## License
MIT</code></pre>
<p>Write it for a stranger who has never seen the project. A screenshot and a copy-paste “getting started” beat paragraphs of description. Preview it with the Markdown preview in this app.</p>` },
{ id: 'code-review', cat: 'Craft', title: 'Code review checklist', html: `
<ul><li>☐ Does it do what the task asked — and nothing surprising?</li>
<li>☐ Are edge cases handled (empty, null, errors, huge input)?</li>
<li>☐ Is input from users or the network validated?</li>
<li>☐ Are names clear? Would you understand it in 6 months?</li>
<li>☐ Any duplicated code that should be one function?</li>
<li>☐ Are there tests, and do they test behaviour (not internals)?</li>
<li>☐ No secrets, debug prints or commented-out code left behind.</li>
<li>☐ Will it stay fast with 100× the data?</li></ul>
<p>When reviewing others: be kind and specific, ask questions (“what happens if…?”), and praise good ideas. When being reviewed: don’t take it personally — it’s about the code.</p>` },
{ id: 'recursion-steps', cat: 'Computer science', title: 'Recursion, step by step', html: `
<ol><li><b>Base case:</b> the smallest input you can answer directly (empty list, n = 0, a leaf).</li>
<li><b>Trust the call:</b> assume the function already works for a smaller input.</li>
<li><b>Combine:</b> build the answer for the full input from the smaller answer.</li></ol>
<pre><code>def total(items):            # sum of a list
    if not items:            # 1. base case
        return 0
    return items[0] + total(items[1:])   # 2 + 3: trust + combine</code></pre>
<p>Trace <code>total([4, 5])</code>: 4 + total([5]) → 4 + (5 + total([])) → 4 + (5 + 0) = 9. Watch it in the 🐞 debugger: the call stack grows, then unwinds.</p>
<p>Practise in 🎓 Recursion, Recursion II, Trees II and Backtracking II.</p>` },
{ id: 'cli-python', cat: 'Languages', title: 'Build a command-line tool in Python', html: `
<pre><code># wc.py — count lines, words and characters
import argparse, sys

def main():
    p = argparse.ArgumentParser(description="Count lines, words and characters.")
    p.add_argument("files", nargs="*", help="files to read (default: stdin)")
    p.add_argument("-w", "--words", action="store_true", help="only show words")
    args = p.parse_args()
    for name in args.files or ["-"]:
        text = sys.stdin.read() if name == "-" else open(name, encoding="utf-8").read()
        if args.words:
            print(len(text.split()), name)
        else:
            print(text.count("\\n"), len(text.split()), len(text), name)

if __name__ == "__main__":
    main()</code></pre>
<p>Run it: <code>py wc.py notes.md -w</code>. <code>argparse</code> gives you <code>--help</code> for free. Exit with <code>sys.exit(1)</code> on errors so scripts can detect failure.</p>` },
{ id: 'fetch-apis', cat: 'Web', title: 'Calling APIs from JavaScript and Python', html: `
<pre><code>// JavaScript (browser or Node 18+)
const res = await fetch("https://api.github.com/repos/python/cpython");
if (!res.ok) throw new Error("HTTP " + res.status);
const repo = await res.json();
console.log(repo.stargazers_count);

// sending JSON
await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Ada" }) });</code></pre>
<pre><code># Python (pip install requests)
import requests
r = requests.get("https://api.github.com/repos/python/cpython", timeout=10)
r.raise_for_status()
print(r.json()["stargazers_count"])
requests.post(url, json={"name": "Ada"}, timeout=10)</code></pre>
<p>Always handle errors and timeouts; read API keys from environment variables. Try requests first in 🌐 <b>HTTP Client</b>, then copy the code it generates.</p>` },
{ id: 'game-loop', cat: 'Web', title: 'Make a browser game: the game loop', html: `
<pre><code>&lt;canvas id="c" width="480" height="320"&gt;&lt;/canvas&gt;
&lt;script&gt;
const ctx = c.getContext("2d"), keys = {};
const player = { x: 50, y: 150, speed: 200 };
addEventListener("keydown", e =&gt; keys[e.key] = true);
addEventListener("keyup", e =&gt; keys[e.key] = false);
let last = performance.now();
function frame(now) {
  const dt = (now - last) / 1000; last = now;          // seconds since last frame
  if (keys.ArrowRight) player.x += player.speed * dt;   // 1. update
  if (keys.ArrowLeft)  player.x -= player.speed * dt;
  ctx.clearRect(0, 0, c.width, c.height);              // 2. draw
  ctx.fillStyle = "#ff5a14"; ctx.fillRect(player.x, player.y, 24, 24);
  requestAnimationFrame(frame);                        // 3. repeat
}
requestAnimationFrame(frame);
&lt;/script&gt;</code></pre>
<p>Every game is: read input → update the world by <code>dt</code> → draw → repeat. Multiplying by <code>dt</code> keeps speed the same on fast and slow screens. Try it in 🧪 <b>Web Playground</b> (Ctrl+Alt+U).</p>` },
{ id: 'ds-side-by-side', cat: 'Reference', title: 'Data structures: JavaScript vs Python', html: `
<table class="keys">
<tr><td>List / array</td><td><code>[1, 2]</code> · push / pop</td><td><code>[1, 2]</code> · append / pop</td></tr>
<tr><td>Dictionary</td><td><code>{ a: 1 }</code> or <code>new Map()</code></td><td><code>{"a": 1}</code></td></tr>
<tr><td>Set</td><td><code>new Set([1, 2])</code> · has / add</td><td><code>{1, 2}</code> · in / add</td></tr>
<tr><td>Queue</td><td>array push / shift (small)</td><td><code>collections.deque</code></td></tr>
<tr><td>Stack</td><td>array push / pop</td><td>list append / pop</td></tr>
<tr><td>Heap</td><td>(none built in)</td><td><code>heapq</code></td></tr>
<tr><td>Counter</td><td>object / Map of counts</td><td><code>collections.Counter</code></td></tr>
<tr><td>Tuple</td><td>array (by convention)</td><td><code>(1, 2)</code> immutable</td></tr>
<tr><td>Length</td><td><code>a.length</code> · <code>s.size</code></td><td><code>len(a)</code></td></tr>
<tr><td>Sort numbers</td><td><code>a.sort((x, y) =&gt; x - y)</code></td><td><code>a.sort()</code> / <code>sorted(a)</code></td></tr></table>` },
{ id: 'errors', cat: 'Craft', title: 'Handling errors well', html: `
<ul><li><b>Fail loudly at the edges:</b> validate input where it enters (forms, APIs, files) and give a clear message.</li>
<li><b>Catch only what you can handle.</b> An empty <code>catch {}</code> hides bugs.</li>
<li><b>Add context:</b> <code>throw new Error(\`Could not read \${path}: \${err.message}\`)</code>.</li>
<li><b>Clean up:</b> <code>finally</code> / <code>with</code> close files and connections even on errors.</li>
<li><b>Tell users what to do,</b> not just what broke: “Python wasn’t found — install it from python.org”.</li></ul>
<pre><code>try:
    data = json.loads(text)
except json.JSONDecodeError as e:
    raise ValueError(f"settings.json is not valid JSON (line {e.lineno})") from e</code></pre>` },
{ id: 'keyboard-flow', cat: 'Start here', title: 'Nova Code Forge without the mouse', html: `
<table class="keys"><tr><td>F1</td><td>every command</td></tr><tr><td>Ctrl+P</td><td>go to file</td></tr><tr><td>Ctrl+Alt+Q</td><td>find a lesson</td></tr><tr><td>Ctrl+Alt+Y</td><td>learning paths</td></tr><tr><td>F5</td><td>run / check lesson</td></tr><tr><td>Ctrl+Shift+Enter</td><td>run selection</td></tr><tr><td>Ctrl+Alt+A</td><td>cheat sheet for this language</td></tr><tr><td>Ctrl+Alt+E</td><td>explain the word at the cursor</td></tr><tr><td>Ctrl+Alt+D</td><td>progress dashboard</td></tr><tr><td>Ctrl+Alt+C</td><td>timed challenge</td></tr><tr><td>Ctrl+Alt+U</td><td>web playground</td></tr><tr><td>Ctrl+Alt+I</td><td>code snapshot</td></tr><tr><td>Ctrl+Alt+T</td><td>to-do list</td></tr><tr><td>Ctrl+Shift+V</td><td>clipboard history</td></tr><tr><td>Alt+↑ / Alt+↓</td><td>move line</td></tr><tr><td>Ctrl+/</td><td>toggle comment</td></tr></table>
<p>On a Mac, use Cmd wherever it says Ctrl. Change any shortcut: F1 → Preferences: Customize Keyboard Shortcuts.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

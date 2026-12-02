// More guides & cheat sheets (Nova Code Forge 6.0). Same shape as guides.js: { id, cat, title, html }.
window.GUIDES.push(
{ id: 'ts-cheat', cat: 'Languages', title: 'TypeScript cheat sheet', html: `
<p>TypeScript = JavaScript + types checked <b>before</b> the code runs. Install: <code>npm i -D typescript</code>, compile: <code>npx tsc</code>.</p>
<pre><code>let name: string = "Ada";
let ids: number[] = [1, 2];
let pair: [string, number] = ["a", 1];      // tuple
let maybe: string | null = null;            // union
type Point = { x: number; y: number };
interface User { id: number; name: string; email?: string }   // ? = optional
function area(p: Point): number { return p.x * p.y; }
const greet = (u: User): string => \`Hi \${u.name}\`;
function first&lt;T&gt;(items: T[]): T | undefined { return items[0]; }   // generic
type Status = "idle" | "loading" | "done";    // literal union
enum Dir { Up, Down }
const v = JSON.parse(text) as User;           // assertion — you promise it is a User
if (typeof x === "string") { /* x is string here */ }   // narrowing</code></pre>
<ul><li>Prefer <code>unknown</code> over <code>any</code>, then narrow with checks.</li><li><code>strict: true</code> in tsconfig.json catches the most bugs.</li><li>Utility types: <code>Partial&lt;T&gt;</code>, <code>Pick&lt;T, "a"&gt;</code>, <code>Omit&lt;T, "b"&gt;</code>, <code>Record&lt;string, number&gt;</code>, <code>ReturnType&lt;typeof f&gt;</code>.</li></ul>` },
{ id: 'react-basics', cat: 'Web', title: 'React in 10 minutes', html: `
<p>React builds UIs out of <b>components</b>: functions that take <b>props</b> and return JSX. When <b>state</b> changes, React re-renders.</p>
<pre><code>import { useState, useEffect } from "react";

function Counter({ start = 0 }) {
  const [count, setCount] = useState(start);
  useEffect(() =&gt; { document.title = \`Count: \${count}\`; }, [count]);   // runs when count changes
  return &lt;button onClick={() =&gt; setCount(c =&gt; c + 1)}&gt;Clicked {count} times&lt;/button&gt;;
}

function TodoList({ items }) {
  return &lt;ul&gt;{items.map(t =&gt; &lt;li key={t.id}&gt;{t.text}&lt;/li&gt;)}&lt;/ul&gt;;
}</code></pre>
<ul><li>Start a project: <code>npm create vite@latest my-app -- --template react</code>, then <code>npm install</code> and <code>npm run dev</code>.</li>
<li>Never mutate state: <code>setItems([...items, x])</code>, not <code>items.push(x)</code>.</li>
<li>Lift state up to the nearest common parent when two components need it.</li>
<li>Fetch data in <code>useEffect</code> (or a data library); remember loading and error states.</li></ul>` },
{ id: 'css-layout', cat: 'Web', title: 'CSS Flexbox & Grid cheat sheet', html: `
<h3>Flexbox (one direction)</h3>
<pre><code>.row { display: flex; gap: 12px; justify-content: space-between; align-items: center; flex-wrap: wrap; }
.col { display: flex; flex-direction: column; }
.grow { flex: 1; }                /* take the remaining space */
.center { display: flex; justify-content: center; align-items: center; }</code></pre>
<p><code>justify-content</code> = main axis (row: horizontal) · <code>align-items</code> = cross axis.</p>
<h3>Grid (rows and columns)</h3>
<pre><code>.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
.layout { display: grid; grid-template: "head head" auto "side main" 1fr / 220px 1fr; }
header { grid-area: head; } aside { grid-area: side; } main { grid-area: main; }</code></pre>
<h3>Handy</h3><ul><li><code>* { box-sizing: border-box; }</code></li><li>Responsive: <code>@media (max-width: 700px) { … }</code></li><li><code>rem</code> for fonts, <code>%</code>/<code>fr</code> for layout, <code>clamp(1rem, 2vw, 2rem)</code> for fluid sizes.</li><li>Centre text: <code>text-align: center</code>; centre a block: <code>margin: 0 auto</code>.</li></ul>` },
{ id: 'docker', cat: 'Tools', title: 'Docker basics', html: `
<p>Docker packages an app with everything it needs into an <b>image</b>; a running image is a <b>container</b>.</p>
<pre><code># Dockerfile for a Node app
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]</code></pre>
<pre><code>docker build -t myapp .              # build an image
docker run -p 3000:3000 myapp        # host:container port
docker ps                            # running containers
docker logs &lt;id&gt;                     # output
docker exec -it &lt;id&gt; sh              # shell inside
docker compose up -d                 # start services from compose.yaml</code></pre>
<ul><li>Add a <code>.dockerignore</code> (node_modules, .git, .env).</li><li>Use volumes (<code>-v data:/var/lib/data</code>) for anything you need to keep.</li><li>Never bake secrets into images — pass them as environment variables at run time.</li></ul>` },
{ id: 'bash', cat: 'Tools', title: 'Linux / bash commands', html: `
<table class="keys">
<tr><td>pwd · ls -la · cd dir · cd ..</td><td>where am I · list · move</td></tr>
<tr><td>mkdir -p a/b · touch f · cp a b · mv a b · rm f · rm -r dir</td><td>make / copy / move / delete (no recycle bin!)</td></tr>
<tr><td>cat f · less f · head -n 20 f · tail -f log</td><td>read files, follow a log</td></tr>
<tr><td>grep -rn "text" . · find . -name "*.py"</td><td>search contents · find files</td></tr>
<tr><td>cmd1 | cmd2 · cmd &gt; out.txt · cmd &gt;&gt; out.txt</td><td>pipe · overwrite · append</td></tr>
<tr><td>chmod +x run.sh · ./run.sh</td><td>make executable · run</td></tr>
<tr><td>ps aux · top · kill PID</td><td>processes</td></tr>
<tr><td>df -h · du -sh * · free -h</td><td>disk and memory</td></tr>
<tr><td>curl -s URL · wget URL</td><td>HTTP from the shell</td></tr>
<tr><td>ssh user@host · scp f user@host:~/</td><td>remote login / copy</td></tr>
<tr><td>export NAME=value · echo $NAME</td><td>environment variables</td></tr>
<tr><td>history · Ctrl+R · !!</td><td>past commands</td></tr></table>
<p>On Windows, use WSL (<code>wsl --install</code>) to get a real Linux shell.</p>` },
{ id: 'oop', cat: 'Computer science', title: 'Object-oriented programming', html: `
<p>OOP groups <b>data</b> and the <b>functions that work on it</b> into objects. Four big ideas:</p>
<ul><li><b>Encapsulation</b> — hide internal details behind methods.</li><li><b>Abstraction</b> — expose a simple interface.</li><li><b>Inheritance</b> — a class extends another (<code>class Dog extends Animal</code>).</li><li><b>Polymorphism</b> — different classes answer the same method call in their own way.</li></ul>
<pre><code>class Account {                         // JavaScript
  #balance = 0;                         // private field
  constructor(owner) { this.owner = owner; }
  deposit(x) { if (x &lt;= 0) throw new Error("positive only"); this.#balance += x; }
  get balance() { return this.#balance; }
}</code></pre>
<pre><code>class Account:                          # Python
    def __init__(self, owner):
        self.owner = owner
        self._balance = 0               # "private" by convention
    def deposit(self, x):
        if x &lt;= 0:
            raise ValueError("positive only")
        self._balance += x
    @property
    def balance(self):
        return self._balance</code></pre>
<p><b>Tip:</b> prefer small classes and composition (objects holding other objects) over deep inheritance trees.</p>` },
{ id: 'patterns', cat: 'Craft', title: 'Design patterns you will actually use', html: `
<ul>
<li><b>Module</b> — group related functions in one file; export only what others need.</li>
<li><b>Factory</b> — a function that builds and returns objects: <code>createUser(data)</code>.</li>
<li><b>Observer / events</b> — subscribers get notified: <code>button.addEventListener("click", fn)</code>.</li>
<li><b>Strategy</b> — pass the behaviour in: <code>sort(items, byPrice)</code>.</li>
<li><b>Adapter</b> — wrap a library so the rest of your code talks to your own simple interface.</li>
<li><b>Singleton</b> — one shared instance (a config, a DB pool). Use sparingly — it is a global.</li>
<li><b>Decorator</b> — wrap a function to add behaviour (Python <code>@lru_cache</code>, logging, timing).</li>
<li><b>Repository</b> — hide database queries behind <code>users.findById(id)</code>.</li>
<li><b>State machine</b> — explicit states and allowed transitions (<code>idle → loading → done | error</code>).</li></ul>
<p>Principles: <b>KISS</b> (keep it simple), <b>DRY</b> (don't repeat yourself), <b>YAGNI</b> (you aren't gonna need it), <b>SOLID</b>.</p>` },
{ id: 'interview', cat: 'Career', title: 'Coding interview playbook', html: `
<ol><li><b>Clarify.</b> Repeat the problem, ask about input size, empty input, duplicates, negatives.</li>
<li><b>Examples.</b> Work one small example by hand, plus an edge case.</li>
<li><b>Brute force first.</b> Say it and its Big-O out loud.</li>
<li><b>Improve.</b> Ask: can a hash map, sorting, two pointers, a sliding window, binary search, BFS/DFS, a heap or DP help?</li>
<li><b>Code it</b> cleanly with good names. Talk while you type.</li>
<li><b>Test</b> by tracing your example and edge cases. Fix bugs calmly.</li>
<li><b>Complexity.</b> State time and space.</li></ol>
<table class="keys"><tr><td>“find pair / seen before?”</td><td>hash map / set</td></tr><tr><td>“sorted array”</td><td>binary search, two pointers</td></tr><tr><td>“contiguous subarray / substring”</td><td>sliding window, prefix sums</td></tr><tr><td>“shortest path, fewest steps”</td><td>BFS</td></tr><tr><td>“all combinations”</td><td>backtracking</td></tr><tr><td>“top k / k-th”</td><td>heap</td></tr><tr><td>“count ways / min cost”</td><td>dynamic programming</td></tr><tr><td>“intervals”</td><td>sort by start or end</td></tr><tr><td>“matching brackets / next greater”</td><td>stack</td></tr></table>
<p>Practise in 🎓 Learn → <i>Interview Classics</i>, <i>Interview Classics II</i>, <i>Binary Search</i>, <i>Intervals</i>, <i>Heaps</i>. Use ⏱️ Timed Challenge to practise under time pressure.</p>` },
{ id: 'portfolio', cat: 'Career', title: 'From learner to developer: a roadmap', html: `
<ol><li><b>Months 0–2:</b> Foundations (variables, loops, functions, arrays, objects) in one language. Finish the 🎓 Foundations + Python tracks.</li>
<li><b>Months 2–4:</b> 100+ practice problems; Git & GitHub; HTML/CSS; small projects (to-do app, quiz game, weather app using an API).</li>
<li><b>Months 4–6:</b> pick a path — <i>web</i> (JavaScript, React, Node, SQL), <i>data</i> (Python, pandas, SQL, charts), <i>automation</i> (Python scripts, APIs) or <i>games</i> (a game engine).</li>
<li><b>Months 6+:</b> 2–3 polished projects with a README, screenshots and a live demo. Read other people’s code. Contribute a small fix to open source.</li></ol>
<p><b>A good portfolio project:</b> solves a real problem, has tests, clean commits, a README explaining <i>why</i> and <i>how to run it</i>, and is deployed somewhere people can click.</p>
<p>Use 🗺️ <b>Learning Paths</b> in this app to follow a path step by step.</p>` },
{ id: 'markdown', cat: 'Reference', title: 'Markdown cheat sheet', html: `
<pre><code># Heading 1      ## Heading 2      ### Heading 3
**bold**  *italic*  ~~strike~~  \`inline code\`
- bullet           1. numbered        - [ ] task   - [x] done
[link text](https://example.com)      ![alt text](image.png)
&gt; quote
---                (horizontal rule)

| Name | Score |
|------|------:|
| Ada  |   99  |

&#96;&#96;&#96;python
print("fenced code block with a language")
&#96;&#96;&#96;</code></pre>
<p>Open a <code>.md</code> file and press the preview button to see it rendered. F1 → <i>Markdown: Insert Table of Contents</i> builds a contents list.</p>` },
{ id: 'json-yaml', cat: 'Reference', title: 'JSON, YAML, TOML & CSV', html: `
<table class="keys"><tr><td>JSON</td><td>APIs and config. Double quotes, no comments, no trailing commas.</td></tr><tr><td>YAML</td><td>Human-friendly config (Docker Compose, GitHub Actions). Indentation matters; never tabs.</td></tr><tr><td>TOML</td><td>Simple config (pyproject.toml, Cargo.toml). <code>[section]</code> + <code>key = value</code>.</td></tr><tr><td>CSV</td><td>Tables. Quote fields containing commas: <code>"Smith, J"</code>.</td></tr></table>
<pre><code># YAML
name: app
ports:
  - 8080
env:
  DEBUG: "true"     # quote strings like yes/no/true to keep them strings</code></pre>
<pre><code>// the same in JSON
{ "name": "app", "ports": [8080], "env": { "DEBUG": "true" } }</code></pre>
<p>Tools here: 🧾 JSON formatter, 🏗️ JSON → types, F1 → <i>View JSON as Tree</i>, <i>View CSV as Table</i>.</p>` },
{ id: 'python-data', cat: 'Languages', title: 'Python for data: the essentials', html: `
<pre><code>from collections import Counter, defaultdict, deque
Counter("banana").most_common(2)          # [('a', 3), ('n', 2)]
groups = defaultdict(list); groups[k].append(v)
q = deque([1, 2]); q.appendleft(0); q.pop()

import csv, json, statistics
with open("data.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))         # list of dicts
total = sum(float(r["price"]) for r in rows)
statistics.mean(xs), statistics.median(xs), statistics.stdev(xs)
json.dump(obj, open("out.json", "w"), indent=2)

sorted(rows, key=lambda r: (r["city"], -float(r["price"])))
{r["id"]: r for r in rows}                 # index by id</code></pre>
<p>Next steps: <code>py -m pip install pandas matplotlib</code> → <code>pd.read_csv</code>, <code>df.groupby("city")["price"].mean()</code>, <code>df.plot()</code>. Practise with 🎓 <i>Data Wrangling</i>.</p>` },
{ id: 'async-python', cat: 'Languages', title: 'Async Python (asyncio)', html: `
<pre><code>import asyncio

async def fetch(n):
    await asyncio.sleep(1)        # pretend network call — does not block others
    return n * 2

async def main():
    results = await asyncio.gather(fetch(1), fetch(2), fetch(3))   # ~1 s total, not 3
    print(results)

asyncio.run(main())</code></pre>
<ul><li><code>async def</code> makes a coroutine; <code>await</code> pauses it until the result is ready.</li><li>Great for many network/file waits; no help for heavy CPU work (use <code>multiprocessing</code>).</li><li>Never call blocking functions (<code>time.sleep</code>, <code>requests.get</code>) inside async code — use async versions (<code>asyncio.sleep</code>, <code>httpx.AsyncClient</code>).</li></ul>` },
{ id: 'perf', cat: 'Craft', title: 'Making code faster', html: `
<ol><li><b>Measure first.</b> <code>console.time("x") … console.timeEnd("x")</code> · Python <code>python -m cProfile app.py</code> or <code>timeit</code>.</li>
<li><b>Fix the algorithm</b> before micro-tweaks: O(n²) → O(n log n) beats any trick. See 🧰 <i>Big-O growth calculator</i>.</li>
<li><b>Use the right structure:</b> set/dict lookups are O(1); list <code>in</code> is O(n).</li>
<li><b>Avoid repeated work:</b> cache results (memoize), hoist work out of loops, build strings with <code>join</code>.</li>
<li><b>Batch I/O:</b> one query for 100 rows, not 100 queries. Read files once.</li>
<li><b>Web:</b> compress images, lazy-load, debounce input handlers, avoid layout thrashing.</li></ol>
<p>“Premature optimisation is the root of all evil” — make it correct and clear first.</p>` },
{ id: 'api-design', cat: 'Web', title: 'Building a REST API', html: `
<table class="keys"><tr><td>GET /users</td><td>list</td></tr><tr><td>GET /users/42</td><td>one</td></tr><tr><td>POST /users</td><td>create → 201</td></tr><tr><td>PATCH /users/42</td><td>update some fields</td></tr><tr><td>DELETE /users/42</td><td>delete → 204</td></tr></table>
<pre><code>// Node + Express
import express from "express";
const app = express(); app.use(express.json());
const users = [];
app.get("/users", (req, res) =&gt; res.json(users));
app.post("/users", (req, res) =&gt; {
  if (!req.body.name) return res.status(400).json({ error: "name is required" });
  const u = { id: users.length + 1, name: req.body.name }; users.push(u);
  res.status(201).json(u);
});
app.listen(3000);</code></pre>
<pre><code># Python + Flask
from flask import Flask, request, jsonify
app = Flask(__name__)
@app.post("/users")
def create():
    data = request.get_json()
    if not data or "name" not in data:
        return jsonify(error="name is required"), 400
    return jsonify(id=1, name=data["name"]), 201</code></pre>
<p>Validate every input, return clear errors, use plural nouns, version with <code>/v1/</code>. Test it with 🌐 <b>HTTP Client</b>.</p>` },
{ id: 'reading-code', cat: 'Start here', title: 'How to read code (and docs)', html: `
<ol><li><b>Start at the entry point</b> (<code>main</code>, <code>index</code>, the README’s “run” command) and follow the flow.</li>
<li><b>Run it first.</b> See what it does before reading how.</li>
<li><b>Use the tools:</b> F12 go to definition, Shift+F12 references, 🧭 Outline, the 🐞 debugger to step through.</li>
<li><b>Predict, then check.</b> Guess what a function returns, then run it. Try the <i>Predict the output</i> quizzes in 🎓 Learn.</li>
<li><b>Write notes</b> in 📝 Notes as you go: “X calls Y to do Z”.</li></ol>
<p><b>Reading docs:</b> look for the quick-start, then the API reference; copy an example, run it, then change one thing at a time. Search the error message in quotes.</p>` },
);
// keep categories together (stable sort by the first position each category appears)
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

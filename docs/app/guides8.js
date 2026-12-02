// Project tutorials and an interview plan (Nova Code Forge 12.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'proj-todo', cat: 'Projects', title: 'Project: a to-do list web page', html: `
<p><b>You will learn:</b> HTML, events, arrays, <code>localStorage</code>. Open 🧪 <b>Web playground</b> (Ctrl+Alt+U) and paste the three parts.</p>
<ol><li><b>HTML:</b><pre><code>&lt;h1&gt;To-do&lt;/h1&gt;
&lt;input id="t" placeholder="What needs doing?"&gt; &lt;button id="add"&gt;Add&lt;/button&gt;
&lt;ul id="list"&gt;&lt;/ul&gt;</code></pre></li>
<li><b>JavaScript:</b><pre><code>let todos = JSON.parse(localStorage.getItem("todos") || "[]");
const list = document.getElementById("list");
function save() { localStorage.setItem("todos", JSON.stringify(todos)); render(); }
function render() {
  list.innerHTML = "";
  todos.forEach((t, i) =&gt; {
    const li = document.createElement("li");
    li.textContent = (t.done ? "✔ " : "") + t.text;
    li.onclick = () =&gt; { t.done = !t.done; save(); };
    list.append(li);
  });
}
document.getElementById("add").onclick = () =&gt; {
  const box = document.getElementById("t");
  if (box.value.trim()) { todos.push({ text: box.value.trim(), done: false }); box.value = ""; save(); }
};
render();</code></pre></li>
<li><b>Try it:</b> add a few items, click to tick them, reload the page — they stay (localStorage).</li></ol>
<p><b>Level up:</b> a delete button per item; a counter of open tasks; filter All / Active / Done; style it with CSS.</p>` },
{ id: 'proj-quiz-py', cat: 'Projects', title: 'Project: a quiz game in Python', html: `
<p><b>You will learn:</b> lists of dictionaries, loops, <code>input()</code>, scoring. Save as <code>quiz.py</code> and run with F5 (type answers in the terminal).</p>
<pre><code>import random

QUESTIONS = [
    {"q": "What is 7 * 8?", "a": "56"},
    {"q": "Capital of France?", "a": "paris"},
    {"q": "Which keyword defines a function in Python?", "a": "def"},
]

random.shuffle(QUESTIONS)
score = 0
for item in QUESTIONS:
    answer = input(item["q"] + " ").strip().lower()
    if answer == item["a"]:
        print("Correct!")
        score += 1
    else:
        print("Nope, it was", item["a"])
print(f"You scored {score}/{len(QUESTIONS)}")</code></pre>
<p><b>Level up:</b> load questions from a JSON file; add multiple choice; keep a high score in a file; add a timer with <code>time.time()</code>.</p>` },
{ id: 'proj-guess', cat: 'Projects', title: 'Project: number guessing game with hints', html: `
<p><b>You will learn:</b> random numbers, while loops, conditions, input validation.</p>
<pre><code>import random

secret = random.randint(1, 100)
tries = 0
while True:
    text = input("Guess 1-100: ")
    if not text.isdigit():
        print("Please type a whole number.")
        continue
    guess = int(text)
    tries += 1
    if guess &lt; secret:
        print("Higher")
    elif guess &gt; secret:
        print("Lower")
    else:
        print(f"Got it in {tries} tries!")
        break</code></pre>
<p><b>Think:</b> the best strategy is binary search — always guess the middle. With 100 numbers you never need more than 7 guesses (<code>log₂ 100 ≈ 6.6</code>). Try it, then see the 🏁 <b>Search race</b> tool.</p><p><b>Level up:</b> limit the number of tries; let the player choose the range; make the computer guess your number.</p>` },
{ id: 'proj-weather', cat: 'Projects', title: 'Project: weather app with an API', html: `
<p><b>You will learn:</b> <code>fetch</code>, JSON, async/await, building a page from data. No API key needed (open-meteo.com). Needs internet; run in the 🧪 <b>Web playground</b> or the desktop app.</p>
<pre><code>&lt;input id="lat" value="51.5"&gt; &lt;input id="lon" value="-0.12"&gt; &lt;button id="go"&gt;Get weather&lt;/button&gt;
&lt;p id="out"&gt;&lt;/p&gt;
&lt;script&gt;
document.getElementById("go").onclick = async () =&gt; {
  const lat = document.getElementById("lat").value, lon = document.getElementById("lon").value;
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&amp;longitude=\${lon}&amp;current_weather=true\`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const w = (await res.json()).current_weather;
    out.textContent = \`\${w.temperature} °C, wind \${w.windspeed} km/h\`;
  } catch (e) { out.textContent = "Could not load: " + e.message; }
};
&lt;/script&gt;</code></pre>
<p><b>Level up:</b> look up a city name (the geocoding API at open-meteo.com), show a 7-day forecast, add °F, cache the last answer in <code>localStorage</code>. Use 🌐 <b>HTTP Client</b> to explore the JSON first.</p>` },
{ id: 'proj-expenses', cat: 'Projects', title: 'Project: expense tracker (Python + CSV)', html: `
<p><b>You will learn:</b> files, CSV, dictionaries, totals by category.</p>
<pre><code>import csv, os
from collections import defaultdict

FILE = "expenses.csv"

def add(category, amount):
    new = not os.path.exists(FILE)
    with open(FILE, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["category", "amount"])
        w.writerow([category, amount])

def summary():
    totals = defaultdict(float)
    with open(FILE, encoding="utf-8") as f:
        for row in csv.DictReader(f):
            totals[row["category"]] += float(row["amount"])
    for cat, total in sorted(totals.items(), key=lambda kv: -kv[1]):
        print(f"{cat:&lt;12} {total:8.2f}")

add("food", 12.5); add("transport", 3.2); add("food", 7.8)
summary()</code></pre>
<p><b>Level up:</b> add dates and filter by month; a monthly budget warning; a bar chart with matplotlib; ask the user for input in a loop. Use 🧰 <b>CSV → Markdown</b> or <b>View CSV as Table</b> to inspect the file.</p>` },
{ id: 'proj-adventure', cat: 'Projects', title: 'Project: a text adventure in JavaScript', html: `
<p><b>You will learn:</b> objects as data, game state, functions. Run with F5; the story is driven by a <code>choose()</code> function you call with option numbers.</p>
<pre><code>const rooms = {
  start:  { text: "You wake in a dark cellar. A door leads north; a staircase goes up.", options: { north: "vault", up: "hall" } },
  vault:  { text: "A treasure chest! You found gold. THE END.", options: {} },
  hall:   { text: "A grand hall. A guard blocks the exit.", options: { down: "start" } },
};
let here = "start";
function describe() {
  const r = rooms[here];
  console.log(r.text);
  const dirs = Object.keys(r.options);
  console.log(dirs.length ? "You can go: " + dirs.join(", ") : "(game over)");
}
function go(direction) {
  const next = rooms[here].options[direction];
  if (!next) return console.log("You can't go that way.");
  here = next; describe();
}
describe(); go("north");</code></pre>
<p><b>Level up:</b> add an inventory array and locked doors that need a key; read commands from <code>prompt()</code> in the playground; save progress in <code>localStorage</code>.</p>` },
{ id: 'interview-plan', cat: 'Career', title: '30-day coding interview plan', html: `
<p>Use 🗺️ <b>Learning Paths → Interview prep</b>, ⏱️ <b>Timed challenge</b> and 🔁 <b>spaced review</b>. About 45–60 minutes a day.</p>
<table class="keys">
<tr><td><b>Week 1: foundations</b></td><td>Arrays, strings, hash maps and sets (Hash Maps, Arrays, Strings tracks). Goal: solve Easy problems in under 10 minutes without hints.</td></tr>
<tr><td><b>Week 2: core patterns</b></td><td>Two pointers, sliding window, binary search, prefix sums, stacks and queues. Name the pattern before you code.</td></tr>
<tr><td><b>Week 3: structures</b></td><td>Linked lists, trees, graphs (BFS/DFS), heaps. Draw each one on paper first.</td></tr>
<tr><td><b>Week 4: advanced + mocks</b></td><td>Recursion, backtracking, dynamic programming, greedy. Do a 🎤 <b>Mock interview</b> every other day.</td></tr></table>
<h3>Every problem, every time</h3>
<ol><li>Restate the problem and ask about edge cases (empty? duplicates? negatives?).</li><li>Work one example by hand.</li><li>Say the brute-force idea and its Big-O.</li><li>Improve it (hash map? sort? pointers?).</li><li>Code it cleanly, then test your example and the edges (the 🧪 <b>Try your own input</b> box helps).</li><li>State time and space complexity.</li></ol>
<p><b>Also prepare:</b> two or three stories about teamwork, a bug you fixed, and something you learned; questions to ask the interviewer; and sleep. See the guides “Coding interview playbook” and “Algorithm patterns”.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

// Guides, part 9 (Nova Code Forge 13.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'graphs-plain', cat: 'Algorithms', title: 'Graphs in plain English', html: `
<p>A <b>graph</b> is things (nodes) joined by connections (edges): cities and roads, people and friendships, web pages and links.</p>
<h3>Store it</h3><pre><code>const graph = { A: ["B", "C"], B: ["A", "D"], C: ["A", "D"], D: ["B", "C"] };  // adjacency list</code></pre>
<h3>Walk it</h3>
<table class="keys"><tr><td><b>BFS</b> (queue)</td><td>Visit the start, then its neighbours, then theirs. Finds the <b>fewest steps</b> in an unweighted graph.</td></tr>
<tr><td><b>DFS</b> (stack / recursion)</td><td>Follow one path as deep as it goes, then back up. Good for “is there a path?”, cycles, and exploring everything.</td></tr></table>
<pre><code>function bfs(graph, start) {
  const seen = new Set([start]), queue = [start], order = [];
  while (queue.length) {
    const v = queue.shift(); order.push(v);
    for (const w of graph[v]) if (!seen.has(w)) { seen.add(w); queue.push(w); }
  }
  return order;
}</code></pre>
<p><b>Always keep a visited set</b>, or cycles make the loop run forever. Try the 🕸️ <b>Graph walk</b> tool and the “Graphs II” and “Grids &amp; BFS” practice tracks.</p>` },
{ id: 'number-theory-coders', cat: 'Algorithms', title: 'Number theory for coders', html: `
<h3>GCD: Euclid’s algorithm</h3><pre><code>function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
const lcm = (a, b) =&gt; a / gcd(a, b) * b;</code></pre>
<h3>Primes</h3><p>To test one number, try divisors up to √n. To list many, use the <b>sieve of Eratosthenes</b> (see the 🔢 <b>Prime sieve</b> tool): cross out multiples of each prime, starting at p².</p>
<h3>Modular arithmetic</h3><p><code>(a + b) % m = ((a % m) + (b % m)) % m</code>, and the same for multiplication. Reduce early to keep numbers small. For powers use <b>square-and-multiply</b> (try 🧮 in <b>GCD, LCM &amp; modular arithmetic</b>).</p>
<p>In JavaScript <code>%</code> keeps the sign of the left side: <code>(-7) % 3</code> is <code>-1</code>. For a non-negative result use <code>((a % m) + m) % m</code>.</p>` },
{ id: 'floats-guide', cat: 'Core ideas', title: 'Floating point: why 0.1 + 0.2 ≠ 0.3', html: `
<p>Computers store most decimals in <b>binary</b>, and 0.1 has no exact binary form (like 1/3 in decimal). So you get tiny errors:</p>
<pre><code>0.1 + 0.2        // 0.30000000000000004
0.1 + 0.2 === 0.3 // false</code></pre>
<h3>What to do</h3><ul><li><b>Compare with a tolerance:</b> <code>Math.abs(a - b) &lt; 1e-9</code> (Python: <code>math.isclose(a, b)</code>).</li><li><b>Money:</b> keep whole cents as integers, format at the end.</li><li><b>Round only for display:</b> <code>x.toFixed(2)</code>.</li><li><b>Huge exact integers:</b> BigInt in JavaScript (<code>123n</code>); Python ints are already unlimited.</li></ul>
<p>See the bits yourself in 🧮 <b>Floating-point inspector</b>.</p>` },
{ id: 'learn-week-one', cat: 'Learning', title: 'Your first week: a day-by-day plan', html: `
<table class="keys">
<tr><td><b>Day 1</b></td><td>Foundations: variables and strings. Solve 3 lessons. Use 🤖 <b>Ask the tutor</b> whenever a word is new.</td></tr>
<tr><td><b>Day 2</b></td><td>Conditions and loops. Solve 3 lessons; redo one without the hint.</td></tr>
<tr><td><b>Day 3</b></td><td>Functions. Do the “Functions &amp; scope” quiz, then 3 practice problems.</td></tr>
<tr><td><b>Day 4</b></td><td>Arrays and objects. One <b>Debugging Drill</b>.</td></tr>
<tr><td><b>Day 5</b></td><td>Review: 🔁 spaced review of what you solved. Flag hard ones with 🚩 for later.</td></tr>
<tr><td><b>Day 6</b></td><td>Build a tiny project: the “to-do list web page” guide.</td></tr>
<tr><td><b>Day 7</b></td><td>Rest, then a ⏱️ <b>timed challenge</b> for fun. Read your 📝 lesson notes.</td></tr></table>
<p><b>Tips:</b> short daily sessions beat one long one; type the code yourself instead of pasting; when stuck, read the error message first, then Hint, then Solution. Press <b>Ctrl+Alt+G</b> to jump to any lesson.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

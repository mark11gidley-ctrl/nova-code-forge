// Learning-focused guides (Nova Code Forge 11.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'learn-effectively', cat: 'Start here', title: 'How to learn programming effectively', html: `
<ol><li><b>Type the code yourself.</b> Reading is not enough — your fingers learn syntax.</li>
<li><b>Predict before you run.</b> Say what the code will print, then check. Wrong guesses are where learning happens (try the “Predict the output” quizzes).</li>
<li><b>Struggle for 15–20 minutes</b> before using the 🧭 Concepts used hint or the solution. Then re-solve it from memory the next day — 🔁 spaced review does this for you.</li>
<li><b>Solve it twice</b> in different ways or languages (🌐 Solve in Python / JavaScript). Seeing the same idea in two syntaxes makes it stick.</li>
<li><b>Read the solution actively:</b> use 💬 Explain solution, close it, and rewrite it yourself.</li>
<li><b>Small and daily beats big and rare.</b> 30 minutes a day for a month beats a 10-hour weekend. Use the daily goal and streak.</li>
<li><b>Build something</b> every week, however small — a script that renames files, a calculator, a quiz.</li>
<li><b>Fix bugs on purpose</b> with the 🐛 Debugging Drills: reading and fixing code is most of real programming.</li></ol>
<p>Feeling stuck is normal and means you are at the edge of what you know. Take a break, then trace the problem on paper with a tiny example.</p>` },
{ id: 'error-messages', cat: 'Craft', title: 'Reading error messages (JavaScript & Python)', html: `
<p>Read from the <b>last line of a Python traceback</b> (the error) and the <b>first line of a JavaScript error</b>, then find the first line number that is in <i>your</i> file.</p>
<table class="keys">
<tr><td><code>ReferenceError: x is not defined</code></td><td>JS: you used a name that does not exist — a typo, or it is out of scope</td></tr>
<tr><td><code>TypeError: Cannot read properties of undefined</code></td><td>JS: you used <code>.something</code> on a value that is undefined — print the thing before the dot</td></tr>
<tr><td><code>TypeError: x is not a function</code></td><td>JS: you called something that isn’t a function (often a name clash or missing import)</td></tr>
<tr><td><code>SyntaxError</code></td><td>both: missing bracket, quote or colon — look at the line <i>before</i> the reported one too</td></tr>
<tr><td><code>NameError: name 'x' is not defined</code></td><td>Python: same as ReferenceError</td></tr>
<tr><td><code>IndexError: list index out of range</code></td><td>Python: the index is ≥ the length (remember the last index is len − 1)</td></tr>
<tr><td><code>KeyError: 'k'</code></td><td>Python: the dict has no such key — use <code>d.get(k)</code></td></tr>
<tr><td><code>TypeError: can only concatenate str (not "int")</code></td><td>Python: convert with <code>str()</code> / <code>int()</code></td></tr>
<tr><td><code>IndentationError</code></td><td>Python: inconsistent spaces — use 4 spaces everywhere</td></tr>
<tr><td><code>RangeError: Maximum call stack size exceeded</code> / <code>RecursionError</code></td><td>a function calls itself forever — check the base case</td></tr>
<tr><td><code>ZeroDivisionError</code></td><td>Python: dividing by zero — guard the divisor</td></tr></table>
<p>Not sure? Paste the message into the 💡 error explainer (it runs automatically when you run code) or search it in quotes.</p>` },
{ id: 'algorithm-patterns', cat: 'Computer science', title: 'Algorithm patterns: which one do I use?', html: `
<table class="keys">
<tr><td>Look something up many times / “have I seen this?”</td><td><b>Hash map / set</b></td></tr>
<tr><td>Sorted data, find a value or a boundary</td><td><b>Binary search</b></td></tr>
<tr><td>Pair or triple in a sorted list; palindromes</td><td><b>Two pointers</b></td></tr>
<tr><td>Longest/shortest run, “at most k of …”</td><td><b>Sliding window</b></td></tr>
<tr><td>Many range sums</td><td><b>Prefix sums</b></td></tr>
<tr><td>Shortest path with equal steps</td><td><b>BFS</b></td></tr>
<tr><td>Explore everything, connected parts, flood fill</td><td><b>DFS</b></td></tr>
<tr><td>Nested/matching things (brackets, undo)</td><td><b>Stack</b></td></tr>
<tr><td>Next/largest/smallest k items</td><td><b>Heap</b> or sorting</td></tr>
<tr><td>“All combinations / arrangements”</td><td><b>Backtracking</b></td></tr>
<tr><td>Same sub-problem repeats; “count ways / min cost”</td><td><b>Dynamic programming</b></td></tr>
<tr><td>Local best choice works (sort first)</td><td><b>Greedy</b></td></tr>
<tr><td>Overlapping time ranges</td><td><b>Sort by start, merge</b></td></tr></table>
<p>The skill is <i>recognising</i> the pattern. After each practice problem ask: “which pattern was this?” The 🕸️ Skill Map shows where you are weakest.</p>` },
{ id: 'first-function', cat: 'Start here', title: 'Writing a function, step by step', html: `
<p>Task: “return the biggest of three numbers”.</p>
<ol><li><b>Name it and list its inputs:</b> <code>biggest(a, b, c)</code>.</li>
<li><b>Work two examples by hand:</b> <code>biggest(1, 5, 3) → 5</code>, <code>biggest(4, 4, 2) → 4</code>.</li>
<li><b>Write the steps in plain English:</b> “start with a, if b is bigger use b, if c is bigger use c”.</li>
<li><b>Translate to code:</b>
<pre><code>function biggest(a, b, c) {
  let best = a;
  if (b &gt; best) best = b;
  if (c &gt; best) best = c;
  return best;
}</code></pre></li>
<li><b>Test the edges:</b> ties, negatives, all equal.</li>
<li><b>Simplify:</b> <code>return Math.max(a, b, c)</code> — know the built-ins, but writing it by hand first teaches you why they work.</li></ol>
<p>Use the 🧪 <b>Try your own input</b> box under every lesson to test your function on your own examples.</p>` },
{ id: 'edge-cases', cat: 'Craft', title: 'The edge-case checklist', html: `
<p>Most bugs hide at the edges. Before you call code “done”, try:</p>
<ul><li><b>Empty:</b> <code>[]</code>, <code>""</code>, <code>{}</code>, <code>0</code>.</li><li><b>One item</b> (a list of length 1).</li><li><b>Smallest and biggest values</b> allowed; the exact boundary (<code>&gt;=</code> vs <code>&gt;</code>).</li><li><b>Negatives</b> and <b>zero</b>.</li><li><b>Duplicates</b> and <b>all the same</b>.</li><li><b>Already sorted / reverse sorted</b>.</li><li><b>Different case</b>, extra spaces, non-ASCII letters.</li><li><b>Huge input</b> (does it still finish quickly?).</li><li><b>Wrong type</b> (text instead of a number) — should it fail clearly?</li></ul>
<p>Every lesson in Nova Code Forge is checked with extra edge cases like these. When a check fails, the message shows the input, what was expected and what you got — treat it as a free bug report.</p>` },
{ id: 'memory-model', cat: 'Computer science', title: 'Variables, values and references', html: `
<p><b>Primitive values</b> (numbers, text, true/false) are copied when you assign them. <b>Lists and objects</b> are shared: two names can point at the <i>same</i> list.</p>
<pre><code>let a = 5; let b = a; b = 9;      // a is still 5 — numbers are copied
const x = [1, 2]; const y = x;    // y and x are the SAME list
y.push(3);                        // x is now [1, 2, 3] too
const z = [...x];                 // a real copy (shallow)</code></pre>
<pre><code>x = [1, 2]; y = x; y.append(3)   # x is [1, 2, 3]
z = x.copy()                     # independent copy (or x[:], or list(x))
import copy; deep = copy.deepcopy(nested)   # copies nested lists too</code></pre>
<ul><li>Passing a list to a function lets the function change it — copy it first if you must not.</li><li><code>==</code> compares contents; <code>===</code> (JS) and <code>is</code> (Python) compare identity for objects.</li><li>Draw boxes and arrows on paper when references confuse you; the 🐞 debugger shows values live.</li></ul>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

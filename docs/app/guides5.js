// More guides (Nova Code Forge 9.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'array-methods', cat: 'Reference', title: 'JavaScript array methods at a glance', html: `
<table class="keys">
<tr><td><code>map(fn)</code></td><td>new array, each item transformed</td></tr><tr><td><code>filter(fn)</code></td><td>new array of items that pass</td></tr><tr><td><code>reduce(fn, start)</code></td><td>fold everything into one value</td></tr><tr><td><code>find / findIndex</code></td><td>first match (or its index)</td></tr><tr><td><code>some / every</code></td><td>does any / do all pass?</td></tr><tr><td><code>includes(x)</code></td><td>is x in the array?</td></tr><tr><td><code>slice(a, b)</code></td><td>copy a part (b excluded)</td></tr><tr><td><code>splice(i, n, …items)</code></td><td>remove / insert IN PLACE</td></tr><tr><td><code>push / pop</code></td><td>add / remove at the end</td></tr><tr><td><code>shift / unshift</code></td><td>remove / add at the start (slower)</td></tr><tr><td><code>concat / [...a, ...b]</code></td><td>join arrays</td></tr><tr><td><code>flat(depth) / flatMap(fn)</code></td><td>flatten nested arrays</td></tr><tr><td><code>sort(cmp) / reverse()</code></td><td>order IN PLACE (numbers need <code>(a, b) =&gt; a - b</code>)</td></tr><tr><td><code>Array.from({ length: n }, (_, i) =&gt; i)</code></td><td>build 0…n−1</td></tr><tr><td><code>at(-1)</code></td><td>last item</td></tr></table>
<p>Mutating methods: <code>push pop shift unshift splice sort reverse fill</code>. Everything else returns something new.</p>` },
{ id: 'py-stdlib', cat: 'Languages', title: 'Python standard library tour', html: `
<table class="keys">
<tr><td><code>collections</code></td><td>Counter, defaultdict, deque, namedtuple</td></tr><tr><td><code>itertools</code></td><td>permutations, combinations, product, groupby, accumulate</td></tr><tr><td><code>functools</code></td><td>lru_cache, reduce, partial</td></tr><tr><td><code>pathlib</code></td><td><code>Path("a.txt").read_text()</code>, globbing, joining paths</td></tr><tr><td><code>json / csv</code></td><td>read and write data files</td></tr><tr><td><code>datetime</code></td><td>dates, times, timedelta</td></tr><tr><td><code>re</code></td><td>regular expressions</td></tr><tr><td><code>random / secrets</code></td><td>games vs. security-grade randomness</td></tr><tr><td><code>math / statistics</code></td><td>sqrt, gcd, comb · mean, median, stdev</td></tr><tr><td><code>argparse</code></td><td>command-line options</td></tr><tr><td><code>subprocess</code></td><td>run other programs</td></tr><tr><td><code>sqlite3</code></td><td>a database in one file</td></tr><tr><td><code>unittest / doctest</code></td><td>testing</td></tr><tr><td><code>dataclasses</code></td><td>classes without the boilerplate</td></tr></table>
<pre><code>from collections import Counter
from itertools import combinations
Counter("mississippi").most_common(2)     # [('i', 4), ('s', 4)]
list(combinations("abc", 2))               # [('a','b'), ('a','c'), ('b','c')]</code></pre>` },
{ id: 'sql-window', cat: 'Reference', title: 'SQL window functions', html: `
<p>Window functions calculate across related rows <b>without</b> collapsing them like GROUP BY.</p>
<pre><code>-- rank employees by salary inside each department
SELECT name, dept, salary,
       RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank_in_dept
FROM employees;

-- running total and previous row
SELECT day, sales,
       SUM(sales) OVER (ORDER BY day)       AS running_total,
       LAG(sales)  OVER (ORDER BY day)       AS yesterday,
       AVG(sales)  OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7_days
FROM daily_sales;</code></pre>
<p><b>ROW_NUMBER</b> 1,2,3… · <b>RANK</b> ties share a rank and leave gaps · <b>DENSE_RANK</b> no gaps · <b>LAG/LEAD</b> neighbouring rows · <b>SUM/AVG … OVER</b> running totals. Practice in 🗃️ <i>Open SQLite Database</i>.</p>` },
{ id: 'big-o-ops', cat: 'Computer science', title: 'Cost of common operations', html: `
<table class="keys">
<tr><td>Array / list: index, push/append at end</td><td>O(1)</td></tr><tr><td>Array: insert/remove at the start or middle, <code>includes</code>, <code>indexOf</code></td><td>O(n)</td></tr><tr><td>Array: sort</td><td>O(n log n)</td></tr><tr><td>Set / Map / dict: add, has, get, delete</td><td>O(1) average</td></tr><tr><td>Sorted array: binary search</td><td>O(log n)</td></tr><tr><td>Heap: push, pop</td><td>O(log n)</td></tr><tr><td>Queue (deque): both ends</td><td>O(1)</td></tr><tr><td>String: concatenate in a loop</td><td>O(n²) — build an array and <code>join</code></td></tr><tr><td>Nested loops over n items</td><td>O(n²)</td></tr><tr><td>All subsets / all permutations</td><td>O(2ⁿ) / O(n!)</td></tr></table>
<p>Try numbers in 🧰 <b>Big-O growth calculator</b>, and time two versions in 🧰 <b>Mini benchmark</b>.</p>` },
{ id: 'regex-advanced', cat: 'Reference', title: 'Regex: groups, lookarounds and flags', html: `
<table class="keys">
<tr><td><code>(?&lt;year&gt;\\d{4})</code></td><td>named group → <code>m.groups.year</code> (Python: <code>(?P&lt;year&gt;…)</code>)</td></tr><tr><td><code>(?:…)</code></td><td>group without capturing</td></tr><tr><td><code>a(?=b)</code></td><td>a only if followed by b</td></tr><tr><td><code>a(?!b)</code></td><td>a only if NOT followed by b</td></tr><tr><td><code>(?&lt;=\\$)\\d+</code></td><td>digits preceded by $</td></tr><tr><td><code>\\b</code></td><td>word boundary</td></tr><tr><td><code>*? +? ??</code></td><td>lazy (as few as possible)</td></tr><tr><td><code>\\1</code></td><td>repeat what group 1 matched</td></tr></table>
<pre><code>"2024-05-01".match(/(?&lt;y&gt;\\d{4})-(?&lt;m&gt;\\d\\d)/).groups   // { y: "2024", m: "05" }
"price: $40, $5".match(/(?&lt;=\\$)\\d+/g)                       // ["40", "5"]
"a1b22".replace(/\\d+/g, n =&gt; n * 2)                          // "a2b44"</code></pre>
<p>Flags: <code>g</code> all matches · <code>i</code> ignore case · <code>m</code> ^/$ per line · <code>s</code> dot matches newline. Test patterns in 🧰 <b>Regex tester</b>; 🧩 <b>Regex explainer</b> explains them.</p>` },
{ id: 'chrome-extension', cat: 'Start here', title: 'Nova Code Forge as a Chrome extension', html: `
<p>The extension runs the editor and the JavaScript lessons inside your browser — no install of the desktop app.</p>
<ol><li>Download <b>NovaCodeForge-Chrome-&lt;version&gt;.zip</b> from the GitHub release and unzip it.</li><li>Open <code>chrome://extensions</code> (or <code>edge://extensions</code>) and turn on <b>Developer mode</b>.</li><li>Choose <b>Load unpacked</b> and pick the unzipped folder.</li><li>Click the toolbar icon (or press Alt+Shift+N) to open it in a tab. Right-click selected text on any page → <b>Send selection to Nova Code Forge</b>.</li></ol>
<p><b>Not available in the extension:</b> Python lessons and the Python debugger, the terminal, Git, plugins and opening folders from disk — use the desktop app for those. Your files, progress and settings are saved in the browser’s extension storage.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();

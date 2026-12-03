// Level guides (Nova Code Forge 19.2). Loaded after lua-guides.js.
window.GUIDES.push(
{ id: 'levels-explained', cat: 'Learning', title: 'The five lesson levels explained', html: `
<p>Every coding lesson now has one of five levels. The badge shows next to the lesson title and in the lesson list; use the level chips at the top of the list to show only one level.</p>
<table><tr><th>Level</th><th>What it feels like</th><th>Typical time</th></tr>
<tr><td><b>Beginner</b></td><td>One idea, one line. Return a value, no loops needed.</td><td>~3 min</td></tr>
<tr><td><b>Easy</b></td><td>A loop or one array/list method. You trace an example by hand.</td><td>~6 min</td></tr>
<tr><td><b>Medium</b></td><td>2–3 steps: a loop plus a dictionary, a sort, or string handling. Edge cases appear.</td><td>~12 min</td></tr>
<tr><td><b>Hard</b></td><td>Classic algorithms: dynamic programming, stacks, simulation, two pointers.</td><td>~22 min</td></tr>
<tr><td><b>Expert</b></td><td>Interview-grade: backtracking, graph search, sliding windows, pattern matching, window functions &amp; recursive SQL.</td><td>~40 min</td></tr></table>
<p>Older lessons were levelled automatically from the length and topic of their reference solution; the new 19.2 lessons were levelled by hand. <b>Learn: Pick a Lesson by Difficulty</b> (command palette) picks an unsolved lesson at the level you choose.</p>
<h3>How to move up</h3><ul><li>Solve about 80% of a level before moving up.</li><li>If a Hard lesson stalls you for 20 minutes, read the hint, solve it, then redo it tomorrow without the hint.</li><li>After each solve the “Next up” box offers one level higher in the same track.</li></ul>` },
{ id: 'levels-ladder', cat: 'Learning', title: 'A ladder through all four languages', html: `
<p>19.2 added six lessons per language at every level (JavaScript and Python come as pairs, so you can solve the same idea twice).</p>
<ol><li><b>Beginner</b> — <i>JS/Python:</i> Beginner Drills · <i>Lua:</i> Lua Practice · Beginner Drills · <i>SQL:</i> SQL · Beginner.</li>
<li><b>Easy</b> — loops, counting, filtering, <code>GROUP BY</code>, <code>NULL</code>.</li>
<li><b>Medium</b> — string/array algorithms, joins, <code>HAVING</code>, subqueries, <code>CASE</code>.</li>
<li><b>Hard</b> — dynamic programming, intervals, stacks, self-joins, correlated subqueries.</li>
<li><b>Expert</b> — N-Queens, knapsack, topological sort, BFS, regex matching, sliding window, window functions, recursive CTEs.</li></ol>
<p><b>Tip:</b> choose a language chip and a level chip together to get a focused playlist, e.g. <i>Lua + Hard</i>.</p>` },
{ id: 'dp-primer', cat: 'Algorithms', title: 'Dynamic programming in 5 steps', html: `
<p>Used by Hard/Expert lessons such as the longest increasing subsequence, edit distance, coin ways, knapsack and regex matching.</p>
<ol><li><b>State:</b> what small question has an answer I can store? (“best value using capacity c”).</li>
<li><b>Base case:</b> the answer for the smallest input (usually 0 or 1).</li>
<li><b>Transition:</b> how does a bigger answer come from smaller stored ones? (“take the item or don’t”).</li>
<li><b>Order:</b> fill the table so every needed answer already exists. Loop capacity <i>downwards</i> for 0/1 knapsack; coins in the <i>outer</i> loop to count combinations.</li>
<li><b>Answer:</b> which cell holds the final answer? (often the last one).</li></ol>
<pre>// coin combinations
ways[0] = 1
for each coin: for a = coin..amount: ways[a] += ways[a - coin]</pre>` },
{ id: 'graph-search-primer', cat: 'Algorithms', title: 'Graph search: BFS, ordering and backtracking', html: `
<h3>Breadth-first search (shortest steps)</h3><p>Keep a queue and a distance table. The first time you reach a cell is the shortest path to it. Used by the maze lessons.</p>
<h3>Topological order</h3><p>Count each node’s unmet prerequisites (<i>in-degree</i>). Repeatedly take a node with zero, “remove” it and lower its neighbours’ counts. If fewer than all nodes come out, there is a cycle.</p>
<h3>Backtracking</h3><p>Choose, recurse, <b>un-choose</b>. N-Queens marks a column and two diagonals, recurses to the next row, then unmarks.</p>` },
{ id: 'sql-window-primer', cat: 'SQL', title: 'SQL window functions and CTEs (Expert SQL)', html: `
<p>A window function adds a value to <i>each row</i> without collapsing rows like <code>GROUP BY</code>.</p>
<pre>RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)   -- rank inside each department
SUM(salary) OVER (ORDER BY hired, id)                      -- running total
LAG(salary) OVER (PARTITION BY dept_id ORDER BY hired)     -- previous row's value
salary / SUM(salary) OVER (PARTITION BY dept_id)           -- share of the group</pre>
<h3>CTEs</h3><p><code>WITH t AS (SELECT …) SELECT … FROM t</code> names an intermediate result. <code>WITH RECURSIVE</code> repeats a step until no new rows appear — perfect for “everyone below this manager”.</p>
<p class="info">Window functions need SQLite 3.25+, included with current Python.</p>` },
{ id: 'unstuck', cat: 'Learning', title: 'Stuck on a lesson? A 6-step routine', html: `
<ol><li>Re-read the task; underline what must be returned.</li><li>Work one example by hand and write each step.</li><li>Solve the smallest case first (empty list, 0, one item).</li><li>Turn your hand steps into code, one step at a time, pressing Check often.</li><li>Open the hint only after 10 minutes; open <b>Explain solution</b> only after you solved it or 25 minutes.</li><li>Redo the lesson in the other language (JS ⇄ Python) to lock it in.</li></ol>` },
);

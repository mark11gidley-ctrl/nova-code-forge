/* ===================== Algorithms and Data Labs, part 1 (Nova Code Forge 25.0) =====================
   Classic problems every developer meets: graphs, dynamic programming, parsing, grids. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Algorithms and Data Labs', pre: 'ad-' }, o));
  const G = { A: { B: 1, C: 4 }, B: { C: 2, D: 5 }, C: { D: 1 }, D: {} };

  A({ title: 'Two numbers that add up', js: 'twoSum', py: 'two_sum', params: 'nums, target',
    idea: 'Given a list of numbers and a target, find <b>two different positions</b> whose values add up to the target. This is the classic warm-up of programming interviews and a real pattern: “find the pair that matches”. The simple way checks every pair (two loops). To make it fast you can remember the numbers seen so far in a dictionary. Here use the simple way and return the pair with the smallest first index, then the smallest second index.',
    ex: '[2, 7, 11, 15] with target 9 → positions [0, 1]',
    warn: 'The two positions must be different (the same number twice needs two copies).',
    key: 'For i, for j after i: check nums[i] + nums[j].',
    task: 'return <code>[i, j]</code> with i &lt; j, or an empty list if there is no pair.',
    t: [[[2, 7, 11, 15], 9, [0, 1]], [[3, 2, 4], 6, [1, 2]], [[3, 3], 6, [0, 1]], [[1, 2], 10, []]],
    jsSol: `for (let i = 0; i < nums.length; i++) {
  for (let j = i + 1; j < nums.length; j++) {
    if (nums[i] + nums[j] === target) return [i, j];
  }
}
return [];`,
    pySol: `for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            return [i, j]
return []`,
    hint: 'Two nested loops with j starting at i + 1.' });

  A({ title: 'Shortest path in a weighted graph (Dijkstra)', js: 'shortestPath', py: 'shortest_path', params: 'graph, start, end',
    idea: 'Maps, network routing and build systems all ask for the <b>cheapest path</b> through a graph. <b>Dijkstra’s algorithm</b> keeps the best known distance to every node (infinity at first, 0 at the start). Repeatedly take the unvisited node with the smallest distance, mark it done, and see whether going through it makes any neighbour cheaper. The graph is a dictionary: <code>{A: {B: 1, C: 4}}</code> means A→B costs 1 and A→C costs 4. All costs are positive.',
    ex: 'A→B (1) →C (2) →D (1) costs 4, cheaper than A→C→D (5)',
    warn: 'Return -1 if the end cannot be reached, and 0 when start equals end.',
    key: 'Always settle the closest unvisited node next.',
    task: 'return the lowest total cost from <code>start</code> to <code>end</code>, or -1.',
    t: [[G, 'A', 'D', 4], [G, 'A', 'A', 0], [G, 'D', 'A', -1], [G, 'A', 'C', 3], [{ X: {} }, 'X', 'X', 0]],
    jsSol: `const dist = {};
for (const n of Object.keys(graph)) dist[n] = Infinity;
dist[start] = 0;
const done = new Set();
while (true) {
  let best = null;
  for (const n of Object.keys(dist)) if (!done.has(n) && dist[n] < Infinity && (best === null || dist[n] < dist[best])) best = n;
  if (best === null) break;
  done.add(best);
  for (const nb of Object.keys(graph[best] || {})) {
    const d = dist[best] + graph[best][nb];
    if (dist[nb] === undefined || d < dist[nb]) dist[nb] = d;
  }
}
return dist[end] === undefined || dist[end] === Infinity ? -1 : dist[end];`,
    pySol: `INF = float('inf')
dist = {n: INF for n in graph}
dist[start] = 0
done = set()
while True:
    best = None
    for n in dist:
        if n not in done and dist[n] < INF and (best is None or dist[n] < dist[best]):
            best = n
    if best is None:
        break
    done.add(best)
    for nb, w in graph.get(best, {}).items():
        d = dist[best] + w
        if nb not in dist or d < dist[nb]:
            dist[nb] = d
r = dist.get(end, INF)
return -1 if r == INF else r`,
    hint: 'Keep dist for each node. Loop: pick the closest unfinished node, then relax its neighbours (dist[nb] = min(dist[nb], dist[node] + weight)).' });

  A({ title: 'Shortest way through a maze', js: 'mazeSteps', py: 'maze_steps', params: 'grid',
    idea: 'A maze is a grid of text rows: <code>.</code> is open floor and <code>#</code> is a wall. Start at the top-left cell and reach the bottom-right cell moving up, down, left or right. <b>Breadth-first search</b> (BFS) explores all cells 1 step away, then 2 steps, and so on, so the first time it reaches the goal it has found the <b>shortest</b> route. Use a queue and remember which cells you have already visited. Game maps, flood-fill and network hops use the same idea.',
    ex: '[“..”, “..”] needs 2 steps. A wall can force a detour or block the path completely.',
    warn: 'If the start or goal is a wall, or no route exists, return -1.',
    key: 'Queue of (row, column, steps); mark cells visited when you add them.',
    task: 'return the fewest steps from top-left to bottom-right, or -1.',
    t: [[['..', '..'], 2], [['.#', '..'], 2], [['.#', '#.'], -1], [['.'], 0], [['...', '.#.', '...'], 4], [['#.', '..'], -1]],
    jsSol: `const R = grid.length, C = grid[0].length;
if (grid[0][0] === '#' || grid[R - 1][C - 1] === '#') return -1;
const seen = new Set(['0,0']);
const q = [[0, 0, 0]];
for (let h = 0; h < q.length; h++) {
  const [r, c, d] = q[h];
  if (r === R - 1 && c === C - 1) return d;
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === '.' && !seen.has(nr + ',' + nc)) {
      seen.add(nr + ',' + nc);
      q.push([nr, nc, d + 1]);
    }
  }
}
return -1;`,
    pySol: `R = len(grid)
C = len(grid[0])
if grid[0][0] == '#' or grid[R - 1][C - 1] == '#':
    return -1
seen = {(0, 0)}
q = [(0, 0, 0)]
h = 0
while h < len(q):
    r, c, d = q[h]
    h += 1
    if r == R - 1 and c == C - 1:
        return d
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        nr = r + dr
        nc = c + dc
        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == '.' and (nr, nc) not in seen:
            seen.add((nr, nc))
            q.append((nr, nc, d + 1))
return -1`,
    hint: 'Use a list as a queue with a read index. For each cell try four neighbours that are open and unseen.' });

  A({ title: 'Count connected groups (union-find)', js: 'countComponents', py: 'count_components', params: 'n, edges',
    idea: 'Given <code>n</code> machines numbered 0 to n−1 and a list of links between them, how many separate <b>groups</b> (connected components) are there? Social networks, network outages and image regions all ask this. <b>Union-find</b> keeps, for every item, a pointer toward a group leader. To link two items, make one leader point to the other; each successful link merges two groups, so the count drops by one.',
    ex: '5 machines with links 0–1, 1–2 and 3–4 form 2 groups',
    warn: 'Linking two items that are already in the same group changes nothing.',
    key: 'Start with n groups; every real merge subtracts 1.',
    task: 'return the number of groups.',
    t: [[5, [[0, 1], [1, 2], [3, 4]], 2], [4, [], 4], [3, [[0, 1], [1, 2], [0, 2]], 1], [1, [], 1], [6, [[0, 5], [1, 4], [2, 3]], 3]],
    jsSol: `const parent = Array.from({ length: n }, (_, i) => i);
const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
let groups = n;
for (const [a, b] of edges) {
  const ra = find(a), rb = find(b);
  if (ra !== rb) { parent[ra] = rb; groups--; }
}
return groups;`,
    pySol: `parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
groups = n
for a, b in edges:
    ra = find(a)
    rb = find(b)
    if ra != rb:
        parent[ra] = rb
        groups -= 1
return groups`,
    hint: 'find follows parents to the leader. For each edge, if the leaders differ, join them and subtract one from the count.' });

  A({ title: 'Detect a dependency cycle', js: 'hasCycle', py: 'has_cycle', params: 'edges',
    idea: 'If package A needs B and B needs A, nothing can ever be installed. Build tools, spreadsheets and schedulers must detect <b>cycles</b> in a directed graph. Use <b>depth-first search</b> with three colours: unseen, <i>in progress</i> (on the current path) and done. If the search reaches a node that is still in progress, you walked in a circle. Each edge is <code>[from, to]</code>.',
    ex: 'a→b, b→c, c→a is a cycle; a→b, a→c, b→d, c→d is not',
    warn: 'A node that points to itself is a cycle.',
    key: 'Meeting a node that is “in progress” means a cycle.',
    task: 'return true if the directed graph contains a cycle.',
    t: [[[['a', 'b'], ['b', 'c']], false], [[['a', 'b'], ['b', 'a']], true], [[['a', 'a']], true], [[], false], [[['a', 'b'], ['b', 'c'], ['c', 'a']], true], [[['a', 'b'], ['a', 'c'], ['b', 'd'], ['c', 'd']], false]],
    jsSol: `const next = {};
for (const [a, b] of edges) { (next[a] = next[a] || []).push(b); if (!(b in next)) next[b] = next[b] || []; }
const state = {};
function visit(n) {
  if (state[n] === 1) return true;
  if (state[n] === 2) return false;
  state[n] = 1;
  for (const m of next[n] || []) if (visit(m)) return true;
  state[n] = 2;
  return false;
}
return Object.keys(next).some(n => visit(n));`,
    pySol: `nxt = {}
for a, b in edges:
    nxt.setdefault(a, []).append(b)
    nxt.setdefault(b, [])
state = {}
def visit(n):
    if state.get(n) == 1:
        return True
    if state.get(n) == 2:
        return False
    state[n] = 1
    for m in nxt.get(n, []):
        if visit(m):
            return True
    state[n] = 2
    return False
return any(visit(n) for n in list(nxt.keys()))`,
    hint: 'Mark a node 1 when you enter it and 2 when you leave. Reaching a node marked 1 means a cycle.' });

  A({ title: 'Fewest coins for an amount', js: 'minCoins', py: 'min_coins', params: 'coins, amount',
    idea: 'Making change is the textbook case for <b>dynamic programming</b>: solve small problems first and reuse their answers. Let <code>best[a]</code> be the fewest coins that make amount <code>a</code>. Then <code>best[0] = 0</code> and for every other amount try each coin: <code>best[a] = min(best[a − coin] + 1)</code>. A greedy “biggest coin first” strategy can fail (coins 1, 3, 4 for 6: greedy gives 4+1+1, but 3+3 is better).',
    ex: 'coins 1, 2, 5 and amount 11 → 3 coins (5+5+1)',
    warn: 'Return -1 when the amount cannot be made.',
    key: 'Build the answers from 0 up to the amount.',
    task: 'return the fewest coins that sum to <code>amount</code>, or -1.',
    t: [[[1, 2, 5], 11, 3], [[2], 3, -1], [[1], 0, 0], [[1, 3, 4], 6, 2], [[5, 10], 7, -1]],
    jsSol: `const best = new Array(amount + 1).fill(Infinity);
best[0] = 0;
for (let a = 1; a <= amount; a++) {
  for (const c of coins) if (c <= a && best[a - c] + 1 < best[a]) best[a] = best[a - c] + 1;
}
return best[amount] === Infinity ? -1 : best[amount];`,
    pySol: `INF = float('inf')
best = [INF] * (amount + 1)
best[0] = 0
for a in range(1, amount + 1):
    for c in coins:
        if c <= a and best[a - c] + 1 < best[a]:
            best[a] = best[a - c] + 1
return -1 if best[amount] == INF else best[amount]`,
    hint: 'best[0] = 0; for each amount a and each coin c ≤ a, best[a] = min(best[a], best[a − c] + 1).' });

  A({ title: 'Knapsack: best value in a bag', js: 'knapsack', py: 'knapsack', params: 'items, capacity',
    idea: 'You can carry weight up to <code>capacity</code> and each item has a <code>[weight, value]</code>. Pick items (each at most once) for the highest total value. This <b>0/1 knapsack</b> models budgets, cargo loading and cloud instance packing. Dynamic programming: <code>best[w]</code> is the best value with weight limit w. Process items one by one, and for each item update <code>w</code> from the capacity <b>down</b> to the item’s weight: <code>best[w] = max(best[w], best[w − weight] + value)</code>. Going downwards stops the same item being used twice.',
    ex: 'items (1,1) (3,4) (4,5) (5,7) with capacity 7 → 9 (the items of weight 3 and 4)',
    warn: 'Loop the weights from high to low, or an item can be counted repeatedly.',
    key: 'One-dimensional table, weights descending.',
    task: 'return the greatest total value that fits.',
    t: [[[[1, 1], [3, 4], [4, 5], [5, 7]], 7, 9], [[], 10, 0], [[[5, 10]], 4, 0], [[[2, 3], [3, 4], [4, 5], [5, 6]], 5, 7]],
    jsSol: `const best = new Array(capacity + 1).fill(0);
for (const [w, v] of items) {
  for (let c = capacity; c >= w; c--) best[c] = Math.max(best[c], best[c - w] + v);
}
return best[capacity];`,
    pySol: `best = [0] * (capacity + 1)
for w, v in items:
    for c in range(capacity, w - 1, -1):
        best[c] = max(best[c], best[c - w] + v)
return best[capacity]`,
    hint: 'For each item loop c from capacity down to its weight: best[c] = max(best[c], best[c − weight] + value).' });

  A({ title: 'Edit distance (Levenshtein)', js: 'editDistance', py: 'edit_distance', params: 'a, b',
    idea: 'How different are two words? The <b>edit distance</b> is the fewest single-character edits (insert, delete or replace) to turn one into the other. Spell checkers, “did you mean…?”, DNA comparison and diff tools all use it. Table <code>t[i][j]</code> = distance between the first i letters of a and the first j letters of b. The edges are simple (<code>t[i][0] = i</code>, <code>t[0][j] = j</code>). Inside: if the letters match take the diagonal; otherwise 1 + the smallest of up, left and diagonal.',
    ex: '“kitten” → “sitting” takes 3 edits',
    warn: 'Replacing a letter costs 1, just like inserting or deleting.',
    key: 'Fill a table: match = diagonal, else 1 + min of three neighbours.',
    task: 'return the edit distance between <code>a</code> and <code>b</code>.',
    t: [['kitten', 'sitting', 3], ['', 'abc', 3], ['abc', 'abc', 0], ['flaw', 'lawn', 2], ['intention', 'execution', 5]],
    jsSol: `const t = [];
for (let i = 0; i <= a.length; i++) { t.push(new Array(b.length + 1).fill(0)); t[i][0] = i; }
for (let j = 0; j <= b.length; j++) t[0][j] = j;
for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= b.length; j++) {
    t[i][j] = a[i - 1] === b[j - 1] ? t[i - 1][j - 1] : 1 + Math.min(t[i - 1][j], t[i][j - 1], t[i - 1][j - 1]);
  }
}
return t[a.length][b.length];`,
    pySol: `t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(len(a) + 1):
    t[i][0] = i
for j in range(len(b) + 1):
    t[0][j] = j
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            t[i][j] = t[i - 1][j - 1]
        else:
            t[i][j] = 1 + min(t[i - 1][j], t[i][j - 1], t[i - 1][j - 1])
return t[len(a)][len(b)]`,
    hint: 'First row and column count up. Then fill each cell from its three neighbours.' });

  A({ title: 'Longest increasing subsequence', js: 'lisLength', py: 'lis_length', params: 'nums',
    idea: 'In a list of numbers, pick some (keeping their order, gaps allowed) so that they strictly increase. How long can that chain be? This appears in version histories, patience sorting and stock charts. A simple dynamic programme: <code>best[i]</code> is the longest chain <b>ending at</b> position i = 1 + the largest <code>best[j]</code> for earlier j with <code>nums[j] &lt; nums[i]</code>. The answer is the biggest value in <code>best</code>.',
    ex: '[10, 9, 2, 5, 3, 7, 101, 18] → 4 (for example 2, 3, 7, 101)',
    warn: 'Equal numbers do not count as increasing.',
    key: 'best[i] looks back at all smaller earlier values.',
    task: 'return the length of the longest strictly increasing subsequence (0 for an empty list).',
    t: [[[10, 9, 2, 5, 3, 7, 101, 18], 4], [[], 0], [[1, 2, 3], 3], [[3, 2, 1], 1], [[0, 1, 0, 3, 2, 3], 4], [[5, 5, 5], 1]],
    jsSol: `const best = nums.map(() => 1);
let top = 0;
for (let i = 0; i < nums.length; i++) {
  for (let j = 0; j < i; j++) if (nums[j] < nums[i] && best[j] + 1 > best[i]) best[i] = best[j] + 1;
  if (best[i] > top) top = best[i];
}
return top;`,
    pySol: `best = [1] * len(nums)
top = 0
for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i] and best[j] + 1 > best[i]:
            best[i] = best[j] + 1
    if best[i] > top:
        top = best[i]
return top`,
    hint: 'best starts as all 1s. For each i, look at every earlier smaller value j and take best[j] + 1.' });

  A({ title: 'Depth of a binary tree', js: 'maxDepth', py: 'max_depth', params: 'tree',
    idea: 'File systems, HTML documents, menus and decision trees are <b>trees</b>. A binary tree node here is a list <code>[value, left, right]</code>, and an empty tree is <code>[]</code>. The <b>depth</b> is the number of nodes on the longest path from the root down. <b>Recursion</b> matches the shape: the depth of a tree is 1 plus the larger depth of its two children, and an empty tree has depth 0.',
    ex: '[1, [2, [], []], [3, [], []]] has depth 2',
    warn: 'The base case is the empty list.',
    key: 'depth(tree) = 1 + max(depth(left), depth(right)).',
    task: 'return the depth of the tree.',
    t: [[[], 0], [[1, [], []], 1], [[1, [2, [], []], []], 2], [[1, [2, [4, [], []], []], [3, [], []]], 3], [[1, [], [2, [], [3, [], []]]], 3]],
    jsSol: `function depth(t) {
  if (t.length === 0) return 0;
  return 1 + Math.max(depth(t[1]), depth(t[2]));
}
return depth(tree);`,
    pySol: `def depth(t):
    if len(t) == 0:
        return 0
    return 1 + max(depth(t[1]), depth(t[2]))
return depth(tree)`,
    hint: 'A recursive helper: empty → 0, otherwise 1 + the larger of the two children’s depths.' });

  A({ title: 'Calculator with operator precedence', js: 'evalExpr', py: 'eval_expr', params: 'text',
    idea: 'Evaluate <code>2+3*4</code> and you must get 14, not 20: multiplication binds tighter than addition, and brackets override everything. A <b>recursive-descent parser</b> mirrors the grammar with three functions: <b>expression</b> (terms joined by + and −), <b>term</b> (factors joined by × and ÷) and <b>factor</b> (a number or a bracketed expression). Each function calls the next-tighter one. Spreadsheets, search boxes and rule engines use exactly this.',
    ex: '<code>(2+3)*4</code> = 20; <code>10-4-3</code> = 3 (subtract left to right)',
    warn: 'Ignore spaces. Only whole numbers, + − * / and brackets appear. Never use eval() on untrusted text.',
    key: 'expression → term → factor, looping on the operators of each level.',
    task: 'return the value of the arithmetic expression.',
    t: [['2+3*4', 14], ['(2+3)*4', 20], ['10-4-3', 3], ['2*(3+4)*5', 70], ['8/2/2', 2], [' 7 ', 7], ['2*3+4*5', 26]],
    jsSol: `const s = text.split(' ').join('');
let i = 0;
function expr() {
  let v = term();
  while (i < s.length && (s[i] === '+' || s[i] === '-')) { const op = s[i++]; const r = term(); v = op === '+' ? v + r : v - r; }
  return v;
}
function term() {
  let v = factor();
  while (i < s.length && (s[i] === '*' || s[i] === '/')) { const op = s[i++]; const r = factor(); v = op === '*' ? v * r : v / r; }
  return v;
}
function factor() {
  if (s[i] === '(') { i++; const v = expr(); i++; return v; }
  const j = i;
  while (i < s.length && s[i] >= '0' && s[i] <= '9') i++;
  return Number(s.slice(j, i));
}
return expr();`,
    pySol: `s = text.replace(' ', '')
pos = [0]
def expr():
    v = term()
    while pos[0] < len(s) and s[pos[0]] in '+-':
        op = s[pos[0]]
        pos[0] += 1
        r = term()
        v = v + r if op == '+' else v - r
    return v
def term():
    v = factor()
    while pos[0] < len(s) and s[pos[0]] in '*/':
        op = s[pos[0]]
        pos[0] += 1
        r = factor()
        v = v * r if op == '*' else v / r
    return v
def factor():
    if s[pos[0]] == '(':
        pos[0] += 1
        v = expr()
        pos[0] += 1
        return v
    j = pos[0]
    while pos[0] < len(s) and s[pos[0]].isdigit():
        pos[0] += 1
    return int(s[j:pos[0]])
r = expr()
return int(r) if r == int(r) else r`,
    hint: 'Three functions sharing a position counter: expr handles + and −, term handles * and /, factor handles numbers and brackets.' });

  A({ title: 'Integer to Roman numerals', js: 'intToRoman', py: 'int_to_roman', params: 'n',
    idea: 'Roman numerals are built greedily from the biggest symbol down: M=1000, CM=900, D=500, CD=400, C=100, XC=90, L=50, XL=40, X=10, IX=9, V=5, IV=4, I=1. Keep a table of (value, symbol) pairs from large to small; for each pair, subtract the value from the number and write its symbol as many times as it fits. The subtractive forms (CM, CD, XC, XL, IX, IV) are in the table so no special cases are needed.',
    ex: '1994 → <code>MCMXCIV</code>; 58 → <code>LVIII</code>',
    warn: 'Valid for 1 to 3999.',
    key: 'A table from big to small, repeated subtraction.',
    task: 'return the Roman numeral for <code>n</code>.',
    t: [[1994, 'MCMXCIV'], [4, 'IV'], [9, 'IX'], [58, 'LVIII'], [3999, 'MMMCMXCIX'], [1, 'I']],
    jsSol: `const table = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
let out = '';
for (const [v, s] of table) while (n >= v) { out += s; n -= v; }
return out;`,
    pySol: `table = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
out = ''
for v, s in table:
    while n >= v:
        out += s
        n -= v
return out`,
    hint: 'For each (value, symbol) from largest: while n ≥ value, append the symbol and subtract.' });

  A({ title: 'Run-length encoding', js: 'runLength', py: 'run_length', params: 'text',
    idea: '<b>Run-length encoding</b> compresses repeated characters: <code>aaabcc</code> becomes <code>a3b1c2</code> (each character followed by how many times it repeats in a row). Early fax machines, image formats and log compression use it. It works well on long runs and badly on text without repeats (it can even double the size).',
    ex: '<code>aabbaa</code> → <code>a2b2a2</code> (runs are only consecutive)',
    warn: 'Write the count even when it is 1.',
    key: 'Walk the text, counting while the character stays the same.',
    task: 'return the run-length encoded text.',
    t: [['aaabcc', 'a3b1c2'], ['', ''], ['z', 'z1'], ['aabbaa', 'a2b2a2'], ['xxxxxxxxxxxx', 'x12']],
    jsSol: `let out = '', i = 0;
while (i < text.length) {
  let j = i;
  while (j < text.length && text[j] === text[i]) j++;
  out += text[i] + (j - i);
  i = j;
}
return out;`,
    pySol: `out = ''
i = 0
while i < len(text):
    j = i
    while j < len(text) and text[j] == text[i]:
        j += 1
    out += text[i] + str(j - i)
    i = j
return out`,
    hint: 'At position i, move j forward while the same character repeats. Output the character and j − i.' });

  A({ title: 'Walk a matrix in a spiral', js: 'spiralOrder', py: 'spiral_order', params: 'matrix',
    idea: 'Read a grid starting at the top-left corner, go right along the top row, down the right column, left along the bottom row, up the left column, then repeat inside the smaller rectangle. Keep four <b>boundaries</b> (top, bottom, left, right) and move each one inward after finishing its edge. Image processing, terminal drawing and game boards use this pattern.',
    ex: '[[1,2,3],[4,5,6],[7,8,9]] → 1,2,3,6,9,8,7,4,5',
    warn: 'Check the boundaries again before the bottom row and the left column, so single rows and columns are not read twice.',
    key: 'Four shrinking boundaries.',
    task: 'return the values in spiral order.',
    t: [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 3, 6, 9, 8, 7, 4, 5]], [[[1, 2], [3, 4]], [1, 2, 4, 3]], [[[1]], [1]], [[[1, 2, 3, 4]], [1, 2, 3, 4]], [[[1], [2], [3]], [1, 2, 3]], [[], []]],
    jsSol: `const out = [];
if (matrix.length === 0) return out;
let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
while (top <= bottom && left <= right) {
  for (let c = left; c <= right; c++) out.push(matrix[top][c]);
  top++;
  for (let r = top; r <= bottom; r++) out.push(matrix[r][right]);
  right--;
  if (top <= bottom) { for (let c = right; c >= left; c--) out.push(matrix[bottom][c]); bottom--; }
  if (left <= right) { for (let r = bottom; r >= top; r--) out.push(matrix[r][left]); left++; }
}
return out;`,
    pySol: `out = []
if len(matrix) == 0:
    return out
top = 0
bottom = len(matrix) - 1
left = 0
right = len(matrix[0]) - 1
while top <= bottom and left <= right:
    for c in range(left, right + 1):
        out.append(matrix[top][c])
    top += 1
    for r in range(top, bottom + 1):
        out.append(matrix[r][right])
    right -= 1
    if top <= bottom:
        for c in range(right, left - 1, -1):
            out.append(matrix[bottom][c])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1):
            out.append(matrix[r][left])
        left += 1
return out`,
    hint: 'Four loops (right, down, left, up), each followed by moving that boundary inward; guard the last two with a check.' });

  A({ title: 'Sieve of Eratosthenes', js: 'primesUpTo', py: 'primes_up_to', params: 'n',
    idea: 'The ancient <b>sieve</b> finds all primes up to n quickly. Write down 2 to n. Take the smallest number not crossed out (it is prime), cross out all its multiples starting from its square, and repeat. Hash functions, cryptography and puzzles use primes. It is much faster than testing every number separately.',
    ex: 'primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29',
    warn: '0 and 1 are not prime. You only need to sieve with numbers up to √n.',
    key: 'A list of true/false flags; cross out multiples.',
    task: 'return the list of primes that are ≤ <code>n</code>.',
    t: [[10, [2, 3, 5, 7]], [1, []], [2, [2]], [30, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]], [20, [2, 3, 5, 7, 11, 13, 17, 19]]],
    jsSol: `if (n < 2) return [];
const is = new Array(n + 1).fill(true);
is[0] = is[1] = false;
for (let i = 2; i * i <= n; i++) {
  if (is[i]) for (let j = i * i; j <= n; j += i) is[j] = false;
}
const out = [];
for (let i = 2; i <= n; i++) if (is[i]) out.push(i);
return out;`,
    pySol: `if n < 2:
    return []
is_p = [True] * (n + 1)
is_p[0] = False
is_p[1] = False
i = 2
while i * i <= n:
    if is_p[i]:
        for j in range(i * i, n + 1, i):
            is_p[j] = False
    i += 1
return [i for i in range(2, n + 1) if is_p[i]]`,
    hint: 'is[i] starts true. For each prime i, mark i*i, i*i+i, … as false. Collect the true ones.' });

  A({ title: 'Group anagrams', js: 'anagramGroups', py: 'anagram_groups', params: 'words',
    idea: 'Two words are <b>anagrams</b> if they use the same letters (“listen” and “silent”). To group them, give every word a <b>canonical key</b>: its letters sorted. Words with the same key belong together. This “normalise, then group in a dictionary” pattern is everywhere: duplicate detection, spell-check suggestions and cache keys. Return each group sorted, and the groups sorted by their first word.',
    ex: '[eat, tea, tan, ate, nat, bat] → [[ate, eat, tea], [bat], [nat, tan]]',
    warn: 'Sort inside each group and sort the list of groups.',
    key: 'key = sorted letters; dictionary of key → list.',
    task: 'return the sorted list of sorted groups.',
    t: [[['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]], [[], []], [['a'], [['a']]], [['listen', 'silent', 'enlist', 'google', 'gogole'], [['enlist', 'listen', 'silent'], ['gogole', 'google']]]],
    jsSol: `const groups = {};
for (const w of words) {
  const key = [...w].sort().join('');
  (groups[key] = groups[key] || []).push(w);
}
return Object.values(groups).map(g => g.sort()).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));`,
    pySol: `groups = {}
for w in words:
    key = ''.join(sorted(w))
    groups.setdefault(key, []).append(w)
return sorted([sorted(g) for g in groups.values()], key=lambda g: g[0])`,
    hint: 'Use the sorted letters as the dictionary key, then sort each group and the list of groups.' });

  A({ title: 'Find free time between meetings', js: 'freeSlots', py: 'free_slots', params: 'busy, start, end',
    idea: 'A calendar app has busy blocks <code>[from, to]</code> (hours or minutes, any order, possibly overlapping) and a working window <code>[start, end]</code>. Report the <b>free gaps</b> inside the window. Sort the busy blocks by start time and sweep: keep a pointer <code>cur</code> for “free from here”; a block that starts after <code>cur</code> leaves a gap; then move <code>cur</code> to the furthest end seen.',
    ex: 'busy 9–10 and 12–13 in the window 8–17 leave 8–9, 10–12 and 13–17 free',
    warn: 'Only report gaps that lie inside the window, and never an empty gap.',
    key: 'Sort, then sweep with a “free from” pointer.',
    task: 'return a list of <code>[from, to]</code> free gaps in order.',
    t: [[[[9, 10], [12, 13]], 8, 17, [[8, 9], [10, 12], [13, 17]]], [[], 0, 5, [[0, 5]]], [[[0, 10]], 0, 10, []], [[[1, 3], [2, 4]], 0, 6, [[0, 1], [4, 6]]], [[[5, 7]], 0, 5, [[0, 5]]]],
    jsSol: `const free = [];
let cur = start;
for (const [a, b] of [...busy].sort((x, y) => x[0] - y[0])) {
  if (a > cur && cur < end) free.push([cur, Math.min(a, end)]);
  cur = Math.max(cur, b);
}
if (cur < end) free.push([cur, end]);
return free;`,
    pySol: `free = []
cur = start
for a, b in sorted(busy, key=lambda p: p[0]):
    if a > cur and cur < end:
        free.append([cur, min(a, end)])
    cur = max(cur, b)
if cur < end:
    free.append([cur, end])
return free`,
    hint: 'cur = start. For each sorted block: if it starts after cur, there is a gap; then cur = max(cur, block end). Add the last gap to end.' });

  A({ title: 'Greatest common divisor of a list', js: 'gcdList', py: 'gcd_list', params: 'nums',
    idea: 'The <b>greatest common divisor</b> is the largest number that divides all of them. <b>Euclid’s algorithm</b> (over 2,000 years old) finds it for two numbers: replace (a, b) by (b, a mod b) until b is 0; the answer is a. For a list, fold it: gcd of the first two, then that with the third, and so on. It reduces fractions, finds tile sizes and keeps animation timings in step.',
    ex: 'gcd(12, 18, 24) = 6; gcd(17, 5) = 1',
    warn: 'gcd(0, x) is x.',
    key: 'Combine pairs with Euclid’s remainder trick.',
    task: 'return the greatest common divisor of all numbers in the list.',
    t: [[[12, 18, 24], 6], [[7], 7], [[17, 5], 1], [[0, 5], 5], [[100, 75, 50, 25], 25]],
    jsSol: `const g = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
return nums.reduce((acc, x) => g(acc, x), 0);`,
    pySol: `def g(a, b):
    while b:
        a, b = b, a % b
    return a
acc = 0
for x in nums:
    acc = g(acc, x)
return acc`,
    hint: 'Define g(a, b) with a loop: while b ≠ 0, set (a, b) = (b, a % b). Fold it over the list starting from 0.' });

  A({ title: 'Add two binary numbers', js: 'binaryAdd', py: 'binary_add', params: 'a, b',
    idea: 'Computers add in binary: 0+0=0, 0+1=1, 1+1=<b>10</b> (write 0, carry 1). Add two numbers given as text like <code>"1010"</code> and <code>"1011"</code> by working from the <b>rightmost</b> digit with a <b>carry</b>. At each position the sum is digit a + digit b + carry; write sum mod 2 and carry sum ÷ 2 into the next position. If a carry remains at the end, put a 1 in front.',
    ex: '<code>1010</code> + <code>1011</code> = <code>10101</code> (10 + 11 = 21)',
    warn: 'The strings can have different lengths. Do not use the language’s big-number conversion: do the carry yourself.',
    key: 'Right to left with a carry.',
    task: 'return the binary sum as text.',
    t: [['11', '1', '100'], ['0', '0', '0'], ['1010', '1011', '10101'], ['1', '111', '1000'], ['101', '10', '111']],
    jsSol: `let i = a.length - 1, j = b.length - 1, carry = 0, out = '';
while (i >= 0 || j >= 0 || carry) {
  const sum = (i >= 0 ? Number(a[i--]) : 0) + (j >= 0 ? Number(b[j--]) : 0) + carry;
  out = (sum % 2) + out;
  carry = Math.floor(sum / 2);
}
return out || '0';`,
    pySol: `i = len(a) - 1
j = len(b) - 1
carry = 0
out = ''
while i >= 0 or j >= 0 or carry:
    s = carry
    if i >= 0:
        s += int(a[i])
        i -= 1
    if j >= 0:
        s += int(b[j])
        j -= 1
    out = str(s % 2) + out
    carry = s // 2
return out or '0'`,
    hint: 'Loop from the right ends; add the two digits and the carry; prepend sum % 2; carry = sum // 2.' });
})();

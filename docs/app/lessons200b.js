/* ===================== Interview Patterns II: trees, lists, graphs, dynamic programming (Nova Code Forge 20.0) ===================== */
(() => {
  const F = window.__F199;
  const I = o => F(Object.assign({ track: 'Interview Patterns', pre: 'iv-' }, o));
  const T = (val, left = null, right = null) => ({ val, left, right });
  const L = (...v) => v.reduceRight((next, val) => ({ val, next }), null);
  const treeNote = 'A tree node is an object (dictionary) with <code>val</code>, <code>left</code> and <code>right</code>; an empty tree is <code>null</code> (<code>None</code>).';
  const A = T(3, T(9), T(20, T(15), T(7)));

  I({ title: 'Tree depth: recursion on structure', js: 'maxDepth', py: 'max_depth', params: 'tree',
    idea: '<b>Pattern: recursion mirrors the data.</b> A tree is a root plus two smaller trees. So: the depth of an empty tree is 0; otherwise it is 1 + the larger depth of the two children. Cost: O(n), one visit per node. ' + treeNote,
    ex: 'depth(null) = 0\ndepth(leaf) = 1 + max(0, 0) = 1\ndepth(3 → 9, 20 → 15, 7) = 3',
    warn: 'Missing the base case (empty tree) gives a crash on <code>null.left</code>.',
    key: 'Base case for the empty tree, then combine the answers for the children.',
    task: 'return the number of levels in the tree (0 for an empty tree).',
    t: [[null, 0], [T(1), 1], [A, 3], [T(1, T(2, T(3)), null), 3]],
    jsSol: `if (!tree) return 0;
return 1 + Math.max(maxDepth(tree.left), maxDepth(tree.right));`,
    pySol: `if tree is None:
    return 0
return 1 + max(max_depth(tree["left"]), max_depth(tree["right"]))`,
    hint: '0 for null, else 1 + max of the two children.' });

  I({ title: 'Level order: breadth-first on a tree', js: 'levelOrder', py: 'level_order', params: 'tree',
    idea: '<b>Pattern: queue, one level at a time.</b> Put the root in a queue. Repeat: take everything currently in the queue (that is one level), record the values, and queue their children. Cost: O(n). ' + treeNote,
    ex: 'A: 3 → (9, 20 → (15, 7))\nlevels: [3], [9, 20], [15, 7]',
    warn: 'Take the queue’s length <i>before</i> the inner loop; it changes while you add children.',
    key: 'Breadth-first = queue. Process a level by looping for the current queue size.',
    task: 'return a list of levels, each a list of values from left to right ([] for an empty tree).',
    t: [[null, []], [T(1), [[1]]], [A, [[3], [9, 20], [15, 7]]], [T(1, T(2), null), [[1], [2]]]],
    jsSol: `if (!tree) return [];
const out = [];
let queue = [tree];
while (queue.length) {
  out.push(queue.map(n => n.val));
  queue = queue.flatMap(n => [n.left, n.right].filter(Boolean));
}
return out;`,
    pySol: `if tree is None:
    return []
out = []
queue = [tree]
while queue:
    out.append([n["val"] for n in queue])
    queue = [c for n in queue for c in (n["left"], n["right"]) if c is not None]
return out`,
    hint: 'Each loop: record the values of the current level, then build the next level from the children.' });

  I({ title: 'Is it a binary search tree?', js: 'isValidBst', py: 'is_valid_bst', params: 'tree',
    idea: '<b>Pattern: pass bounds down.</b> In a binary search tree every value in the left subtree is smaller than the node, every value in the right is larger — <i>all the way down</i>, not just for direct children. So carry an allowed range (low, high) down the recursion and shrink it. Cost: O(n). ' + treeNote,
    ex: '5 → left 4, right 6 → (6’s left is 3)\n3 sits in the right subtree of 5, so it must be > 5: invalid',
    warn: 'Checking only parent vs child misses the case above. Duplicates are not allowed here (use strict comparisons).',
    key: 'A rule that applies to a whole subtree must be passed down as a range.',
    task: 'return true if the tree is a valid binary search tree (left &lt; node &lt; right everywhere). An empty tree is valid.',
    t: [[null, true], [T(2, T(1), T(3)), true], [T(5, T(1), T(4, T(3), T(6))), false], [T(5, T(4), T(6, T(3), T(7))), false], [T(2, T(2), null), false]],
    jsSol: `const ok = (n, lo, hi) => !n || (n.val > lo && n.val < hi && ok(n.left, lo, n.val) && ok(n.right, n.val, hi));
return ok(tree, -Infinity, Infinity);`,
    pySol: `def ok(n, lo, hi):
    if n is None:
        return True
    return lo < n["val"] < hi and ok(n["left"], lo, n["val"]) and ok(n["right"], n["val"], hi)
return ok(tree, float("-inf"), float("inf"))`,
    hint: 'ok(node, lo, hi): node.val must be strictly between lo and hi; left gets (lo, val), right gets (val, hi).' });

  I({ title: 'Root-to-leaf path sum', js: 'hasPathSum', py: 'has_path_sum', params: 'tree, target',
    idea: '<b>Pattern: subtract as you descend.</b> Instead of tracking the running total, subtract each value from the target on the way down. At a <i>leaf</i> (no children) the path works if what remains equals that leaf’s value. ' + treeNote,
    ex: '5 → 4 → 11 → 2 sums to 22: remaining 22 → 17 → 13 → 2 → at leaf 2 remaining equals 2 ✓',
    warn: 'A path must end at a <b>leaf</b>. A node with one child is not a leaf.',
    key: 'Pass the remaining work down the recursion; test it at the leaves.',
    task: 'return true if some path from the root to a leaf has values adding up to target. An empty tree has no path.',
    t: [[T(5, T(4, T(11, T(7), T(2))), T(8, T(13), T(4, null, T(1)))), 22, true], [T(5, T(4, T(11, T(7), T(2))), T(8, T(13), T(4, null, T(1)))), 26, true], [T(5, T(4)), 5, false], [null, 0, false]],
    jsSol: `if (!tree) return false;
if (!tree.left && !tree.right) return tree.val === target;
const rest = target - tree.val;
return hasPathSum(tree.left, rest) || hasPathSum(tree.right, rest);`,
    pySol: `if tree is None:
    return False
if tree["left"] is None and tree["right"] is None:
    return tree["val"] == target
rest = target - tree["val"]
return has_path_sum(tree["left"], rest) or has_path_sum(tree["right"], rest)`,
    hint: 'At a leaf compare val to target; otherwise recurse into both children with target - val.' });

  I({ title: 'Lowest common ancestor in a BST', js: 'lcaBst', py: 'lca_bst', params: 'tree, p, q',
    idea: '<b>Pattern: use the ordering.</b> In a binary search tree, if both p and q are smaller than the node, the answer is in the left subtree; if both are larger, in the right. Otherwise they split here (or one equals this node), so this node is the lowest common ancestor. Cost: O(height). ' + treeNote,
    ex: 'root 6; p = 2, q = 8 → 2 < 6 < 8 → they split at 6 → answer 6\np = 3, q = 5 → both between 2 and 6, go down to 4 → split → answer 4',
    warn: 'A node can be its own ancestor: lca(2, 4) is 2.',
    key: 'Sorted structure lets you walk straight to the answer instead of searching.',
    task: 'return the value of the lowest common ancestor of the values p and q (both exist in the tree).',
    t: [[T(6, T(2, T(0), T(4, T(3), T(5))), T(8, T(7), T(9))), 2, 8, 6], [T(6, T(2, T(0), T(4, T(3), T(5))), T(8, T(7), T(9))), 2, 4, 2], [T(6, T(2, T(0), T(4, T(3), T(5))), T(8, T(7), T(9))), 3, 5, 4], [T(6, T(2, T(0), T(4, T(3), T(5))), T(8, T(7), T(9))), 7, 9, 8]],
    jsSol: `let n = tree;
while (n) {
  if (p < n.val && q < n.val) n = n.left;
  else if (p > n.val && q > n.val) n = n.right;
  else return n.val;
}
return null;`,
    pySol: `n = tree
while n is not None:
    if p < n["val"] and q < n["val"]:
        n = n["left"]
    elif p > n["val"] and q > n["val"]:
        n = n["right"]
    else:
        return n["val"]
return None`,
    hint: 'Go left if both are smaller, right if both are larger, otherwise return the current value.' });

  I({ title: 'Reverse a linked list', js: 'reverseList', py: 'reverse_list', params: 'head',
    idea: '<b>Pattern: three pointers.</b> A linked list node holds a value and a link to the next node. To reverse, walk the list and flip each link to point backwards. Keep <code>prev</code> (already reversed part), the current node, and save <code>next</code> before you overwrite the link. Cost: O(n) time, O(1) space. A node is <code>{val, next}</code>; the end is <code>null</code> (<code>None</code>).',
    ex: '1 → 2 → 3 → null\nafter: 3 → 2 → 1 → null',
    warn: 'Overwriting <code>cur.next</code> before saving the old next node loses the rest of the list.',
    key: 'Save the next node, flip the link, step forward.',
    task: 'return the head of the reversed list.',
    t: [[L(1, 2, 3), L(3, 2, 1)], [L(1), L(1)], [null, null], [L(1, 2), L(2, 1)]],
    jsSol: `let prev = null, cur = head;
while (cur) {
  const next = cur.next;
  cur.next = prev;
  prev = cur;
  cur = next;
}
return prev;`,
    pySol: `prev, cur = None, head
while cur is not None:
    nxt = cur["next"]
    cur["next"] = prev
    prev = cur
    cur = nxt
return prev`,
    hint: 'Loop: save next, point cur.next at prev, move prev and cur forward.' });

  I({ title: 'Middle of a linked list: slow and fast', js: 'middleValue', py: 'middle_value', params: 'head',
    idea: '<b>Pattern: fast and slow pointers.</b> Move <code>slow</code> one step and <code>fast</code> two steps at a time. When fast reaches the end, slow is at the middle, without ever knowing the length. The same trick detects cycles: in a loop, fast eventually laps slow. Cost: O(n), O(1) space.',
    ex: '1 → 2 → 3 → 4 → 5: slow ends at 3\n1 → 2 → 3 → 4: slow ends at 3 (the second middle)',
    warn: 'Loop while <code>fast</code> and <code>fast.next</code> both exist, or you read past the end.',
    key: 'Two speeds find the middle (and cycles) in one pass.',
    task: 'return the value of the middle node (the second of two when the length is even).',
    t: [[L(1, 2, 3, 4, 5), 3], [L(1, 2, 3, 4), 3], [L(7), 7], [L(1, 2), 2]],
    jsSol: `let slow = head, fast = head;
while (fast && fast.next) {
  slow = slow.next;
  fast = fast.next.next;
}
return slow.val;`,
    pySol: `slow = fast = head
while fast is not None and fast["next"] is not None:
    slow = slow["next"]
    fast = fast["next"]["next"]
return slow["val"]`,
    hint: 'slow moves 1, fast moves 2; stop when fast or fast.next is null.' });

  I({ title: 'Merge two sorted lists', js: 'mergeTwoLists', py: 'merge_two_lists', params: 'a, b',
    idea: '<b>Pattern: dummy head.</b> Start with a fake first node so you never special-case the empty result. Repeatedly attach the smaller front node of the two lists to the tail, then attach whatever remains. Cost: O(n + m), O(1) extra space. Return <code>dummy.next</code>.',
    ex: '1 → 3 and 2 → 4  gives  1 → 2 → 3 → 4',
    warn: 'When one list runs out, link the tail straight to the other list; do not copy it.',
    key: 'A dummy head removes the “is the result empty yet?” special case.',
    task: 'merge two sorted linked lists into one sorted list and return its head (nodes are <code>{val, next}</code>).',
    t: [[L(1, 2, 4), L(1, 3, 4), L(1, 1, 2, 3, 4, 4)], [null, L(0), L(0)], [null, null, null], [L(5), L(1, 2), L(1, 2, 5)]],
    jsSol: `const dummy = { val: 0, next: null };
let tail = dummy;
while (a && b) {
  if (a.val <= b.val) { tail.next = a; a = a.next; }
  else { tail.next = b; b = b.next; }
  tail = tail.next;
}
tail.next = a || b;
return dummy.next;`,
    pySol: `dummy = {"val": 0, "next": None}
tail = dummy
while a is not None and b is not None:
    if a["val"] <= b["val"]:
        tail["next"] = a
        a = a["next"]
    else:
        tail["next"] = b
        b = b["next"]
    tail = tail["next"]
tail["next"] = a if a is not None else b
return dummy["next"]`,
    hint: 'Compare the fronts, attach the smaller one to tail, advance; finally attach the leftover list.' });

  I({ title: 'Count the islands: flood fill', js: 'numIslands', py: 'num_islands', params: 'grid',
    idea: '<b>Pattern: flood fill on a grid.</b> A grid is a graph: each cell connects to its up, down, left and right neighbours. Scan every cell; when you find unvisited land (1), count one island and “sink” the whole connected piece by visiting all its land cells (depth-first with an explicit stack). Cost: O(rows × columns).',
    ex: '1 1 0\n0 1 0   → one island (all the 1s touch)\n0 0 1   → a second island (only a diagonal link, which does not count)',
    warn: 'Mark cells visited when you push them, and check bounds before reading a neighbour.',
    key: 'Grid + “connected pieces” = flood fill from each unvisited cell.',
    task: 'grid holds 1 (land) and 0 (water). Return the number of islands, where land joins only up, down, left or right.',
    t: [[[[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]], 2], [[[1, 1, 1], [0, 1, 0], [1, 1, 1]], 1], [[[0]], 0], [[[1, 0, 1], [0, 1, 0], [1, 0, 1]], 5]],
    jsSol: `const g = grid.map(r => [...r]);
let count = 0;
for (let r = 0; r < g.length; r++) for (let c = 0; c < g[0].length; c++) {
  if (g[r][c] !== 1) continue;
  count++;
  g[r][c] = 0;
  const stack = [[r, c]];
  while (stack.length) {
    const [y, x] = stack.pop();
    for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ny = y + dy, nx = x + dx;
      if (ny >= 0 && ny < g.length && nx >= 0 && nx < g[0].length && g[ny][nx] === 1) { g[ny][nx] = 0; stack.push([ny, nx]); }
    }
  }
}
return count;`,
    pySol: `g = [list(row) for row in grid]
count = 0
for r in range(len(g)):
    for c in range(len(g[0])):
        if g[r][c] != 1:
            continue
        count += 1
        g[r][c] = 0
        stack = [(r, c)]
        while stack:
            y, x = stack.pop()
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ny, nx = y + dy, x + dx
                if 0 <= ny < len(g) and 0 <= nx < len(g[0]) and g[ny][nx] == 1:
                    g[ny][nx] = 0
                    stack.append((ny, nx))
return count`,
    hint: 'For each unvisited 1: count += 1, then visit every connected 1 with a stack, setting visited cells to 0.' });

  I({ title: 'Course schedule: topological order', js: 'canFinish', py: 'can_finish', params: 'n, prereqs',
    idea: '<b>Pattern: topological sort (Kahn’s algorithm).</b> “B before A” is an arrow B → A. Count each node’s incoming arrows. Repeatedly take a node with zero incoming arrows, “finish” it, and remove its outgoing arrows. If you finish all n nodes there is a valid order; if some remain, there is a <b>cycle</b>. Cost: O(n + edges).',
    ex: '2 courses, [[1, 0]] (take 0 before 1) → order 0, 1 ✓\n[[1, 0], [0, 1]] → each needs the other → cycle ✗',
    warn: 'The pair [a, b] here means <i>b must come before a</i>.',
    key: 'Dependencies = a directed graph; no valid order exactly when there is a cycle.',
    task: 'courses are 0..n-1. Each [a, b] means b must be taken before a. Return true if all courses can be completed.',
    t: [[2, [[1, 0]], true], [2, [[1, 0], [0, 1]], false], [4, [[1, 0], [2, 1], [3, 2]], true], [3, [], true], [3, [[0, 1], [1, 2], [2, 0]], false]],
    jsSol: `const indeg = new Array(n).fill(0), next = Array.from({ length: n }, () => []);
for (const [a, b] of prereqs) { next[b].push(a); indeg[a]++; }
const queue = [];
for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i);
let done = 0;
while (queue.length) {
  const x = queue.shift();
  done++;
  for (const y of next[x]) if (--indeg[y] === 0) queue.push(y);
}
return done === n;`,
    pySol: `from collections import deque
indeg = [0] * n
nxt = [[] for _ in range(n)]
for a, b in prereqs:
    nxt[b].append(a)
    indeg[a] += 1
queue = deque(i for i in range(n) if indeg[i] == 0)
done = 0
while queue:
    x = queue.popleft()
    done += 1
    for y in nxt[x]:
        indeg[y] -= 1
        if indeg[y] == 0:
            queue.append(y)
return done == n`,
    hint: 'Build in-degrees; repeatedly remove zero-in-degree nodes; compare the number removed with n.' });

  I({ title: 'Connected components: union-find', js: 'countComponents', py: 'count_components', params: 'n, edges',
    idea: '<b>Pattern: union-find (disjoint sets).</b> Give every node a “parent” pointing at its group’s representative. <code>find(x)</code> follows parents to the representative (shortening the path as it goes); <code>union(a, b)</code> joins two groups. Start with n groups; every successful union reduces the count by one. Nearly O(1) per operation.',
    ex: '5 nodes, edges 0-1, 1-2, 3-4 → groups {0,1,2} and {3,4} → 2',
    warn: 'Only count a merge when the two roots differ; a repeated edge must not reduce the count twice.',
    key: 'Union-find answers “are these connected?” fast, even as connections arrive one by one.',
    task: 'return the number of connected components in an undirected graph of n nodes (0..n-1) given as a list of [a, b] edges.',
    t: [[5, [[0, 1], [1, 2], [3, 4]], 2], [5, [[0, 1], [1, 2], [2, 3], [3, 4]], 1], [4, [], 4], [3, [[0, 1], [1, 0]], 2]],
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
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb
        groups -= 1
return groups`,
    hint: 'groups starts at n; for each edge, if find(a) != find(b), join them and subtract 1.' });

  I({ title: 'Shortest path with weights: Dijkstra', js: 'cheapestPath', py: 'cheapest_path', params: 'graph, start, goal',
    idea: '<b>Pattern: Dijkstra’s algorithm.</b> With <i>weighted</i> edges (all non-negative) breadth-first search is not enough. Keep the best known distance to every node. Repeatedly pick the unvisited node with the smallest distance, lock it in, and try to improve its neighbours. This version scans for the minimum: O(V²). Real code uses a priority queue (heap) for O((V + E) log V). Games use it (and its cousin A*) for pathfinding.',
    ex: 'a→b 1, a→c 4, b→c 2, c→d 1\nbest a→d: a, b, c, d = 1 + 2 + 1 = 4 (not a, c, d = 5)',
    warn: 'It fails with negative edge weights. A node is final only when it is the smallest unvisited.',
    key: 'Always expand the cheapest unvisited node; its distance can no longer improve.',
    task: 'graph maps each node to an object (dictionary) of neighbour → cost. Return the lowest total cost from start to goal, or -1 if unreachable.',
    t: [[{ a: { b: 1, c: 4 }, b: { c: 2, d: 5 }, c: { d: 1 }, d: {} }, 'a', 'd', 4], [{ a: { b: 1, c: 4 }, b: { c: 2, d: 5 }, c: { d: 1 }, d: {} }, 'a', 'c', 3], [{ a: { b: 7 }, b: {}, c: {} }, 'a', 'c', -1], [{ a: { b: 7 }, b: {} }, 'a', 'a', 0]],
    jsSol: `const dist = {};
for (const k of Object.keys(graph)) dist[k] = Infinity;
dist[start] = 0;
const done = new Set();
while (true) {
  let node = null;
  for (const k of Object.keys(dist)) if (!done.has(k) && dist[k] < Infinity && (node === null || dist[k] < dist[node])) node = k;
  if (node === null) break;
  if (node === goal) return dist[node];
  done.add(node);
  for (const [nb, cost] of Object.entries(graph[node] || {})) {
    if (dist[node] + cost < (dist[nb] ?? Infinity)) dist[nb] = dist[node] + cost;
  }
}
return -1;`,
    pySol: `dist = {k: float("inf") for k in graph}
dist[start] = 0
done = set()
while True:
    node = None
    for k, d in dist.items():
        if k not in done and d < float("inf") and (node is None or d < dist[node]):
            node = k
    if node is None:
        break
    if node == goal:
        return dist[node]
    done.add(node)
    for nb, cost in graph.get(node, {}).items():
        if dist[node] + cost < dist.get(nb, float("inf")):
            dist[nb] = dist[node] + cost
return -1`,
    hint: 'Loop: choose the unvisited node with the smallest distance, finish it, relax its neighbours. Stop when you pick the goal.' });

  I({ title: 'Coin change: dynamic programming', js: 'coinChange', py: 'coin_change', params: 'coins, amount',
    idea: '<b>Pattern: dynamic programming.</b> A problem has overlapping sub-problems when the same smaller question recurs. Define <code>best[a]</code> = fewest coins to make amount a. Then <code>best[a] = 1 + min(best[a - coin])</code> over every coin. Fill the table from 0 upward. Cost: O(amount × coins). Greedy (“take the biggest coin”) is <b>wrong</b> for coins like [1, 3, 4] and amount 6.',
    ex: 'coins [1, 2, 5], amount 11: best[11] = 1 + best[6] = 1 + (1 + best[1]) = 3 (5 + 5 + 1)',
    warn: 'Use “infinity” for unreachable amounts, and check it before adding 1.',
    key: 'DP = define the sub-answer, write the recurrence, fill a table in order.',
    task: 'return the fewest coins that add up to amount (unlimited coins of each kind), or -1 if impossible.',
    t: [[[1, 2, 5], 11, 3], [[2], 3, -1], [[1], 0, 0], [[1, 3, 4], 6, 2], [[186, 419, 83, 408], 6249, 20]],
    jsSol: `const best = new Array(amount + 1).fill(Infinity);
best[0] = 0;
for (let a = 1; a <= amount; a++)
  for (const c of coins) if (c <= a) best[a] = Math.min(best[a], best[a - c] + 1);
return best[amount] === Infinity ? -1 : best[amount];`,
    pySol: `best = [float("inf")] * (amount + 1)
best[0] = 0
for a in range(1, amount + 1):
    for c in coins:
        if c <= a:
            best[a] = min(best[a], best[a - c] + 1)
return -1 if best[amount] == float("inf") else best[amount]`,
    hint: 'best[0] = 0; for each amount try every coin: best[a] = min(best[a], best[a - coin] + 1).' });

  I({ title: 'Longest increasing subsequence', js: 'lengthOfLis', py: 'length_of_lis', params: 'nums',
    idea: '<b>Pattern: DP over “ending at i”.</b> Let <code>len[i]</code> be the length of the longest strictly increasing subsequence that <i>ends</i> at position i. Then <code>len[i] = 1 + max(len[j])</code> for earlier j with a smaller value. The answer is the maximum of all <code>len[i]</code>. This is O(n²); a cleverer O(n log n) version keeps a sorted “tails” list. A subsequence skips elements but keeps order.',
    ex: '[10, 9, 2, 5, 3, 7, 101, 18] → 2, 5, 7, 101 has length 4',
    warn: 'A subsequence is not a substring: the items need not be neighbours. Equal values do not count as increasing.',
    key: 'Define the sub-problem as “best answer that ends here”.',
    task: 'return the length of the longest strictly increasing subsequence.',
    t: [[[10, 9, 2, 5, 3, 7, 101, 18], 4], [[0, 1, 0, 3, 2, 3], 4], [[7, 7, 7], 1], [[], 0]],
    jsSol: `const len = new Array(nums.length).fill(1);
let best = 0;
for (let i = 0; i < nums.length; i++) {
  for (let j = 0; j < i; j++) if (nums[j] < nums[i]) len[i] = Math.max(len[i], len[j] + 1);
  best = Math.max(best, len[i]);
}
return best;`,
    pySol: `length = [1] * len(nums)
best = 0
for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i]:
            length[i] = max(length[i], length[j] + 1)
    best = max(best, length[i])
return best`,
    hint: 'len[i] starts at 1; for each earlier smaller nums[j], len[i] = max(len[i], len[j] + 1).' });

  I({ title: 'Edit distance', js: 'editDistance', py: 'edit_distance', params: 'a, b',
    idea: '<b>Pattern: 2-D dynamic programming.</b> <code>d[i][j]</code> = fewest single-letter edits (insert, delete, replace) to turn the first i letters of a into the first j letters of b. If the last letters match, copy <code>d[i-1][j-1]</code>; otherwise take 1 + the cheapest of delete (<code>d[i-1][j]</code>), insert (<code>d[i][j-1]</code>), replace (<code>d[i-1][j-1]</code>). Spell-checkers and diff tools use this. O(len(a) × len(b)).',
    ex: '"horse" → "ros": replace h→r, delete r, delete e = 3 edits',
    warn: 'Fill the first row and column first: turning "" into j letters needs j inserts.',
    key: 'Two sequences → a grid of sub-answers, each cell built from three neighbours.',
    task: 'return the minimum number of insert, delete or replace operations to turn a into b.',
    t: [['horse', 'ros', 3], ['intention', 'execution', 5], ['', 'abc', 3], ['abc', 'abc', 0]],
    jsSol: `const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
for (let j = 0; j <= b.length; j++) d[0][j] = j;
for (let i = 1; i <= a.length; i++)
  for (let j = 1; j <= b.length; j++)
    d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] : 1 + Math.min(d[i - 1][j], d[i][j - 1], d[i - 1][j - 1]);
return d[a.length][b.length];`,
    pySol: `d = [[i] + [0] * len(b) for i in range(len(a) + 1)]
for j in range(len(b) + 1):
    d[0][j] = j
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            d[i][j] = d[i - 1][j - 1]
        else:
            d[i][j] = 1 + min(d[i - 1][j], d[i][j - 1], d[i - 1][j - 1])
return d[len(a)][len(b)]`,
    hint: 'Row 0 is 0..len(b), column 0 is 0..len(a); matching letters copy the diagonal, otherwise 1 + min of the three neighbours.' });

  I({ title: 'Longest common subsequence', js: 'lcsLength', py: 'lcs_length', params: 'a, b',
    idea: '<b>Pattern: 2-D DP on two sequences.</b> <code>d[i][j]</code> = longest common subsequence of the first i letters of a and first j of b. If the letters match: <code>d[i-1][j-1] + 1</code>; else the larger of <code>d[i-1][j]</code> and <code>d[i][j-1]</code>. This is how file diffs and DNA comparison work. O(len(a) × len(b)).',
    ex: '"abcde" and "ace" → "ace" is common → length 3',
    warn: 'Subsequence, not substring: letters keep their order but may have gaps.',
    key: 'On a match, extend the diagonal; on a mismatch, drop a letter from either side.',
    task: 'return the length of the longest common subsequence of a and b.',
    t: [['abcde', 'ace', 3], ['abc', 'def', 0], ['AGGTAB', 'GXTXAYB', 4], ['', 'abc', 0]],
    jsSol: `const d = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
for (let i = 1; i <= a.length; i++)
  for (let j = 1; j <= b.length; j++)
    d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
return d[a.length][b.length];`,
    pySol: `d = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            d[i][j] = d[i - 1][j - 1] + 1
        else:
            d[i][j] = max(d[i - 1][j], d[i][j - 1])
return d[len(a)][len(b)]`,
    hint: 'Equal letters: diagonal + 1. Otherwise max(up, left).' });

  I({ title: '0/1 knapsack', js: 'knapsack', py: 'knapsack', params: 'weights, values, capacity',
    idea: '<b>Pattern: DP over capacity.</b> Each item may be taken once or not at all. Let <code>best[c]</code> be the best value with capacity c. For each item, update capacities from <b>high to low</b>: <code>best[c] = max(best[c], best[c - w] + v)</code>. Going downwards guarantees each item is used at most once. O(items × capacity). Used for resource budgeting, loot and loadout problems.',
    ex: 'weights [1, 3, 4, 5], values [1, 4, 5, 7], capacity 7 → take weights 3 + 4 for value 9',
    warn: 'Looping capacity upwards lets an item be used repeatedly (that is a different problem).',
    key: 'Iterate capacity downwards for “each item once”.',
    task: 'return the largest total value that fits within capacity, using each item at most once.',
    t: [[[1, 3, 4, 5], [1, 4, 5, 7], 7, 9], [[2, 3, 4], [3, 4, 5], 5, 7], [[5], [10], 4, 0], [[1, 1, 1], [10, 20, 30], 2, 50]],
    jsSol: `const best = new Array(capacity + 1).fill(0);
for (let i = 0; i < weights.length; i++)
  for (let c = capacity; c >= weights[i]; c--)
    best[c] = Math.max(best[c], best[c - weights[i]] + values[i]);
return best[capacity];`,
    pySol: `best = [0] * (capacity + 1)
for w, v in zip(weights, values):
    for c in range(capacity, w - 1, -1):
        best[c] = max(best[c], best[c - w] + v)
return best[capacity]`,
    hint: 'For each item loop c from capacity down to its weight: best[c] = max(best[c], best[c - w] + v).' });

  I({ title: 'House robber', js: 'houseRobber', py: 'house_robber', params: 'money',
    idea: '<b>Pattern: DP with two running values.</b> You cannot rob two neighbouring houses. At each house you either skip it (keep the best so far) or rob it (its money + the best from two houses back). Only the last two answers matter, so keep two variables: O(n) time, O(1) space.',
    ex: '[2, 7, 9, 3, 1] → rob 2, 9, 1 = 12',
    warn: 'Taking the biggest house first is not always right: [2, 1, 1, 2] is best as 2 + 2 = 4.',
    key: 'When each step depends on the last two, keep just two variables.',
    task: 'return the most money you can take without robbing two adjacent houses.',
    t: [[[1, 2, 3, 1], 4], [[2, 7, 9, 3, 1], 12], [[5], 5], [[], 0], [[2, 1, 1, 2], 4]],
    jsSol: `let skip = 0, take = 0;
for (const m of money) [skip, take] = [Math.max(skip, take), skip + m];
return Math.max(skip, take);`,
    pySol: `skip = take = 0
for m in money:
    skip, take = max(skip, take), skip + m
return max(skip, take)`,
    hint: 'Keep (best without the current house, best with it): new take = old skip + money.' });

  I({ title: 'Word break', js: 'wordBreak', py: 'word_break', params: 's, words',
    idea: '<b>Pattern: DP over prefixes.</b> <code>ok[i]</code> is true if the first i letters can be built from dictionary words. <code>ok[0]</code> is true (empty). For each i, look for a position j with <code>ok[j]</code> true and <code>s[j:i]</code> a word. O(n² ) with a set for the words.',
    ex: '"leetcode" with ["leet", "code"]: ok[4] ("leet") then s[4:8] = "code" → ok[8] true',
    warn: 'Use a set for the words so each check is O(1).',
    key: 'Can I build the first i letters? Build on shorter prefixes you already solved.',
    task: 'return true if s can be split into one or more words from the list (words can be reused).',
    t: [['leetcode', ['leet', 'code'], true], ['applepenapple', ['apple', 'pen'], true], ['catsandog', ['cats', 'dog', 'sand', 'and', 'cat'], false], ['', ['a'], true]],
    jsSol: `const dict = new Set(words), ok = new Array(s.length + 1).fill(false);
ok[0] = true;
for (let i = 1; i <= s.length; i++)
  for (let j = 0; j < i; j++) if (ok[j] && dict.has(s.slice(j, i))) { ok[i] = true; break; }
return ok[s.length];`,
    pySol: `dictionary = set(words)
ok = [False] * (len(s) + 1)
ok[0] = True
for i in range(1, len(s) + 1):
    for j in range(i):
        if ok[j] and s[j:i] in dictionary:
            ok[i] = True
            break
return ok[len(s)]`,
    hint: 'ok[i] is true if some j < i has ok[j] and s[j:i] in the word set.' });

  I({ title: 'Trapping rain water', js: 'trapWater', py: 'trap_water', params: 'heights',
    idea: '<b>Pattern: two pointers with running maxima.</b> Water above a bar = (the lower of the tallest bar to its left and the tallest to its right) − its own height. Walk two pointers inward; whichever side has the smaller maximum is the limiting side, so settle that side’s bar and move it. O(n), O(1) space.',
    ex: '[4, 2, 0, 3, 2, 5] → traps 2 + 4 + 1 + 2 = 9 units',
    warn: 'Water never goes below zero: bars at or above the limit hold 0.',
    key: 'The shorter wall decides how much water a bar can hold.',
    task: 'return the total water trapped between the bars (each bar has width 1).',
    t: [[[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], 6], [[4, 2, 0, 3, 2, 5], 9], [[], 0], [[1, 2, 3], 0]],
    jsSol: `let l = 0, r = heights.length - 1, lm = 0, rm = 0, water = 0;
while (l < r) {
  if (heights[l] < heights[r]) { lm = Math.max(lm, heights[l]); water += lm - heights[l]; l++; }
  else { rm = Math.max(rm, heights[r]); water += rm - heights[r]; r--; }
}
return water;`,
    pySol: `l, r, lm, rm, water = 0, len(heights) - 1, 0, 0, 0
while l < r:
    if heights[l] < heights[r]:
        lm = max(lm, heights[l])
        water += lm - heights[l]
        l += 1
    else:
        rm = max(rm, heights[r])
        water += rm - heights[r]
        r -= 1
return water`,
    hint: 'Move the pointer at the lower bar; add (its side’s running max − its height).' });

  I({ title: 'Jump game: greedy', js: 'canJump', py: 'can_jump', params: 'nums',
    idea: '<b>Pattern: greedy.</b> A greedy algorithm makes the best local choice and never looks back. Here nums[i] is how far you can jump from i. Track the farthest index you can reach so far; if you ever stand on an index beyond that, you are stuck. O(n). Greedy only works when the problem has the right structure — always check with small examples.',
    ex: '[2, 3, 1, 1, 4] → from 0 reach 2, from 1 reach 4 (the end) ✓\n[3, 2, 1, 0, 4] → every path ends at index 3 (value 0) ✗',
    warn: 'Check <code>i &gt; farthest</code> <i>before</i> using position i.',
    key: 'Keep one number: how far can I get?',
    task: 'return true if you can reach the last index starting at index 0.',
    t: [[[2, 3, 1, 1, 4], true], [[3, 2, 1, 0, 4], false], [[0], true], [[1, 0, 1], false]],
    jsSol: `let farthest = 0;
for (let i = 0; i < nums.length; i++) {
  if (i > farthest) return false;
  farthest = Math.max(farthest, i + nums[i]);
}
return true;`,
    pySol: `farthest = 0
for i, n in enumerate(nums):
    if i > farthest:
        return False
    farthest = max(farthest, i + n)
return True`,
    hint: 'farthest = max(farthest, i + nums[i]); return false if i passes farthest.' });
})();

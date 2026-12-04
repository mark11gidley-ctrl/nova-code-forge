/* ===================== Algorithms II, part 2 (Nova Code Forge 22.0) =====================
   Number tricks, graphs, range queries and harder dynamic programming. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Algorithms II', pre: 'al-' }, o));
  const sk = (name, jsBody, pyBody) => ({ js: 'class ' + name + ' {\n' + jsBody + '}\n', py: 'class ' + name + ':\n' + pyBody });

  A({ title: 'Fast Fibonacci (doubling)', js: 'fibFast', py: 'fib_fast', params: 'n, mod',
    idea: 'A loop computes Fibonacci in O(n); the plain recursion in O(2ⁿ). <b>Fast doubling</b> uses two identities: <code>F(2k) = F(k) · (2·F(k+1) − F(k))</code> and <code>F(2k+1) = F(k)² + F(k+1)²</code>. From the pair <code>(F(k), F(k+1))</code> you jump straight to the pair for 2k or 2k+1, halving n each step: O(log n). Taking everything modulo <code>mod</code> keeps the numbers small, which is how huge Fibonacci numbers are reported.',
    ex: 'F(10) = 55;  F(90) mod 1000 = 120',
    warn: 'The subtraction <code>2·F(k+1) − F(k)</code> can go negative; add mod before taking the remainder.',
    key: 'Halve n, rebuild the pair with the two doubling identities.',
    task: 'return F(n) mod mod, with F(0) = 0 and F(1) = 1. mod is at most 1,000,000.',
    t: [[10, 1000, 55], [90, 1000, 120], [100, 1000, 75], [50, 1000000, 269025], [0, 7, 0], [1, 7, 1]],
    jsSol: `const pair = k => {
  if (k === 0) return [0, 1 % mod];
  const [a, b] = pair(k >> 1);
  const c = (a * (((2 * b - a) % mod) + mod)) % mod;
  const d = (a * a + b * b) % mod;
  return k & 1 ? [d, (c + d) % mod] : [c, d];
};
return pair(n)[0];`,
    pySol: `def pair(k):
    if k == 0:
        return 0, 1 % mod
    a, b = pair(k // 2)
    c = a * ((2 * b - a) % mod) % mod
    d = (a * a + b * b) % mod
    return (d, (c + d) % mod) if k % 2 else (c, d)
return pair(n)[0]`,
    hint: 'pair(k) returns (F(k), F(k+1)). Recurse on k // 2, build c = F(2m) and d = F(2m+1); if k is odd return (d, c+d) else (c, d).' });

  A({ title: 'Minimum spanning tree (Kruskal)', js: 'kruskalMst', py: 'kruskal_mst', params: 'n, edges',
    idea: 'A <b>spanning tree</b> connects all n nodes with n − 1 edges and no cycles; the <b>minimum</b> one has the smallest total weight (cable networks, road planning). <b>Kruskal’s algorithm</b> is greedy: sort the edges by weight, and take an edge only if it joins two components that are not yet connected, which <b>union-find</b> tests quickly. After n − 1 edges are taken you are done. If the graph is disconnected there is no spanning tree. Cost: O(E log E).',
    ex: '4 nodes, edges (0-1, 1), (1-2, 2), (0-2, 3), (2-3, 4), (1-3, 5) → take 1, 2, 4 = 7 (the 3 would close a cycle)',
    warn: 'Count taken edges: fewer than n − 1 means the graph is not connected.',
    key: 'Cheapest edge first, skip edges that make a cycle.',
    task: 'edges are [u, v, weight] for an undirected graph on nodes 0…n−1. Return the total weight of a minimum spanning tree, or −1 if the graph is not connected.',
    t: [[4, [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4], [1, 3, 5]], 7], [3, [[0, 1, 1]], -1], [1, [], 0], [3, [[0, 1, 5], [1, 2, 5], [0, 2, 1]], 6]],
    jsSol: `const parent = Array.from({ length: n }, (_, i) => i);
const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
let total = 0, used = 0;
for (const [u, v, w] of [...edges].sort((a, b) => a[2] - b[2])) {
  const ru = find(u), rv = find(v);
  if (ru !== rv) { parent[ru] = rv; total += w; used++; }
}
return used === n - 1 ? total : -1;`,
    pySol: `parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
total = used = 0
for u, v, w in sorted(edges, key=lambda e: e[2]):
    ru, rv = find(u), find(v)
    if ru != rv:
        parent[ru] = rv
        total += w
        used += 1
return total if used == n - 1 else -1`,
    hint: 'Sort edges by weight. Union-find: take an edge when its ends have different roots. Check that n-1 edges were taken.' });

  A({ title: 'Detect a negative cycle (Bellman–Ford)', js: 'hasNegativeCycle', py: 'has_negative_cycle', params: 'n, edges',
    idea: 'Dijkstra fails when some edges are negative (a currency exchange loop, a rebate). <b>Bellman–Ford</b> relaxes <i>every</i> edge repeatedly: a shortest path uses at most n − 1 edges, so n − 1 passes are enough to settle all distances. If an n-th pass can <i>still</i> improve a distance, some cycle has a negative total, and you could loop forever getting cheaper. Starting every node at distance 0 detects such a cycle anywhere in the graph. Cost: O(n · E).',
    ex: 'edges 0→1 (1), 1→2 (−1), 2→0 (−1): the loop costs −1 each lap → true',
    warn: 'The test is “did pass number n change anything?”, not “did the last edge change?”.',
    key: 'Still improving after n − 1 passes ⇒ negative cycle.',
    task: 'edges are directed [from, to, weight] on nodes 0…n−1. Return true if the graph contains a cycle whose total weight is negative.',
    t: [[3, [[0, 1, 1], [1, 2, -1], [2, 0, -1]], true], [3, [[0, 1, 4], [1, 2, -2]], false], [2, [], false], [1, [[0, 0, -1]], true], [2, [[0, 1, -5], [1, 0, 5]], false]],
    jsSol: `const dist = new Array(n).fill(0);
for (let pass = 1; pass <= n; pass++) {
  let changed = false;
  for (const [u, v, w] of edges) {
    if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; changed = true; }
  }
  if (!changed) return false;
  if (pass === n) return true;
}
return false;`,
    pySol: `dist = [0] * n
for p in range(1, n + 1):
    changed = False
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            changed = True
    if not changed:
        return False
    if p == n:
        return True
return False`,
    hint: 'dist all 0. Repeat n passes relaxing every edge. If a pass changes nothing → false. If pass n still changed something → true.' });

  A({ title: 'All-pairs shortest paths (Floyd–Warshall)', js: 'floydWarshall', py: 'floyd_warshall', params: 'n, edges',
    idea: 'To know the shortest distance between <i>every</i> pair of nodes, <b>Floyd–Warshall</b> uses three nested loops. For each possible “via” node k, ask for every pair (i, j): is going <code>i → k → j</code> shorter than the best known <code>i → j</code>? After all k are tried, every distance is final. The order matters: <b>k must be the outer loop</b>. Cost: O(n³), best for small dense graphs (up to a few hundred nodes).',
    ex: 'edges 0→1 (4), 1→2 (1), 0→2 (7): the best 0→2 goes via 1 and costs 5',
    warn: 'Put k in the outermost loop. Distance from a node to itself is 0. Mark unreachable pairs clearly (here −1).',
    key: 'for k, for i, for j: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).',
    task: 'edges are directed [from, to, weight] with non-negative weights on nodes 0…n−1. Return an n × n matrix of shortest distances, using −1 where there is no path.',
    t: [[3, [[0, 1, 4], [1, 2, 1], [0, 2, 7]], [[0, 4, 5], [-1, 0, 1], [-1, -1, 0]]], [2, [], [[0, -1], [-1, 0]]], [2, [[0, 1, 3], [1, 0, 2]], [[0, 3], [2, 0]]]],
    jsSol: `const INF = Infinity;
const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : INF)));
for (const [u, v, w] of edges) d[u][v] = Math.min(d[u][v], w);
for (let k = 0; k < n; k++)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
return d.map(r => r.map(x => (x === INF ? -1 : x)));`,
    pySol: `INF = float("inf")
d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
for u, v, w in edges:
    d[u][v] = min(d[u][v], w)
for k in range(n):
    for i in range(n):
        for j in range(n):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]
return [[-1 if x == INF else x for x in row] for row in d]`,
    hint: 'd[i][i] = 0, edges set d[u][v], others infinity. Triple loop with k outermost. Convert infinity to -1 at the end.' });

  A({ title: 'Segment tree (range sums with updates)', js: 'SegmentTree', py: 'SegmentTree', params: '', cls: 'SegmentTree',
    idea: 'A prefix-sum array answers range sums in O(1) but needs O(n) to change one value. A <b>segment tree</b> balances both: O(log n) for an update <i>and</i> for a range query. The bottom-up form stores the n values in positions <code>n…2n−1</code> of an array and each parent <code>i</code> holds <code>tree[2i] + tree[2i+1]</code>. To query [l, r], walk both ends upwards, picking up a node whenever an end is a right child (odd) on the left side or a left child on the right side. The same shape handles min, max, gcd and more.',
    ex: 'values [1, 3, 5, 7, 9, 11]: sum of positions 1..3 = 15; after setting position 1 to 10 it is 22',
    warn: 'Query bounds are inclusive here. After changing a leaf you must recompute every ancestor.',
    key: 'Parent = combine(left child, right child).',
    task: '<code>new SegmentTree(values)</code>; <code>update(i, v)</code> sets position i to v (returns nothing); <code>query(l, r)</code> returns the sum of positions l…r inclusive.',
    starters: sk('SegmentTree', '  constructor(values) {\n    // your code here\n  }\n  update(i, v) {}\n  query(l, r) {}\n', '    def __init__(self, values):\n        pass  # your code here\n\n    def update(self, i, v):\n        pass\n\n    def query(self, l, r):\n        pass\n'),
    t: [{ js: '(t => [t.query(1, 3), t.update(1, 10), t.query(1, 3), t.query(0, 5), t.query(5, 5)])(new SegmentTree([1, 3, 5, 7, 9, 11]))', py: '(lambda t: [t.query(1, 3), t.update(1, 10), t.query(1, 3), t.query(0, 5), t.query(5, 5)])(SegmentTree([1, 3, 5, 7, 9, 11]))', expect: [15, null, 22, 43, 11] },
      { js: '(t => [t.query(0, 0), t.update(0, -4), t.query(0, 0)])(new SegmentTree([2]))', py: '(lambda t: [t.query(0, 0), t.update(0, -4), t.query(0, 0)])(SegmentTree([2]))', expect: [2, null, -4] }],
    jsSol: `class SegmentTree {
  constructor(values) {
    this.n = values.length;
    this.t = new Array(2 * this.n).fill(0);
    for (let i = 0; i < this.n; i++) this.t[this.n + i] = values[i];
    for (let i = this.n - 1; i >= 1; i--) this.t[i] = this.t[2 * i] + this.t[2 * i + 1];
  }
  update(i, v) {
    let p = i + this.n;
    this.t[p] = v;
    while (p > 1) { p >>= 1; this.t[p] = this.t[2 * p] + this.t[2 * p + 1]; }
  }
  query(l, r) {
    let sum = 0;
    for (l += this.n, r += this.n + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) sum += this.t[l++];
      if (r & 1) sum += this.t[--r];
    }
    return sum;
  }
}
`,
    pySol: `class SegmentTree:
    def __init__(self, values):
        self.n = len(values)
        self.t = [0] * (2 * self.n)
        for i, v in enumerate(values):
            self.t[self.n + i] = v
        for i in range(self.n - 1, 0, -1):
            self.t[i] = self.t[2 * i] + self.t[2 * i + 1]

    def update(self, i, v):
        p = i + self.n
        self.t[p] = v
        while p > 1:
            p //= 2
            self.t[p] = self.t[2 * p] + self.t[2 * p + 1]

    def query(self, l, r):
        total = 0
        l += self.n
        r += self.n + 1
        while l < r:
            if l & 1:
                total += self.t[l]
                l += 1
            if r & 1:
                r -= 1
                total += self.t[r]
            l //= 2
            r //= 2
        return total
`,
    hint: 'Leaves live at n + i. Build parents from n-1 down to 1. update: change the leaf, then recompute each parent upward. query: the bottom-up loop with l += n, r += n + 1.' });

  A({ title: 'Sparse table (range minimum in O(1))', js: 'SparseTable', py: 'SparseTable', params: '', cls: 'SparseTable',
    idea: 'When the data never changes, you can answer range-minimum queries in <b>O(1)</b> after O(n log n) preparation. <code>table[k][i]</code> stores the minimum of the block of length 2ᵏ starting at i. Build level k from level k − 1: <code>min(table[k−1][i], table[k−1][i + 2ᵏ⁻¹])</code>. To answer [l, r], pick the largest k with 2ᵏ ≤ length and combine two blocks that <i>overlap</i> in the middle: <code>min(table[k][l], table[k][r − 2ᵏ + 1])</code>. Overlap is harmless for min and max (not for sums).',
    ex: '[5, 2, 4, 7, 1, 3]: min of positions 0..2 is 2; of 2..5 is 1',
    warn: 'Overlapping blocks only work for idempotent operations such as min, max, gcd.',
    key: 'Two overlapping power-of-two blocks cover any range.',
    task: '<code>new SparseTable(values)</code>; <code>query(l, r)</code> returns the smallest value in positions l…r inclusive.',
    starters: sk('SparseTable', '  constructor(values) {\n    // your code here\n  }\n  query(l, r) {}\n', '    def __init__(self, values):\n        pass  # your code here\n\n    def query(self, l, r):\n        pass\n'),
    t: [{ js: '(s => [s.query(0, 2), s.query(2, 5), s.query(3, 3), s.query(0, 5), s.query(4, 5)])(new SparseTable([5, 2, 4, 7, 1, 3]))', py: '(lambda s: [s.query(0, 2), s.query(2, 5), s.query(3, 3), s.query(0, 5), s.query(4, 5)])(SparseTable([5, 2, 4, 7, 1, 3]))', expect: [2, 1, 7, 1, 1] }],
    jsSol: `class SparseTable {
  constructor(values) {
    this.t = [[...values]];
    for (let k = 1; (1 << k) <= values.length; k++) {
      const prev = this.t[k - 1], row = [];
      for (let i = 0; i + (1 << k) <= values.length; i++) row.push(Math.min(prev[i], prev[i + (1 << (k - 1))]));
      this.t.push(row);
    }
  }
  query(l, r) {
    const k = 31 - Math.clz32(r - l + 1);
    return Math.min(this.t[k][l], this.t[k][r - (1 << k) + 1]);
  }
}
`,
    pySol: `class SparseTable:
    def __init__(self, values):
        self.t = [list(values)]
        k = 1
        while (1 << k) <= len(values):
            prev = self.t[k - 1]
            self.t.append([min(prev[i], prev[i + (1 << (k - 1))]) for i in range(len(values) - (1 << k) + 1)])
            k += 1

    def query(self, l, r):
        k = (r - l + 1).bit_length() - 1
        return min(self.t[k][l], self.t[k][r - (1 << k) + 1])
`,
    hint: 'Level 0 is the values. Level k has entries min(prev[i], prev[i + 2^(k-1)]). For a query pick k = floor(log2(length)) and take the min of two blocks.' });

  A({ title: 'Burst balloons (interval DP)', js: 'maxCoins', py: 'max_coins', params: 'nums',
    idea: 'Bursting balloon i earns <code>left × nums[i] × right</code> coins, where left and right are its current neighbours (a missing neighbour counts as 1). Thinking about which balloon bursts <i>first</i> is hard, because neighbours keep changing. Flip the thinking: choose the balloon <b>k that bursts last</b> in an open interval (l, r). When it bursts, only the boundary balloons l and r remain beside it, so its coins are <code>a[l] × a[k] × a[r]</code>, plus the best for the two independent sides. <code>dp[l][r] = max over k of dp[l][k] + dp[k][r] + a[l]·a[k]·a[r]</code>. Cost: O(n³).',
    ex: '[3, 1, 5, 8] → best total 167',
    warn: 'Pad the list with a 1 at both ends, and fill intervals by increasing width.',
    key: 'Pick the LAST balloon in the interval, not the first.',
    task: 'return the maximum coins that can be collected by bursting all balloons.',
    t: [[[3, 1, 5, 8], 167], [[1, 5], 10], [[7], 7], [[], 0], [[2, 2], 6]],
    jsSol: `const a = [1, ...nums, 1], n = a.length;
const dp = Array.from({ length: n }, () => new Array(n).fill(0));
for (let gap = 2; gap < n; gap++) {
  for (let l = 0; l + gap < n; l++) {
    const r = l + gap;
    for (let k = l + 1; k < r; k++) dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
  }
}
return dp[0][n - 1];`,
    pySol: `a = [1] + list(nums) + [1]
n = len(a)
dp = [[0] * n for _ in range(n)]
for gap in range(2, n):
    for l in range(0, n - gap):
        r = l + gap
        for k in range(l + 1, r):
            dp[l][r] = max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r])
return dp[0][n - 1]`,
    hint: 'a = [1] + nums + [1]. For each gap from 2, each l, r = l + gap, try every k between: dp[l][k] + dp[k][r] + a[l]*a[k]*a[r].' });

  A({ title: 'Stock trading with cooldown (state machine DP)', js: 'maxProfitCooldown', py: 'max_profit_cooldown', params: 'prices',
    idea: 'You may trade many times, but after selling you must <b>rest one day</b> before buying again. Think of three states at the end of each day: <b>hold</b> (you own a share), <b>sold</b> (you just sold today), <b>rest</b> (you own nothing and may buy tomorrow). Transitions: <code>hold = max(hold, rest − price)</code> (keep or buy from rest), <code>sold = hold_prev + price</code>, <code>rest = max(rest, sold_prev)</code>. Update all three from yesterday’s values. The answer is the best of sold and rest at the end. Cost: O(n), O(1) space.',
    ex: '[1, 2, 3, 0, 2] → buy 1, sell 2, rest, buy 0, sell 2 = 3',
    warn: 'Use the <i>previous</i> day’s sold value when computing rest, so the cooldown is enforced.',
    key: 'Three states: hold, sold, rest.',
    task: 'return the maximum profit. prices[i] is the price on day i.',
    t: [[[1, 2, 3, 0, 2], 3], [[1], 0], [[2, 1], 0], [[1, 2, 4], 3], [[], 0]],
    jsSol: `let hold = -Infinity, sold = 0, rest = 0;
for (const p of prices) {
  const prevSold = sold;
  sold = hold + p;
  hold = Math.max(hold, rest - p);
  rest = Math.max(rest, prevSold);
}
return Math.max(sold, rest);`,
    pySol: `hold, sold, rest = float("-inf"), 0, 0
for p in prices:
    prev_sold = sold
    sold = hold + p
    hold = max(hold, rest - p)
    rest = max(rest, prev_sold)
return max(sold, rest)`,
    hint: 'Keep hold, sold, rest. Each day: new sold = hold + price; new hold = max(hold, rest - price); new rest = max(rest, previous sold).' });

  A({ title: 'Maximum circular subarray', js: 'maxSubarrayCircular', py: 'max_subarray_circular', params: 'nums',
    idea: 'In a <i>circular</i> list the best contiguous piece may wrap around the end. Two cases: the best piece is in the middle (plain Kadane), or it wraps, in which case the part you <i>leave out</i> is a contiguous middle piece with the <b>smallest</b> sum. So the wrap-around best is <code>total − minimum subarray</code>. Answer: the larger of the two. Exception: if every number is negative, “total − min” would be an empty piece (0), so return the plain Kadane answer.',
    ex: '[5, −3, 5] → wrap around: 5 + 5 = 10 (total 7 minus min piece −3)',
    warn: 'Handle the all-negative list separately.',
    key: 'max(Kadane max, total − Kadane min), unless all negative.',
    task: 'return the largest sum of a non-empty contiguous piece of the circular list.',
    t: [[[1, -2, 3, -2], 3], [[5, -3, 5], 10], [[-3, -2, -3], -2], [[3, 1, 3, 2, 6], 15], [[4], 4]],
    jsSol: `let curMax = nums[0], best = nums[0], curMin = nums[0], worst = nums[0], total = nums[0];
for (let i = 1; i < nums.length; i++) {
  const n = nums[i];
  curMax = Math.max(n, curMax + n); best = Math.max(best, curMax);
  curMin = Math.min(n, curMin + n); worst = Math.min(worst, curMin);
  total += n;
}
return best < 0 ? best : Math.max(best, total - worst);`,
    pySol: `cur_max = best = cur_min = worst = total = nums[0]
for n in nums[1:]:
    cur_max = max(n, cur_max + n)
    best = max(best, cur_max)
    cur_min = min(n, cur_min + n)
    worst = min(worst, cur_min)
    total += n
return best if best < 0 else max(best, total - worst)`,
    hint: 'Run Kadane for the max and for the min, and add up the total. Answer = best if best < 0 else max(best, total - worst).' });

  A({ title: 'Counting binary search trees (Catalan numbers)', js: 'numTrees', py: 'num_trees', params: 'n',
    idea: 'How many different binary search trees can hold the values 1…n? Choose any value as the root; then the smaller values form the left subtree and the larger values form the right subtree, and the two sides are independent. So <code>T(n) = Σ T(left) × T(right)</code> over all root choices, with <code>T(0) = 1</code> (the empty tree). These are the <b>Catalan numbers</b>: 1, 1, 2, 5, 14, 42… They also count balanced bracket sequences, ways to triangulate a polygon and more. Cost: O(n²).',
    ex: 'n = 3 → 5 trees (T(0)T(2) + T(1)T(1) + T(2)T(0) = 2 + 1 + 2)',
    warn: 'T(0) = 1, not 0: an empty side still counts as one way.',
    key: 'T(n) = Σ T(i) × T(n − 1 − i).',
    task: 'return the number of structurally different binary search trees storing 1…n.',
    t: [[3, 5], [1, 1], [0, 1], [5, 42], [19, 1767263190]],
    jsSol: `const t = new Array(n + 1).fill(0);
t[0] = 1;
for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) t[i] += t[j] * t[i - 1 - j];
return t[n];`,
    pySol: `t = [0] * (n + 1)
t[0] = 1
for i in range(1, n + 1):
    for j in range(i):
        t[i] += t[j] * t[i - 1 - j]
return t[n]`,
    hint: 't[0] = 1; for each i, add t[j] * t[i-1-j] over j from 0 to i-1.' });

  A({ title: 'Word search in a grid (DFS with backtracking)', js: 'wordExists', py: 'word_exists', params: 'board, word',
    idea: 'Can the word be spelled by moving between <i>adjacent</i> cells (up, down, left, right) without using any cell twice? Try every cell as a start and run a <b>depth-first search</b>: match the next letter in each neighbour, <b>mark the current cell as used</b> while exploring, and <b>unmark it when you back out</b> (that undo step is what makes it backtracking). Prune immediately on a mismatch. Worst case about O(cells × 3ˡᵉⁿ).',
    ex: 'board ["ABCE","SFCS","ADEE"], "ABCCED" → true; "ABCB" → false (would reuse B)',
    warn: 'Always restore the cell after the recursive call, or later searches will see it as used.',
    key: 'Mark, explore four directions, unmark.',
    task: 'board is a list of equal-length strings. Return true if word can be traced through adjacent cells using each cell at most once.',
    t: [[['ABCE', 'SFCS', 'ADEE'], 'ABCCED', true], [['ABCE', 'SFCS', 'ADEE'], 'SEE', true], [['ABCE', 'SFCS', 'ADEE'], 'ABCB', false], [['A'], 'A', true], [['AB'], 'BA', true], [['AB'], 'ABA', false]],
    jsSol: `const R = board.length, C = board[0].length;
const used = board.map(() => new Array(C).fill(false));
const dfs = (r, c, i) => {
  if (i === word.length) return true;
  if (r < 0 || c < 0 || r >= R || c >= C || used[r][c] || board[r][c] !== word[i]) return false;
  used[r][c] = true;
  const ok = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
  used[r][c] = false;
  return ok;
};
for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (dfs(r, c, 0)) return true;
return false;`,
    pySol: `R, C = len(board), len(board[0])
used = [[False] * C for _ in range(R)]
def dfs(r, c, i):
    if i == len(word):
        return True
    if r < 0 or c < 0 or r >= R or c >= C or used[r][c] or board[r][c] != word[i]:
        return False
    used[r][c] = True
    ok = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
    used[r][c] = False
    return ok
for r in range(R):
    for c in range(C):
        if dfs(r, c, 0):
            return True
return False`,
    hint: 'dfs(r, c, i): success if i == len(word); fail on out of range, used or wrong letter; mark used, try four neighbours with i+1, unmark.' });

  A({ title: 'Strongly connected components (Kosaraju)', js: 'countScc', py: 'count_scc', params: 'n, edges',
    idea: 'In a directed graph, a <b>strongly connected component</b> (SCC) is a group of nodes that can all reach each other. Social “mutual-follow” clusters and dependency cycles are SCCs. <b>Kosaraju’s algorithm</b>: (1) run DFS over the graph and record nodes in order of <i>finishing</i>; (2) reverse every edge; (3) take nodes in <i>reverse finishing order</i> and run DFS on the reversed graph: each DFS tree is exactly one SCC. Cost: O(n + E).',
    ex: '0→1→2→0 is one SCC; 1→3 and 3→4 add two single-node SCCs → 3 in total',
    warn: 'The second pass must use the <i>reversed</i> graph and the finishing order from the first pass.',
    key: 'DFS finish order, reverse the edges, DFS in reverse order.',
    task: 'edges are directed [from, to] on nodes 0…n−1. Return the number of strongly connected components.',
    t: [[5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]], 3], [3, [], 3], [2, [[0, 1], [1, 0]], 1], [4, [[0, 1], [1, 2], [2, 3]], 4], [1, [], 1]],
    jsSol: `const g = Array.from({ length: n }, () => []), rg = Array.from({ length: n }, () => []);
for (const [u, v] of edges) { g[u].push(v); rg[v].push(u); }
const seen = new Array(n).fill(false), order = [];
const dfs1 = u => { seen[u] = true; for (const v of g[u]) if (!seen[v]) dfs1(v); order.push(u); };
for (let i = 0; i < n; i++) if (!seen[i]) dfs1(i);
const seen2 = new Array(n).fill(false);
const dfs2 = u => { seen2[u] = true; for (const v of rg[u]) if (!seen2[v]) dfs2(v); };
let count = 0;
for (let i = n - 1; i >= 0; i--) if (!seen2[order[i]]) { dfs2(order[i]); count++; }
return count;`,
    pySol: `g = [[] for _ in range(n)]
rg = [[] for _ in range(n)]
for u, v in edges:
    g[u].append(v)
    rg[v].append(u)
seen = [False] * n
order = []
def dfs1(u):
    seen[u] = True
    for v in g[u]:
        if not seen[v]:
            dfs1(v)
    order.append(u)
for i in range(n):
    if not seen[i]:
        dfs1(i)
seen2 = [False] * n
def dfs2(u):
    seen2[u] = True
    for v in rg[u]:
        if not seen2[v]:
            dfs2(v)
count = 0
for u in reversed(order):
    if not seen2[u]:
        dfs2(u)
        count += 1
return count`,
    hint: 'Pass 1: DFS on g appending a node after its neighbours (finish order). Pass 2: for nodes in reverse finish order, DFS on the reversed graph and count each new start.' });

  A({ title: 'Travelling salesman for small n (bitmask DP)', js: 'shortestTour', py: 'shortest_tour', params: 'dist',
    idea: 'Visit every city exactly once and return to the start by the shortest route. Trying all orders is O(n!). The <b>Held–Karp</b> idea: a set of visited cities fits in a <b>bitmask</b> (bit i set = city i visited). Let <code>dp[mask][i]</code> = shortest way to start at city 0, visit exactly the cities in mask, and end at i. Extend by one new city j: <code>dp[mask | 1&lt;&lt;j][j] = dp[mask][i] + dist[i][j]</code>. Finally add the way back home. Cost: O(2ⁿ · n²), fine for n ≈ 15–20, hopeless for hundreds (the problem is NP-hard).',
    ex: '4 cities with the classic distance table → shortest tour 80',
    warn: 'Bit tricks: <code>mask &amp; (1 &lt;&lt; i)</code> tests city i; <code>mask | (1 &lt;&lt; j)</code> adds city j.',
    key: 'State = (set of visited cities, current city).',
    task: 'dist is an n × n matrix of distances. Return the length of the shortest tour that starts at city 0, visits every city once and returns to city 0 (0 if n = 1).',
    t: [[[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]], 80], [[[0]], 0], [[[0, 5], [5, 0]], 10], [[[0, 1, 9], [1, 0, 1], [9, 1, 0]], 11]],
    jsSol: `const n = dist.length;
if (n === 1) return 0;
const INF = 1e18, full = (1 << n) - 1;
const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
dp[1][0] = 0;
for (let mask = 1; mask <= full; mask++) {
  for (let i = 0; i < n; i++) {
    if (!(mask & (1 << i)) || dp[mask][i] >= INF) continue;
    for (let j = 0; j < n; j++) {
      if (mask & (1 << j)) continue;
      const nm = mask | (1 << j);
      dp[nm][j] = Math.min(dp[nm][j], dp[mask][i] + dist[i][j]);
    }
  }
}
let best = INF;
for (let i = 1; i < n; i++) best = Math.min(best, dp[full][i] + dist[i][0]);
return best;`,
    pySol: `n = len(dist)
if n == 1:
    return 0
INF = 10 ** 18
full = (1 << n) - 1
dp = [[INF] * n for _ in range(1 << n)]
dp[1][0] = 0
for mask in range(1, full + 1):
    for i in range(n):
        if not (mask & (1 << i)) or dp[mask][i] >= INF:
            continue
        for j in range(n):
            if mask & (1 << j):
                continue
            nm = mask | (1 << j)
            dp[nm][j] = min(dp[nm][j], dp[mask][i] + dist[i][j])
return min(dp[full][i] + dist[i][0] for i in range(1, n))`,
    hint: 'dp[1][0] = 0. For each mask and end city i that is in mask, try each city j not in mask. The answer is the best dp[full][i] + dist[i][0].' });

  A({ title: 'Count subsets with a given sum', js: 'subsetSumCount', py: 'subset_sum_count', params: 'nums, target',
    idea: 'How many different subsets of the (positive) numbers add up to <code>target</code>? Let <code>ways[s]</code> be the number of subsets that make sum s so far; <code>ways[0] = 1</code> (the empty subset). For each number n, update sums from high to low: <code>ways[s] += ways[s − n]</code>. Going downwards ensures each number is used at most once. This is the counting twin of the “is it possible?” subset-sum, and the basis for many “number of ways” questions. Cost: O(len · target).',
    ex: '[1, 1, 2, 3], target 4 → {1,3}, {1,3}, {1,1,2} = 3 subsets (the two 1s are different items)',
    warn: 'Loop sums downwards, or one number can be reused several times.',
    key: 'ways[s] += ways[s − n], going downwards.',
    task: 'return how many subsets (by position, so equal values count separately) of nums add up to target. All numbers are positive.',
    t: [[[1, 1, 2, 3], 4, 3], [[2, 4, 6, 10], 16, 2], [[], 0, 1], [[1, 2], 5, 0], [[1, 2, 3], 3, 2]],
    jsSol: `const ways = new Array(target + 1).fill(0);
ways[0] = 1;
for (const n of nums) for (let s = target; s >= n; s--) ways[s] += ways[s - n];
return ways[target];`,
    pySol: `ways = [0] * (target + 1)
ways[0] = 1
for n in nums:
    for s in range(target, n - 1, -1):
        ways[s] += ways[s - n]
return ways[target]`,
    hint: 'ways[0] = 1. For each n, loop s from target down to n doing ways[s] += ways[s - n].' });
})();

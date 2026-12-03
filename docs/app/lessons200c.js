/* ===================== Interview Patterns III: backtracking, heaps, search on the answer, bits, design (Nova Code Forge 20.0) ===================== */
(() => {
  const F = window.__F199;
  const I = o => F(Object.assign({ track: 'Interview Patterns', pre: 'iv-' }, o));

  I({ title: 'Backtracking: all subsets', js: 'subsets', py: 'subsets_of', params: 'nums',
    idea: '<b>Pattern: backtracking = choose, explore, un-choose.</b> To list every possibility, build a partial answer one decision at a time. Add an item (choose), recurse to extend it (explore), remove it again (un-choose) and try the next item. A list of n items has 2ⁿ subsets, so this is exponential by nature.',
    ex: '[1, 2] → [], [1], [2], [1, 2]\nA path: choose 1 → explore → un-choose 1 → choose 2 …',
    warn: 'When you store a result, push a <i>copy</i> of the working list, because you keep changing it.',
    key: 'Choose, explore, un-choose — and save copies.',
    task: 'nums is ascending with distinct values. Return all subsets, ordered by size and then in the order they are built (for example [1,2,3] gives [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]).',
    t: [[[1, 2, 3], [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]], [[0], [[], [0]]], [[], [[]]], [[4, 5], [[], [4], [5], [4, 5]]]],
    jsSol: `const out = [];
const build = (start, cur, size) => {
  if (cur.length === size) { out.push([...cur]); return; }
  for (let i = start; i < nums.length; i++) {
    cur.push(nums[i]);
    build(i + 1, cur, size);
    cur.pop();
  }
};
for (let size = 0; size <= nums.length; size++) build(0, [], size);
return out;`,
    pySol: `out = []
def build(start, cur, size):
    if len(cur) == size:
        out.append(list(cur))
        return
    for i in range(start, len(nums)):
        cur.append(nums[i])
        build(i + 1, cur, size)
        cur.pop()
for size in range(len(nums) + 1):
    build(0, [], size)
return out`,
    hint: 'For each target size, recurse from a start index: push, recurse with i + 1, pop. Save a copy when the size is reached.' });

  I({ title: 'Backtracking: permutations', js: 'permutations', py: 'permutations_of', params: 'nums',
    idea: '<b>Pattern: backtracking with a “used” set.</b> A permutation uses every item once, in some order. At each position try every item not yet used. There are n! permutations (10 items → 3,628,800), so use this only for small n.',
    ex: '[1, 2, 3] → [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]',
    warn: 'Mark an item used before recursing and unmark it afterwards.',
    key: 'n! growth: backtracking is only for small inputs.',
    task: 'nums is ascending with distinct values. Return all permutations in the order produced by trying unused items from left to right.',
    t: [[[1, 2, 3], [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]], [[1], [[1]]], [[1, 2], [[1, 2], [2, 1]]]],
    jsSol: `const out = [], used = new Array(nums.length).fill(false), cur = [];
const go = () => {
  if (cur.length === nums.length) { out.push([...cur]); return; }
  for (let i = 0; i < nums.length; i++) {
    if (used[i]) continue;
    used[i] = true; cur.push(nums[i]);
    go();
    cur.pop(); used[i] = false;
  }
};
go();
return out;`,
    pySol: `out, cur = [], []
used = [False] * len(nums)
def go():
    if len(cur) == len(nums):
        out.append(list(cur))
        return
    for i in range(len(nums)):
        if used[i]:
            continue
        used[i] = True
        cur.append(nums[i])
        go()
        cur.pop()
        used[i] = False
go()
return out`,
    hint: 'At each depth loop over all indexes; skip used ones; mark, push, recurse, pop, unmark.' });

  I({ title: 'Generate parentheses', js: 'generateParens', py: 'generate_parens', params: 'n',
    idea: '<b>Pattern: backtracking with a rule.</b> Only build strings that can still become valid. You may add <code>(</code> while fewer than n have been used, and <code>)</code> only while there are more opens than closes. Pruning bad branches early keeps the search small. The count of answers is the n-th Catalan number (1, 2, 5, 14 …).',
    ex: 'n = 2 → "(())" and "()()"',
    warn: 'Without the “more opens than closes” rule you build invalid strings like "())(".',
    key: 'Prune a branch the moment it can no longer succeed.',
    task: 'return every balanced string of n pairs of parentheses, in the order produced by trying "(" before ")".',
    t: [[1, ['()']], [2, ['(())', '()()']], [3, ['((()))', '(()())', '(())()', '()(())', '()()()']]],
    jsSol: `const out = [];
const go = (s, open, close) => {
  if (s.length === 2 * n) { out.push(s); return; }
  if (open < n) go(s + '(', open + 1, close);
  if (close < open) go(s + ')', open, close + 1);
};
go('', 0, 0);
return out;`,
    pySol: `out = []
def go(s, open_, close):
    if len(s) == 2 * n:
        out.append(s)
        return
    if open_ < n:
        go(s + "(", open_ + 1, close)
    if close < open_:
        go(s + ")", open_, close + 1)
go("", 0, 0)
return out`,
    hint: 'Add "(" if open < n; add ")" if close < open.' });

  I({ title: 'N-Queens: count the placements', js: 'nQueens', py: 'n_queens', params: 'n',
    idea: '<b>Pattern: backtracking on a board.</b> Place one queen per row. A queen attacks its column and both diagonals. Track which columns and diagonals are taken: cells on the same “\\” diagonal share <code>row − col</code>, cells on the same “/” diagonal share <code>row + col</code>. Try each column in a row, recurse, undo.',
    ex: 'n = 4 has exactly 2 solutions. n = 8 has 92.',
    warn: 'Remove the marks when you backtrack, or later branches think squares are still attacked.',
    key: 'Encode “is this square attacked?” as set lookups.',
    task: 'return the number of ways to place n queens on an n×n board so that none attack each other.',
    t: [[1, 1], [4, 2], [5, 10], [6, 4], [8, 92]],
    jsSol: `const cols = new Set(), d1 = new Set(), d2 = new Set();
const place = row => {
  if (row === n) return 1;
  let total = 0;
  for (let c = 0; c < n; c++) {
    if (cols.has(c) || d1.has(row - c) || d2.has(row + c)) continue;
    cols.add(c); d1.add(row - c); d2.add(row + c);
    total += place(row + 1);
    cols.delete(c); d1.delete(row - c); d2.delete(row + c);
  }
  return total;
};
return place(0);`,
    pySol: `cols, d1, d2 = set(), set(), set()
def place(row):
    if row == n:
        return 1
    total = 0
    for c in range(n):
        if c in cols or row - c in d1 or row + c in d2:
            continue
        cols.add(c)
        d1.add(row - c)
        d2.add(row + c)
        total += place(row + 1)
        cols.remove(c)
        d1.remove(row - c)
        d2.remove(row + c)
    return total
return place(0)`,
    hint: 'One queen per row; skip a column c if c, row - c or row + c is taken; add, recurse, remove.' });

  I({ title: 'Kth largest with a heap', js: 'kthLargest', py: 'kth_largest', params: 'nums, k',
    idea: '<b>Pattern: heap of size k.</b> A <b>min-heap</b> always gives you its smallest item in O(1) and lets you add or remove in O(log k). Keep the k largest numbers seen so far in a min-heap: its smallest member is then the k-th largest. For each new number bigger than that smallest, replace it. Cost: O(n log k). Priority queues (game AI, schedulers, Dijkstra) are heaps.',
    ex: '[3, 2, 1, 5, 6, 4], k = 2 → heap keeps [5, 6]; its smallest, 5, is the 2nd largest',
    warn: 'Python’s <code>heapq</code> is a <i>min</i>-heap. JavaScript has no built-in heap; the sample solution writes a tiny one.',
    key: 'Keep a heap of the best k; its root is the answer.',
    task: 'return the k-th largest value in nums (counting duplicates; k is at least 1 and at most the length).',
    t: [[[3, 2, 1, 5, 6, 4], 2, 5], [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4, 4], [[1], 1, 1], [[7, 7, 7], 2, 7]],
    jsSol: `const h = [];
const up = i => { while (i > 0) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
const down = i => {
  for (;;) {
    let m = i; const l = 2 * i + 1, r = l + 1;
    if (l < h.length && h[l] < h[m]) m = l;
    if (r < h.length && h[r] < h[m]) m = r;
    if (m === i) break;
    [h[m], h[i]] = [h[i], h[m]]; i = m;
  }
};
for (const n of nums) {
  if (h.length < k) { h.push(n); up(h.length - 1); }
  else if (n > h[0]) { h[0] = n; down(0); }
}
return h[0];`,
    pySol: `import heapq
h = []
for n in nums:
    if len(h) < k:
        heapq.heappush(h, n)
    elif n > h[0]:
        heapq.heapreplace(h, n)
return h[0]`,
    hint: 'Keep a min-heap of at most k items; replace the root when a bigger number arrives; answer = root.' });

  I({ title: 'Binary search on the answer', js: 'minEatingSpeed', py: 'min_eating_speed', params: 'piles, hours',
    idea: '<b>Pattern: binary search on the answer.</b> You can binary search not just a list but any range of possible answers, if “is this answer big enough?” flips from false to true exactly once. Here: if eating k bananas per hour finishes in time, any faster speed also does. Search speeds 1..max(piles) for the smallest that works. Cost: O(n log max).',
    ex: 'piles [3, 6, 7, 11], 8 hours: speed 4 takes 1 + 2 + 2 + 3 = 8 hours ✓; speed 3 takes 11 ✗ → answer 4',
    warn: 'Each pile takes <b>ceil</b>(pile / speed) hours; a partial hour still counts.',
    key: 'If a yes/no test is monotonic, binary search the answer itself.',
    task: 'each hour you pick one pile and eat up to <code>speed</code> bananas from it. Return the smallest whole speed that finishes all piles within the given hours.',
    t: [[[3, 6, 7, 11], 8, 4], [[30, 11, 23, 4, 20], 5, 30], [[30, 11, 23, 4, 20], 6, 23], [[5], 5, 1]],
    jsSol: `let lo = 1, hi = Math.max(...piles);
while (lo < hi) {
  const mid = (lo + hi) >> 1;
  const need = piles.reduce((s, p) => s + Math.ceil(p / mid), 0);
  if (need <= hours) hi = mid; else lo = mid + 1;
}
return lo;`,
    pySol: `lo, hi = 1, max(piles)
while lo < hi:
    mid = (lo + hi) // 2
    need = sum(-(-p // mid) for p in piles)
    if need <= hours:
        hi = mid
    else:
        lo = mid + 1
return lo`,
    hint: 'Search speeds 1..max(piles). If the hours needed are ≤ allowed, try slower (hi = mid); else faster (lo = mid + 1).' });

  I({ title: 'Single number: XOR', js: 'singleNumber', py: 'single_number', params: 'nums',
    idea: '<b>Pattern: bit tricks.</b> XOR (<code>^</code>) compares bits: equal bits give 0. So <code>x ^ x = 0</code>, <code>x ^ 0 = x</code>, and XOR is order-independent. XOR every number: pairs cancel and the one that appears once remains. O(n) time, O(1) space — no map needed.',
    ex: '4 ^ 1 ^ 2 ^ 1 ^ 2 = 4',
    warn: 'Works only when every other number appears an <i>even</i> number of times (here, exactly twice).',
    key: 'Equal values cancel under XOR.',
    task: 'every number appears twice except one. Return the one that appears once.',
    t: [[[2, 2, 1], 1], [[4, 1, 2, 1, 2], 4], [[7], 7], [[9, 3, 9], 3]],
    jsSol: `let x = 0;
for (const n of nums) x ^= n;
return x;`,
    pySol: `x = 0
for n in nums:
    x ^= n
return x`,
    hint: 'Start x = 0 and XOR every number into it.' });

  I({ title: 'Bits: power of two and popcount', js: 'bitInfo', py: 'bit_info', params: 'n',
    idea: '<b>Pattern: <code>n &amp; (n - 1)</code>.</b> Subtracting 1 flips the lowest set bit and every zero below it, so <code>n &amp; (n - 1)</code> clears the lowest set bit. A positive power of two has exactly one set bit, so the result is 0. Repeating until n is 0 and counting the steps gives the number of set bits (the <b>popcount</b>). Bit flags are everywhere in graphics, permissions and networking.',
    ex: '12 = 1100 → 12 &amp; 11 = 1000 → 1000 &amp; 0111 = 0 : two steps, so 2 set bits\n16 = 10000 → 16 &amp; 15 = 0 → a power of two',
    warn: '0 and negative numbers are not powers of two: test <code>n &gt; 0</code> first.',
    key: 'n &amp; (n - 1) removes the lowest 1-bit.',
    task: 'return [isPowerOfTwo, setBits] for a non-negative whole number n, for example 12 → [false, 2] and 16 → [true, 1].',
    t: [[12, [false, 2]], [16, [true, 1]], [0, [false, 0]], [255, [false, 8]], [1, [true, 1]]],
    jsSol: `const pow2 = n > 0 && (n & (n - 1)) === 0;
let bits = 0, x = n;
while (x) { x &= x - 1; bits++; }
return [pow2, bits];`,
    pySol: `pow2 = n > 0 and (n & (n - 1)) == 0
bits, x = 0, n
while x:
    x &= x - 1
    bits += 1
return [pow2, bits]`,
    hint: 'pow2 = n > 0 and n & (n-1) == 0; count how many times you can do x &= x - 1 before x is 0.' });

  I({ title: 'Fast power with a modulus', js: 'powMod', py: 'pow_mod', params: 'base, exp, mod',
    idea: '<b>Pattern: square and halve.</b> Computing base<sup>exp</sup> by multiplying exp times is far too slow for big exponents. Instead: if exp is odd, multiply the result by base; then square the base and halve exp. That is O(log exp). Keeping every step modulo <code>mod</code> stops numbers growing. This is how cryptography (RSA) and hashing work. (In JavaScript the product must stay below 2⁵³, so keep mod small; Python has no such limit.)',
    ex: '3^200 mod 13: 3^3 = 27 ≡ 1, so 3^200 = 3^(3·66 + 2) ≡ 3^2 = 9',
    warn: 'Take the modulus after <i>every</i> multiplication.',
    key: 'Halving the exponent turns a linear loop into a logarithmic one.',
    task: 'return (base to the power exp) mod mod, for whole numbers with exp ≥ 0 and 1 ≤ mod &lt; 10000.',
    t: [[2, 10, 1000, 24], [3, 200, 13, 9], [7, 0, 5, 1], [5, 3, 13, 8], [10, 9, 7, 6]],
    jsSol: `let result = 1 % mod;
base %= mod;
while (exp > 0) {
  if (exp & 1) result = (result * base) % mod;
  base = (base * base) % mod;
  exp >>= 1;
}
return result;`,
    pySol: `result = 1 % mod
base %= mod
while exp > 0:
    if exp & 1:
        result = (result * base) % mod
    base = (base * base) % mod
    exp >>= 1
return result`,
    hint: 'Loop while exp > 0: if exp is odd multiply result by base; square base; shift exp right.' });

  I({ title: 'Design: LRU cache', js: 'LRUCache', py: 'LRUCache', params: '',
    head: { js: 'class LRUCache', py: 'class LRUCache' },
    idea: '<b>Pattern: hash map + order.</b> An <b>LRU</b> (least recently used) cache holds at most <i>capacity</i> items and throws out the one unused for longest. Every get and put must be O(1). Use a structure that remembers insertion order: JavaScript’s <code>Map</code> and Python’s <code>OrderedDict</code>. “Using” a key means removing and re-adding it so it becomes newest; the oldest is at the front. Caches in browsers, databases and game asset loaders work like this.',
    ex: 'capacity 2: put(1), put(2), get(1), put(3) → key 2 was least recently used, so it is evicted',
    warn: 'Updating an existing key also counts as a use. Do not evict when you are only updating.',
    key: 'Hash map for speed, ordering for “who is oldest”.',
    task: '<code>new LRUCache(capacity)</code>; <code>get(key)</code> returns the value or -1 (and marks it recently used); <code>put(key, value)</code> stores it (marking it recently used) and evicts the least recently used key if over capacity. put returns nothing.',
    starters: { js: 'class LRUCache {\n  constructor(capacity) {\n    // your code here\n  }\n  get(key) {}\n  put(key, value) {}\n}\n', py: 'class LRUCache:\n    def __init__(self, capacity):\n        pass  # your code here\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n' },
    t: [{ js: '(c => [c.put(1, 1), c.put(2, 2), c.get(1), c.put(3, 3), c.get(2), c.get(3)])(new LRUCache(2))', py: '(lambda c: [c.put(1, 1), c.put(2, 2), c.get(1), c.put(3, 3), c.get(2), c.get(3)])(LRUCache(2))', expect: [null, null, 1, null, -1, 3] },
      { js: '(c => [c.put(1, 1), c.put(2, 2), c.get(1), c.get(2)])(new LRUCache(1))', py: '(lambda c: [c.put(1, 1), c.put(2, 2), c.get(1), c.get(2)])(LRUCache(1))', expect: [null, null, -1, 2] },
      { js: '(c => [c.put(1, 1), c.put(2, 2), c.put(1, 10), c.put(3, 3), c.get(1), c.get(2), c.get(3)])(new LRUCache(2))', py: '(lambda c: [c.put(1, 1), c.put(2, 2), c.put(1, 10), c.put(3, 3), c.get(1), c.get(2), c.get(3)])(LRUCache(2))', expect: [null, null, null, null, 10, -1, 3] },
      { js: 'new LRUCache(3).get(9)', py: 'LRUCache(3).get(9)', expect: -1 }],
    jsSol: `class LRUCache {
  constructor(capacity) { this.cap = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const v = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, v);
    return v;
  }
  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.cap) this.map.delete(this.map.keys().next().value);
  }
}
`,
    pySol: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.cap:
            self.data.popitem(last=False)
`,
    hint: 'Keep an ordered map. On get/put, move the key to the end. When over capacity, remove the first key.' });

  I({ title: 'Design: min stack', js: 'MinStack', py: 'MinStack', params: '',
    head: { js: 'class MinStack', py: 'class MinStack' },
    idea: '<b>Pattern: store extra information with each element.</b> A stack that can also report its minimum in O(1). Each entry remembers the minimum <i>as of that entry</i>, so after popping, the previous minimum is already known. Trading a little memory for constant-time queries is a classic design move.',
    ex: 'push 5, push 3, push 7 → min 3; pop 7 → min 3; pop 3 → min 5',
    warn: 'Do not recompute the minimum by scanning; that makes it O(n).',
    key: 'Extra bookkeeping per item can turn a slow query into an instant one.',
    task: 'a stack with <code>push(x)</code>, <code>pop()</code> (removes and returns the top), <code>top()</code> and <code>' + 'getMin()</code> (Python: <code>get_min()</code>) — all O(1). push returns nothing.',
    starters: { js: 'class MinStack {\n  constructor() {\n    // your code here\n  }\n  push(x) {}\n  pop() {}\n  top() {}\n  getMin() {}\n}\n', py: 'class MinStack:\n    def __init__(self):\n        pass  # your code here\n\n    def push(self, x):\n        pass\n\n    def pop(self):\n        pass\n\n    def top(self):\n        pass\n\n    def get_min(self):\n        pass\n' },
    t: [{ js: '(s => [s.push(5), s.push(3), s.push(7), s.getMin(), s.pop(), s.getMin(), s.pop(), s.getMin()])(new MinStack())', py: '(lambda s: [s.push(5), s.push(3), s.push(7), s.get_min(), s.pop(), s.get_min(), s.pop(), s.get_min()])(MinStack())', expect: [null, null, null, 3, 7, 3, 3, 5] },
      { js: '(s => [s.push(2), s.push(2), s.getMin(), s.pop(), s.getMin(), s.top()])(new MinStack())', py: '(lambda s: [s.push(2), s.push(2), s.get_min(), s.pop(), s.get_min(), s.top()])(MinStack())', expect: [null, null, 2, 2, 2, 2] },
      { js: '(s => [s.push(-1), s.push(0), s.top(), s.getMin()])(new MinStack())', py: '(lambda s: [s.push(-1), s.push(0), s.top(), s.get_min()])(MinStack())', expect: [null, null, 0, -1] }],
    jsSol: `class MinStack {
  constructor() { this.items = []; }
  push(x) { this.items.push([x, this.items.length ? Math.min(x, this.items[this.items.length - 1][1]) : x]); }
  pop() { return this.items.pop()[0]; }
  top() { return this.items[this.items.length - 1][0]; }
  getMin() { return this.items[this.items.length - 1][1]; }
}
`,
    pySol: `class MinStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append((x, min(x, self.items[-1][1]) if self.items else x))

    def pop(self):
        return self.items.pop()[0]

    def top(self):
        return self.items[-1][0]

    def get_min(self):
        return self.items[-1][1]
`,
    hint: 'Store (value, minimum so far) pairs. The min of the whole stack is the min stored with the top entry.' });

  I({ title: 'Design: trie (prefix tree)', js: 'Trie', py: 'Trie', params: '',
    head: { js: 'class Trie', py: 'class Trie' },
    idea: '<b>Pattern: tree of characters.</b> A <b>trie</b> stores words letter by letter: each node has children keyed by letter and a flag “a word ends here”. Looking up a word or a <i>prefix</i> costs O(length of the word), regardless of how many words are stored. Autocomplete, spell-check and routing tables use tries.',
    ex: 'insert "apple": a → p → p → l → e (flag end)\nsearch("app") is false (no flag at the second p) but startsWith("app") is true',
    warn: 'search needs the end-of-word flag; startsWith does not. Mixing them up is the classic bug.',
    key: 'Shared prefixes are stored once; lookups cost the word length.',
    task: '<code>insert(word)</code> (returns nothing), <code>search(word)</code> true only for whole inserted words, <code>startsWith(prefix)</code> (Python: <code>starts_with</code>) true if any inserted word starts with prefix.',
    starters: { js: 'class Trie {\n  constructor() {\n    // your code here\n  }\n  insert(word) {}\n  search(word) {}\n  startsWith(prefix) {}\n}\n', py: 'class Trie:\n    def __init__(self):\n        pass  # your code here\n\n    def insert(self, word):\n        pass\n\n    def search(self, word):\n        pass\n\n    def starts_with(self, prefix):\n        pass\n' },
    t: [{ js: '(t => [t.insert("apple"), t.search("apple"), t.search("app"), t.startsWith("app"), t.insert("app"), t.search("app")])(new Trie())', py: '(lambda t: [t.insert("apple"), t.search("apple"), t.search("app"), t.starts_with("app"), t.insert("app"), t.search("app")])(Trie())', expect: [null, true, false, true, null, true] },
      { js: '(t => [t.search("a"), t.startsWith("")])(new Trie())', py: '(lambda t: [t.search("a"), t.starts_with("")])(Trie())', expect: [false, true] },
      { js: '(t => [t.insert("cat"), t.startsWith("car"), t.startsWith("ca"), t.search("cats")])(new Trie())', py: '(lambda t: [t.insert("cat"), t.starts_with("car"), t.starts_with("ca"), t.search("cats")])(Trie())', expect: [null, false, true, false] }],
    jsSol: `class Trie {
  constructor() { this.root = { kids: {}, end: false }; }
  insert(word) {
    let n = this.root;
    for (const ch of word) n = n.kids[ch] ??= { kids: {}, end: false };
    n.end = true;
  }
  find(s) {
    let n = this.root;
    for (const ch of s) { n = n.kids[ch]; if (!n) return null; }
    return n;
  }
  search(word) { const n = this.find(word); return !!n && n.end; }
  startsWith(prefix) { return this.find(prefix) !== null; }
}
`,
    pySol: `class Trie:
    def __init__(self):
        self.root = {"kids": {}, "end": False}

    def insert(self, word):
        n = self.root
        for ch in word:
            n = n["kids"].setdefault(ch, {"kids": {}, "end": False})
        n["end"] = True

    def _find(self, s):
        n = self.root
        for ch in s:
            n = n["kids"].get(ch)
            if n is None:
                return None
        return n

    def search(self, word):
        n = self._find(word)
        return n is not None and n["end"]

    def starts_with(self, prefix):
        return self._find(prefix) is not None
`,
    hint: 'Each node: {kids: {letter: node}, end: bool}. search = path exists AND end; startsWith = path exists.' });

  I({ title: 'Design: rate limiter', js: 'RateLimiter', py: 'RateLimiter', params: '',
    head: { js: 'class RateLimiter', py: 'class RateLimiter' },
    idea: '<b>Pattern: sliding-window log.</b> Servers and game backends protect themselves by limiting how often a player or key may act. Keep the timestamps of allowed requests in a queue. On a new request at time t, drop timestamps that have left the window (older than or equal to <code>t − window</code>); if fewer than <code>limit</code> remain, allow it and record it. Denied requests are not recorded.',
    ex: 'limit 2 per 10 seconds: allow(1) ✓ allow(2) ✓ allow(3) ✗ allow(11): the request at 1 expired, so ✓',
    warn: 'Be exact about the window edge: here a request at time <code>t − window</code> is already outside it.',
    key: 'Old timestamps fall off the front of a queue; its length is the current rate.',
    task: '<code>new RateLimiter(limit, windowSeconds)</code> and <code>allow(t)</code> (Python: same names) returns true if fewer than <code>limit</code> allowed requests happened in the window (t − windowSeconds, t]. Times never decrease.',
    starters: { js: 'class RateLimiter {\n  constructor(limit, windowSeconds) {\n    // your code here\n  }\n  allow(t) {}\n}\n', py: 'class RateLimiter:\n    def __init__(self, limit, window_seconds):\n        pass  # your code here\n\n    def allow(self, t):\n        pass\n' },
    t: [{ js: '(r => [1, 2, 3, 11, 12, 13].map(t => r.allow(t)))(new RateLimiter(2, 10))', py: '(lambda r: [r.allow(t) for t in [1, 2, 3, 11, 12, 13]])(RateLimiter(2, 10))', expect: [true, true, false, true, true, false] },
      { js: '(r => [0, 0, 0].map(t => r.allow(t)))(new RateLimiter(1, 5))', py: '(lambda r: [r.allow(t) for t in [0, 0, 0]])(RateLimiter(1, 5))', expect: [true, false, false] },
      { js: '(r => [0, 5, 10].map(t => r.allow(t)))(new RateLimiter(1, 5))', py: '(lambda r: [r.allow(t) for t in [0, 5, 10]])(RateLimiter(1, 5))', expect: [true, true, true] }],
    jsSol: `class RateLimiter {
  constructor(limit, windowSeconds) { this.limit = limit; this.window = windowSeconds; this.times = []; }
  allow(t) {
    while (this.times.length && this.times[0] <= t - this.window) this.times.shift();
    if (this.times.length < this.limit) { this.times.push(t); return true; }
    return false;
  }
}
`,
    pySol: `from collections import deque

class RateLimiter:
    def __init__(self, limit, window_seconds):
        self.limit = limit
        self.window = window_seconds
        self.times = deque()

    def allow(self, t):
        while self.times and self.times[0] <= t - self.window:
            self.times.popleft()
        if len(self.times) < self.limit:
            self.times.append(t)
            return True
        return False
`,
    hint: 'Drop timestamps <= t - window from the front, then allow only if fewer than limit remain.' });
})();

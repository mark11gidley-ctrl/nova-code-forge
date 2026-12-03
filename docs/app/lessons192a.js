/* ===================== Five levels of JavaScript + Python practice (Nova Code Forge 19.2) =====================
   Six new problems per level — each one is a JavaScript lesson AND a Python lesson (60 lessons). */
Object.assign(window.PRACTICE_TIPS, {
  'Beginner Drills': { js: '<p><b>Beginner:</b> one idea per problem — read the examples, write one line, press Check. Return the value; do not print it.</p>', py: '<p><b>Beginner:</b> one idea per problem — read the examples, write one line, press Check. <code>return</code> the value; do not print it.</p>' },
  'Easy Drills': { js: '<p><b>Easy:</b> a loop or one array method is enough. Try the examples by hand first so you know the answer you expect.</p>', py: '<p><b>Easy:</b> a loop or one comprehension is enough. Try the examples by hand first so you know the answer you expect.</p>' },
  'Medium Challenges': { js: '<p><b>Medium:</b> you will need two or three steps — often a loop plus an object/Map or a sort. Handle the empty case first.</p>', py: '<p><b>Medium:</b> you will need two or three steps — often a loop plus a dict or a sort. Handle the empty case first.</p>' },
  'Hard Challenges': { js: '<p><b>Hard:</b> these are classic algorithm problems (dynamic programming, simulation, stacks). Sketch the idea on paper, then code the table or loop.</p>', py: '<p><b>Hard:</b> these are classic algorithm problems (dynamic programming, simulation, stacks). Sketch the idea on paper, then code the table or loop.</p>' },
  'Expert Challenges': { js: '<p><b>Expert:</b> interview-grade problems — backtracking, graph search, sliding windows, pattern matching. Start with a brute-force idea, then find the state you must remember.</p>', py: '<p><b>Expert:</b> interview-grade problems — backtracking, graph search, sliding windows, pattern matching. Start with a brute-force idea, then find the state you must remember.</p>' },
});

withLevel('Beginner', () => addProblems('Beginner Drills', [
  ['doubleIt', 'n', 'return n times two.', [[4, 8], [0, 0], [-3, -6]], String.raw`return n * 2;`, String.raw`return n * 2`, 'Multiply by 2.'],
  ['cubeIt', 'n', 'return n cubed (n × n × n).', [[2, 8], [3, 27], [-2, -8], [0, 0]], String.raw`return n ** 3;`, String.raw`return n ** 3`, '<code>n ** 3</code> is n to the power of 3.'],
  ['lastChar', 's', 'return the last character of a non-empty string.', [['hello', 'o'], ['a', 'a'], ['Nova', 'a']], String.raw`return s[s.length - 1];`, String.raw`return s[-1]`, 'The last index is length − 1 (in Python simply -1).'],
  ['joinWithDash', 'a, b', 'join two strings with a dash between them.', [['a', 'b', 'a-b'], ['rock', 'roll', 'rock-roll'], ['', 'x', '-x']], String.raw`return a + '-' + b;`, String.raw`return a + '-' + b`, 'Add the strings with "-" in the middle.'],
  ['isPositiveNum', 'n', 'true if n is greater than zero (zero is not positive).', [[5, true], [0, false], [-2, false]], String.raw`return n > 0;`, String.raw`return n > 0`, 'A comparison already gives true/false.'],
  ['rectArea', 'w, h', 'the area of a rectangle with width w and height h.', [[3, 4, 12], [5, 5, 25], [0, 9, 0]], String.raw`return w * h;`, String.raw`return w * h`, 'Width times height.'],
]));

withLevel('Easy', () => addProblems('Easy Drills', [
  ['countVowelsIn', 's', 'count the vowels (a, e, i, o, u — any case) in the text.', [['hello', 2], ['SKY', 0], ['Education', 5]], String.raw`return (s.match(/[aeiou]/gi) || []).length;`, String.raw`return sum(1 for ch in s.lower() if ch in "aeiou")`, 'Loop over the letters and count the ones in "aeiou".'],
  ['sumEvens', 'nums', 'the sum of the even numbers in the list (0 for an empty list).', [[[1, 2, 3, 4], 6], [[], 0], [[7, 9], 0], [[-2, 10], 8]], String.raw`return nums.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);`, String.raw`return sum(n for n in nums if n % 2 == 0)`, 'Keep the evens, then add them up.'],
  ['flipWordOrder', 's', 'reverse the ORDER of the words (separated by single spaces).', [['one two three', 'three two one'], ['solo', 'solo'], ['a b', 'b a']], String.raw`return s.split(' ').reverse().join(' ');`, String.raw`return ' '.join(s.split(' ')[::-1])`, 'Split into words, reverse the list, join again.'],
  ['runnerUpValue', 'nums', 'the second-largest DISTINCT value (the list has at least two different values).', [[[3, 1, 2], 2], [[5, 5, 4], 4], [[10, 9, 8, 10], 9]], String.raw`return [...new Set(nums)].sort((a, b) => b - a)[1];`, String.raw`return sorted(set(nums), reverse=True)[1]`, 'Remove duplicates, sort high→low, take index 1.'],
  ['capitalizeEach', 's', 'capitalise the first letter of every word (words are separated by single spaces).', [['hello world', 'Hello World'], ['nova', 'Nova'], ['a b c', 'A B C']], String.raw`return s.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');`, String.raw`return ' '.join(w[:1].upper() + w[1:] for w in s.split(' '))`, 'Split, fix each word, join.'],
  ['clampNum', 'n, lo, hi', 'return n, but never below lo and never above hi.', [[5, 0, 10, 5], [-3, 0, 10, 0], [99, 0, 10, 10]], String.raw`return Math.min(Math.max(n, lo), hi);`, String.raw`return min(max(n, lo), hi)`, 'Take the larger of n and lo, then the smaller of that and hi.'],
]));

withLevel('Medium', () => addProblems('Medium Challenges', [
  ['rleCompress', 's', 'compress runs of equal characters: "aaabcc" → "a3b1c2" (character, then how many in a row).', [['aaabcc', 'a3b1c2'], ['', ''], ['z', 'z1'], ['aabbbb', 'a2b4']],
    String.raw`let out = '';
for (let i = 0; i < s.length;) {
  let j = i;
  while (j < s.length && s[j] === s[i]) j++;
  out += s[i] + (j - i);
  i = j;
}
return out;`,
    String.raw`out = ''
i = 0
while i < len(s):
    j = i
    while j < len(s) and s[j] == s[i]:
        j += 1
    out += s[i] + str(j - i)
    i = j
return out`, 'Find where the current run ends (j), write the character and j − i, continue from j.'],
  ['twoSumIndices', 'nums, target', 'the first pair of positions [i, j] with i < j and nums[i] + nums[j] = target (smallest i, then smallest j); [] when none.', [[[2, 7, 11, 15], 9, [0, 1]], [[3, 2, 4], 6, [1, 2]], [[1, 2, 3], 10, []], [[3, 3], 6, [0, 1]]],
    String.raw`for (let i = 0; i < nums.length; i++)
  for (let j = i + 1; j < nums.length; j++)
    if (nums[i] + nums[j] === target) return [i, j];
return [];`,
    String.raw`for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            return [i, j]
return []`, 'Two nested loops; the inner one starts at i + 1.'],
  ['topFrequentWord', 'text', 'the most frequent word (lower-cased letters only; ties → the alphabetically first).', [['the cat and the hat', 'the'], ['b a b a', 'a'], ['Go go GO stop', 'go']],
    String.raw`const counts = {};
for (const w of text.toLowerCase().match(/[a-z]+/g) || []) counts[w] = (counts[w] || 0) + 1;
return Object.keys(counts).sort((a, b) => counts[b] - counts[a] || (a < b ? -1 : 1))[0];`,
    String.raw`import re
counts = {}
for w in re.findall(r"[a-z]+", text.lower()):
    counts[w] = counts.get(w, 0) + 1
return sorted(counts, key=lambda w: (-counts[w], w))[0]`, 'Count words in an object/dict, then sort by count (high first) and word (A→Z).'],
  ['shiftRightBy', 'arr, k', 'rotate the list to the right by k places: [1,2,3,4,5] with k=2 → [4,5,1,2,3]. k may exceed the length.', [[[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]], [[1, 2, 3], 0, [1, 2, 3]], [[1, 2, 3], 4, [3, 1, 2]], [[], 3, []]],
    String.raw`const n = arr.length;
if (!n) return [];
k %= n;
return arr.slice(n - k).concat(arr.slice(0, n - k));`,
    String.raw`n = len(arr)
if not n:
    return []
k %= n
return arr[n - k:] + arr[:n - k]`, 'Reduce k with % length, then glue the last k items in front of the rest.'],
  ['anagramGroups', 'words', 'group words that are anagrams of each other. Sort each group A→Z, then sort the groups by their first word.', [[['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]], [[], []], [['a'], [['a']]]],
    String.raw`const m = {};
for (const w of words) {
  const key = [...w].sort().join('');
  (m[key] = m[key] || []).push(w);
}
return Object.values(m).map(g => g.sort()).sort((x, y) => (x[0] < y[0] ? -1 : 1));`,
    String.raw`m = {}
for w in words:
    m.setdefault("".join(sorted(w)), []).append(w)
return sorted(sorted(g) for g in m.values())`, 'Anagrams share the same sorted letters — use that as the group key.'],
  ['compressRanges', 'nums', 'turn a sorted list of distinct integers into ranges: [1,2,3,5,7,8] → ["1-3","5","7-8"].', [[[1, 2, 3, 5, 7, 8], ['1-3', '5', '7-8']], [[], []], [[4], ['4']], [[1, 2, 4, 5], ['1-2', '4-5']]],
    String.raw`const out = [];
let i = 0;
while (i < nums.length) {
  let j = i;
  while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
  out.push(j > i ? nums[i] + '-' + nums[j] : String(nums[i]));
  i = j + 1;
}
return out;`,
    String.raw`out = []
i = 0
while i < len(nums):
    j = i
    while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
        j += 1
    out.append(str(nums[i]) + "-" + str(nums[j]) if j > i else str(nums[i]))
    i = j + 1
return out`, 'Extend j while the next number is exactly one bigger.'],
]));

withLevel('Hard', () => addProblems('Hard Challenges', [
  ['longestRisingSubseq', 'nums', 'the length of the longest strictly increasing SUBSEQUENCE (items in order, not necessarily next to each other).', [[[10, 9, 2, 5, 3, 7, 101, 18], 4], [[], 0], [[5, 4, 3], 1], [[1, 2, 3, 4], 4], [[0, 8, 4, 12, 2], 3]],
    String.raw`const dp = nums.map(() => 1);
let best = 0;
for (let i = 0; i < nums.length; i++) {
  for (let j = 0; j < i; j++) if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
  best = Math.max(best, dp[i]);
}
return best;`,
    String.raw`dp = [1] * len(nums)
for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i]:
            dp[i] = max(dp[i], dp[j] + 1)
return max(dp, default=0)`, 'dp[i] = best subsequence ENDING at i = 1 + best dp[j] over earlier smaller values.'],
  ['levenshteinSteps', 'a, b', 'the minimum number of single-character insert / delete / replace steps that turn a into b (Levenshtein).', [['kitten', 'sitting', 3], ['', 'abc', 3], ['same', 'same', 0], ['flaw', 'lawn', 2]],
    String.raw`const m = a.length, n = b.length;
const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
for (let j = 0; j <= n; j++) dp[0][j] = j;
for (let i = 1; i <= m; i++)
  for (let j = 1; j <= n; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
return dp[m][n];`,
    String.raw`m, n = len(a), len(b)
dp = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(m + 1):
    dp[i][0] = i
for j in range(n + 1):
    dp[0][j] = j
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1]
        else:
            dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
return dp[m][n]`, 'dp[i][j] = cost for the first i letters of a vs first j of b; if the letters match copy the diagonal, else 1 + the cheapest neighbour.'],
  ['coinWays', 'coins, amount', 'how many different COMBINATIONS of the coins (unlimited supply) add up to amount? Order does not matter.', [[[1, 2, 5], 5, 4], [[2], 3, 0], [[1], 0, 1], [[2, 5, 3, 6], 10, 5]],
    String.raw`const ways = Array(amount + 1).fill(0);
ways[0] = 1;
for (const c of coins)
  for (let a = c; a <= amount; a++) ways[a] += ways[a - c];
return ways[amount];`,
    String.raw`ways = [0] * (amount + 1)
ways[0] = 1
for c in coins:
    for a in range(c, amount + 1):
        ways[a] += ways[a - c]
return ways[amount]`, 'Loop over coins in the OUTER loop so each combination is counted once.'],
  ['clockwiseSpiral', 'matrix', 'read a 2-D grid clockwise from the top-left corner, spiralling inwards.', [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 3, 6, 9, 8, 7, 4, 5]], [[[1, 2], [3, 4]], [1, 2, 4, 3]], [[[1, 2, 3, 4]], [1, 2, 3, 4]], [[], []]],
    String.raw`const out = [];
if (!matrix.length) return out;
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
    String.raw`out = []
if not matrix:
    return out
top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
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
return out`, 'Keep four borders (top, bottom, left, right) and shrink one after walking each side; re-check before the last two sides.'],
  ['joinIntervals', 'iv', 'merge overlapping [start, end] intervals (touching ones count as overlapping). Return them sorted by start.', [[[[1, 3], [2, 6], [8, 10], [15, 18]], [[1, 6], [8, 10], [15, 18]]], [[[1, 4], [4, 5]], [[1, 5]]], [[], []], [[[5, 6], [1, 2]], [[1, 2], [5, 6]]]],
    String.raw`const out = [];
for (const [s, e] of [...iv].sort((x, y) => x[0] - y[0])) {
  if (out.length && s <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], e);
  else out.push([s, e]);
}
return out;`,
    String.raw`out = []
for s, e in sorted(iv):
    if out and s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])
return out`, 'Sort by start; if the next start is ≤ the last end, stretch the last interval, otherwise start a new one.'],
  ['evalPostfix', 'tokens', 'evaluate a reverse-Polish expression given as a list of strings, e.g. ["2","1","+","3","*"] = (2+1)*3 = 9. Division truncates toward zero.', [[['2', '1', '+', '3', '*'], 9], [['4', '13', '5', '/', '+'], 6], [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'], 22]],
    String.raw`const st = [];
for (const t of tokens) {
  if (['+', '-', '*', '/'].includes(t)) {
    const b = st.pop(), a = st.pop();
    st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b));
  } else st.push(Number(t));
}
return st[0];`,
    String.raw`st = []
for t in tokens:
    if t in ("+", "-", "*", "/"):
        b = st.pop()
        a = st.pop()
        st.append(a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else int(a / b))
    else:
        st.append(int(t))
return st[0]`, 'Push numbers on a stack; an operator pops two (b first!), computes, and pushes the result.'],
]));

withLevel('Expert', () => addProblems('Expert Challenges', [
  ['nQueensCount', 'n', 'how many ways can n queens be placed on an n×n chessboard so none attack each other?', [[1, 1], [2, 0], [4, 2], [5, 10], [6, 4]],
    String.raw`const place = (row, cols, d1, d2) => {
  if (row === n) return 1;
  let total = 0;
  for (let c = 0; c < n; c++) {
    if (cols.has(c) || d1.has(row - c) || d2.has(row + c)) continue;
    total += place(row + 1, new Set(cols).add(c), new Set(d1).add(row - c), new Set(d2).add(row + c));
  }
  return total;
};
return place(0, new Set(), new Set(), new Set());`,
    String.raw`def place(row, cols, d1, d2):
    if row == n:
        return 1
    total = 0
    for c in range(n):
        if c in cols or row - c in d1 or row + c in d2:
            continue
        total += place(row + 1, cols | {c}, d1 | {row - c}, d2 | {row + c})
    return total
return place(0, set(), set(), set())`, 'Place one queen per row; remember used columns and both diagonals (row−col and row+col).'],
  ['knapsack01', 'weights, values, cap', 'each item can be taken once. What is the greatest total value that fits in capacity cap?', [[[1, 3, 4, 5], [1, 4, 5, 7], 7, 9], [[2, 3], [3, 4], 1, 0], [[5], [10], 5, 10], [[], [], 10, 0]],
    String.raw`const best = Array(cap + 1).fill(0);
for (let i = 0; i < weights.length; i++)
  for (let c = cap; c >= weights[i]; c--) best[c] = Math.max(best[c], best[c - weights[i]] + values[i]);
return best[cap];`,
    String.raw`best = [0] * (cap + 1)
for w, v in zip(weights, values):
    for c in range(cap, w - 1, -1):
        best[c] = max(best[c], best[c - w] + v)
return best[cap]`, 'One row of best values per capacity; loop capacity DOWNWARDS so an item is not used twice.'],
  ['topoOrder', 'n, edges', 'nodes 0…n−1 and edges [a, b] meaning a must come before b. Return the smallest-first topological order, or [] if there is a cycle.', [[4, [[0, 1], [0, 2], [1, 3], [2, 3]], [0, 1, 2, 3]], [3, [[2, 0], [2, 1]], [2, 0, 1]], [2, [[0, 1], [1, 0]], []], [3, [], [0, 1, 2]]],
    String.raw`const indeg = Array(n).fill(0), adj = Array.from({ length: n }, () => []);
for (const [a, b] of edges) { adj[a].push(b); indeg[b]++; }
const ready = [], out = [];
for (let i = 0; i < n; i++) if (!indeg[i]) ready.push(i);
while (ready.length) {
  ready.sort((x, y) => x - y);
  const u = ready.shift();
  out.push(u);
  for (const v of adj[u]) if (--indeg[v] === 0) ready.push(v);
}
return out.length === n ? out : [];`,
    String.raw`indeg = [0] * n
adj = [[] for _ in range(n)]
for a, b in edges:
    adj[a].append(b)
    indeg[b] += 1
ready = [i for i in range(n) if indeg[i] == 0]
out = []
while ready:
    ready.sort()
    u = ready.pop(0)
    out.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0:
            ready.append(v)
return out if len(out) == n else []`, 'Kahn’s algorithm: repeatedly take the smallest node with no unmet prerequisites. Fewer than n taken means a cycle.'],
  ['mazeShortestSteps', 'grid', 'grid is a list of strings ("." open, "#" wall). Fewest steps (up/down/left/right) from the top-left to the bottom-right, or -1 if impossible.', [[['..', '..'], 2], [['.#', '#.'], -1], [['...', '.#.', '...'], 4], [['.'], 0], [['#.', '..'], -1]],
    String.raw`const R = grid.length, C = grid[0].length;
if (grid[0][0] === '#' || grid[R - 1][C - 1] === '#') return -1;
const dist = Array.from({ length: R }, () => Array(C).fill(-1));
dist[0][0] = 0;
const q = [[0, 0]];
for (let h = 0; h < q.length; h++) {
  const [r, c] = q[h];
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === '.' && dist[nr][nc] < 0) { dist[nr][nc] = dist[r][c] + 1; q.push([nr, nc]); }
  }
}
return dist[R - 1][C - 1];`,
    String.raw`R, C = len(grid), len(grid[0])
if grid[0][0] == "#" or grid[R - 1][C - 1] == "#":
    return -1
dist = [[-1] * C for _ in range(R)]
dist[0][0] = 0
q = [(0, 0)]
for r, c in q:
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == "." and dist[nr][nc] < 0:
            dist[nr][nc] = dist[r][c] + 1
            q.append((nr, nc))
return dist[R - 1][C - 1]`, 'Breadth-first search from the start: the first time you reach a cell is the shortest way there.'],
  ['dotStarMatch', 's, p', 'does the WHOLE text s match pattern p? In p, "." matches any one character and "x*" matches zero or more of x (x may be "."). No other symbols.', [['aa', 'a', false], ['aa', 'a*', true], ['ab', '.*', true], ['aab', 'c*a*b', true], ['mississippi', 'mis*is*p*.', false], ['', 'a*', true]],
    String.raw`const m = s.length, n = p.length;
const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
dp[0][0] = true;
for (let j = 2; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 2];
for (let i = 1; i <= m; i++)
  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === '*') dp[i][j] = dp[i][j - 2] || ((p[j - 2] === '.' || p[j - 2] === s[i - 1]) && dp[i - 1][j]);
    else dp[i][j] = (p[j - 1] === '.' || p[j - 1] === s[i - 1]) && dp[i - 1][j - 1];
  }
return dp[m][n];`,
    String.raw`m, n = len(s), len(p)
dp = [[False] * (n + 1) for _ in range(m + 1)]
dp[0][0] = True
for j in range(2, n + 1):
    if p[j - 1] == "*":
        dp[0][j] = dp[0][j - 2]
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if p[j - 1] == "*":
            dp[i][j] = dp[i][j - 2] or (p[j - 2] in (".", s[i - 1]) and dp[i - 1][j])
        else:
            dp[i][j] = p[j - 1] in (".", s[i - 1]) and dp[i - 1][j - 1]
return dp[m][n]`, 'dp[i][j] = first i letters of s match first j symbols of p. A "*" either drops "x*" (use dp[i][j−2]) or eats one more letter (dp[i−1][j]).'],
  ['minWindow', 's, t', 'the shortest substring of s that contains every character of t (with repeats). If several, the leftmost; "" if none.', [['ADOBECODEBANC', 'ABC', 'BANC'], ['a', 'a', 'a'], ['a', 'aa', ''], ['ab', 'b', 'b']],
    String.raw`const need = {};
for (const c of t) need[c] = (need[c] || 0) + 1;
let missing = t.length, best = '', l = 0;
for (let r = 0; r < s.length; r++) {
  if (need[s[r]] > 0) missing--;
  need[s[r]] = (need[s[r]] || 0) - 1;
  while (missing === 0) {
    if (!best || r - l + 1 < best.length) best = s.slice(l, r + 1);
    need[s[l]]++;
    if (need[s[l]] > 0) missing++;
    l++;
  }
}
return best;`,
    String.raw`need = {}
for c in t:
    need[c] = need.get(c, 0) + 1
missing, best, l = len(t), "", 0
for r, ch in enumerate(s):
    if need.get(ch, 0) > 0:
        missing -= 1
    need[ch] = need.get(ch, 0) - 1
    while missing == 0:
        if not best or r - l + 1 < len(best):
            best = s[l:r + 1]
        need[s[l]] += 1
        if need[s[l]] > 0:
            missing += 1
        l += 1
return best`, 'Sliding window: grow the right edge until every needed letter is covered, then shrink the left edge as far as you can, remembering the best window.'],
]));

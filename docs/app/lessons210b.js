/* ===================== Interview Patterns IV (Nova Code Forge 21.0 "Monarch") =====================
   More classics: tricky arrays, intervals, greedy, grid dynamic programming, BFS and merging. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const I = o => F(Object.assign({ track: 'Interview Patterns', pre: 'iv-' }, o));

  I({ title: 'Maximum product subarray', js: 'maxProductSubarray', py: 'max_product_subarray', params: 'nums',
    idea: '<b>Pattern: track both extremes.</b> With sums you only need the best running value. With products a very negative value can become the biggest after one more negative factor, so keep the running <b>maximum and minimum</b> ending at each position. At each number the new max/min is the largest/smallest of (the number itself, number × old max, number × old min). Cost: O(n) time, O(1) space.',
    ex: '[2, 3, -2, 4]: max/min after 2: 2/2; after 3: 6/3; after -2: -2/-12; after 4: 4/-48. Best seen: 6',
    warn: 'Compute the new max and new min from the <i>old</i> pair, not from a half-updated one.',
    key: 'A product’s minimum today can be tomorrow’s maximum.',
    task: 'return the largest product of any non-empty contiguous subarray.',
    t: [[[2, 3, -2, 4], 6], [[-2, 0, -1], 0], [[-2, 3, -4], 24], [[-2], -2], [[0, 2], 2]],
    jsSol: `let mx = nums[0], mn = nums[0], best = nums[0];
for (let i = 1; i < nums.length; i++) {
  const n = nums[i];
  const a = mx * n, b = mn * n;
  mx = Math.max(n, a, b);
  mn = Math.min(n, a, b);
  best = Math.max(best, mx);
}
return best;`,
    pySol: `mx = mn = best = nums[0]
for n in nums[1:]:
    a, b = mx * n, mn * n
    mx = max(n, a, b)
    mn = min(n, a, b)
    best = max(best, mx)
return best`,
    hint: 'Keep mx and mn. For each n: candidates are n, mx*n, mn*n. Update both from the old values, then update best.' });

  I({ title: 'Find the duplicate (no extra space)', js: 'findDuplicate', py: 'find_duplicate', params: 'nums',
    idea: '<b>Pattern: cycle detection on an array.</b> The list holds n + 1 numbers, each between 1 and n, so at least one repeats. Treat each value as a pointer: index → <code>nums[index]</code>. A repeated value means two indexes point to the same place, which creates a <b>cycle</b>, and the cycle’s entrance is the duplicate. Floyd’s method: a slow pointer (1 step) and fast pointer (2 steps) meet inside the cycle; restart one from 0 and move both 1 step: they meet at the entrance. Cost: O(n) time, O(1) space, array untouched.',
    ex: '[1, 3, 4, 2, 2]: 0→1→3→2→4→2→4… the cycle is 2↔4; its entrance is 2',
    warn: 'Start both pointers at index 0 and use a do/while-style loop so they leave the starting point before the first comparison.',
    key: 'Values as pointers: a duplicate is a cycle’s entrance.',
    task: 'return the one value that appears more than once (it may appear many times), without modifying the array and with O(1) extra space.',
    t: [[[1, 3, 4, 2, 2], 2], [[3, 1, 3, 4, 2], 3], [[1, 1], 1], [[2, 2, 2, 2, 2], 2], [[1, 4, 4, 2, 4], 4]],
    jsSol: `let slow = nums[0], fast = nums[nums[0]];
while (slow !== fast) { slow = nums[slow]; fast = nums[nums[fast]]; }
slow = 0;
while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }
return slow;`,
    pySol: `slow, fast = nums[0], nums[nums[0]]
while slow != fast:
    slow = nums[slow]
    fast = nums[nums[fast]]
slow = 0
while slow != fast:
    slow = nums[slow]
    fast = nums[fast]
return slow`,
    hint: 'Phase 1: slow moves 1, fast moves 2 until they meet. Phase 2: put slow back at 0 and move both 1 step until they meet again.' });

  I({ title: 'Next permutation', js: 'nextPermutation', py: 'next_permutation', params: 'nums',
    idea: '<b>Pattern: find the pivot.</b> The next arrangement in dictionary order: (1) scan from the right for the first position <code>i</code> where <code>a[i] &lt; a[i+1]</code> (the suffix after it is in descending order, the largest possible); (2) swap a[i] with the smallest value to its right that is larger than a[i]; (3) reverse the suffix so it is ascending. If no pivot exists, the array is the last arrangement: reverse it to the first. Cost: O(n).',
    ex: '[1, 3, 2]: pivot 1 (1 &lt; 3); swap with 2 → [2, 3, 1]; reverse the suffix → [2, 1, 3]',
    warn: 'Return a <i>new</i> array and leave the input as it was.',
    key: 'Find the pivot, swap with the next larger, reverse the tail.',
    task: 'return the next permutation of nums in lexicographic order (wrapping to the smallest order if nums is the largest).',
    t: [[[1, 2, 3], [1, 3, 2]], [[3, 2, 1], [1, 2, 3]], [[1, 1, 5], [1, 5, 1]], [[1, 3, 2], [2, 1, 3]], [[5], [5]]],
    jsSol: `const a = [...nums];
let i = a.length - 2;
while (i >= 0 && a[i] >= a[i + 1]) i--;
if (i >= 0) {
  let j = a.length - 1;
  while (a[j] <= a[i]) j--;
  [a[i], a[j]] = [a[j], a[i]];
}
let l = i + 1, r = a.length - 1;
while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
return a;`,
    pySol: `a = list(nums)
i = len(a) - 2
while i >= 0 and a[i] >= a[i + 1]:
    i -= 1
if i >= 0:
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
a[i + 1:] = reversed(a[i + 1:])
return a`,
    hint: 'i = last index with a[i] < a[i+1]; swap with the rightmost value greater than a[i]; reverse everything after i.' });

  I({ title: 'Set matrix zeroes', js: 'setZeroes', py: 'set_zeroes', params: 'matrix',
    idea: '<b>Pattern: mark first, then apply.</b> If you zero a row as soon as you see a 0, new zeros will fool later checks. First <i>record</i> which rows and columns contain a zero (two sets), then do a second pass that clears every cell in those rows/columns. Cost: O(m·n) time, O(m + n) space (an O(1)-space version stores the marks in the first row and column).',
    ex: '[[1,1,1],[1,0,1],[1,1,1]] → the zero is at row 1, column 1 → clear row 1 and column 1',
    warn: 'Never zero cells during the first scan.',
    key: 'Collect first, change afterwards.',
    task: 'return a new matrix where every row and column containing a 0 in the input is entirely 0.',
    t: [[[[1, 1, 1], [1, 0, 1], [1, 1, 1]], [[1, 0, 1], [0, 0, 0], [1, 0, 1]]], [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]], [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]], [[[1, 2], [3, 4]], [[1, 2], [3, 4]]]],
    jsSol: `const rows = new Set(), cols = new Set();
matrix.forEach((r, i) => r.forEach((v, j) => { if (v === 0) { rows.add(i); cols.add(j); } }));
return matrix.map((r, i) => r.map((v, j) => (rows.has(i) || cols.has(j) ? 0 : v)));`,
    pySol: `rows, cols = set(), set()
for i, r in enumerate(matrix):
    for j, v in enumerate(r):
        if v == 0:
            rows.add(i)
            cols.add(j)
return [[0 if (i in rows or j in cols) else v for j, v in enumerate(r)] for i, r in enumerate(matrix)]`,
    hint: 'First pass: record zero rows and columns. Second pass: build the result, writing 0 where the row or column is recorded.' });

  I({ title: 'Insert interval', js: 'insertInterval', py: 'insert_interval', params: 'intervals, newInterval',
    idea: '<b>Pattern: three phases on sorted intervals.</b> The list is sorted and non-overlapping. (1) Copy every interval that ends <i>before</i> the new one starts. (2) Merge every interval that overlaps the new one by widening it: start = min of starts, end = max of ends. (3) Append the merged interval, then copy everything that starts <i>after</i> it ends. Cost: O(n).',
    ex: '[[1,3],[6,9]] + [2,5]: [1,3] overlaps → merged [1,5]; [6,9] starts after 5 → result [[1,5],[6,9]]',
    warn: 'Touching counts as overlapping: [1,2] and [2,3] merge to [1,3].',
    key: 'Before, overlapping, after.',
    task: 'return the sorted list of intervals after inserting newInterval and merging any overlaps.',
    t: [[[[1, 3], [6, 9]], [2, 5], [[1, 5], [6, 9]]], [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8], [[1, 2], [3, 10], [12, 16]]], [[], [5, 7], [[5, 7]]], [[[1, 5]], [2, 3], [[1, 5]]], [[[3, 4]], [1, 2], [[1, 2], [3, 4]]]],
    jsSol: `const out = [];
let [s, e] = newInterval, i = 0;
while (i < intervals.length && intervals[i][1] < s) out.push(intervals[i++]);
while (i < intervals.length && intervals[i][0] <= e) {
  s = Math.min(s, intervals[i][0]);
  e = Math.max(e, intervals[i][1]);
  i++;
}
out.push([s, e]);
while (i < intervals.length) out.push(intervals[i++]);
return out;`,
    pySol: `out = []
s, e = new_interval
i = 0
while i < len(intervals) and intervals[i][1] < s:
    out.append(intervals[i])
    i += 1
while i < len(intervals) and intervals[i][0] <= e:
    s = min(s, intervals[i][0])
    e = max(e, intervals[i][1])
    i += 1
out.append([s, e])
out.extend(intervals[i:])
return out`,
    hint: 'Copy intervals ending before s; widen [s, e] over those starting at or before e; append it; copy the rest.' });

  I({ title: 'Partition labels', js: 'partitionLabels', py: 'partition_labels', params: 's',
    idea: '<b>Pattern: greedy with last occurrence.</b> Cut a string into as many pieces as possible so that no letter appears in two pieces. Record the <b>last index</b> of each letter. Walk the string keeping the farthest last index of any letter seen in the current piece; when you reach that index, the piece is closed. Cost: O(n).',
    ex: '"ababcbacadefegdehijhklij": letters a,b,c finish by index 8 → piece of 9; then d,e,f,g by 15 → 7; then h,i,j,k,l by 23 → 8',
    warn: 'Extend the end with <code>max</code> every step: a later letter can push the boundary further.',
    key: 'A piece ends when the walker reaches the farthest last-occurrence.',
    task: 'return the sizes of the pieces, in order.',
    t: [['ababcbacadefegdehijhklij', [9, 7, 8]], ['eccbbbbdec', [10]], ['abc', [1, 1, 1]], ['a', [1]], ['aaabbb', [3, 3]]],
    jsSol: `const last = {};
for (let i = 0; i < s.length; i++) last[s[i]] = i;
const out = [];
let start = 0, end = 0;
for (let i = 0; i < s.length; i++) {
  end = Math.max(end, last[s[i]]);
  if (i === end) { out.push(end - start + 1); start = i + 1; }
}
return out;`,
    pySol: `last = {ch: i for i, ch in enumerate(s)}
out = []
start = end = 0
for i, ch in enumerate(s):
    end = max(end, last[ch])
    if i == end:
        out.append(end - start + 1)
        start = i + 1
return out`,
    hint: 'Build last[letter]. Walk with end = max(end, last[s[i]]); when i == end, record end - start + 1.' });

  I({ title: 'Task scheduler', js: 'leastInterval', py: 'least_interval', params: 'tasks, n',
    idea: '<b>Pattern: count the bottleneck.</b> Identical tasks need <code>n</code> idle slots between them. The most frequent task decides the length: with max count <code>m</code>, you need <code>(m − 1)</code> full frames of <code>n + 1</code> slots, plus a final slot for each task that ties for the maximum. Other tasks fill the gaps; if there are so many tasks that no idle time is needed, the answer is simply the number of tasks. So: <code>max(len(tasks), (m − 1) × (n + 1) + ties)</code>.',
    ex: '"AAABBB", n = 2 → (3 − 1) × 3 + 2 = 8:  A B _ A B _ A B',
    warn: 'Take the maximum with the task count; otherwise the formula can give less than the real minimum.',
    key: 'Frames from the most frequent task, plus ties.',
    task: 'tasks is a string of letters (one per task); return the minimum number of time slots (tasks plus idle) to run them all, if equal tasks must be at least n slots apart.',
    t: [['AAABBB', 2, 8], ['AAABBB', 0, 6], ['AAAAAABCDEFG', 2, 16], ['ABC', 5, 3], ['AAAB', 2, 7]],
    jsSol: `const c = {};
for (const t of tasks) c[t] = (c[t] || 0) + 1;
const m = Math.max(...Object.values(c));
const ties = Object.values(c).filter(v => v === m).length;
return Math.max(tasks.length, (m - 1) * (n + 1) + ties);`,
    pySol: `from collections import Counter
c = Counter(tasks)
m = max(c.values())
ties = sum(1 for v in c.values() if v == m)
return max(len(tasks), (m - 1) * (n + 1) + ties)`,
    hint: 'm = highest count, ties = how many tasks have that count. Answer = max(number of tasks, (m-1)*(n+1) + ties).' });

  I({ title: 'Car fleet', js: 'carFleet', py: 'car_fleet', params: 'target, position, speed',
    idea: '<b>Pattern: sort, then compare arrival times.</b> Cars drive toward a target on a single lane and cannot pass; a faster car that catches a slower one must follow it and joins its fleet. Sort cars by starting position from the one closest to the target. Each car’s time to arrive alone is <code>(target − position) / speed</code>. Going from front to back: if a car would arrive no later than the fleet ahead, it merges; if it would arrive later, it is a new fleet. Count fleets. Cost: O(n log n).',
    ex: 'target 12; the car at 10 (speed 2) arrives in 1; the car at 8 (speed 4) in 1 → merges; the car at 0 (speed 1) in 12 → new fleet',
    warn: 'Compare with the <i>latest fleet’s</i> time, not with every car.',
    key: 'Later arrival than the fleet ahead = a new fleet.',
    task: 'return the number of car fleets that arrive at the target.',
    t: [[12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3], 3], [10, [3], [3], 1], [100, [0, 2, 4], [4, 2, 1], 1], [10, [0, 4, 2], [2, 1, 3], 1], [10, [6, 8], [3, 2], 2]],
    jsSol: `const cars = position.map((p, i) => [p, speed[i]]).sort((a, b) => b[0] - a[0]);
let fleets = 0, lead = 0;
for (const [p, s] of cars) {
  const t = (target - p) / s;
  if (t > lead) { fleets++; lead = t; }
}
return fleets;`,
    pySol: `cars = sorted(zip(position, speed), reverse=True)
fleets = 0
lead = 0
for p, s in cars:
    t = (target - p) / s
    if t > lead:
        fleets += 1
        lead = t
return fleets`,
    hint: 'Sort by position descending. Keep the arrival time of the current front fleet; a car with a larger time starts a new fleet.' });

  I({ title: 'Minimum window substring', js: 'minWindow', py: 'min_window', params: 's, t',
    idea: '<b>Pattern: variable sliding window with counts.</b> Find the shortest part of s containing every letter of t (with multiplicity). Expand the right edge adding letters; track how many required letters are still <b>missing</b>. When nothing is missing, shrink from the left as long as the window stays valid, recording the best. Each index enters and leaves once: O(n) time.',
    ex: 's = "ADOBECODEBANC", t = "ABC" → "BANC"',
    warn: 'Track needed counts per letter, and only reduce <i>missing</i> when a needed letter’s count is still positive.',
    key: 'Grow until valid, shrink while valid.',
    task: 'return the shortest substring of s that contains all letters of t, or "" if none. (Tests have a unique answer.)',
    t: [['ADOBECODEBANC', 'ABC', 'BANC'], ['a', 'a', 'a'], ['a', 'aa', ''], ['ab', 'b', 'b'], ['bba', 'ab', 'ba']],
    jsSol: `const need = {};
for (const ch of t) need[ch] = (need[ch] || 0) + 1;
let missing = t.length, left = 0, best = [0, Infinity];
for (let right = 0; right < s.length; right++) {
  const ch = s[right];
  if (need[ch] > 0) missing--;
  need[ch] = (need[ch] || 0) - 1;
  while (missing === 0) {
    if (right - left < best[1] - best[0]) best = [left, right];
    const l = s[left];
    need[l]++;
    if (need[l] > 0) missing++;
    left++;
  }
}
return best[1] === Infinity ? '' : s.slice(best[0], best[1] + 1);`,
    pySol: `need = {}
for ch in t:
    need[ch] = need.get(ch, 0) + 1
missing = len(t)
left = 0
best = (0, float("inf"))
for right, ch in enumerate(s):
    if need.get(ch, 0) > 0:
        missing -= 1
    need[ch] = need.get(ch, 0) - 1
    while missing == 0:
        if right - left < best[1] - best[0]:
            best = (left, right)
        l = s[left]
        need[l] += 1
        if need[l] > 0:
            missing += 1
        left += 1
return "" if best[1] == float("inf") else s[best[0]:best[1] + 1]`,
    hint: 'need[ch] > 0 means that letter is still wanted. Add right letter; while nothing is missing, record and drop the left letter.' });

  I({ title: 'Decode ways', js: 'numDecodings', py: 'num_decodings', params: 's',
    idea: '<b>Pattern: 1-D dynamic programming.</b> A string of digits is decoded as letters A=1 … Z=26. Let <code>ways[i]</code> be the number of decodings of the first i digits. The last digit alone works if it is 1–9 (add ways[i−1]); the last two digits together work if they form 10–26 (add ways[i−2]). A leading zero can only appear as part of 10 or 20. Cost: O(n).',
    ex: '"226" → 2|2|6, 22|6, 2|26 → 3 ways',
    warn: '"0" alone is invalid, and "06" is not the same as "6".',
    key: 'ways[i] = (single digit ok ? ways[i-1]) + (pair ok ? ways[i-2]).',
    task: 'return how many ways the digit string can be decoded (0 if none).',
    t: [['12', 2], ['226', 3], ['06', 0], ['10', 1], ['2101', 1], ['27', 1], ['100', 0]],
    jsSol: `const n = s.length;
const ways = new Array(n + 1).fill(0);
ways[0] = 1;
for (let i = 1; i <= n; i++) {
  if (s[i - 1] !== '0') ways[i] += ways[i - 1];
  if (i >= 2) {
    const two = Number(s.slice(i - 2, i));
    if (two >= 10 && two <= 26) ways[i] += ways[i - 2];
  }
}
return ways[n];`,
    pySol: `n = len(s)
ways = [0] * (n + 1)
ways[0] = 1
for i in range(1, n + 1):
    if s[i - 1] != "0":
        ways[i] += ways[i - 1]
    if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:
        ways[i] += ways[i - 2]
return ways[n]`,
    hint: 'ways[0] = 1. For each i: add ways[i-1] if the last digit is not 0; add ways[i-2] if the last two digits are 10..26.' });

  I({ title: 'Unique paths with obstacles', js: 'uniquePathsGrid', py: 'unique_paths_grid', params: 'grid',
    idea: '<b>Pattern: grid dynamic programming.</b> A robot moves only right or down from the top-left to the bottom-right; cells with 1 are blocked. The number of ways to reach a cell is the sum of the ways to reach the cell above and the cell to the left (0 for a blocked cell). Fill row by row. Cost: O(rows × cols).',
    ex: '[[0,0,0],[0,1,0],[0,0,0]] → 2 paths (around the blocked centre)',
    warn: 'Check the start and finish: if either is blocked the answer is 0.',
    key: 'paths(cell) = paths(above) + paths(left).',
    task: 'return the number of paths from the top-left to the bottom-right of grid (0 = free, 1 = blocked).',
    t: [[[[0, 0, 0], [0, 1, 0], [0, 0, 0]], 2], [[[0, 1], [0, 0]], 1], [[[1, 0]], 0], [[[0]], 1], [[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 10]],
    jsSol: `const R = grid.length, C = grid[0].length;
const p = Array.from({ length: R }, () => new Array(C).fill(0));
for (let i = 0; i < R; i++) {
  for (let j = 0; j < C; j++) {
    if (grid[i][j] === 1) continue;
    if (i === 0 && j === 0) p[i][j] = 1;
    else p[i][j] = (i ? p[i - 1][j] : 0) + (j ? p[i][j - 1] : 0);
  }
}
return p[R - 1][C - 1];`,
    pySol: `R, C = len(grid), len(grid[0])
p = [[0] * C for _ in range(R)]
for i in range(R):
    for j in range(C):
        if grid[i][j] == 1:
            continue
        if i == 0 and j == 0:
            p[i][j] = 1
        else:
            p[i][j] = (p[i - 1][j] if i else 0) + (p[i][j - 1] if j else 0)
return p[R - 1][C - 1]`,
    hint: 'p[0][0] = 1 (if free). Every other free cell = above + left; blocked cells stay 0.' });

  I({ title: 'Minimum path sum', js: 'minPathSum', py: 'min_path_sum', params: 'grid',
    idea: '<b>Pattern: grid dynamic programming (optimising).</b> Moving only right or down, the cheapest way into a cell is its own cost plus the cheaper of (cell above, cell to the left). The first row and column have only one way in. Cost: O(rows × cols); you can reuse a single row of storage.',
    ex: '[[1,3,1],[1,5,1],[4,2,1]] → 1 → 3 → 1 → 1 → 1 = 7',
    warn: 'Handle the edges: the first row can only come from the left, the first column only from above.',
    key: 'best(cell) = cost + min(best above, best left).',
    task: 'return the smallest sum of numbers along a path from the top-left to the bottom-right moving only right or down.',
    t: [[[[1, 3, 1], [1, 5, 1], [4, 2, 1]], 7], [[[1, 2, 3], [4, 5, 6]], 12], [[[5]], 5], [[[1, 2], [1, 1]], 3]],
    jsSol: `const R = grid.length, C = grid[0].length;
const d = grid.map(r => [...r]);
for (let i = 0; i < R; i++) {
  for (let j = 0; j < C; j++) {
    if (i === 0 && j === 0) continue;
    const up = i ? d[i - 1][j] : Infinity, left = j ? d[i][j - 1] : Infinity;
    d[i][j] += Math.min(up, left);
  }
}
return d[R - 1][C - 1];`,
    pySol: `R, C = len(grid), len(grid[0])
d = [list(r) for r in grid]
for i in range(R):
    for j in range(C):
        if i == 0 and j == 0:
            continue
        up = d[i - 1][j] if i else float("inf")
        left = d[i][j - 1] if j else float("inf")
        d[i][j] += min(up, left)
return d[R - 1][C - 1]`,
    hint: 'Add to each cell the smaller of the best sum from above and from the left (ignore a neighbour that does not exist).' });

  I({ title: 'Partition equal subset sum', js: 'canPartition', py: 'can_partition', params: 'nums',
    idea: '<b>Pattern: subset-sum (0/1 knapsack).</b> Can the numbers be split into two groups with equal sums? Only if the total is even; then you need a subset summing to <code>total / 2</code>. Keep a table <code>can[s]</code> = “some subset makes sum s”. For each number, update sums from high to low (so a number is used at most once): <code>can[s] ||= can[s − n]</code>. Cost: O(n × total).',
    ex: '[1, 5, 11, 5]: total 22, target 11 → 11 alone works → true',
    warn: 'Loop the sums <i>downwards</i>; going upwards would let one number be used several times.',
    key: 'Odd total → no. Otherwise find a subset with half the total.',
    task: 'return true if nums can be split into two subsets with the same sum.',
    t: [[[1, 5, 11, 5], true], [[1, 2, 3, 5], false], [[2, 2], true], [[1], false], [[3, 3, 3, 4, 5], true]],
    jsSol: `const total = nums.reduce((a, b) => a + b, 0);
if (total % 2) return false;
const target = total / 2;
const can = new Array(target + 1).fill(false);
can[0] = true;
for (const n of nums) {
  for (let s = target; s >= n; s--) if (can[s - n]) can[s] = true;
}
return can[target];`,
    pySol: `total = sum(nums)
if total % 2:
    return False
target = total // 2
can = [False] * (target + 1)
can[0] = True
for n in nums:
    for s in range(target, n - 1, -1):
        if can[s - n]:
            can[s] = True
return can[target]`,
    hint: 'If total is odd return false. Otherwise mark reachable sums up to total/2, processing sums downwards for each number.' });

  I({ title: 'Rotting oranges (multi-source BFS)', js: 'orangesRotting', py: 'oranges_rotting', params: 'grid',
    idea: '<b>Pattern: multi-source BFS.</b> Cells: 0 empty, 1 fresh orange, 2 rotten orange. Every minute each rotten orange rots its four neighbours. Put <i>all</i> rotten oranges in the queue at the start (they spread at the same time) and run BFS level by level: one level = one minute. At the end, if any fresh orange remains it can never rot. Cost: O(rows × cols).',
    ex: '[[2,1,1],[1,1,0],[0,1,1]] → 4 minutes',
    warn: 'Count fresh oranges up front; if none exist the answer is 0 minutes, even though the loop does no work.',
    key: 'Start the BFS from every source at once.',
    task: 'return the minutes until no fresh orange is left, or -1 if some can never rot.',
    t: [[[[2, 1, 1], [1, 1, 0], [0, 1, 1]], 4], [[[2, 1, 1], [0, 1, 1], [1, 0, 1]], -1], [[[0, 2]], 0], [[[0]], 0], [[[1]], -1]],
    jsSol: `const R = grid.length, C = grid[0].length;
const g = grid.map(r => [...r]);
let queue = [], fresh = 0;
for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
  if (g[i][j] === 2) queue.push([i, j]);
  else if (g[i][j] === 1) fresh++;
}
let minutes = 0;
while (queue.length && fresh) {
  const next = [];
  for (const [i, j] of queue) {
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj;
      if (a >= 0 && a < R && b >= 0 && b < C && g[a][b] === 1) { g[a][b] = 2; fresh--; next.push([a, b]); }
    }
  }
  queue = next;
  minutes++;
}
return fresh ? -1 : minutes;`,
    pySol: `R, C = len(grid), len(grid[0])
g = [list(r) for r in grid]
queue = []
fresh = 0
for i in range(R):
    for j in range(C):
        if g[i][j] == 2:
            queue.append((i, j))
        elif g[i][j] == 1:
            fresh += 1
minutes = 0
while queue and fresh:
    nxt = []
    for i, j in queue:
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = i + di, j + dj
            if 0 <= a < R and 0 <= b < C and g[a][b] == 1:
                g[a][b] = 2
                fresh -= 1
                nxt.append((a, b))
    queue = nxt
    minutes += 1
return -1 if fresh else minutes`,
    hint: 'Queue every 2. Process the queue one level at a time; each level rots the fresh neighbours and costs one minute.' });

  I({ title: 'Word ladder', js: 'ladderLength', py: 'ladder_length', params: 'beginWord, endWord, words',
    idea: '<b>Pattern: BFS for the shortest transformation.</b> Words are nodes; two words are joined if they differ in exactly one letter. Changing one letter at a time (each intermediate word must be in the list), find the shortest chain. BFS explores by distance, so the first time you reach the end word is the shortest. For each word try all 26 letters at each position and check a set: O(N · L · 26).',
    ex: '"hit" → "hot" → "dot" → "dog" → "cog": 5 words in the chain',
    warn: 'Remove words from the set once visited, otherwise you loop forever. The end word must be in the list.',
    key: 'Shortest path in an unweighted graph = BFS.',
    task: 'return the number of words in the shortest chain from beginWord to endWord (counting both), or 0 if none.',
    t: [['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog'], 5], ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log'], 0], ['a', 'c', ['a', 'b', 'c'], 2], ['cat', 'cat', ['cat'], 1]],
    jsSol: `const dict = new Set(words);
if (beginWord === endWord) return 1;
if (!dict.has(endWord)) return 0;
let queue = [beginWord], steps = 1;
dict.delete(beginWord);
while (queue.length) {
  const next = [];
  for (const w of queue) {
    for (let i = 0; i < w.length; i++) {
      for (let c = 97; c < 123; c++) {
        const x = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
        if (x === endWord) return steps + 1;
        if (dict.has(x)) { dict.delete(x); next.push(x); }
      }
    }
  }
  queue = next;
  steps++;
}
return 0;`,
    pySol: `dict_ = set(words)
if begin_word == end_word:
    return 1
if end_word not in dict_:
    return 0
queue = [begin_word]
steps = 1
dict_.discard(begin_word)
while queue:
    nxt = []
    for w in queue:
        for i in range(len(w)):
            for c in "abcdefghijklmnopqrstuvwxyz":
                x = w[:i] + c + w[i + 1:]
                if x == end_word:
                    return steps + 1
                if x in dict_:
                    dict_.remove(x)
                    nxt.append(x)
    queue = nxt
    steps += 1
return 0`,
    hint: 'BFS by levels: for each word try changing each letter; if the new word is the end return steps + 1; if it is in the set, remove it and queue it.' });

  I({ title: 'K closest points to the origin', js: 'kClosest', py: 'k_closest', params: 'points, k',
    idea: '<b>Pattern: top-k by a key.</b> Distance to the origin is <code>√(x² + y²)</code>, but ordering by the <i>squared</i> distance gives the same order and avoids square roots and rounding errors. Sort by that key and take the first k: O(n log n). For huge inputs, keep a max-heap of size k instead: O(n log k).',
    ex: '[[3,3],[5,-1],[-2,4]], k = 2: squared distances 18, 26, 20 → [[3,3],[-2,4]]',
    warn: 'Compare squared distances; never compare floating-point square roots when integers do the job.',
    key: 'Sort by x² + y², take k.',
    task: 'return the k points closest to (0, 0), nearest first. (Tests have no ties.)',
    t: [[[[1, 3], [-2, 2]], 1, [[-2, 2]]], [[[3, 3], [5, -1], [-2, 4]], 2, [[3, 3], [-2, 4]]], [[[0, 1], [1, 0], [2, 2]], 1, [[0, 1]]], [[[1, 1], [2, 2], [3, 3]], 3, [[1, 1], [2, 2], [3, 3]]]],
    jsSol: `return [...points].sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1])).slice(0, k);`,
    pySol: `return sorted(points, key=lambda p: p[0] * p[0] + p[1] * p[1])[:k]`,
    hint: 'Sort a copy by x*x + y*y and slice the first k.' });

  I({ title: 'Merge k sorted lists', js: 'mergeKSorted', py: 'merge_k_sorted', params: 'lists',
    idea: '<b>Pattern: divide and conquer (or a heap).</b> Merging two sorted lists is a linear two-pointer walk. To merge k lists, merge them <i>pairwise</i> in rounds: k → k/2 → … → 1. Each round touches every element once, and there are log k rounds, so the cost is O(N log k) for N items in total. The heap version keeps the smallest unmerged head of every list in a min-heap, with the same cost.',
    ex: '[[1,4,5],[1,3,4],[2,6]] → [1,1,2,3,4,4,5,6]',
    warn: 'Handle empty lists and an empty list of lists.',
    key: 'Pairwise merges: log k rounds of linear work.',
    task: 'return one sorted list holding all the values of the sorted input lists. Do the merging yourself instead of sorting everything.',
    t: [[[[1, 4, 5], [1, 3, 4], [2, 6]], [1, 1, 2, 3, 4, 4, 5, 6]], [[], []], [[[], [1]], [1]], [[[5]], [5]], [[[1, 2], [3, 4], [0, 9], [5, 6, 7]], [0, 1, 2, 3, 4, 5, 6, 7, 9]]],
    jsSol: `const merge = (a, b) => {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
};
let cur = lists.map(l => [...l]);
if (!cur.length) return [];
while (cur.length > 1) {
  const next = [];
  for (let i = 0; i < cur.length; i += 2) next.push(i + 1 < cur.length ? merge(cur[i], cur[i + 1]) : cur[i]);
  cur = next;
}
return cur[0];`,
    pySol: `def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out

cur = [list(l) for l in lists]
if not cur:
    return []
while len(cur) > 1:
    nxt = []
    for i in range(0, len(cur), 2):
        nxt.append(merge(cur[i], cur[i + 1]) if i + 1 < len(cur) else cur[i])
    cur = nxt
return cur[0]`,
    hint: 'Write merge(a, b) with two pointers. Then repeatedly merge neighbours (0 with 1, 2 with 3, …) until one list remains.' });
})();

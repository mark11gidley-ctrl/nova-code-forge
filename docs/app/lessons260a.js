/* ===================== Algorithms and Data Labs, part 2 (Nova Code Forge 26.0) =====================
   Added after community feedback asked for more hands-on labs and more algorithm and data labs. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Algorithms and Data Labs', pre: 'ad-' }, o));

  A({ title: 'Binary search', js: 'binarySearch', py: 'binary_search', params: 'nums, target',
    idea: 'Looking through a <b>sorted</b> list one item at a time is slow. <b>Binary search</b> looks at the middle: if the target is smaller, the answer must be in the left half; if larger, in the right half. Each step throws away half of what is left, so a million items need only about 20 looks. Keep two positions, <code>lo</code> and <code>hi</code>, and move them inward.',
    ex: '[1, 3, 5, 7, 9] looking for 7 → position 3',
    warn: 'The list must be sorted. Return -1 when the target is missing. Watch the loop condition: keep going while lo &lt;= hi.',
    key: 'mid = the middle of lo and hi; compare nums[mid] with target.',
    task: 'return the position of <code>target</code> in <code>nums</code>, or -1.',
    t: [[[1, 3, 5, 7, 9], 7, 3], [[1, 3, 5, 7, 9], 1, 0], [[1, 3, 5, 7, 9], 9, 4], [[1, 3, 5, 7, 9], 4, -1], [[], 3, -1], [[5], 5, 0]],
    jsSol: `let lo = 0, hi = nums.length - 1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (nums[mid] === target) return mid;
  if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;
}
return -1;`,
    pySol: `lo, hi = 0, len(nums) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
return -1`,
    hint: 'Move lo to mid + 1 or hi to mid - 1.' });

  A({ title: 'Are the brackets balanced?', js: 'balanced', py: 'balanced', params: 'text',
    idea: 'Code editors, compilers and JSON parsers all check that every opening bracket has a matching closing one in the right order. A <b>stack</b> (last in, first out) does it: push each opener; on a closer, the top of the stack must be its matching opener. Ignore every other character. At the end the stack must be empty.',
    ex: '"{[()]}" is balanced; "([)]" is not; "((" is not',
    warn: 'A closer with an empty stack is a failure. Leftover openers at the end are a failure too.',
    key: 'A dictionary from each closer to its opener makes the check short.',
    task: 'return <code>true</code> when the brackets <code>()[]{}</code> in <code>text</code> are balanced.',
    t: [['{[()]}', true], ['([)]', false], ['((', false], ['', true], ['a(b)c[d]', true], [')(', false], ['}', false]],
    jsSol: `const pairs = { ')': '(', ']': '[', '}': '{' };
const stack = [];
for (const c of text) {
  if (c === '(' || c === '[' || c === '{') stack.push(c);
  else if (pairs[c]) { if (stack.pop() !== pairs[c]) return false; }
}
return stack.length === 0;`,
    pySol: `pairs = {')': '(', ']': '[', '}': '{'}
stack = []
for c in text:
    if c in '([{':
        stack.append(c)
    elif c in pairs:
        if not stack or stack.pop() != pairs[c]:
            return False
return len(stack) == 0`,
    hint: 'Push openers; pop and compare on closers.' });

  A({ title: 'Merge two sorted lists', js: 'mergeSorted', py: 'merge_sorted', params: 'a, b',
    idea: 'Merge sort, database joins and log merging all rely on combining two already-sorted lists into one sorted list without sorting again. Keep one position in each list. Repeatedly take the smaller of the two current items and move that position forward. When one list runs out, copy the rest of the other.',
    ex: '[1, 4, 6] and [2, 3, 7] → [1, 2, 3, 4, 6, 7]',
    warn: 'When the two items are equal, take from the first list (this keeps the merge stable).',
    key: 'Two positions i and j, and a result list.',
    task: 'return one sorted list holding every number from <code>a</code> and <code>b</code>.',
    t: [[[1, 4, 6], [2, 3, 7], [1, 2, 3, 4, 6, 7]], [[], [1, 2], [1, 2]], [[1, 2], [], [1, 2]], [[1, 1], [1], [1, 1, 1]], [[5], [1, 9], [1, 5, 9]]],
    jsSol: `const out = [];
let i = 0, j = 0;
while (i < a.length && j < b.length) {
  if (a[i] <= b[j]) out.push(a[i++]); else out.push(b[j++]);
}
while (i < a.length) out.push(a[i++]);
while (j < b.length) out.push(b[j++]);
return out;`,
    pySol: `out = []
i = j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        out.append(a[i]); i += 1
    else:
        out.append(b[j]); j += 1
out.extend(a[i:])
out.extend(b[j:])
return out`,
    hint: 'Compare a[i] and b[j], take the smaller, advance that position.' });

  A({ title: 'Best running total (maximum subarray)', js: 'maxSubarray', py: 'max_subarray', params: 'nums',
    idea: 'Given daily profits (some negative), which <b>consecutive</b> stretch of days earns the most? This is the maximum subarray problem and <b>Kadane’s algorithm</b> solves it in one pass. Walk through the list keeping the best total of a stretch that ends here: either extend the previous stretch or start fresh at this number, whichever is bigger. Track the best seen so far.',
    ex: '[-2, 1, -3, 4, -1, 2, 1, -5, 4] → 6 (the stretch 4, -1, 2, 1)',
    warn: 'If every number is negative, the answer is the largest single number, not 0. The list is never empty here.',
    key: 'here = max(x, here + x); best = max(best, here)',
    task: 'return the largest sum of a non-empty consecutive stretch of <code>nums</code>.',
    t: [[[-2, 1, -3, 4, -1, 2, 1, -5, 4], 6], [[1], 1], [[-3, -1, -2], -1], [[5, 4, -1, 7, 8], 23], [[2, -5, 3], 3]],
    jsSol: `let here = nums[0], best = nums[0];
for (let i = 1; i < nums.length; i++) {
  here = Math.max(nums[i], here + nums[i]);
  best = Math.max(best, here);
}
return best;`,
    pySol: `here = best = nums[0]
for x in nums[1:]:
    here = max(x, here + x)
    best = max(best, here)
return best`,
    hint: 'Start with the first number for both here and best.' });

  A({ title: 'Rotate a list', js: 'rotate', py: 'rotate', params: 'items, k',
    idea: 'Rotating moves the last <code>k</code> items to the front, like a carousel. It shows up in circular buffers, schedules and image transforms. If <code>k</code> is bigger than the list, it wraps around, so only <code>k mod length</code> matters. Return a <b>new</b> list; do not change the input.',
    ex: '[1, 2, 3, 4, 5] rotated by 2 → [4, 5, 1, 2, 3]',
    warn: 'An empty list stays empty (and avoid dividing by zero). k can be larger than the length.',
    key: 'Use slices: the last k items, then the rest.',
    task: 'return the list rotated right by <code>k</code> places.',
    t: [[[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]], [[1, 2, 3], 3, [1, 2, 3]], [[1, 2, 3], 4, [3, 1, 2]], [[], 5, []], [[1, 2], 0, [1, 2]]],
    jsSol: `if (items.length === 0) return [];
const r = k % items.length;
if (r === 0) return items.slice();
return items.slice(-r).concat(items.slice(0, items.length - r));`,
    pySol: `if not items:
    return []
r = k % len(items)
if r == 0:
    return list(items)
return items[-r:] + items[:-r]`,
    hint: 'r = k % length, then join the last r items with the rest.' });

  A({ title: 'Ways to climb stairs', js: 'climb', py: 'climb', params: 'n',
    idea: 'You climb <code>n</code> steps taking 1 or 2 steps at a time. How many different ways are there? To reach step n you came from step n-1 (a 1-step) or step n-2 (a 2-step), so <code>ways(n) = ways(n-1) + ways(n-2)</code>. That is the Fibonacci pattern, and a classic first example of <b>dynamic programming</b>: build answers from smaller answers instead of recomputing them.',
    ex: 'n = 4 → 5 ways: 1111, 112, 121, 211, 22',
    warn: 'ways(1) = 1 and ways(2) = 2. Do not use plain recursion for big n: it repeats work and gets very slow.',
    key: 'Keep the last two answers and roll them forward.',
    task: 'return the number of ways to climb <code>n</code> steps.',
    t: [[1, 1], [2, 2], [3, 3], [4, 5], [5, 8], [10, 89], [30, 1346269]],
    jsSol: `if (n <= 2) return n;
let a = 1, b = 2;
for (let i = 3; i <= n; i++) { const c = a + b; a = b; b = c; }
return b;`,
    pySol: `if n <= 2:
    return n
a, b = 1, 2
for _ in range(3, n + 1):
    a, b = b, a + b
return b`,
    hint: 'Loop from 3 to n, with a and b as the previous two answers.' });

  A({ title: 'Is it a palindrome?', js: 'isPalindrome', py: 'is_palindrome', params: 'text',
    idea: 'A palindrome reads the same forwards and backwards: “racecar”, or “A man, a plan, a canal: Panama” once you ignore spaces, punctuation and capital letters. Clean the text first (keep only letters and digits, lower-case them), then compare it with its reverse.',
    ex: '"A man, a plan, a canal: Panama" → true',
    warn: 'An empty string (or one with no letters or digits) counts as a palindrome here.',
    key: 'Filter to letters and digits, lower-case, compare with the reversed copy.',
    task: 'return <code>true</code> if <code>text</code> is a palindrome ignoring case and punctuation.',
    t: [['racecar', true], ['A man, a plan, a canal: Panama', true], ['hello', false], ['', true], ['No lemon, no melon', true], ['ab', false], ['0P', false]],
    jsSol: `const s = text.toLowerCase().replace(/[^a-z0-9]/g, '');
return s === s.split('').reverse().join('');`,
    pySol: `s = ''.join(c.lower() for c in text if c.isalnum() and c.isascii())
return s == s[::-1]`,
    hint: 'Clean first, then compare with the reverse.' });

  A({ title: 'Most common word', js: 'topWord', py: 'top_word', params: 'text',
    idea: 'Counting how often things appear is one of the most useful skills in data work: top search terms, error types, popular tags. Split the text into words, lower-case them, and count each in a dictionary. Then pick the word with the biggest count. If two words tie, pick the one that comes first in the alphabet.',
    ex: '"the cat and the dog and the bird" → "the" (3 times)',
    warn: 'Words are separated by whitespace. Ignore case. Return an empty string for empty text.',
    key: 'A dictionary of counts, then compare count first, alphabet second.',
    task: 'return the most frequent lower-case word in <code>text</code>.',
    t: [['the cat and the dog and the bird', 'the'], ['b a b a', 'a'], ['One one ONE two', 'one'], ['', ''], ['solo', 'solo'], ['x y z', 'x']],
    jsSol: `const words = text.toLowerCase().split(/\\s+/).filter(Boolean);
const counts = {};
for (const w of words) counts[w] = (counts[w] || 0) + 1;
let best = '';
for (const w of Object.keys(counts)) {
  if (best === '' || counts[w] > counts[best] || (counts[w] === counts[best] && w < best)) best = w;
}
return best;`,
    pySol: `words = text.lower().split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
best = ''
for w in counts:
    if best == '' or counts[w] > counts[best] or (counts[w] == counts[best] and w < best):
        best = w
return best`,
    hint: 'Compare counts; on a tie, the smaller string wins.' });

  A({ title: 'Flatten a nested list', js: 'flatten', py: 'flatten', params: 'items',
    idea: 'Data from APIs and files is often <b>nested</b>: lists inside lists inside lists. Flattening turns <code>[1, [2, [3, 4]], 5]</code> into <code>[1, 2, 3, 4, 5]</code>. Because the depth is unknown, the natural tool is <b>recursion</b>: go through each item; if it is a list, flatten that list first and add its items; otherwise add the item itself.',
    ex: '[1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5]',
    warn: 'Keep the original order. Empty inner lists vanish.',
    key: 'A function that calls itself for list items.',
    task: 'return a flat list of all non-list items in <code>items</code>, in order.',
    t: [[[1, [2, [3, 4]], 5], [1, 2, 3, 4, 5]], [[], []], [[[], [[]]], []], [[[1, 2], [3]], [1, 2, 3]], [[1, 2, 3], [1, 2, 3]], [[[[[7]]]], [7]]],
    jsSol: `const out = [];
for (const x of items) {
  if (Array.isArray(x)) out.push(...flatten(x)); else out.push(x);
}
return out;`,
    pySol: `out = []
for x in items:
    if isinstance(x, list):
        out.extend(flatten(x))
    else:
        out.append(x)
return out`,
    hint: 'Recurse into lists with flatten(x).' });

  A({ title: 'Transpose a grid', js: 'transpose', py: 'transpose', params: 'grid',
    idea: 'Transposing flips a table over its diagonal so rows become columns. It is used for spreadsheets, images, matrices and turning “list of records” into “list of columns”. The item at row <code>r</code>, column <code>c</code> moves to row <code>c</code>, column <code>r</code>. A grid with R rows and C columns becomes C rows and R columns.',
    ex: '[[1, 2, 3], [4, 5, 6]] → [[1, 4], [2, 5], [3, 6]]',
    warn: 'The grid is rectangular (all rows the same length). An empty grid stays empty.',
    key: 'The new row c is made from grid[r][c] for every r.',
    task: 'return the transposed grid.',
    t: [[[[1, 2, 3], [4, 5, 6]], [[1, 4], [2, 5], [3, 6]]], [[[1]], [[1]]], [[], []], [[[1, 2], [3, 4]], [[1, 3], [2, 4]]], [[[1], [2], [3]], [[1, 2, 3]]]],
    jsSol: `if (grid.length === 0) return [];
const out = [];
for (let c = 0; c < grid[0].length; c++) {
  const row = [];
  for (let r = 0; r < grid.length; r++) row.push(grid[r][c]);
  out.push(row);
}
return out;`,
    pySol: `if not grid:
    return []
out = []
for c in range(len(grid[0])):
    out.append([grid[r][c] for r in range(len(grid))])
return out`,
    hint: 'Loop over columns first, then collect that column from every row.' });

  A({ title: 'Pascal’s triangle row', js: 'pascalRow', py: 'pascal_row', params: 'n',
    idea: 'Pascal’s triangle starts with 1; every number is the sum of the two above it. Row 0 is <code>[1]</code>, row 1 is <code>[1, 1]</code>, row 2 is <code>[1, 2, 1]</code>, row 3 is <code>[1, 3, 3, 1]</code>. The numbers count combinations and appear in probability and polynomial expansion. Build each row from the one before: put a 1 at each end and add neighbours in the middle.',
    ex: 'Row 4 → [1, 4, 6, 4, 1]',
    warn: 'Rows are counted from 0.',
    key: 'next[i] = prev[i-1] + prev[i] for the middle numbers.',
    task: 'return row number <code>n</code> of Pascal’s triangle.',
    t: [[0, [1]], [1, [1, 1]], [2, [1, 2, 1]], [4, [1, 4, 6, 4, 1]], [6, [1, 6, 15, 20, 15, 6, 1]]],
    jsSol: `let row = [1];
for (let r = 0; r < n; r++) {
  const next = [1];
  for (let i = 1; i < row.length; i++) next.push(row[i - 1] + row[i]);
  next.push(1);
  row = next;
}
return row;`,
    pySol: `row = [1]
for _ in range(n):
    nxt = [1]
    for i in range(1, len(row)):
        nxt.append(row[i - 1] + row[i])
    nxt.append(1)
    row = nxt
return row`,
    hint: 'Build the rows one at a time, up to n.' });

  A({ title: 'Merge overlapping intervals', js: 'mergeIntervals', py: 'merge_intervals', params: 'intervals',
    idea: 'Calendars, bookings and IP ranges are lists of <b>intervals</b> <code>[start, end]</code>. Overlapping ones should be merged into one. First <b>sort</b> by start. Then walk through: if the next interval starts at or before the end of the current merged one, extend that end (to the larger of the two ends); otherwise start a new one.',
    ex: '[[1, 3], [2, 6], [8, 10]] → [[1, 6], [8, 10]]',
    warn: 'Intervals that touch (end equals next start) are merged. The input is not sorted. Do not change the input list.',
    key: 'Sort by start, then compare each interval with the last merged one.',
    task: 'return the merged intervals sorted by start.',
    t: [[[[1, 3], [2, 6], [8, 10]], [[1, 6], [8, 10]]], [[[1, 4], [4, 5]], [[1, 5]]], [[], []], [[[5, 6], [1, 2]], [[1, 2], [5, 6]]], [[[1, 10], [2, 3]], [[1, 10]]]],
    jsSol: `const sorted = intervals.map(x => x.slice()).sort((p, q) => p[0] - q[0]);
const out = [];
for (const cur of sorted) {
  if (out.length && cur[0] <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], cur[1]);
  else out.push(cur);
}
return out;`,
    pySol: `out = []
for cur in sorted([list(x) for x in intervals], key=lambda p: p[0]):
    if out and cur[0] <= out[-1][1]:
        out[-1][1] = max(out[-1][1], cur[1])
    else:
        out.append(cur)
return out`,
    hint: 'Compare cur[0] with the end of the last merged interval.' });

  A({ title: 'Longest common prefix', js: 'commonPrefix', py: 'common_prefix', params: 'words',
    idea: 'Autocomplete, file paths and URL routing all care about what several strings <b>start with</b> in common. Take the first word as the candidate prefix. For each other word, shorten the prefix until the word starts with it. If the prefix becomes empty, there is no common start.',
    ex: '["flower", "flow", "flight"] → "fl"',
    warn: 'An empty list gives an empty string.',
    key: 'Shrink the prefix one letter at a time.',
    task: 'return the longest string that every word starts with.',
    t: [[['flower', 'flow', 'flight'], 'fl'], [['dog', 'car'], ''], [[], ''], [['same', 'same'], 'same'], [['ab'], 'ab'], [['interview', 'internet', 'interval'], 'inter']],
    jsSol: `if (words.length === 0) return '';
let p = words[0];
for (const w of words.slice(1)) {
  while (!w.startsWith(p)) p = p.slice(0, -1);
}
return p;`,
    pySol: `if not words:
    return ''
p = words[0]
for w in words[1:]:
    while not w.startswith(p):
        p = p[:-1]
return p`,
    hint: 'while the word does not start with p, drop the last letter of p.' });

  A({ title: 'Remove duplicates, keep order', js: 'unique', py: 'unique', params: 'items',
    idea: 'Cleaning data often means removing repeats while keeping the <b>first</b> time each item appeared and the original order. A <b>set</b> remembers what you have already seen and checks membership very quickly. Walk through the list; add an item to the result only if it is not in the set yet, then put it in the set.',
    ex: '[3, 1, 3, 2, 1] → [3, 1, 2]',
    warn: 'Keep the first occurrence, not the last. Do not sort.',
    key: 'seen = a set; result = a list.',
    task: 'return a list with duplicates removed, keeping first appearances in order.',
    t: [[[3, 1, 3, 2, 1], [3, 1, 2]], [[], []], [[1, 1, 1], [1]], [[1, 2, 3], [1, 2, 3]], [['a', 'b', 'a'], ['a', 'b']]],
    jsSol: `const seen = new Set(), out = [];
for (const x of items) {
  if (!seen.has(x)) { seen.add(x); out.push(x); }
}
return out;`,
    pySol: `seen = set()
out = []
for x in items:
    if x not in seen:
        seen.add(x)
        out.append(x)
return out`,
    hint: 'Check the set before adding to the result.' });

  A({ title: 'Number to binary text', js: 'toBinary', py: 'to_binary', params: 'n',
    idea: 'Computers store numbers in <b>binary</b> (base 2). To convert a whole number by hand: divide by 2, write down the remainder (0 or 1), and repeat with the quotient until you reach 0. The remainders read <b>backwards</b> give the binary number. For example 13 → remainders 1, 0, 1, 1 → reading backwards: 1101. Do it with a loop rather than a built-in conversion so you see how it works.',
    ex: '13 → "1101", 0 → "0"',
    warn: 'Zero is the text "0". The input is never negative. Return text, not a number.',
    key: 'Prepend each remainder (n % 2) to the result.',
    task: 'return the binary digits of <code>n</code> as text.',
    t: [[13, '1101'], [0, '0'], [1, '1'], [2, '10'], [255, '11111111'], [1024, '10000000000']],
    jsSol: `if (n === 0) return '0';
let s = '';
while (n > 0) { s = (n % 2) + s; n = Math.floor(n / 2); }
return s;`,
    pySol: `if n == 0:
    return '0'
s = ''
while n > 0:
    s = str(n % 2) + s
    n = n // 2
return s`,
    hint: 'Add n % 2 to the front, then halve n (whole-number division).' });
})();

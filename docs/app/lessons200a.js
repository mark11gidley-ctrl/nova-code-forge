/* ===================== Interview Patterns I (Nova Code Forge 20.0) =====================
   The classic problems behind technical interviews, grouped by pattern. Each lesson names the pattern, states the cost
   (time/space), warns about the usual trap and is checked by tests in JavaScript AND Python. */
(() => {
  const F = window.__F199;
  const I = o => F(Object.assign({ track: 'Interview Patterns', pre: 'iv-' }, o));

  I({ title: 'Two Sum: remember what you have seen', js: 'twoSum', py: 'two_sum', params: 'nums, target',
    idea: '<b>Pattern: hash map as memory.</b> The slow way checks every pair: O(n²). Instead, walk the list once and keep a map from value to index. For each number, the partner you need is <code>target - n</code>; if it is already in the map you are done. Cost: O(n) time, O(n) space.',
    ex: 'nums = [2, 7, 11, 15], target = 9\nat 2: need 7, not seen yet → remember 2 at index 0\nat 7: need 2, seen at index 0 → answer [0, 1]',
    warn: 'Look the partner up <i>before</i> storing the current number, or a number can pair with itself.',
    key: 'If you keep re-searching, store what you have seen in a map.',
    task: 'return the indices [i, j] (i &lt; j) of the two numbers that add up to target. Exactly one answer exists.',
    t: [[[2, 7, 11, 15], 9, [0, 1]], [[3, 2, 4], 6, [1, 2]], [[3, 3], 6, [0, 1]], [[1, 5, 3, 8], 11, [2, 3]]],
    jsSol: `const seen = new Map();
for (let i = 0; i < nums.length; i++) {
  const need = target - nums[i];
  if (seen.has(need)) return [seen.get(need), i];
  seen.set(nums[i], i);
}
return [];`,
    pySol: `seen = {}
for i, n in enumerate(nums):
    need = target - n
    if need in seen:
        return [seen[need], i]
    seen[n] = i
return []`,
    hint: 'Store each number and its index; before storing, check whether target - n is already stored.' });

  I({ title: 'Valid brackets: the stack', js: 'isBalanced', py: 'is_balanced', params: 's',
    idea: '<b>Pattern: stack.</b> A stack is last-in, first-out. Push every opening bracket. A closing bracket must match the one on top, which is the most recent unclosed opener. At the end the stack must be empty. Cost: O(n).',
    ex: '"([)]": push ( , push [ , then ")" but top is [  → not balanced\n"([])": push ( , push [ , "]" pops [ , ")" pops ( → balanced',
    warn: 'Popping from an empty stack, and forgetting that leftover openers (like "((") also mean “not balanced”.',
    key: 'Nested structure → stack.',
    task: 'the string contains only <code>()[]{}</code>. Return true if every bracket is closed by the right kind in the right order.',
    t: [['()[]{}', true], ['(]', false], ['([{}])', true], ['((', false], ['', true], [']', false]],
    jsSol: `const pair = { ')': '(', ']': '[', '}': '{' };
const stack = [];
for (const ch of s) {
  if (ch in pair) {
    if (stack.pop() !== pair[ch]) return false;
  } else stack.push(ch);
}
return stack.length === 0;`,
    pySol: `pair = {")": "(", "]": "[", "}": "{"}
stack = []
for ch in s:
    if ch in pair:
        if not stack or stack.pop() != pair[ch]:
            return False
    else:
        stack.append(ch)
return len(stack) == 0`,
    hint: 'Push openers. On a closer, pop and compare to the matching opener. Finish with an empty-stack check.' });

  I({ title: 'Best time to buy and sell', js: 'maxProfit', py: 'max_profit', params: 'prices',
    idea: '<b>Pattern: one pass with a running best.</b> Walk the days once. Track the lowest price so far and the best profit you could have made by selling today. No nested loops needed. Cost: O(n) time, O(1) space.',
    ex: 'prices = [7, 1, 5, 3, 6, 4]\nlowest so far: 7, 1, 1, 1, 1, 1\nsell today:    0, 0, 4, 2, 5, 3  → best profit 5',
    warn: 'You must buy <i>before</i> you sell. The biggest minus the smallest is wrong if the smallest comes later.',
    key: 'Many “best pair” problems are one pass: remember the best so far.',
    task: 'prices[i] is the price on day i. Buy once, sell once later. Return the maximum profit, or 0 if no profit is possible.',
    t: [[[7, 1, 5, 3, 6, 4], 5], [[7, 6, 4, 3, 1], 0], [[1, 2], 1], [[], 0]],
    jsSol: `let low = Infinity, best = 0;
for (const p of prices) {
  low = Math.min(low, p);
  best = Math.max(best, p - low);
}
return best;`,
    pySol: `low, best = float("inf"), 0
for p in prices:
    low = min(low, p)
    best = max(best, p - low)
return best`,
    hint: 'Keep the minimum price seen so far; at each day the profit is price - minimum.' });

  I({ title: 'First unique character', js: 'firstUnique', py: 'first_unique', params: 's',
    idea: '<b>Pattern: count, then scan.</b> Two passes beat one clever pass. First count how often each character appears (a map). Then walk the string again and return the first position whose count is 1. Cost: O(n).',
    ex: '"loveleetcode": counts l2 o2 v1 e4 t1 c1 d1\nfirst with count 1 is "v" at index 2',
    warn: 'Return the <i>index</i>, not the character, and -1 when none is unique.',
    key: 'Counting first turns a hard question into a lookup.',
    task: 'return the index of the first character that appears exactly once, or -1.',
    t: [['leetcode', 0], ['loveleetcode', 2], ['aabb', -1], ['z', 0]],
    jsSol: `const count = {};
for (const ch of s) count[ch] = (count[ch] || 0) + 1;
for (let i = 0; i < s.length; i++) if (count[s[i]] === 1) return i;
return -1;`,
    pySol: `from collections import Counter
count = Counter(s)
for i, ch in enumerate(s):
    if count[ch] == 1:
        return i
return -1`,
    hint: 'Pass 1: count each character. Pass 2: return the first index whose count is 1.' });

  I({ title: 'Group anagrams', js: 'groupAnagrams', py: 'group_anagrams', params: 'words',
    idea: '<b>Pattern: canonical key.</b> Words are anagrams when their sorted letters are equal. Use the sorted letters as the key of a map; every word with the same key belongs in the same group. Cost: O(n · k log k) for n words of length k.',
    ex: '"eat" → "aet", "tea" → "aet", "tan" → "ant"\nkeys: aet → [eat, tea], ant → [tan]',
    warn: 'Strings cannot be sorted directly in JavaScript: split into letters, sort, join.',
    key: 'To compare “the same up to rearranging”, compare a canonical form.',
    task: 'return how many groups of anagrams the list contains.',
    t: [[['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], 3], [[''], 1], [['a'], 1], [['ab', 'ba', 'abc'], 2]],
    jsSol: `const groups = new Set();
for (const w of words) groups.add([...w].sort().join(''));
return groups.size;`,
    pySol: `return len({"".join(sorted(w)) for w in words})`,
    hint: 'Put "".join(sorted(word)) in a set and return the set size.' });

  I({ title: 'Merge intervals', js: 'mergeIntervals', py: 'merge_intervals', params: 'intervals',
    idea: '<b>Pattern: sort, then sweep.</b> Sort by start. Keep the last merged interval; if the next one starts at or before that end, extend the end, otherwise begin a new interval. Cost: O(n log n) for the sort.',
    ex: '[[1,3],[2,6],[8,10]] → sorted already\n[1,3] and [2,6] overlap (2 ≤ 3) → [1,6]\n[8,10] starts after 6 → new interval',
    warn: 'Use <code>max(end, nextEnd)</code>: a later interval can sit entirely inside an earlier one ([1,10] and [2,3]).',
    key: 'Most interval problems start with “sort by start”.',
    task: 'merge all overlapping intervals (touching ends count as overlapping) and return them sorted by start.',
    t: [[[[1, 3], [2, 6], [8, 10], [15, 18]], [[1, 6], [8, 10], [15, 18]]], [[[1, 4], [4, 5]], [[1, 5]]], [[[5, 6], [1, 2]], [[1, 2], [5, 6]]], [[[1, 10], [2, 3]], [[1, 10]]], [[], []]],
    jsSol: `const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
const out = [];
for (const [s, e] of sorted) {
  if (out.length && s <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], e);
  else out.push([s, e]);
}
return out;`,
    pySol: `out = []
for s, e in sorted(intervals):
    if out and s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])
return out`,
    hint: 'Sort by start, then compare each interval with the last one in the output.' });

  I({ title: 'Meeting rooms: how many at once?', js: 'minRooms', py: 'min_rooms', params: 'meetings',
    idea: '<b>Pattern: sweep line.</b> Sort all start times and all end times separately. Walk the starts; each time a meeting starts before the earliest unfinished one ends, you need another room, otherwise a room is freed. Cost: O(n log n).',
    ex: '[[0,30],[5,10],[15,20]]\nstarts 0,5,15 · ends 10,20,30\n5 starts before 10 ends → 2 rooms',
    warn: 'A meeting ending at 5 and another starting at 5 do <b>not</b> overlap: compare with <code>&lt;</code>, not <code>&lt;=</code>.',
    key: 'Count what is “open” at each moment by sorting events.',
    task: 'meetings are [start, end] pairs. Return the minimum number of rooms needed so none overlap.',
    t: [[[[0, 30], [5, 10], [15, 20]], 2], [[[7, 10], [2, 4]], 1], [[[1, 5], [5, 8]], 1], [[[1, 4], [2, 5], [3, 6]], 3], [[], 0]],
    jsSol: `const starts = meetings.map(m => m[0]).sort((a, b) => a - b);
const ends = meetings.map(m => m[1]).sort((a, b) => a - b);
let rooms = 0, j = 0;
for (let i = 0; i < starts.length; i++) {
  if (starts[i] < ends[j]) rooms++;
  else j++;
}
return rooms;`,
    pySol: `starts = sorted(m[0] for m in meetings)
ends = sorted(m[1] for m in meetings)
rooms = j = 0
for i in range(len(starts)):
    if starts[i] < ends[j]:
        rooms += 1
    else:
        j += 1
return rooms`,
    hint: 'Sort starts and ends separately. If the next start is before the earliest end, add a room; otherwise move the end pointer.' });

  I({ title: 'Longest substring without repeats', js: 'longestUnique', py: 'longest_unique', params: 's',
    idea: '<b>Pattern: sliding window.</b> Keep a window [left, right] with no repeated character. Move <code>right</code> forward; if the new character is already inside the window, jump <code>left</code> past its previous position. Each character is visited once: O(n).',
    ex: '"abcabcbb": window grows to "abc" (3), then "a" repeats → left moves past the old a → "bca" (3) …',
    warn: 'Only move <code>left</code> forward, never back: with "abba" the old "a" is already outside the window.',
    key: 'A window that never shrinks backwards is linear time.',
    task: 'return the length of the longest substring that has no repeated character.',
    t: [['abcabcbb', 3], ['bbbbb', 1], ['pwwkew', 3], ['', 0], ['abba', 2]],
    jsSol: `const last = new Map();
let left = 0, best = 0;
for (let right = 0; right < s.length; right++) {
  const ch = s[right];
  if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;
  last.set(ch, right);
  best = Math.max(best, right - left + 1);
}
return best;`,
    pySol: `last = {}
left = best = 0
for right, ch in enumerate(s):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1
    last[ch] = right
    best = max(best, right - left + 1)
return best`,
    hint: 'Remember each character’s last index. If it is inside the window, set left to that index + 1.' });

  I({ title: 'Product of everything except me', js: 'productExceptSelf', py: 'product_except_self', params: 'nums',
    idea: '<b>Pattern: prefix and suffix.</b> The answer for position i is (product of everything left of i) × (product of everything right of i). Build the left products in one pass, then multiply by the right products in a second pass. No division, so zeros are no problem. Cost: O(n).',
    ex: 'nums = [1, 2, 3, 4]\nleft products:  [1, 1, 2, 6]\nright products: [24, 12, 4, 1]\nanswer:         [24, 12, 8, 6]',
    warn: 'Dividing the total by nums[i] breaks when the list contains 0.',
    key: 'Split “everything except i” into “left of i” and “right of i”.',
    task: 'return a list where entry i is the product of all numbers except nums[i].',
    t: [[[1, 2, 3, 4], [24, 12, 8, 6]], [[2, 3], [3, 2]], [[0, 1, 2], [2, 0, 0]], [[5], [1]]],
    jsSol: `const n = nums.length, out = new Array(n).fill(1);
let left = 1;
for (let i = 0; i < n; i++) { out[i] = left; left *= nums[i]; }
let right = 1;
for (let i = n - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }
return out;`,
    pySol: `n = len(nums)
out = [1] * n
left = 1
for i in range(n):
    out[i] = left
    left *= nums[i]
right = 1
for i in range(n - 1, -1, -1):
    out[i] *= right
    right *= nums[i]
return out`,
    hint: 'First pass: out[i] = product of everything to the left. Second pass from the right: multiply by the product of everything to the right.' });

  I({ title: 'Container with most water', js: 'maxArea', py: 'max_area', params: 'heights',
    idea: '<b>Pattern: two pointers from both ends.</b> The water between two lines is limited by the shorter one: area = width × min(height). Start with the widest pair. Moving the <i>taller</i> line can only shrink the width without raising the limit, so always move the <i>shorter</i> line inward. Cost: O(n).',
    ex: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]\nlines 1 and 7 (indices 0 and 8): width 8 × min(1,7) = 8\nlines 8 and 7 (indices 1 and 8): width 7 × 7 = 49',
    warn: 'The height is the <i>minimum</i> of the two lines, not the maximum.',
    key: 'Two pointers: discard the side that cannot possibly improve the answer.',
    task: 'return the largest area of water two lines can hold.',
    t: [[[1, 8, 6, 2, 5, 4, 8, 3, 7], 49], [[1, 1], 1], [[4, 3, 2, 1, 4], 16], [[1, 2, 1], 2]],
    jsSol: `let l = 0, r = heights.length - 1, best = 0;
while (l < r) {
  best = Math.max(best, (r - l) * Math.min(heights[l], heights[r]));
  if (heights[l] < heights[r]) l++; else r--;
}
return best;`,
    pySol: `l, r, best = 0, len(heights) - 1, 0
while l < r:
    best = max(best, (r - l) * min(heights[l], heights[r]))
    if heights[l] < heights[r]:
        l += 1
    else:
        r -= 1
return best`,
    hint: 'Start with l=0, r=last. Compute the area, then move whichever side has the shorter line.' });

  I({ title: 'Three Sum', js: 'threeSum', py: 'three_sum', params: 'nums',
    idea: '<b>Pattern: sort, fix one, two pointers.</b> Sort the list. For each first number, search the rest with two pointers (low and high) for a pair that sums to its negative. Skip equal neighbours so no triplet repeats. Cost: O(n²).',
    ex: '[-1, 0, 1, 2, -1, -4] sorted → [-4, -1, -1, 0, 1, 2]\nfix -1: pair 0 + 1 works → [-1, 0, 1]\nfix -1 (second): pair -1... skipped duplicate',
    warn: 'Duplicates: skip a value you already used as the first number, and skip repeats after finding a match.',
    key: 'Sorting makes “find a pair” a two-pointer sweep.',
    task: 'return all unique triplets [a, b, c] (each sorted ascending) that add up to 0, with the list of triplets sorted ascending.',
    t: [[[-1, 0, 1, 2, -1, -4], [[-1, -1, 2], [-1, 0, 1]]], [[0, 0, 0, 0], [[0, 0, 0]]], [[1, 2, 3], []], [[-2, 0, 1, 1, 2], [[-2, 0, 2], [-2, 1, 1]]]],
    jsSol: `const a = [...nums].sort((x, y) => x - y), out = [];
for (let i = 0; i < a.length - 2; i++) {
  if (i > 0 && a[i] === a[i - 1]) continue;
  let lo = i + 1, hi = a.length - 1;
  while (lo < hi) {
    const sum = a[i] + a[lo] + a[hi];
    if (sum === 0) {
      out.push([a[i], a[lo], a[hi]]);
      lo++; hi--;
      while (lo < hi && a[lo] === a[lo - 1]) lo++;
    } else if (sum < 0) lo++;
    else hi--;
  }
}
return out;`,
    pySol: `a = sorted(nums)
out = []
for i in range(len(a) - 2):
    if i > 0 and a[i] == a[i - 1]:
        continue
    lo, hi = i + 1, len(a) - 1
    while lo < hi:
        total = a[i] + a[lo] + a[hi]
        if total == 0:
            out.append([a[i], a[lo], a[hi]])
            lo += 1
            hi -= 1
            while lo < hi and a[lo] == a[lo - 1]:
                lo += 1
        elif total < 0:
            lo += 1
        else:
            hi -= 1
return out`,
    hint: 'Sort. For each i, move lo up when the sum is too small and hi down when too big; skip duplicates.' });

  I({ title: 'Top K frequent', js: 'topKFrequent', py: 'top_k_frequent', params: 'nums, k',
    idea: '<b>Pattern: count, then rank.</b> Count with a map, then sort the distinct values by count. (For huge inputs a heap or bucket sort gives O(n log k) or O(n); sorting is O(n log n) and perfectly fine to start with.)',
    ex: '[1,1,1,2,2,3], k = 2 → counts 1:3, 2:2, 3:1 → top 2 are [1, 2]',
    warn: 'Define ties: here, equal counts are ordered by the smaller value first so the answer is unique.',
    key: 'Frequency questions = a counting map plus a sort or heap.',
    task: 'return the k most frequent values, most frequent first; break ties with the smaller value first.',
    t: [[[1, 1, 1, 2, 2, 3], 2, [1, 2]], [[1], 1, [1]], [[4, 4, 5, 5, 6], 2, [4, 5]], [[3, 3, 1, 1, 2], 1, [1]]],
    jsSol: `const count = new Map();
for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
return [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || a - b).slice(0, k);`,
    pySol: `from collections import Counter
count = Counter(nums)
return sorted(count, key=lambda v: (-count[v], v))[:k]`,
    hint: 'Count, then sort the distinct values by (-count, value) and take the first k.' });

  I({ title: 'Longest consecutive run', js: 'longestConsecutive', py: 'longest_consecutive', params: 'nums',
    idea: '<b>Pattern: set + only start at the beginning.</b> Put all numbers in a set. A number begins a run only if <code>n - 1</code> is <i>not</i> in the set. From each start, count upward while the next number exists. Every number is visited at most twice: O(n), without sorting.',
    ex: '[100, 4, 200, 1, 3, 2] → run 1,2,3,4 has length 4\nonly 1 is a start (0 is missing); 3 is not a start because 2 exists',
    warn: 'If you count from <i>every</i> number, you redo work and fall back to O(n²).',
    key: 'A set gives O(1) lookups; “only start at run beginnings” keeps it linear.',
    task: 'return the length of the longest run of consecutive integers (order in the list does not matter).',
    t: [[[100, 4, 200, 1, 3, 2], 4], [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1], 9], [[], 0], [[1, 2, 0, 1], 3]],
    jsSol: `const set = new Set(nums);
let best = 0;
for (const n of set) {
  if (set.has(n - 1)) continue;
  let len = 1;
  while (set.has(n + len)) len++;
  best = Math.max(best, len);
}
return best;`,
    pySol: `s = set(nums)
best = 0
for n in s:
    if n - 1 in s:
        continue
    length = 1
    while n + length in s:
        length += 1
    best = max(best, length)
return best`,
    hint: 'Only start counting at n when n - 1 is not in the set.' });

  I({ title: 'Subarray sum equals k', js: 'subarraySum', py: 'subarray_sum', params: 'nums, k',
    idea: '<b>Pattern: prefix sums + map.</b> Let prefix(i) be the sum of the first i numbers. A subarray from a to b sums to k exactly when prefix(b) − prefix(a) = k. So, as you walk, count how many earlier prefixes equal <code>prefix − k</code>. Works with negative numbers, unlike a sliding window. Cost: O(n).',
    ex: 'nums = [1, 2, 3], k = 3\nprefixes: 0, 1, 3, 6\nat 3: 3-3 = 0 seen once → [1,2]; at 6: 6-3 = 3 seen once → [3]  → 2 subarrays',
    warn: 'Start the map with {0: 1}: it represents the empty prefix, so subarrays that begin at index 0 are counted.',
    key: 'Subarray sums are differences of prefix sums.',
    task: 'return how many contiguous subarrays add up to k (numbers can be negative or zero).',
    t: [[[1, 1, 1], 2, 2], [[1, 2, 3], 3, 2], [[1, -1, 0], 0, 3], [[3, 4, 7, 2, -3, 1, 4, 2], 7, 4]],
    jsSol: `const seen = new Map([[0, 1]]);
let sum = 0, count = 0;
for (const n of nums) {
  sum += n;
  count += seen.get(sum - k) || 0;
  seen.set(sum, (seen.get(sum) || 0) + 1);
}
return count;`,
    pySol: `seen = {0: 1}
total = count = 0
for n in nums:
    total += n
    count += seen.get(total - k, 0)
    seen[total] = seen.get(total, 0) + 1
return count`,
    hint: 'Keep a map of prefix-sum counts starting with {0: 1}; add seen[sum - k] at every step.' });

  I({ title: 'Daily temperatures: the monotonic stack', js: 'dailyTemperatures', py: 'daily_temperatures', params: 'temps',
    idea: '<b>Pattern: monotonic stack.</b> “How long until something bigger?” Keep a stack of indices whose answer is still unknown, with temperatures falling from bottom to top. When a warmer day arrives, pop every colder day and record the distance. Each index is pushed and popped once: O(n).',
    ex: '[73, 74, 75, 71] → day 0 waits 1, day 1 waits 1, day 2 never (0), day 3 never (0)',
    warn: 'Store <i>indices</i> on the stack, not temperatures, so you can compute the distance.',
    key: '“Next greater element” problems are solved with a monotonic stack.',
    task: 'for each day return how many days you must wait for a warmer temperature, or 0 if none.',
    t: [[[73, 74, 75, 71, 69, 72, 76, 73], [1, 1, 4, 2, 1, 1, 0, 0]], [[30, 40, 50, 60], [1, 1, 1, 0]], [[30, 20, 10], [0, 0, 0]], [[50], [0]]],
    jsSol: `const out = new Array(temps.length).fill(0), stack = [];
for (let i = 0; i < temps.length; i++) {
  while (stack.length && temps[stack[stack.length - 1]] < temps[i]) {
    const j = stack.pop();
    out[j] = i - j;
  }
  stack.push(i);
}
return out;`,
    pySol: `out = [0] * len(temps)
stack = []
for i, t in enumerate(temps):
    while stack and temps[stack[-1]] < t:
        j = stack.pop()
        out[j] = i - j
    stack.append(i)
return out`,
    hint: 'Pop indices from the stack while the current temperature is higher; set out[j] = i - j.' });

  I({ title: 'Search in a rotated sorted list', js: 'searchRotated', py: 'search_rotated', params: 'nums, target',
    idea: '<b>Pattern: binary search with a rule for which half is sorted.</b> A sorted list was rotated, e.g. [4,5,6,7,0,1,2]. At any midpoint, at least one half is still sorted. Check whether the target lies inside the sorted half; if so go there, otherwise go to the other half. Cost: O(log n).',
    ex: '[4,5,6,7,0,1,2], target 0\nmid = 7; left half [4..7] is sorted but 0 is not in it → search right',
    warn: 'Compare with <code>&lt;=</code> when deciding whether the left half is sorted (mid can equal left).',
    key: 'Binary search works whenever you can discard half using one clear rule.',
    task: 'return the index of target in the rotated sorted list (all values distinct), or -1.',
    t: [[[4, 5, 6, 7, 0, 1, 2], 0, 4], [[4, 5, 6, 7, 0, 1, 2], 3, -1], [[1], 0, -1], [[1], 1, 0], [[3, 1], 1, 1]],
    jsSol: `let lo = 0, hi = nums.length - 1;
while (lo <= hi) {
  const mid = (lo + hi) >> 1;
  if (nums[mid] === target) return mid;
  if (nums[lo] <= nums[mid]) {
    if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
  } else {
    if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;
  }
}
return -1;`,
    pySol: `lo, hi = 0, len(nums) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target:
        return mid
    if nums[lo] <= nums[mid]:
        if nums[lo] <= target < nums[mid]:
            hi = mid - 1
        else:
            lo = mid + 1
    else:
        if nums[mid] < target <= nums[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
return -1`,
    hint: 'If nums[lo] <= nums[mid] the left half is sorted: test whether target is inside it, else go right.' });

  I({ title: 'Sort colours in one pass', js: 'sortColors', py: 'sort_colors', params: 'nums',
    idea: '<b>Pattern: three-way partition (Dutch flag).</b> The list contains only 0, 1 and 2. Keep three zones: 0s before <code>low</code>, 2s after <code>high</code>, and an unknown middle. Look at <code>nums[mid]</code>: a 0 swaps to the front, a 2 swaps to the back, a 1 stays. One pass, O(n), O(1) extra space.',
    ex: '[2, 0, 1] → mid sees 2: swap with the end → [1, 0, 2] → sees 1: move on → sees 0: swap to front → [0, 1, 2]',
    warn: 'After swapping a 2 to the back, do <b>not</b> advance <code>mid</code>: the value swapped in has not been inspected.',
    key: 'Partitioning is sorting by category, in a single sweep.',
    task: 'return the list sorted (only values 0, 1, 2) using the one-pass partition, not a library sort.',
    t: [[[2, 0, 2, 1, 1, 0], [0, 0, 1, 1, 2, 2]], [[2, 0, 1], [0, 1, 2]], [[1], [1]], [[2, 2, 0, 0], [0, 0, 2, 2]]],
    jsSol: `const a = [...nums];
let low = 0, mid = 0, high = a.length - 1;
while (mid <= high) {
  if (a[mid] === 0) { [a[low], a[mid]] = [a[mid], a[low]]; low++; mid++; }
  else if (a[mid] === 1) mid++;
  else { [a[mid], a[high]] = [a[high], a[mid]]; high--; }
}
return a;`,
    pySol: `a = list(nums)
low, mid, high = 0, 0, len(a) - 1
while mid <= high:
    if a[mid] == 0:
        a[low], a[mid] = a[mid], a[low]
        low += 1
        mid += 1
    elif a[mid] == 1:
        mid += 1
    else:
        a[mid], a[high] = a[high], a[mid]
        high -= 1
return a`,
    hint: '0 → swap with low and advance both; 1 → advance mid; 2 → swap with high and shrink high only.' });

  I({ title: 'Rotate a matrix', js: 'rotateMatrix', py: 'rotate_matrix', params: 'grid',
    idea: '<b>Pattern: transform with an index rule.</b> Rotating an n×n grid 90° clockwise sends the cell at row r, column c to row c, column n−1−r. Equivalent trick: reverse the order of the rows, then transpose (swap rows and columns).',
    ex: '[[1,2],[3,4]]  →  [[3,1],[4,2]]\nrow 0 of the result is column 0 read from the bottom: 3, 1',
    warn: 'Rotating in place needs care to avoid overwriting cells; here return a new grid.',
    key: 'Grid problems are index arithmetic: write the rule for one cell first.',
    task: 'return a new grid: the input rotated 90° clockwise.',
    t: [[[[1, 2], [3, 4]], [[3, 1], [4, 2]]], [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[7, 4, 1], [8, 5, 2], [9, 6, 3]]], [[[1]], [[1]]]],
    jsSol: `const n = grid.length;
return grid.map((_, r) => grid.map((_, c) => grid[n - 1 - c][r]));`,
    pySol: `n = len(grid)
return [[grid[n - 1 - c][r] for c in range(n)] for r in range(n)]`,
    hint: 'The new cell [r][c] comes from the old cell [n-1-c][r].' });

  I({ title: 'Spiral order', js: 'spiralOrder', py: 'spiral_order', params: 'grid',
    idea: '<b>Pattern: shrinking boundaries.</b> Track four edges: top, bottom, left, right. Walk the top row left→right, then the right column down, then the bottom row right→left, then the left column up, moving each edge inward after its side is done. Stop when edges cross.',
    ex: '[[1,2,3],[4,5,6],[7,8,9]] → 1 2 3, then 6 9, then 8 7, then 4, then 5',
    warn: 'Check that top ≤ bottom and left ≤ right before the bottom and left sides, or single rows and columns get walked twice.',
    key: 'Keep boundaries as variables and move them inward after each side.',
    task: 'return all values of the grid in clockwise spiral order, starting at the top-left.',
    t: [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 3, 6, 9, 8, 7, 4, 5]], [[[1, 2], [3, 4]], [1, 2, 4, 3]], [[[1, 2, 3, 4]], [1, 2, 3, 4]], [[[1], [2], [3]], [1, 2, 3]]],
    jsSol: `const out = [];
let top = 0, bottom = grid.length - 1, left = 0, right = grid[0].length - 1;
while (top <= bottom && left <= right) {
  for (let c = left; c <= right; c++) out.push(grid[top][c]);
  top++;
  for (let r = top; r <= bottom; r++) out.push(grid[r][right]);
  right--;
  if (top <= bottom) { for (let c = right; c >= left; c--) out.push(grid[bottom][c]); bottom--; }
  if (left <= right) { for (let r = bottom; r >= top; r--) out.push(grid[r][left]); left++; }
}
return out;`,
    pySol: `out = []
top, bottom, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
while top <= bottom and left <= right:
    for c in range(left, right + 1):
        out.append(grid[top][c])
    top += 1
    for r in range(top, bottom + 1):
        out.append(grid[r][right])
    right -= 1
    if top <= bottom:
        for c in range(right, left - 1, -1):
            out.append(grid[bottom][c])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1):
            out.append(grid[r][left])
        left += 1
return out`,
    hint: 'Four loops per ring (top, right, bottom, left); move each boundary after its loop.' });

  I({ title: 'Decode a nested string', js: 'decodeString', py: 'decode_string', params: 's',
    idea: '<b>Pattern: stack of contexts.</b> In <code>3[a2[c]]</code> the brackets nest. Keep a stack. On <code>[</code> push the text built so far and the repeat count, then start fresh. On <code>]</code> pop, repeat the inner text, and append it to the saved text.',
    ex: '"3[a2[c]]": inner 2[c] → "cc"; "a" + "cc" = "acc"; 3 times → "accaccacc"',
    warn: 'Counts can have more than one digit ("12[a]"): build the number digit by digit.',
    key: 'Nested brackets mean “save the outer state, restore it on close”.',
    task: 'decode <code>k[text]</code> patterns (k repeats text, nesting allowed) and return the full string.',
    t: [['3[a]2[bc]', 'aaabcbc'], ['3[a2[c]]', 'accaccacc'], ['2[abc]3[cd]ef', 'abcabccdcdcdef'], ['abc', 'abc'], ['10[x]', 'xxxxxxxxxx']],
    jsSol: `const stack = [];
let cur = '', num = 0;
for (const ch of s) {
  if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);
  else if (ch === '[') { stack.push([cur, num]); cur = ''; num = 0; }
  else if (ch === ']') { const [prev, k] = stack.pop(); cur = prev + cur.repeat(k); }
  else cur += ch;
}
return cur;`,
    pySol: `stack = []
cur, num = "", 0
for ch in s:
    if ch.isdigit():
        num = num * 10 + int(ch)
    elif ch == "[":
        stack.append((cur, num))
        cur, num = "", 0
    elif ch == "]":
        prev, k = stack.pop()
        cur = prev + cur * k
    else:
        cur += ch
return cur`,
    hint: 'On [ push (cur, num) and reset; on ] pop (prev, k) and set cur = prev + cur repeated k times.' });

  I({ title: 'Longest palindromic substring', js: 'longestPalindrome', py: 'longest_palindrome', params: 's',
    idea: '<b>Pattern: expand around the centre.</b> Every palindrome mirrors around a centre: a character (odd length) or a gap between two characters (even length). Try every centre and grow outward while both sides match. Cost: O(n²) time, O(1) space, and far simpler than dynamic programming.',
    ex: '"babad": centre at index 1 grows "a" → "bab". Centre between the two b of "cbbd" gives "bb".',
    warn: 'Forgetting even-length palindromes: you need <i>two</i> expansions per position.',
    key: 'For symmetric structure, expand from every centre.',
    task: 'return the longest palindromic substring; if several have the same length, return the first one.',
    t: [['babad', 'bab'], ['cbbd', 'bb'], ['a', 'a'], ['forgeeksskeegfor', 'geeksskeeg']],
    jsSol: `let best = '';
const grow = (l, r) => {
  while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
  return s.slice(l + 1, r);
};
for (let i = 0; i < s.length; i++) {
  for (const p of [grow(i, i), grow(i, i + 1)]) if (p.length > best.length) best = p;
}
return best;`,
    pySol: `best = ""
def grow(l, r):
    while l >= 0 and r < len(s) and s[l] == s[r]:
        l -= 1
        r += 1
    return s[l + 1:r]
for i in range(len(s)):
    for p in (grow(i, i), grow(i, i + 1)):
        if len(p) > len(best):
            best = p
return best`,
    hint: 'For each i expand with (i, i) and (i, i + 1); keep the longest result (strictly longer replaces).' });
})();

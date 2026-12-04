/* ===================== Algorithms II, part 1 (Nova Code Forge 22.0) =====================
   Searching, selection, sorting tricks, strings and number theory. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Algorithms II', pre: 'al-' }, o));

  A({ title: 'Lower bound (binary search for the first)', js: 'lowerBound', py: 'lower_bound', params: 'arr, x',
    idea: 'Plain binary search answers “is x there?”. The <b>lower bound</b> answers a richer question: <i>where is the first position whose value is ≥ x?</i> That is where x would be inserted to keep the list sorted, and it works with duplicates. Keep a half-open range <code>[lo, hi)</code>: if <code>arr[mid] &lt; x</code> the answer is right of mid (<code>lo = mid + 1</code>); otherwise mid could be the answer (<code>hi = mid</code>). When lo meets hi, you are there. Cost: O(log n).',
    ex: '[1, 2, 4, 4, 5], x = 4 → index 2 (the first 4)',
    warn: 'hi starts at <code>len</code>, not <code>len − 1</code>: the answer can be “after the last item”.',
    key: 'If arr[mid] &lt; x go right past mid, else keep mid.',
    task: 'return the first index i with arr[i] ≥ x, or len(arr) if there is none. arr is sorted ascending.',
    t: [[[1, 2, 4, 4, 5], 4, 2], [[1, 2], 3, 2], [[1, 2], 0, 0], [[], 5, 0], [[2, 2, 2], 2, 0]],
    jsSol: `let lo = 0, hi = arr.length;
while (lo < hi) {
  const mid = (lo + hi) >> 1;
  if (arr[mid] < x) lo = mid + 1; else hi = mid;
}
return lo;`,
    pySol: `lo, hi = 0, len(arr)
while lo < hi:
    mid = (lo + hi) // 2
    if arr[mid] < x:
        lo = mid + 1
    else:
        hi = mid
return lo`,
    hint: 'Range [lo, hi) with hi = len. If arr[mid] < x then lo = mid + 1, else hi = mid.' });

  A({ title: 'Upper bound and counting a value', js: 'upperBound', py: 'upper_bound', params: 'arr, x',
    idea: 'The <b>upper bound</b> is the first position whose value is <i>greater than</i> x. It is the lower-bound loop with one comparison changed (<code>≤</code> instead of <code>&lt;</code>). The pair gives a classic trick: the number of copies of x is <code>upperBound − lowerBound</code>, found in O(log n) without scanning.',
    ex: '[1, 2, 4, 4, 5], x = 4 → upper bound 4, lower bound 2 → two 4s',
    warn: 'Change only the comparison; keep everything else the same as lower bound.',
    key: 'upper = first index with value &gt; x.',
    task: 'return the first index i with arr[i] &gt; x, or len(arr) if none. arr is sorted ascending.',
    t: [[[1, 2, 4, 4, 5], 4, 4], [[1, 2, 4, 4, 5], 5, 5], [[], 1, 0], [[2, 2, 2], 1, 0], [[2, 2, 2], 2, 3]],
    jsSol: `let lo = 0, hi = arr.length;
while (lo < hi) {
  const mid = (lo + hi) >> 1;
  if (arr[mid] <= x) lo = mid + 1; else hi = mid;
}
return lo;`,
    pySol: `lo, hi = 0, len(arr)
while lo < hi:
    mid = (lo + hi) // 2
    if arr[mid] <= x:
        lo = mid + 1
    else:
        hi = mid
return lo`,
    hint: 'Same loop as lower bound, but move right when arr[mid] <= x.' });

  A({ title: 'Quickselect: the k-th smallest', js: 'quickSelect', py: 'quick_select', params: 'nums, k',
    idea: 'To find the k-th smallest you do not need to sort everything. <b>Quickselect</b> partitions around a pivot like quicksort (smaller items left, the rest right), then continues into <i>only the side that contains position k</i>. Average cost O(n); worst case O(n²) with bad pivots (random pivots avoid this). It is how “median” and “top-k by rank” are computed fast.',
    ex: '[3, 2, 1, 5, 6, 4], k = 2 → partition, narrow to the left part → 2',
    warn: 'k is 1-based here, so the target index is <code>k − 1</code>. Work on a copy: partitioning rearranges the list.',
    key: 'Partition, then recurse into one side only.',
    task: 'return the k-th smallest value (k = 1 is the smallest). Duplicates count separately.',
    t: [[[3, 2, 1, 5, 6, 4], 2, 2], [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4, 3], [[7], 1, 7], [[5, 5, 5], 3, 5], [[9, 1, 8, 2], 4, 9]],
    jsSol: `const a = [...nums], target = k - 1;
let lo = 0, hi = a.length - 1;
for (;;) {
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) if (a[j] < pivot) { [a[i], a[j]] = [a[j], a[i]]; i++; }
  [a[i], a[hi]] = [a[hi], a[i]];
  if (i === target) return a[i];
  if (i < target) lo = i + 1; else hi = i - 1;
}`,
    pySol: `a = list(nums)
target = k - 1
lo, hi = 0, len(a) - 1
while True:
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    if i == target:
        return a[i]
    if i < target:
        lo = i + 1
    else:
        hi = i - 1`,
    hint: 'Lomuto partition with the last item as pivot. After it lands at index i: equal to target → done; smaller → search right; larger → search left.' });

  A({ title: 'Counting inversions with merge sort', js: 'countInversions', py: 'count_inversions', params: 'nums',
    idea: 'An <b>inversion</b> is a pair out of order: i &lt; j but nums[i] &gt; nums[j]. The count measures how unsorted a list is (0 = sorted; n(n−1)/2 = reversed). Checking all pairs is O(n²). <b>Merge sort</b> counts them for free: while merging two sorted halves, whenever an item from the <i>right</i> half is taken before items still waiting in the left half, it jumps over all of them, so add <code>number of items left in the left half</code>. Cost: O(n log n).',
    ex: '[2, 4, 1, 3, 5] → (2,1), (4,1), (4,3) = 3 inversions',
    warn: 'Equal values are not inversions: take from the left half when values tie.',
    key: 'Right item chosen early = it jumps over everything left in the left half.',
    task: 'return the number of inversions in nums.',
    t: [[[2, 4, 1, 3, 5], 3], [[5, 4, 3, 2, 1], 10], [[1, 2, 3], 0], [[], 0], [[1, 1], 0]],
    jsSol: `const sort = a => {
  if (a.length < 2) return [a, 0];
  const mid = a.length >> 1;
  const [l, cl] = sort(a.slice(0, mid)), [r, cr] = sort(a.slice(mid));
  const out = [];
  let i = 0, j = 0, count = cl + cr;
  while (i < l.length && j < r.length) {
    if (l[i] <= r[j]) out.push(l[i++]);
    else { out.push(r[j++]); count += l.length - i; }
  }
  while (i < l.length) out.push(l[i++]);
  while (j < r.length) out.push(r[j++]);
  return [out, count];
};
return sort(nums)[1];`,
    pySol: `def sort(a):
    if len(a) < 2:
        return a, 0
    mid = len(a) // 2
    l, cl = sort(a[:mid])
    r, cr = sort(a[mid:])
    out = []
    i = j = 0
    count = cl + cr
    while i < len(l) and j < len(r):
        if l[i] <= r[j]:
            out.append(l[i])
            i += 1
        else:
            out.append(r[j])
            j += 1
            count += len(l) - i
    out.extend(l[i:])
    out.extend(r[j:])
    return out, count
return sort(nums)[1]`,
    hint: 'Merge sort that returns (sorted, count). When you take from the right half, add len(left) - i.' });

  A({ title: 'Counting sort', js: 'countingSort', py: 'counting_sort', params: 'nums, maxVal',
    idea: 'Comparison sorts cannot beat O(n log n), but if the values are small whole numbers you can sort <i>without comparing</i>. <b>Counting sort</b> tallies how many times each value 0…maxVal occurs, then writes the values out in order. Cost: O(n + maxVal) time and O(maxVal) space, so it wins when the range is small compared with n (ages, scores, characters).',
    ex: '[3, 1, 2, 1, 0], maxVal 3 → counts [1, 2, 1, 1] → [0, 1, 1, 2, 3]',
    warn: 'It is only a good choice when maxVal is not huge; a range of a billion values wastes memory.',
    key: 'Count, then write out by value.',
    task: 'return nums sorted ascending. All values are integers from 0 to maxVal. Do not use a built-in sort.',
    t: [[[3, 1, 2, 1, 0], 3, [0, 1, 1, 2, 3]], [[], 5, []], [[2, 2], 2, [2, 2]], [[5, 0, 5, 3], 5, [0, 3, 5, 5]]],
    jsSol: `const counts = new Array(maxVal + 1).fill(0);
for (const n of nums) counts[n]++;
const out = [];
counts.forEach((c, v) => { for (let i = 0; i < c; i++) out.push(v); });
return out;`,
    pySol: `counts = [0] * (max_val + 1)
for n in nums:
    counts[n] += 1
out = []
for v, c in enumerate(counts):
    out.extend([v] * c)
return out`,
    hint: 'counts[v] += 1 for each value; then for v in order, append v counts[v] times.' });

  A({ title: 'Sliding window maximum (monotonic deque)', js: 'slidingWindowMax', py: 'sliding_window_max', params: 'nums, k',
    idea: 'For every window of size k you want the maximum. Rescanning each window is O(n·k). Keep a <b>deque of indexes</b> whose values are in <i>decreasing</i> order: before adding a new item, pop from the back every index whose value is smaller (it can never be the maximum while the new, larger item is in the window). Pop from the front when its index falls out of the window. The front is always the maximum. Each index enters and leaves once: O(n).',
    ex: '[1, 3, -1, -3, 5, 3, 6, 7], k = 3 → [3, 3, 5, 5, 6, 7]',
    warn: 'Store indexes, not values, so you can tell when the front has left the window.',
    key: 'Decreasing deque: front = max, drop smaller items from the back.',
    task: 'return the list of maximums of every window of k consecutive items.',
    t: [[[1, 3, -1, -3, 5, 3, 6, 7], 3, [3, 3, 5, 5, 6, 7]], [[1], 1, [1]], [[4, 3, 2, 1], 2, [4, 3, 2]], [[1, 2, 3], 3, [3]], [[2, 2, 2], 2, [2, 2]]],
    jsSol: `const dq = [], out = [];
let head = 0;
for (let i = 0; i < nums.length; i++) {
  while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
  dq.push(i);
  if (dq[head] <= i - k) head++;
  if (i >= k - 1) out.push(nums[dq[head]]);
}
return out;`,
    pySol: `from collections import deque
dq = deque()
out = []
for i, n in enumerate(nums):
    while dq and nums[dq[-1]] <= n:
        dq.pop()
    dq.append(i)
    if dq[0] <= i - k:
        dq.popleft()
    if i >= k - 1:
        out.append(nums[dq[0]])
return out`,
    hint: 'Pop smaller values from the back, push i, drop the front if it is outside the window, record the front once the first window is full.' });

  A({ title: 'Longest increasing subsequence in O(n log n)', js: 'lengthOfLisFast', py: 'length_of_lis_fast', params: 'nums',
    idea: 'The dynamic-programming LIS is O(n²). A faster way keeps <code>tails[len]</code>: the <i>smallest possible last value</i> of an increasing subsequence of length len + 1. The list is always sorted. For each number, find (by binary search) the first tail that is ≥ it and replace that tail; if none, append. The list’s length at the end is the answer (the list itself is not necessarily a real subsequence). Cost: O(n log n).',
    ex: '[10, 9, 2, 5, 3, 7, 101, 18] → tails grow to [2, 3, 7, 18] → 4',
    warn: 'Strictly increasing means a tail equal to the number must be replaced, not skipped past: search for the first tail ≥ n.',
    key: 'tails[i] = smallest end of any increasing run of length i + 1.',
    task: 'return the length of the longest strictly increasing subsequence.',
    t: [[[10, 9, 2, 5, 3, 7, 101, 18], 4], [[0, 1, 0, 3, 2, 3], 4], [[7, 7, 7], 1], [[], 0], [[1, 2, 3, 4], 4]],
    jsSol: `const tails = [];
for (const n of nums) {
  let lo = 0, hi = tails.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (tails[mid] < n) lo = mid + 1; else hi = mid; }
  tails[lo] = n;
}
return tails.length;`,
    pySol: `tails = []
for n in nums:
    lo, hi = 0, len(tails)
    while lo < hi:
        mid = (lo + hi) // 2
        if tails[mid] < n:
            lo = mid + 1
        else:
            hi = mid
    if lo == len(tails):
        tails.append(n)
    else:
        tails[lo] = n
return len(tails)`,
    hint: 'Binary search for the first tail >= n; assign it there (or append at the end). Answer is the length.' });

  A({ title: 'Longest common substring', js: 'lcSubstring', py: 'lc_substring', params: 'a, b',
    idea: 'A <i>substring</i> is contiguous (a <i>subsequence</i> may skip letters). Let <code>dp[i][j]</code> be the length of the common substring that <b>ends</b> at a[i−1] and b[j−1]. If those letters match, it is <code>dp[i−1][j−1] + 1</code>; if not, it is 0 (the run is broken). The answer is the largest cell anywhere. Cost: O(len(a) × len(b)).',
    ex: '"abcdef" and "zcdemf": the longest shared run is "cde" → 3',
    warn: 'On a mismatch reset to 0; do not carry the best value forward (that would be the subsequence version).',
    key: 'Match → diagonal + 1, mismatch → 0; answer = max cell.',
    task: 'return the length of the longest substring that appears in both strings.',
    t: [['abcdef', 'zcdemf', 3], ['abc', 'xyz', 0], ['aaa', 'aa', 2], ['', 'a', 0], ['hello', 'yellow', 4]],
    jsSol: `let best = 0;
const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= b.length; j++) {
    if (a[i - 1] === b[j - 1]) { dp[i][j] = dp[i - 1][j - 1] + 1; best = Math.max(best, dp[i][j]); }
  }
}
return best;`,
    pySol: `best = 0
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
            best = max(best, dp[i][j])
return best`,
    hint: 'dp[i][j] = dp[i-1][j-1] + 1 when the letters match, otherwise 0. Track the maximum.' });

  A({ title: 'Longest palindromic subsequence', js: 'palSubseq', py: 'pal_subseq', params: 's',
    idea: 'Let <code>dp[i][j]</code> be the longest palindromic <i>subsequence</i> inside <code>s[i..j]</code>. If the two ends match, they wrap the best answer for the inside: <code>dp[i+1][j−1] + 2</code>. If not, drop one end: <code>max(dp[i+1][j], dp[i][j−1])</code>. Single letters are palindromes of length 1. Fill with i from the end backwards so the inner ranges are ready. Cost: O(n²).',
    ex: '"bbbab" → "bbbb" has length 4',
    warn: 'Subsequence, not substring: letters may be skipped. Iterate i downwards and j upwards.',
    key: 'Ends match → inside + 2, else best of dropping one end.',
    task: 'return the length of the longest palindromic subsequence of s.',
    t: [['bbbab', 4], ['cbbd', 2], ['a', 1], ['abcd', 1], ['agbdba', 5]],
    jsSol: `const n = s.length;
const dp = Array.from({ length: n }, () => new Array(n).fill(0));
for (let i = n - 1; i >= 0; i--) {
  dp[i][i] = 1;
  for (let j = i + 1; j < n; j++) {
    dp[i][j] = s[i] === s[j] ? dp[i + 1][j - 1] + 2 : Math.max(dp[i + 1][j], dp[i][j - 1]);
  }
}
return n ? dp[0][n - 1] : 0;`,
    pySol: `n = len(s)
dp = [[0] * n for _ in range(n)]
for i in range(n - 1, -1, -1):
    dp[i][i] = 1
    for j in range(i + 1, n):
        if s[i] == s[j]:
            dp[i][j] = dp[i + 1][j - 1] + 2
        else:
            dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
return dp[0][n - 1] if n else 0`,
    hint: 'dp[i][j]: if s[i] == s[j] then dp[i+1][j-1] + 2 else max(dp[i+1][j], dp[i][j-1]). dp[i][i] = 1.' });

  A({ title: 'KMP string search', js: 'kmpSearch', py: 'kmp_search', params: 'text, pat',
    idea: 'Naive search restarts at every position after a mismatch: O(n·m). <b>Knuth–Morris–Pratt</b> never moves backwards in the text. It first builds, for the pattern, a table <code>fail[i]</code> = length of the longest proper prefix of <code>pat[0..i]</code> that is also a suffix of it. On a mismatch after matching j letters, you do not start over: you fall back to <code>j = fail[j − 1]</code>, because that many letters still match. Cost: O(n + m).',
    ex: 'pat "abab": fail = [0, 0, 1, 2]. In "ababcabab" it matches at 0 and at 5',
    warn: 'After a full match, also fall back with fail so that overlapping matches are found ("aa" in "aaaa" matches 3 times).',
    key: 'Fail table = how much of the pattern still matches after a mismatch.',
    task: 'return the start indexes of every (possibly overlapping) occurrence of pat in text, in order. pat is not empty.',
    t: [['ababcabab', 'abab', [0, 5]], ['aaaa', 'aa', [0, 1, 2]], ['abc', 'd', []], ['aabaaab', 'aab', [0, 4]], ['abc', 'abcd', []]],
    jsSol: `const fail = new Array(pat.length).fill(0);
for (let i = 1, k = 0; i < pat.length; i++) {
  while (k > 0 && pat[i] !== pat[k]) k = fail[k - 1];
  if (pat[i] === pat[k]) k++;
  fail[i] = k;
}
const out = [];
for (let i = 0, j = 0; i < text.length; i++) {
  while (j > 0 && text[i] !== pat[j]) j = fail[j - 1];
  if (text[i] === pat[j]) j++;
  if (j === pat.length) { out.push(i - j + 1); j = fail[j - 1]; }
}
return out;`,
    pySol: `fail = [0] * len(pat)
k = 0
for i in range(1, len(pat)):
    while k > 0 and pat[i] != pat[k]:
        k = fail[k - 1]
    if pat[i] == pat[k]:
        k += 1
    fail[i] = k
out = []
j = 0
for i, ch in enumerate(text):
    while j > 0 and ch != pat[j]:
        j = fail[j - 1]
    if ch == pat[j]:
        j += 1
    if j == len(pat):
        out.append(i - j + 1)
        j = fail[j - 1]
return out`,
    hint: 'Build fail with the same walk applied to the pattern against itself, then scan the text falling back with fail on mismatch.' });

  A({ title: 'Z-array', js: 'zArray', py: 'z_array', params: 's',
    idea: 'The <b>Z-array</b> stores, for each position i, the length of the longest substring starting at i that is also a <i>prefix</i> of s (by convention z[0] = len(s)). It answers pattern search too: search the string <code>pattern + "#" + text</code> and every position with z = len(pattern) is a match. Computing it in O(n) uses a window <code>[l, r)</code> of the rightmost match found so far: inside it, z[i] can start from <code>min(r − i, z[i − l])</code> instead of 0.',
    ex: '"aabxaab" → [7, 1, 0, 0, 3, 1, 0]',
    warn: 'Only extend by direct comparison beyond the window; that is what keeps it linear.',
    key: 'Reuse what the rightmost match window already told you.',
    task: 'return the Z-array of s (z[0] = len(s)).',
    t: [['aabxaab', [7, 1, 0, 0, 3, 1, 0]], ['aaaa', [4, 3, 2, 1]], ['abc', [3, 0, 0]], ['a', [1]], ['abab', [4, 0, 2, 0]]],
    jsSol: `const n = s.length, z = new Array(n).fill(0);
if (n) z[0] = n;
let l = 0, r = 0;
for (let i = 1; i < n; i++) {
  if (i < r) z[i] = Math.min(r - i, z[i - l]);
  while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
  if (i + z[i] > r) { l = i; r = i + z[i]; }
}
return z;`,
    pySol: `n = len(s)
z = [0] * n
if n:
    z[0] = n
l = r = 0
for i in range(1, n):
    if i < r:
        z[i] = min(r - i, z[i - l])
    while i + z[i] < n and s[z[i]] == s[i + z[i]]:
        z[i] += 1
    if i + z[i] > r:
        l, r = i, i + z[i]
return z`,
    hint: 'Keep window [l, r). Start z[i] from min(r-i, z[i-l]) when inside it; extend by comparing; update the window when it grows.' });

  A({ title: 'Rabin–Karp: rolling hash search', js: 'rabinKarpCount', py: 'rabin_karp_count', params: 'text, pat',
    idea: 'Comparing the pattern with every window costs O(m) each. A <b>rolling hash</b> turns a window into one number and updates it in O(1) when the window slides: remove the outgoing letter (times <code>base^(m−1)</code>), multiply by the base, add the incoming letter, all modulo a prime. Equal windows have equal hashes; different windows <i>can</i> collide, so when hashes are equal you confirm by comparing the text. Average O(n + m). It extends naturally to searching for many patterns at once.',
    ex: 'text "abababa", pat "aba" → matches at 0, 2, 4 → 3',
    warn: 'Keep the subtraction non-negative before taking the modulus, and always verify a hash match.',
    key: 'Slide the window by updating the hash, verify on equal hashes.',
    task: 'return the number of (possibly overlapping) occurrences of pat in text, using base 256 and modulus 1000003. pat may be longer than text.',
    t: [['abababa', 'aba', 3], ['aaaaa', 'aa', 4], ['abc', 'abcd', 0], ['hello world', 'o', 2], ['abc', 'abc', 1]],
    jsSol: `const B = 256, M = 1000003, n = text.length, m = pat.length;
if (m === 0 || m > n) return 0;
let pow = 1;
for (let i = 1; i < m; i++) pow = (pow * B) % M;
let h = 0, ph = 0;
for (let i = 0; i < m; i++) { h = (h * B + text.charCodeAt(i)) % M; ph = (ph * B + pat.charCodeAt(i)) % M; }
let count = 0;
for (let i = 0; ; i++) {
  if (h === ph && text.slice(i, i + m) === pat) count++;
  if (i + m >= n) break;
  h = ((h - text.charCodeAt(i) * pow) % M + M) % M;
  h = (h * B + text.charCodeAt(i + m)) % M;
}
return count;`,
    pySol: `B, M = 256, 1000003
n, m = len(text), len(pat)
if m == 0 or m > n:
    return 0
pow_ = 1
for _ in range(m - 1):
    pow_ = (pow_ * B) % M
h = ph = 0
for i in range(m):
    h = (h * B + ord(text[i])) % M
    ph = (ph * B + ord(pat[i])) % M
count = 0
i = 0
while True:
    if h == ph and text[i:i + m] == pat:
        count += 1
    if i + m >= n:
        break
    h = (h - ord(text[i]) * pow_) % M
    h = (h * B + ord(text[i + m])) % M
    i += 1
return count`,
    hint: 'Hash the pattern and the first window; for each slide remove the old letter times pow, multiply by base, add the new letter; verify equal hashes with a slice compare.' });

  A({ title: 'Sieve of Eratosthenes', js: 'sieve', py: 'sieve', params: 'n',
    idea: 'To list all primes up to n, do not test each number separately. The <b>sieve</b> starts with every number marked prime, then for each prime p crosses out its multiples starting at <code>p × p</code> (smaller multiples were already crossed out by smaller primes). You can stop when <code>p × p &gt; n</code>. Cost: about O(n log log n), nearly linear.',
    ex: 'n = 30 → 2, 3, 5, 7, 11, 13, 17, 19, 23, 29',
    warn: '0 and 1 are not prime. Start crossing out at p², not 2p.',
    key: 'Cross out multiples of each prime from p².',
    task: 'return the list of primes ≤ n in ascending order ([] for n &lt; 2).',
    t: [[10, [2, 3, 5, 7]], [1, []], [2, [2]], [30, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]], [0, []]],
    jsSol: `if (n < 2) return [];
const isPrime = new Array(n + 1).fill(true);
isPrime[0] = isPrime[1] = false;
for (let p = 2; p * p <= n; p++) {
  if (isPrime[p]) for (let m = p * p; m <= n; m += p) isPrime[m] = false;
}
const out = [];
isPrime.forEach((v, i) => { if (v) out.push(i); });
return out;`,
    pySol: `if n < 2:
    return []
is_prime = [True] * (n + 1)
is_prime[0] = is_prime[1] = False
p = 2
while p * p <= n:
    if is_prime[p]:
        for m in range(p * p, n + 1, p):
            is_prime[m] = False
    p += 1
return [i for i, v in enumerate(is_prime) if v]`,
    hint: 'Boolean list of size n+1. For p while p*p <= n, if prime, mark p*p, p*p+p, … as not prime. Collect the true indexes.' });

  A({ title: 'Extended Euclid', js: 'extGcd', py: 'ext_gcd', params: 'a, b',
    idea: 'Euclid’s algorithm finds <code>g = gcd(a, b)</code> by repeating <code>(a, b) → (b, a mod b)</code>. The <b>extended</b> version also finds whole numbers x and y with <code>a·x + b·y = g</code> (Bézout’s identity). Recurse to the base case <code>gcd(a, 0) = a</code> with x = 1, y = 0; coming back, if the inner call gave <code>(g, x₁, y₁)</code> for <code>(b, a mod b)</code>, then <code>x = y₁</code> and <code>y = x₁ − ⌊a / b⌋ · y₁</code>. This is the engine behind modular inverses and RSA.',
    ex: 'extGcd(30, 18) → [6, −1, 2] because 30·(−1) + 18·2 = 6',
    warn: 'Use integer (floor) division for ⌊a / b⌋.',
    key: 'x = y₁, y = x₁ − (a // b)·y₁',
    task: 'return [g, x, y] with a·x + b·y = g = gcd(a, b), computed by the recursion above (a, b ≥ 0).',
    t: [[30, 18, [6, -1, 2]], [7, 0, [7, 1, 0]], [0, 5, [5, 0, 1]], [35, 15, [5, 1, -2]], [17, 5, [1, -2, 7]]],
    jsSol: `if (b === 0) return [a, 1, 0];
const [g, x1, y1] = extGcd(b, a % b);
return [g, y1, x1 - Math.floor(a / b) * y1];`,
    pySol: `if b == 0:
    return [a, 1, 0]
g, x1, y1 = ext_gcd(b, a % b)
return [g, y1, x1 - (a // b) * y1]`,
    hint: 'Base case b == 0 → [a, 1, 0]. Otherwise call itself with (b, a % b) and combine: x = y1, y = x1 - (a // b) * y1.' });

  A({ title: 'Modular inverse', js: 'modInverse', py: 'mod_inverse', params: 'a, m',
    idea: 'In clock arithmetic you cannot divide, but you can multiply by an <b>inverse</b>: a number x such that <code>a · x ≡ 1 (mod m)</code>. It exists exactly when <code>gcd(a, m) = 1</code>. The extended Euclid gives it: if <code>a·x + m·y = 1</code> then <code>a·x ≡ 1 (mod m)</code>, so x (reduced into 0…m−1) is the inverse. Inverses let you “divide” in modular maths: hashing, combinatorics under a prime modulus, cryptography.',
    ex: 'inverse of 3 mod 11 is 4, because 3 × 4 = 12 = 11 + 1',
    warn: 'x can be negative; bring it into range with <code>((x % m) + m) % m</code> (in JavaScript % keeps the sign).',
    key: 'gcd = 1 → the Bézout x is the inverse.',
    task: 'return the inverse of a modulo m in the range 0…m−1, or −1 if it does not exist. You may write your own extended Euclid inside.',
    t: [[3, 11, 4], [10, 17, 12], [2, 4, -1], [1, 5, 1], [7, 26, 15]],
    jsSol: `const eg = (p, q) => {
  if (q === 0) return [p, 1, 0];
  const [g, x1, y1] = eg(q, p % q);
  return [g, y1, x1 - Math.floor(p / q) * y1];
};
const [g, x] = eg(a, m);
return g === 1 ? ((x % m) + m) % m : -1;`,
    pySol: `def eg(p, q):
    if q == 0:
        return p, 1, 0
    g, x1, y1 = eg(q, p % q)
    return g, y1, x1 - (p // q) * y1
g, x, _ = eg(a, m)
return x % m if g == 1 else -1`,
    hint: 'Run extended Euclid on (a, m). If g != 1 return -1; else normalise x into 0..m-1.' });

  A({ title: 'Combinations modulo p (Pascal’s triangle)', js: 'nCrMod', py: 'n_cr_mod', params: 'n, r, p',
    idea: 'The number of ways to choose r items from n is <code>C(n, r)</code>. Factorials overflow quickly, so compute it with <b>Pascal’s rule</b>: <code>C(n, r) = C(n−1, r−1) + C(n−1, r)</code>, taking the remainder modulo p at every addition so numbers stay small. One row of length r + 1 is enough: update it from right to left. Cost: O(n·r) time, O(r) space.',
    ex: 'C(5, 2) = 10; modulo 13 → 10. C(6, 3) = 20; modulo 5 → 0',
    warn: 'Update the row from right to left, otherwise you overwrite values you still need. If r &gt; n the answer is 0.',
    key: 'C(n, r) = C(n−1, r−1) + C(n−1, r), mod at every step.',
    task: 'return C(n, r) mod p.',
    t: [[5, 2, 13, 10], [10, 3, 1000000007, 120], [4, 0, 7, 1], [3, 5, 7, 0], [6, 3, 5, 0]],
    jsSol: `if (r > n) return 0;
const row = new Array(r + 1).fill(0);
row[0] = 1 % p;
for (let i = 1; i <= n; i++) {
  for (let j = Math.min(i, r); j >= 1; j--) row[j] = (row[j] + row[j - 1]) % p;
}
return row[r];`,
    pySol: `if r > n:
    return 0
row = [0] * (r + 1)
row[0] = 1 % p
for i in range(1, n + 1):
    for j in range(min(i, r), 0, -1):
        row[j] = (row[j] + row[j - 1]) % p
return row[r]`,
    hint: 'row[0] = 1; for each i from 1..n, for j from min(i, r) down to 1: row[j] = (row[j] + row[j-1]) % p.' });
})();

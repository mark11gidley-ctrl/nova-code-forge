/* ===================== Debugging Drills II (Nova Code Forge 19.9) =====================
   Seventeen new bugs, each in JavaScript and Python. Every drill has ONE bug, a symptom, the concept behind it and a clear fix. */
(() => {
  const show = v => JSON.stringify(v);
  const toPy = v => v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : typeof v === 'string' ? JSON.stringify(v)
    : Array.isArray(v) ? '[' + v.map(toPy).join(', ') + ']' : (v && typeof v === 'object') ? '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + toPy(x)).join(', ') + '}' : String(v);
  // tests: { args:[…], expect } or { js, py, expect } for checks that need an expression.
  const drill = (key, title, symptom, concept, fnJs, fnPy, tests, jsBug, jsFix, pyBug, pyFix, hint) => {
    const body = `<p><b>Debugging drill.</b> ${symptom}</p><p class="info">Concept: ${concept}</p><p><b>Your task:</b> the code has <b>one bug</b>. Run the checks (F5), compare what each failing test <i>expected</i> with what it <i>received</i>, find the cause, and fix it.</p>`;
    if (jsBug) LESSONS.push({ id: 'drill2-js-' + key, track: 'Debugging Drills II · JavaScript', title, body, starter: jsBug, solution: jsFix, hint,
      tests: tests.map(t => ({ call: t.js || `${fnJs}(${t.args.map(show).join(', ')})`, expect: t.expect })) });
    LESSONS.push({ id: 'drill2-py-' + key, lang: 'python', track: 'Debugging Drills II · Python', title, body, starter: pyBug, solution: pyFix, hint,
      tests: tests.map(t => ({ call: t.py || `${fnPy}(${t.args.map(toPy).join(', ')})`, expect: t.expect })) });
  };
  const C = String.raw;

  drill('max-of-negatives', 'Biggest of the negatives', 'biggest([-5, -2, -9]) should be -2 but the function returns 0.',
    'The starting value of a “best so far” must come from the data, not from an invented number like 0.', 'biggest', 'biggest',
    [{ args: [[3, 9, 2]], expect: 9 }, { args: [[-5, -2, -9]], expect: -2 }, { args: [[-1]], expect: -1 }],
    C`function biggest(nums) {
  let best = 0;
  for (const n of nums) if (n > best) best = n;
  return best;
}
`, C`function biggest(nums) {
  let best = nums[0];
  for (const n of nums) if (n > best) best = n;
  return best;
}
`, C`def biggest(nums):
    best = 0
    for n in nums:
        if n > best:
            best = n
    return best
`, C`def biggest(nums):
    best = nums[0]
    for n in nums:
        if n > best:
            best = n
    return best
`, 'Start best from the first item of the list.');

  drill('average-empty', 'Average of nothing', 'average([]) should give 0, but the function crashes or returns NaN.',
    'Division by zero (or 0/0) hides in functions that divide by a length. Decide what the empty case means and handle it first.', 'average', 'average',
    [{ args: [[2, 4, 6]], expect: 4 }, { args: [[]], expect: 0 }, { args: [[5]], expect: 5 }],
    C`function average(nums) {
  let total = 0;
  for (const n of nums) total += n;
  return total / nums.length;
}
`, C`function average(nums) {
  if (nums.length === 0) return 0;
  let total = 0;
  for (const n of nums) total += n;
  return total / nums.length;
}
`, C`def average(nums):
    total = 0
    for n in nums:
        total += n
    return total / len(nums)
`, C`def average(nums):
    if len(nums) == 0:
        return 0
    total = 0
    for n in nums:
        total += n
    return total / len(nums)
`, 'Return 0 first when the list is empty.');

  drill('mutates-input', 'The input that changed', 'The function should return the list sorted, but the caller’s original list is reordered too: after sortedCopy(a), a is no longer [3, 1, 2].',
    'Sorting in place changes the caller’s data. Sort a <b>copy</b> and leave the argument alone.', 'sortedCopy', 'sorted_copy',
    [{ args: [[3, 1, 2]], expect: [1, 2, 3] }, { js: '(a => (sortedCopy(a), a))([3, 1, 2])', py: '(lambda a: (sorted_copy(a), a)[1])([3, 1, 2])', expect: [3, 1, 2] }],
    C`function sortedCopy(nums) {
  return nums.sort((a, b) => a - b);
}
`, C`function sortedCopy(nums) {
  return [...nums].sort((a, b) => a - b);
}
`, C`def sorted_copy(nums):
    nums.sort()
    return nums
`, C`def sorted_copy(nums):
    return sorted(nums)
`, 'Copy first (spread in JavaScript, sorted() in Python).');

  drill('shared-default', 'The default that remembers (Python)', 'tag("a") returns ["a"], but calling tag("b") afterwards returns ["a", "b"].',
    'In Python a default value such as <code>[]</code> is created <b>once</b>, when the function is defined, and shared by every call that omits the argument. Use <code>None</code> as the default and create the list inside. (JavaScript re-evaluates defaults on each call, so this trap is Python-only.)', 'tag', 'tag',
    [{ js: '(tag("a"), tag("b"))', py: '(tag("a"), tag("b"))[1]', expect: ['b'] }, { args: ['c', ['x']], expect: ['x', 'c'] }],
    null, null, C`def tag(item, items=[]):
    items.append(item)
    return items
`, C`def tag(item, items=None):
    if items is None:
        items = []
    items = list(items)
    items.append(item)
    return items
`, 'Create a fresh list on every call instead of reusing one default list.');

  drill('late-binding', 'Every function returns 3', 'makeAdders(3) should give functions that add 0, 1 and 2, but all of them add the same number.',
    'Closures capture <b>variables</b>, not values. A <code>var</code> loop variable (or a Python loop variable) is one shared variable that ends at its final value.', 'makeAdders', 'make_adders',
    [{ js: 'makeAdders(3).map(f => f(10))', py: '[f(10) for f in make_adders(3)]', expect: [10, 11, 12] }, { js: 'makeAdders(0).length', py: 'len(make_adders(0))', expect: 0 }],
    C`function makeAdders(n) {
  const out = [];
  for (var i = 0; i < n; i++) out.push(x => x + i);
  return out;
}
`, C`function makeAdders(n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(x => x + i);
  return out;
}
`, C`def make_adders(n):
    return [lambda x: x + i for i in range(n)]
`, C`def make_adders(n):
    return [lambda x, i=i: x + i for i in range(n)]
`, 'Give each function its own copy of i (let in JavaScript; a default argument i=i in Python).');

  drill('float-money', 'A cent short', 'toCents(19.99) should be 1999 but gives 1998.',
    'Floats cannot store most decimals exactly (19.99 × 100 is 1998.9999999999998). Round to the nearest whole cent instead of cutting.', 'toCents', 'to_cents',
    [{ args: [19.99], expect: 1999 }, { args: [0.1], expect: 10 }, { args: [4], expect: 400 }, { args: [1.15], expect: 115 }],
    C`function toCents(dollars) {
  return Math.floor(dollars * 100);
}
`, C`function toCents(dollars) {
  return Math.round(dollars * 100);
}
`, C`def to_cents(dollars):
    return int(dollars * 100)
`, C`def to_cents(dollars):
    return round(dollars * 100)
`, 'Round to the nearest integer instead of truncating.');

  drill('count-words', 'Counting words (and ghosts)', 'countWords("  hello   world ") should be 2 and countWords("") should be 0, but extra spaces create ghost words.',
    'Splitting on a single space turns every extra space into an empty “word”. Split on runs of whitespace and ignore empty pieces.', 'countWords', 'count_words',
    [{ args: ['hello world'], expect: 2 }, { args: ['  hello   world '], expect: 2 }, { args: [''], expect: 0 }, { args: ['one'], expect: 1 }],
    C`function countWords(text) {
  return text.split(" ").length;
}
`, C`function countWords(text) {
  return text.split(/\s+/).filter(w => w !== "").length;
}
`, C`def count_words(text):
    return len(text.split(" "))
`, C`def count_words(text):
    return len(text.split())
`, 'Python’s split() with no argument already handles runs of spaces; in JavaScript split on /\\s+/ and drop empty strings.');

  drill('shallow-copy', 'The copy that is not a copy', 'After withScore(user, 9), the original user’s nested score has also changed.',
    'A shallow copy (spread, <code>dict(...)</code>) copies only the top level; nested objects stay shared. Copy the nested part too.', 'withScore', 'with_score',
    [{ js: '(u => [withScore(u, 9).stats.score, u.stats.score])({ name: "a", stats: { score: 1 } })', py: '(lambda u: [with_score(u, 9)["stats"]["score"], u["stats"]["score"]])({"name": "a", "stats": {"score": 1}})', expect: [9, 1] },
      { args: [{ name: 'a', stats: { score: 1 } }, 5], expect: { name: 'a', stats: { score: 5 } } }],
    C`function withScore(user, score) {
  const copy = { ...user };
  copy.stats.score = score;
  return copy;
}
`, C`function withScore(user, score) {
  return { ...user, stats: { ...user.stats, score } };
}
`, C`def with_score(user, score):
    copy = dict(user)
    copy["stats"]["score"] = score
    return copy
`, C`def with_score(user, score):
    return {**user, "stats": {**user["stats"], "score": score}}
`, 'Build a new stats object as well, not just a new user object.');

  drill('unique-order', 'Unique, but shuffled', 'unique([3, 1, 3, 2, 1]) should be [3, 1, 2] (first appearance order) but the order is lost.',
    'Sorting changes the order on purpose, and a Python <code>set</code> has no guaranteed order. To keep first-seen order, remember what you have seen while building the result. (A JavaScript <code>Set</code> keeps insertion order, so spreading it without sorting works.)', 'unique', 'unique',
    [{ args: [[3, 1, 3, 2, 1]], expect: [3, 1, 2] }, { args: [[]], expect: [] }, { args: [['b', 'a', 'b']], expect: ['b', 'a'] }],
    C`function unique(items) {
  return [...new Set(items)].sort();
}
`, C`function unique(items) {
  return [...new Set(items)];
}
`, C`def unique(items):
    return sorted(set(items))
`, C`def unique(items):
    seen = set()
    out = []
    for x in items:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out
`, 'Do not sort: keep the order in which values first appear.');

  drill('and-or', 'And, or, and brackets', 'isWeekend("sat") should be true and isWeekend("mon") false, but it is truthy for every day.',
    'Writing <code>day === "sat" || "sun"</code> does not mean “day is sat or sun”: the right side is just the text "sun", which is always truthy. Compare <b>both</b> sides.', 'isWeekend', 'is_weekend',
    [{ args: ['sat'], expect: true }, { args: ['sun'], expect: true }, { args: ['mon'], expect: false }, { args: ['fri'], expect: false }],
    C`function isWeekend(day) {
  return day === "sat" || "sun";
}
`, C`function isWeekend(day) {
  return day === "sat" || day === "sun";
}
`, C`def is_weekend(day):
    return bool(day == "sat" or "sun")
`, C`def is_weekend(day):
    return day == "sat" or day == "sun"
`, 'Both sides of or need their own comparison, or use day in ("sat", "sun").');

  drill('return-in-loop', 'Returning too soon', 'allPositive([1, 2, -3]) should be false and allPositive([1, 2, 3]) true, but the function decides after the first item.',
    'A <code>return</code> inside a loop ends the whole function. “Not found / no counter-example” can only be decided after the loop.', 'allPositive', 'all_positive',
    [{ args: [[1, 2, 3]], expect: true }, { args: [[1, 2, -3]], expect: false }, { args: [[]], expect: true }, { args: [[-1, 2]], expect: false }],
    C`function allPositive(nums) {
  for (const n of nums) {
    if (n > 0) return true;
    return false;
  }
  return true;
}
`, C`function allPositive(nums) {
  for (const n of nums) {
    if (n <= 0) return false;
  }
  return true;
}
`, C`def all_positive(nums):
    for n in nums:
        if n > 0:
            return True
        return False
    return True
`, C`def all_positive(nums):
    for n in nums:
        if n <= 0:
            return False
    return True
`, 'Return false as soon as you find a bad item; return true only after the loop.');

  drill('wrong-index', 'Middle of the list', 'middle([1, 2, 3, 4, 5]) should be 3 but the function returns 2.5 or undefined.',
    'Indexes must be whole numbers. Use whole-number division (<code>Math.floor</code> or <code>//</code>) to find the middle position.', 'middle', 'middle',
    [{ args: [[1, 2, 3, 4, 5]], expect: 3 }, { args: [[7]], expect: 7 }, { args: [[1, 2, 3, 4]], expect: 3 }],
    C`function middle(items) {
  return items[items.length / 2];
}
`, C`function middle(items) {
  return items[Math.floor(items.length / 2)];
}
`, C`def middle(items):
    return items[len(items) / 2]
`, C`def middle(items):
    return items[len(items) // 2]
`, 'Round the position down to a whole number.');

  drill('string-immutable', 'Capitalise the first letter', 'capitalize("hello") should be "Hello" but the text does not change.',
    'Strings are immutable: methods return a <b>new</b> string and assigning to a position does nothing (JavaScript) or fails (Python). Build and return the new text.', 'capitalize', 'capitalize',
    [{ args: ['hello'], expect: 'Hello' }, { args: [''], expect: '' }, { args: ['a'], expect: 'A' }],
    C`function capitalize(s) {
  s[0] = s[0].toUpperCase();
  return s;
}
`, C`function capitalize(s) {
  return s.slice(0, 1).toUpperCase() + s.slice(1);
}
`, C`def capitalize(s):
    s[0] = s[0].upper()
    return s
`, C`def capitalize(s):
    return s[:1].upper() + s[1:]
`, 'Make a new string from the upper-cased first letter plus the rest.');

  drill('sort-objects', 'Oldest first', 'oldestFirst should sort people by age from oldest to youngest, but the order is wrong.',
    'A comparator returns a negative number to put <b>a</b> first. For descending order, subtract the other way round: <code>b.age - a.age</code>.', 'oldestFirst', 'oldest_first',
    [{ args: [[{ n: 'a', age: 30 }, { n: 'b', age: 50 }, { n: 'c', age: 40 }]], expect: ['b', 'c', 'a'] }, { args: [[]], expect: [] }],
    C`function oldestFirst(people) {
  return [...people].sort((a, b) => a.age - b.age).map(p => p.n);
}
`, C`function oldestFirst(people) {
  return [...people].sort((a, b) => b.age - a.age).map(p => p.n);
}
`, C`def oldest_first(people):
    return [p["n"] for p in sorted(people, key=lambda p: p["age"])]
`, C`def oldest_first(people):
    return [p["n"] for p in sorted(people, key=lambda p: p["age"], reverse=True)]
`, 'Reverse the comparison (or add reverse=True).');

  drill('recursion-step', 'Recursion that never shrinks', 'countdown(3) should return [3, 2, 1] but the program crashes with too much recursion.',
    'A recursive call must move <b>toward</b> the base case. If the argument does not shrink, the calls never end.', 'countdown', 'countdown',
    [{ args: [3], expect: [3, 2, 1] }, { args: [0], expect: [] }, { args: [1], expect: [1] }],
    C`function countdown(n) {
  if (n <= 0) return [];
  return [n, ...countdown(n)];
}
`, C`function countdown(n) {
  if (n <= 0) return [];
  return [n, ...countdown(n - 1)];
}
`, C`def countdown(n):
    if n <= 0:
        return []
    return [n] + countdown(n)
`, C`def countdown(n):
    if n <= 0:
        return []
    return [n] + countdown(n - 1)
`, 'Call countdown with n - 1.');

  drill('is-vs-equals', 'Is it the same? Or equal?', 'sameValue(0, "") and sameValue(1, "1") should be false (different types), but they come out true.',
    'JavaScript’s loose <code>==</code> converts types first, so <code>0 == ""</code> and <code>1 == "1"</code> are true. Use <code>===</code>. In Python the same mistake is converting both sides to text before comparing. Compare the values themselves. (Never use <code>is</code> to compare values in Python: it asks whether two names are the very same object.)', 'sameValue', 'same_value',
    [{ args: [0, ''], expect: false }, { args: ['a', 'a'], expect: true }, { args: [1, 1], expect: true }, { args: [1, '1'], expect: false }],
    C`function sameValue(a, b) {
  return a == b;
}
`, C`function sameValue(a, b) {
  return a === b;
}
`, C`def same_value(a, b):
    return a == b or str(a) == str(b)
`, C`def same_value(a, b):
    return a == b
`, 'Use strict comparison and do not convert to text first.');

  drill('deleting-while-looping', 'Deleting while looping', 'removeNegatives([-1, -2, 3, -4]) should return [3] but some negatives survive.',
    'Removing items from a list while you loop over it shifts the remaining items, so the loop skips some. Build a <b>new</b> list of the items to keep.', 'removeNegatives', 'remove_negatives',
    [{ args: [[-1, -2, 3, -4]], expect: [3] }, { args: [[1, 2]], expect: [1, 2] }, { args: [[-1, -1, -1]], expect: [] }],
    C`function removeNegatives(nums) {
  const a = [...nums];
  for (let i = 0; i < a.length; i++) {
    if (a[i] < 0) a.splice(i, 1);
  }
  return a;
}
`, C`function removeNegatives(nums) {
  return nums.filter(n => n >= 0);
}
`, C`def remove_negatives(nums):
    a = list(nums)
    for x in a:
        if x < 0:
            a.remove(x)
    return a
`, C`def remove_negatives(nums):
    return [x for x in nums if x >= 0]
`, 'Keep what you want in a new list instead of deleting from the one you are looping over.');
})();

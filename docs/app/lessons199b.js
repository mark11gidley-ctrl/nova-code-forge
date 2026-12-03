/* ===================== Foundations Course, part 2 (Nova Code Forge 19.9) =====================
   Thirty-four more lessons in JavaScript AND Python that continue the course: text, numbers, lists, patterns (two pointers, sliding window,
   prefix sums, memoisation, BFS), classes and error handling. Same lesson shape as part 1. */
(() => {
  const F = window.__F199;

  F({ title: 'Reversing text', js: 'reverseText', py: 'reverse_text', params: 'text',
    idea: { js: 'Strings have no <code>reverse</code> method, but arrays do. Turn the string into an array of characters, reverse it, and join it back.', py: 'Slicing with a step of -1 walks a sequence backwards: <code>text[::-1]</code>. It works on strings, lists and tuples and returns a new one.' },
    ex: { js: '"abc".split("").reverse().join("")   // "cba"', py: '"abc"[::-1]    # "cba"\n"abcdef"[1:4]  # "bcd"  (start included, end excluded)' },
    warn: { js: '<code>split("")</code> splits into UTF-16 units, so emoji can break. <code>[...text]</code> keeps code points together.', py: 'Slices never raise IndexError; they just give a shorter result.' },
    key: 'Reverse = take the pieces, flip them, put them back.',
    task: 'return text written backwards.',
    t: [['abc', 'cba'], ['', ''], ['a', 'a'], ['Hello, World', 'dlroW ,olleH']],
    jsSol: 'return [...text].reverse().join("");', pySol: 'return text[::-1]', hint: '[...text].reverse().join("")', hintPy: 'text[::-1]' });

  F({ title: 'Palindromes with cleaning', js: 'isPalindrome', py: 'is_palindrome', params: 'text',
    idea: 'A <b>palindrome</b> reads the same forwards and backwards. For sentences, ignore case, spaces and punctuation: clean the text first, then compare it with its reverse.',
    ex: { js: '"A man, a plan".toLowerCase().replace(/[^a-z0-9]/g, "")\n// "amanaplan"', py: 'import re\nre.sub(r"[^a-z0-9]", "", "A man, a plan".lower())\n# "amanaplan"' },
    warn: 'Clean <i>before</i> comparing, and keep letters and digits only.',
    key: 'Normalise the input, then solve the simple version of the problem.',
    task: 'return true if text is a palindrome ignoring upper/lower case and any character that is not a letter or digit. An empty text counts as a palindrome.',
    t: [['racecar', true], ['A man, a plan, a canal: Panama', true], ['hello', false], ['', true], ['No lemon, no melon', true], ['ab', false]],
    jsSol: 'const s = text.toLowerCase().replace(/[^a-z0-9]/g, "");\nreturn s === [...s].reverse().join("");', pySol: 'import re\ns = re.sub(r"[^a-z0-9]", "", text.lower())\nreturn s == s[::-1]',
    hint: 'Lower-case, remove everything except a-z and 0-9, compare with the reverse.' });

  F({ title: 'Counting with a set of choices', js: 'countVowels', py: 'count_vowels', params: 'text',
    idea: 'To test “is this one of several things?”, keep the choices together and ask whether the character is <b>in</b> them.',
    ex: { js: '"aeiou".includes("e")   // true\n"aeiou".includes("z")   // false', py: '"e" in "aeiou"   # True\n"z" in "aeiou"   # False' },
    warn: 'Convert to lower case first so <code>"A"</code> counts too. Treat only a, e, i, o, u as vowels here.',
    key: 'Membership tests keep long chains of || / or out of your code.',
    task: 'return how many vowels (a, e, i, o, u, any case) text contains.',
    t: [['Hello', 2], ['xyz', 0], ['AEIOU', 5], ['', 0], ['Programming Is Fun', 5]],
    jsSol: 'let n = 0;\nfor (const c of text.toLowerCase()) if ("aeiou".includes(c)) n++;\nreturn n;', pySol: 'n = 0\nfor c in text.lower():\n    if c in "aeiou":\n        n += 1\nreturn n',
    hint: 'Lower-case the text and test each character with in / includes.' });

  F({ title: 'FizzBuzz, the classic', js: 'fizzBuzz', py: 'fizz_buzz', params: 'n',
    idea: 'FizzBuzz tests whether you can combine loops, remainders and ordering. The order of the checks decides everything: the “both” case must be checked <b>first</b>.',
    ex: 'n = 15  →  divisible by 3 and 5  →  "FizzBuzz"\nn = 9   →  divisible by 3 only    →  "Fizz"',
    warn: 'If you test “divisible by 3” first, 15 will never reach the FizzBuzz branch.',
    key: 'Put the most specific condition first.',
    task: 'return an array of length n for the numbers 1..n: "FizzBuzz" if divisible by 15, "Fizz" if by 3, "Buzz" if by 5, otherwise the number itself.',
    t: [[5, [1, 2, 'Fizz', 4, 'Buzz']], [15, [1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz']], [0, []], [1, [1]]],
    jsSol: 'const out = [];\nfor (let i = 1; i <= n; i++) {\n  if (i % 15 === 0) out.push("FizzBuzz");\n  else if (i % 3 === 0) out.push("Fizz");\n  else if (i % 5 === 0) out.push("Buzz");\n  else out.push(i);\n}\nreturn out;', pySol: 'out = []\nfor i in range(1, n + 1):\n    if i % 15 == 0:\n        out.append("FizzBuzz")\n    elif i % 3 == 0:\n        out.append("Fizz")\n    elif i % 5 == 0:\n        out.append("Buzz")\n    else:\n        out.append(i)\nreturn out',
    hint: 'Check % 15 first.' });

  F({ title: 'Greatest common divisor (Euclid)', js: 'gcd', py: 'gcd', params: 'a, b',
    idea: 'Euclid’s algorithm, over 2,000 years old, finds the greatest common divisor: replace (a, b) with (b, a mod b) until b is 0. The answer is then a. It is fast because the numbers shrink very quickly.',
    ex: 'gcd(48, 18) → gcd(18, 12) → gcd(12, 6) → gcd(6, 0) → 6',
    warn: 'gcd(a, 0) is a. Do not divide by zero: the loop stops when b is 0.',
    key: 'A tiny loop can replace a huge search.',
    task: 'return the greatest common divisor of two whole numbers 0 or more (not both 0).',
    t: [[48, 18, 6], [7, 13, 1], [0, 5, 5], [100, 25, 25], [17, 0, 17]],
    jsSol: 'while (b !== 0) [a, b] = [b, a % b];\nreturn a;', pySol: 'while b != 0:\n    a, b = b, a % b\nreturn a',
    hint: 'Keep replacing (a, b) with (b, a % b) until b is 0.' });

  F({ title: 'Fibonacci with a loop', js: 'fib', py: 'fib', params: 'n',
    idea: 'Each Fibonacci number is the sum of the previous two: 0, 1, 1, 2, 3, 5, 8… Keep only the last two numbers and update them in a loop. That takes n steps; the naive recursive version takes exponentially many.',
    ex: { js: 'let a = 0, b = 1;\nfor (let i = 0; i < 5; i++) [a, b] = [b, a + b];\n// a is 5', py: 'a, b = 0, 1\nfor _ in range(5):\n    a, b = b, a + b\n# a is 5' },
    warn: 'fib(0) is 0 and fib(1) is 1. In JavaScript numbers above 2^53 lose precision (fib(79) is the last safe one).',
    key: 'Remember only what you still need.',
    task: 'return the n-th Fibonacci number (fib(0) = 0, fib(1) = 1), for n up to 70.',
    t: [[0, 0], [1, 1], [2, 1], [10, 55], [30, 832040], [70, 190392490709135]],
    jsSol: 'let a = 0, b = 1;\nfor (let i = 0; i < n; i++) [a, b] = [b, a + b];\nreturn a;', pySol: 'a, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nreturn a',
    hint: 'Update (a, b) to (b, a + b), n times.' });

  F({ title: 'Collatz steps', js: 'collatzSteps', py: 'collatz_steps', params: 'n',
    idea: 'Take any positive whole number. If it is even, halve it; if odd, triple it and add 1. Repeat. Every number ever tested reaches 1, but nobody has <i>proved</i> it for all numbers: it is a famous open problem. A <code>while</code> loop is exactly the right tool when you do not know the number of steps.',
    ex: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1   (8 steps)',
    warn: 'Use whole-number halving; stop when n reaches 1.',
    key: 'while = repeat until a condition is met.',
    task: 'return how many steps it takes n (1 or more) to reach 1.',
    t: [[1, 0], [6, 8], [7, 16], [27, 111], [2, 1]],
    jsSol: 'let steps = 0;\nwhile (n !== 1) {\n  n = n % 2 === 0 ? n / 2 : 3 * n + 1;\n  steps++;\n}\nreturn steps;', pySol: 'steps = 0\nwhile n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1\n    steps += 1\nreturn steps',
    hint: 'Even: n / 2. Odd: 3n + 1. Count each step.' });

  F({ title: 'Flatten one level', js: 'flattenOnce', py: 'flatten_once', params: 'lists',
    idea: 'A list of lists can be flattened with a nested loop: for each inner list, add each of its items to the result.',
    ex: { js: '[[1, 2], [3]].flat()      // [1, 2, 3] (built in)\n// or loop inside a loop', py: '[x for inner in [[1, 2], [3]] for x in inner]   # [1, 2, 3]' },
    warn: 'Only one level: <code>[[1, [2]]]</code> becomes <code>[1, [2]]</code>.',
    key: 'Nested data needs nested loops (or comprehensions).',
    task: 'return all items of the inner arrays in one array, in order, one level deep. Do not use a built-in flatten.',
    t: [[[[1, 2], [3]], [1, 2, 3]], [[], []], [[[], [1]], [1]], [[[1, [2]], [3]], [1, [2], 3]]],
    jsSol: 'const out = [];\nfor (const inner of lists) {\n  for (const x of inner) out.push(x);\n}\nreturn out;', pySol: 'out = []\nfor inner in lists:\n    for x in inner:\n        out.append(x)\nreturn out',
    hint: 'A loop over the inner lists with a loop over their items.' });

  F({ title: 'Chunking a list', js: 'chunk', py: 'chunk', params: 'items, size',
    idea: 'Slicing takes a section: <code>items.slice(start, end)</code> in JavaScript, <code>items[start:end]</code> in Python. Stepping the start index by <code>size</code> walks through the list in blocks. The last block may be shorter.',
    ex: { js: 'for (let i = 0; i < items.length; i += size) {\n  items.slice(i, i + size);\n}', py: 'for i in range(0, len(items), size):\n    items[i:i + size]' },
    warn: 'The loop step is <code>size</code>, not 1.',
    key: 'A loop with a bigger step visits blocks.',
    task: 'split items into arrays of length size (size is 1 or more); the last may be shorter.',
    t: [[[1, 2, 3, 4, 5], 2, [[1, 2], [3, 4], [5]]], [[], 3, []], [[1, 2, 3], 5, [[1, 2, 3]]], [[1, 2, 3, 4], 2, [[1, 2], [3, 4]]]],
    jsSol: 'const out = [];\nfor (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));\nreturn out;', pySol: 'out = []\nfor i in range(0, len(items), size):\n    out.append(items[i:i + size])\nreturn out',
    hint: 'Step i by size and slice(i, i + size).' });

  F({ title: 'Rotating a list', js: 'rotateLeft', py: 'rotate_left', params: 'items, k',
    idea: 'To rotate left by k, the first k items move to the end. The remainder operator keeps k inside the list length even when k is large, so rotating by the length does nothing.',
    ex: '[1, 2, 3, 4, 5] rotated left by 2 → [3, 4, 5, 1, 2]\nk % length handles k = 7 for a list of 5 (same as 2)',
    warn: 'An empty list cannot use <code>% length</code> (division by zero). Check it first.',
    key: 'Use % to wrap positions around.',
    task: 'return a new array rotated left by k positions (k is 0 or more).',
    t: [[[1, 2, 3, 4, 5], 2, [3, 4, 5, 1, 2]], [[1, 2, 3], 3, [1, 2, 3]], [[], 4, []], [[1, 2, 3, 4, 5], 7, [3, 4, 5, 1, 2]], [[1], 9, [1]]],
    jsSol: 'if (items.length === 0) return [];\nconst r = k % items.length;\nreturn [...items.slice(r), ...items.slice(0, r)];', pySol: 'if not items:\n    return []\nr = k % len(items)\nreturn items[r:] + items[:r]',
    hint: 'r = k % length, then slice(r) followed by slice(0, r).' });

  F({ title: 'Most common character', js: 'mostCommonChar', py: 'most_common_char', params: 'text',
    idea: 'Count with a dictionary, then scan the counts for the biggest. When two characters tie, decide the rule: here the one that appears <b>first</b> in the text wins.',
    ex: 'counts of "abca" → { a: 2, b: 1, c: 1 } → "a"',
    warn: 'Only replace the best when a count is <i>strictly</i> bigger, so the earlier character keeps a tie.',
    key: 'Count first, then choose. Decide tie rules up front.',
    task: 'return the character that appears most often (the first-appearing one on a tie), or "" for empty text.',
    t: [['abca', 'a'], ['', ''], ['aabbb', 'b'], ['xyz', 'x'], ['hello', 'l']],
    jsSol: 'const counts = {};\nfor (const c of text) counts[c] = (counts[c] || 0) + 1;\nlet best = "", bestN = 0;\nfor (const c in counts) {\n  if (counts[c] > bestN) { best = c; bestN = counts[c]; }\n}\nreturn best;', pySol: 'counts = {}\nfor c in text:\n    counts[c] = counts.get(c, 0) + 1\nbest, best_n = "", 0\nfor c, n in counts.items():\n    if n > best_n:\n        best, best_n = c, n\nreturn best',
    hint: 'Count, then keep the first key with a strictly bigger count.' });

  F({ title: 'Grouping by a property', js: 'groupByLength', py: 'group_by_length', params: 'words',
    idea: 'Grouping means putting each item into a bucket chosen by a rule. A dictionary of lists does it: look up the bucket (create it if missing), then add the item.',
    ex: { js: 'const groups = {};\n(groups[len] ||= []).push(word);', py: 'groups = {}\ngroups.setdefault(len(word), []).append(word)' },
    warn: 'Create the bucket only if it does not exist yet, or you wipe earlier items.',
    key: 'dictionary of lists = “group by”.',
    task: 'return an object whose keys are word lengths and whose values are arrays of the words of that length, in original order. (Test inputs list shorter words first.)',
    t: [[['a', 'bb', 'c', 'dd', 'eee'], { 1: ['a', 'c'], 2: ['bb', 'dd'], 3: ['eee'] }], [[], {}], [['hi'], { 2: ['hi'] }]],
    jsSol: 'const groups = {};\nfor (const w of words) {\n  if (!groups[w.length]) groups[w.length] = [];\n  groups[w.length].push(w);\n}\nreturn groups;', pySol: 'groups = {}\nfor w in words:\n    groups.setdefault(len(w), []).append(w)\nreturn groups',
    hint: 'Create the list for a length when you first see it, then push.' });

  F({ title: 'Merging two sorted lists', js: 'mergeSorted', py: 'merge_sorted', params: 'a, b',
    idea: 'To merge two sorted lists, keep one pointer in each. Repeatedly take the smaller front item and advance that pointer. When one list runs out, append the rest of the other. This is the core of <b>merge sort</b>.',
    ex: 'a = [1, 4], b = [2, 3]  →  take 1, take 2, take 3, then the rest of a: 4',
    warn: 'Do not forget the leftovers after one list ends.',
    key: 'Two pointers walk two sorted lists together.',
    task: 'return one sorted array containing every item of both sorted arrays.',
    t: [[[1, 4], [2, 3], [1, 2, 3, 4]], [[], [1], [1]], [[1, 1], [1], [1, 1, 1]], [[5, 6], [1, 2], [1, 2, 5, 6]], [[], [], []]],
    jsSol: 'const out = [];\nlet i = 0, j = 0;\nwhile (i < a.length && j < b.length) {\n  if (a[i] <= b[j]) out.push(a[i++]);\n  else out.push(b[j++]);\n}\nreturn out.concat(a.slice(i), b.slice(j));', pySol: 'out = []\ni = j = 0\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        out.append(a[i])\n        i += 1\n    else:\n        out.append(b[j])\n        j += 1\nreturn out + a[i:] + b[j:]',
    hint: 'Compare a[i] with b[j], take the smaller, advance; then add the leftovers.' });

  F({ title: 'Common items of two lists', js: 'commonItems', py: 'common_items', params: 'a, b',
    idea: 'Put one list in a set so “is it in there?” is fast, then keep the items of the other list that pass the test. Sets also remove duplicates for you.',
    ex: { js: 'const inB = new Set(b);\na.filter(x => inB.has(x))', py: 'in_b = set(b)\n[x for x in a if x in in_b]' },
    warn: 'Checking <code>b.includes(x)</code> inside a loop is slower: it rescans b every time.',
    key: 'Build the lookup once, use it many times.',
    task: 'return the sorted array of distinct numbers that appear in both arrays.',
    t: [[[1, 2, 2, 3], [2, 3, 4], [2, 3]], [[], [1], []], [[5, 1], [1, 5, 5], [1, 5]], [[1, 2], [3, 4], []]],
    jsSol: 'const inB = new Set(b);\nreturn [...new Set(a.filter(x => inB.has(x)))].sort((x, y) => x - y);', pySol: 'return sorted(set(a) & set(b))',
    hint: 'Intersect the two sets, then sort numerically.' });

  F({ title: 'Running totals (prefix sums)', js: 'runningTotal', py: 'running_total', params: 'numbers',
    idea: 'A <b>prefix sum</b> keeps a running total: item i of the result is the sum of the first i + 1 numbers. Once you have it, the sum of any section is one subtraction instead of a new loop.',
    ex: '[3, 1, 4] → [3, 4, 8]',
    warn: 'Add to the previous <i>total</i>, not to the previous input item.',
    key: 'Pay once to build the totals, then answer many questions instantly.',
    task: 'return an array where each item is the sum of all input items up to and including that position.',
    t: [[[3, 1, 4], [3, 4, 8]], [[], []], [[5], [5]], [[1, -1, 1], [1, 0, 1]]],
    jsSol: 'const out = [];\nlet total = 0;\nfor (const x of numbers) {\n  total += x;\n  out.push(total);\n}\nreturn out;', pySol: 'out = []\ntotal = 0\nfor x in numbers:\n    total += x\n    out.append(total)\nreturn out',
    hint: 'Keep total; after adding each x, push total.' });

  F({ title: 'Best section: Kadane’s algorithm', js: 'maxSubarraySum', py: 'max_subarray_sum', params: 'numbers',
    idea: 'To find the best consecutive section, keep the best sum <i>ending here</i>: either extend the previous section or start fresh at this item, whichever is bigger. Track the best seen overall. One pass, no nested loop.',
    ex: '[-2, 1, -3, 4, -1, 2, 1] → best section [4, -1, 2, 1] = 6',
    warn: 'The list can be all negative: the answer is then the largest single item, not 0.',
    key: 'Local decision (extend or restart) + global memory (best so far).',
    task: 'the array has at least one item. Return the largest sum of any non-empty consecutive section.',
    t: [[[-2, 1, -3, 4, -1, 2, 1], 6], [[-3, -1, -2], -1], [[5], 5], [[1, 2, 3], 6], [[2, -5, 3], 3]],
    jsSol: 'let here = numbers[0], best = numbers[0];\nfor (let i = 1; i < numbers.length; i++) {\n  here = Math.max(numbers[i], here + numbers[i]);\n  best = Math.max(best, here);\n}\nreturn best;', pySol: 'here = best = numbers[0]\nfor x in numbers[1:]:\n    here = max(x, here + x)\n    best = max(best, here)\nreturn best',
    hint: 'here = max(x, here + x); best = max(best, here).' });

  F({ title: 'Sliding window', js: 'maxWindowSum', py: 'max_window_sum', params: 'numbers, k',
    idea: 'A <b>sliding window</b> of fixed width k moves along the list. Instead of re-adding k numbers each time, add the item entering the window and subtract the one leaving it. That makes the work grow with n, not n × k.',
    ex: '[1, 4, 2, 10, 3], k = 2 → windows 5, 6, 12, 13 → best 13',
    warn: 'If the list is shorter than k, there is no window: return 0.',
    key: 'Update the window, do not rebuild it.',
    task: 'return the largest sum of k consecutive numbers (0 if there are fewer than k numbers; k is 1 or more).',
    t: [[[1, 4, 2, 10, 3], 2, 13], [[1, 2], 3, 0], [[5], 1, 5], [[-1, -2, -3], 2, -3], [[2, 3, 1, 2], 3, 6]],
    jsSol: 'if (numbers.length < k) return 0;\nlet sum = 0;\nfor (let i = 0; i < k; i++) sum += numbers[i];\nlet best = sum;\nfor (let i = k; i < numbers.length; i++) {\n  sum += numbers[i] - numbers[i - k];\n  best = Math.max(best, sum);\n}\nreturn best;', pySol: 'if len(numbers) < k:\n    return 0\nsum_ = sum(numbers[:k])\nbest = sum_\nfor i in range(k, len(numbers)):\n    sum_ += numbers[i] - numbers[i - k]\n    best = max(best, sum_)\nreturn best',
    hint: 'Add the entering item, subtract the leaving one.' });

  F({ title: 'Anagrams', js: 'isAnagram', py: 'is_anagram', params: 'a, b',
    idea: 'Two words are anagrams if they use exactly the same letters the same number of times. Sorting the letters gives the same text for anagrams, or you can compare letter counts.',
    ex: { js: '[..."listen"].sort().join("")   // "eilnst"\n[..."silent"].sort().join("")   // "eilnst"', py: 'sorted("listen") == sorted("silent")   # True' },
    warn: 'Ignore case; treat "Listen" and "silent" as anagrams.',
    key: 'Reduce both things to a canonical form, then compare.',
    task: 'return true if a and b are anagrams, ignoring upper/lower case (spaces count as characters).',
    t: [['listen', 'silent', true], ['Listen', 'Silent', true], ['abc', 'abd', false], ['', '', true], ['aab', 'ab', false]],
    jsSol: 'const norm = s => [...s.toLowerCase()].sort().join("");\nreturn norm(a) === norm(b);', pySol: 'return sorted(a.lower()) == sorted(b.lower())',
    hint: 'Lower-case, sort the letters, compare.' });

  F({ title: 'Run-length encoding', js: 'compress', py: 'compress', params: 'text',
    idea: '<b>Run-length encoding</b> replaces repeated characters with the character and the count: "aaabb" becomes "a3b2". It is a simple form of <b>compression</b>. Walk the text, count the length of each run, and write it out when the run ends.',
    ex: '"aaabcc" → a3 b1 c2 → "a3b1c2"',
    warn: 'Do not forget to write out the <i>last</i> run after the loop ends.',
    key: 'Track the current run, flush it when it changes, and once more at the end.',
    task: 'return the run-length encoding of text (always include the count, even 1). Empty text gives "".',
    t: [['aaabcc', 'a3b1c2'], ['', ''], ['a', 'a1'], ['abc', 'a1b1c1'], ['zzzzzzzzzzzz', 'z12']],
    jsSol: 'let out = "";\nlet i = 0;\nwhile (i < text.length) {\n  let j = i;\n  while (j < text.length && text[j] === text[i]) j++;\n  out += text[i] + (j - i);\n  i = j;\n}\nreturn out;', pySol: 'out = ""\ni = 0\nwhile i < len(text):\n    j = i\n    while j < len(text) and text[j] == text[i]:\n        j += 1\n    out += text[i] + str(j - i)\n    i = j\nreturn out',
    hint: 'For each run, add the character and the run length.' });

  F({ title: 'Binary numbers by hand', js: 'toBinary', py: 'to_binary', params: 'n',
    idea: 'Computers store numbers in <b>binary</b> (base 2). To convert, repeatedly divide by 2 and collect the remainders; read them <i>backwards</i>. Each digit is a power of two: 1101 = 8 + 4 + 0 + 1 = 13.',
    ex: '13 ÷ 2 = 6 r 1\n 6 ÷ 2 = 3 r 0\n 3 ÷ 2 = 1 r 1\n 1 ÷ 2 = 0 r 1   → read upwards: 1101',
    warn: '0 is "0", not an empty string. Do not use the built-in base conversion here.',
    key: 'Remainders give digits, from the least significant to the most.',
    task: 'return n (0 or more) as a binary text such as "1101".',
    t: [[13, '1101'], [0, '0'], [1, '1'], [8, '1000'], [255, '11111111']],
    jsSol: 'if (n === 0) return "0";\nlet out = "";\nwhile (n > 0) {\n  out = (n % 2) + out;\n  n = Math.floor(n / 2);\n}\nreturn out;', pySol: 'if n == 0:\n    return "0"\nout = ""\nwhile n > 0:\n    out = str(n % 2) + out\n    n //= 2\nreturn out',
    hint: 'Prepend n % 2, then halve n, until n is 0.' });

  F({ title: 'Reading binary', js: 'fromBinary', py: 'from_binary', params: 'bits',
    idea: 'To read binary, walk left to right: <b>double</b> the number so far and add the new digit. “1101”: 0→1→3→6→13. This “Horner’s method” also converts any base.',
    ex: 'value = 0\nfor each digit d: value = value * 2 + d',
    warn: 'Convert the character "1" to the number 1 before adding (or compare it with "1").',
    key: 'Place value is just repeated multiplication.',
    task: 'bits is text made of 0 and 1 (possibly empty). Return its numeric value; empty text is 0.',
    t: [['1101', 13], ['0', 0], ['', 0], ['1000', 8], ['11111111', 255]],
    jsSol: 'let value = 0;\nfor (const b of bits) value = value * 2 + (b === "1" ? 1 : 0);\nreturn value;', pySol: 'value = 0\nfor b in bits:\n    value = value * 2 + (1 if b == "1" else 0)\nreturn value',
    hint: 'value = value * 2 + digit.' });

  F({ title: 'Days in a month', js: 'daysInMonth', py: 'days_in_month', params: 'year, month',
    idea: 'Calendars are rules plus exceptions. A lookup list handles the regular months; February is the exception, and your leap-year rule from earlier decides it.',
    ex: { js: 'const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];\ndays[month - 1]   // month 1 = January', py: 'days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\ndays[month - 1]   # month 1 = January' },
    warn: 'Months are numbered 1–12 but list positions start at 0.',
    key: 'Tables beat long if-chains for fixed data.',
    task: 'month is 1–12. Return the number of days in that month of that year (leap years: divisible by 4, except centuries unless divisible by 400).',
    t: [[2024, 2, 29], [2023, 2, 28], [1900, 2, 28], [2000, 2, 29], [2023, 4, 30], [2023, 12, 31]],
    jsSol: 'const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];\nconst leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;\nreturn month === 2 && leap ? 29 : days[month - 1];', pySol: 'days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\nleap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0\nreturn 29 if month == 2 and leap else days[month - 1]',
    hint: 'Look the month up in a list; only February needs the leap rule.' });

  F({ title: 'Validating a password (rules)', js: 'isStrongPassword', py: 'is_strong_password', params: 'pw',
    idea: 'Validation turns a policy into several small checks that must <i>all</i> pass. Write each rule as its own test, then combine them. (Real systems also check against known-breached passwords and never store the password itself, only a slow salted hash.)',
    ex: 'length >= 8  and  has a digit  and  has an upper-case letter  and  has a lower-case letter',
    warn: 'Each rule needs a separate check: one loop can satisfy several rules at once.',
    key: 'Policy → list of simple checks → all of them.',
    task: 'return true if pw has at least 8 characters, a lower-case letter, an upper-case letter and a digit.',
    t: [['Abcdef12', true], ['abcdef12', false], ['ABCDEF12', false], ['Abcdefgh', false], ['Ab1', false], ['Passw0rdLong', true]],
    jsSol: 'return pw.length >= 8 && /[a-z]/.test(pw) && /[A-Z]/.test(pw) && /\\d/.test(pw);', pySol: 'return (len(pw) >= 8 and any(c.islower() for c in pw)\n        and any(c.isupper() for c in pw) and any(c.isdigit() for c in pw))',
    hint: 'Four checks joined with and.' });

  F({ title: 'Transposing a grid', js: 'transpose', py: 'transpose', params: 'grid',
    idea: 'Transposing swaps rows and columns: the item at row r, column c moves to row c, column r. The result has as many rows as the input has columns.',
    ex: '[[1, 2, 3],      [[1, 4],\n [4, 5, 6]]  →    [2, 5],\n                  [3, 6]]',
    warn: 'Create the new rows first, then fill them; the result size is columns × rows.',
    key: 'Two indexes swap places: out[c][r] = grid[r][c].',
    task: 'return the transpose of a rectangular grid (every row has the same length; an empty grid gives []).',
    t: [[[[1, 2, 3], [4, 5, 6]], [[1, 4], [2, 5], [3, 6]]], [[[1]], [[1]]], [[], []], [[[1, 2], [3, 4]], [[1, 3], [2, 4]]]],
    jsSol: 'if (grid.length === 0) return [];\nconst out = [];\nfor (let c = 0; c < grid[0].length; c++) {\n  const row = [];\n  for (let r = 0; r < grid.length; r++) row.push(grid[r][c]);\n  out.push(row);\n}\nreturn out;', pySol: 'if not grid:\n    return []\nreturn [[grid[r][c] for r in range(len(grid))] for c in range(len(grid[0]))]',
    hint: 'out[c] collects grid[r][c] for every r.' });

  F({ title: 'Pascal’s triangle row', js: 'pascalRow', py: 'pascal_row', params: 'n',
    idea: 'Each row of Pascal’s triangle starts and ends with 1, and every inner number is the sum of the two numbers above it. Build each row from the previous one.',
    ex: 'row 0: [1]\nrow 1: [1, 1]\nrow 2: [1, 2, 1]\nrow 3: [1, 3, 3, 1]',
    warn: 'Row numbers start at 0.',
    key: 'Each new row is computed from the previous one.',
    task: 'return row n (n is 0 or more) as an array.',
    t: [[0, [1]], [1, [1, 1]], [4, [1, 4, 6, 4, 1]], [6, [1, 6, 15, 20, 15, 6, 1]]],
    jsSol: 'let row = [1];\nfor (let i = 0; i < n; i++) {\n  const next = [1];\n  for (let j = 1; j < row.length; j++) next.push(row[j - 1] + row[j]);\n  next.push(1);\n  row = next;\n}\nreturn row;', pySol: 'row = [1]\nfor _ in range(n):\n    nxt = [1]\n    for j in range(1, len(row)):\n        nxt.append(row[j - 1] + row[j])\n    nxt.append(1)\n    row = nxt\nreturn row',
    hint: 'Start with [1]; repeat n times building the next row from the last.' });

  F({ title: 'Memoisation', js: 'climbStairs', py: 'climb_stairs', params: 'n',
    idea: 'You can climb 1 or 2 steps at a time. The number of ways to reach step n is ways(n−1) + ways(n−2): you arrived from one step below or from two below. A plain recursive version recomputes the same answers again and again. <b>Memoisation</b> stores each answer the first time, so every value is computed once.',
    ex: { js: 'const memo = new Map();\nfunction ways(n) {\n  if (n <= 1) return 1;\n  if (memo.has(n)) return memo.get(n);\n  const r = ways(n - 1) + ways(n - 2);\n  memo.set(n, r);\n  return r;\n}', py: 'from functools import lru_cache\n@lru_cache(maxsize=None)\ndef ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)' },
    warn: 'The base cases are ways(0) = 1 (do nothing) and ways(1) = 1.',
    key: 'Never solve the same sub-problem twice.',
    task: 'return the number of distinct ways to climb n steps taking 1 or 2 at a time (n is 0 to 70).',
    t: [[0, 1], [1, 1], [2, 2], [5, 8], [10, 89], [40, 165580141]],
    jsSol: 'const memo = new Map();\nfunction ways(k) {\n  if (k <= 1) return 1;\n  if (memo.has(k)) return memo.get(k);\n  const r = ways(k - 1) + ways(k - 2);\n  memo.set(k, r);\n  return r;\n}\nreturn ways(n);', pySol: 'memo = {}\ndef ways(k):\n    if k <= 1:\n        return 1\n    if k not in memo:\n        memo[k] = ways(k - 1) + ways(k - 2)\n    return memo[k]\nreturn ways(n)',
    hint: 'Store each ways(k) in a map the first time you compute it.' });

  F({ title: 'Breadth-first search', js: 'shortestSteps', py: 'shortest_steps', params: 'graph, start, goal',
    idea: '<b>Breadth-first search</b> explores a graph in rings: first everything one step away, then two steps, and so on. Use a <b>queue</b> (first in, first out) and a set of visited nodes. The first time you reach the goal is the <b>shortest</b> route (counting steps) in an unweighted graph.',
    ex: 'graph = { a: ["b", "c"], b: ["d"], c: ["d"], d: [] }\na → d takes 2 steps (a → b → d)',
    warn: 'Mark a node visited <i>when you add it to the queue</i>, or it can be queued many times.',
    key: 'Queue + visited set = shortest path in steps.',
    task: 'graph is an object (dictionary) mapping each node to its neighbours. Return the fewest steps from start to goal, or -1 if goal cannot be reached.',
    t: [[{ a: ['b', 'c'], b: ['d'], c: ['d'], d: [] }, 'a', 'd', 2], [{ a: ['b'], b: [], c: [] }, 'a', 'c', -1], [{ a: [] }, 'a', 'a', 0], [{ a: ['b'], b: ['c'], c: ['a', 'd'], d: [] }, 'a', 'd', 3]],
    jsSol: 'const seen = new Set([start]);\nlet queue = [[start, 0]];\nwhile (queue.length) {\n  const [node, d] = queue.shift();\n  if (node === goal) return d;\n  for (const next of graph[node] || []) {\n    if (!seen.has(next)) { seen.add(next); queue.push([next, d + 1]); }\n  }\n}\nreturn -1;', pySol: 'from collections import deque\nseen = {start}\nqueue = deque([(start, 0)])\nwhile queue:\n    node, d = queue.popleft()\n    if node == goal:\n        return d\n    for nxt in graph.get(node, []):\n        if nxt not in seen:\n            seen.add(nxt)\n            queue.append((nxt, d + 1))\nreturn -1',
    hint: 'Pop from the front, push unvisited neighbours with distance + 1.' });

  F({ title: 'Your first class', js: 'Account', py: 'Account', params: '',
    head: { js: 'class Account', py: 'class Account' },
    idea: { js: 'A <b>class</b> bundles data with the functions that work on it. The <code>constructor</code> sets up a new object; <code>this</code> refers to that object. Methods are the actions. Keeping rules (like “no overdrafts”) inside the class means every user of it gets them.', py: 'A <b>class</b> bundles data with the functions that work on it. <code>__init__</code> sets up a new object; <code>self</code> refers to that object. Methods are the actions. Keeping rules (like “no overdrafts”) inside the class means every user of it gets them.' },
    ex: { js: 'class Counter {\n  constructor() { this.n = 0; }\n  inc() { this.n++; return this.n; }\n}\nconst c = new Counter();\nc.inc();   // 1', py: 'class Counter:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1\n        return self.n\n\nc = Counter()\nc.inc()   # 1' },
    warn: { js: 'Forgetting <code>this.</code> creates a local variable that disappears.', py: 'Every method needs <code>self</code> as its first parameter, and attributes need <code>self.</code>.' },
    key: 'Data + the rules for changing it, kept together.',
    task: 'an Account starts with a balance (constructor argument, default 0) stored as <code>balance</code>. <code>deposit(x)</code> adds x. <code>withdraw(x)</code> subtracts x and returns true, but if x is more than the balance it changes nothing and returns false.',
    starters: { js: 'class Account {\n  // your code here\n}\n', py: 'class Account:\n    pass  # your code here\n' },
    t: [{ js: '(a => { a.deposit(5); return a.balance; })(new Account(10))', py: '(lambda a: (a.deposit(5), a.balance)[1])(Account(10))', expect: 15 },
      { js: '(a => [a.withdraw(30), a.balance])(new Account(50))', py: '(lambda a: [a.withdraw(30), a.balance])(Account(50))', expect: [true, 20] },
      { js: '(a => [a.withdraw(80), a.balance])(new Account(50))', py: '(lambda a: [a.withdraw(80), a.balance])(Account(50))', expect: [false, 50] },
      { js: 'new Account().balance', py: 'Account().balance', expect: 0 }],
    jsSol: 'class Account {\n  constructor(balance = 0) { this.balance = balance; }\n  deposit(x) { this.balance += x; }\n  withdraw(x) {\n    if (x > this.balance) return false;\n    this.balance -= x;\n    return true;\n  }\n}\n', pySol: 'class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, x):\n        self.balance += x\n\n    def withdraw(self, x):\n        if x > self.balance:\n            return False\n        self.balance -= x\n        return True\n',
    hint: 'withdraw: check x > balance first and return false before changing anything.' });

  F({ title: 'Handling errors with try', js: 'safeInt', py: 'safe_int', params: 'text, fallback',
    idea: { js: 'Some operations can fail. <code>try { … } catch (e) { … }</code> runs the risky code and handles the failure instead of crashing. <code>JSON.parse</code> throws on bad input, which makes it a good example.', py: 'Some operations can fail. <code>try: … except ValueError: …</code> runs the risky code and handles the failure instead of crashing. <code>int("abc")</code> raises <code>ValueError</code>.' },
    ex: { js: 'try {\n  return JSON.parse(text);\n} catch (e) {\n  return null;\n}', py: 'try:\n    return int(text)\nexcept ValueError:\n    return None' },
    warn: 'Catch the <i>specific</i> error you expect. A bare catch-all hides real bugs.',
    key: 'Expect failure where input comes from outside; handle it where you can.',
    task: { js: '' }.js || 'return text converted to a whole number, or fallback if it is not a whole number (an optional minus sign and digits only, surrounding spaces are fine).',
    t: [['42', 0, 42], [' -7 ', 0, -7], ['abc', 99, 99], ['', -1, -1], ['3.5', 0, 0]],
    jsSol: 'const s = text.trim();\nreturn /^-?\\d+$/.test(s) ? Number(s) : fallback;', pySol: 'try:\n    return int(text)\nexcept ValueError:\n    return fallback',
    hint: { js: 'Check the pattern, or try the conversion and catch the failure.' }.js, hintPy: 'int(text) inside try, except ValueError returns fallback.' });

  F({ title: 'Sorting by two keys', js: 'sortPeople', py: 'sort_people', params: 'people',
    idea: 'To sort records by several fields, compare the first field; only if it ties, compare the next. In JavaScript the comparator returns the first non-zero difference. In Python a <b>tuple key</b> does this automatically.',
    ex: { js: '(a, b) => b.age - a.age || a.name.localeCompare(b.name)', py: 'sorted(people, key=lambda p: (-p["age"], p["name"]))' },
    warn: { js: '<code>||</code> works because 0 (a tie) is falsy.', py: 'Negate numbers (<code>-age</code>) to sort them high-to-low inside a tuple key.' },
    key: 'Ties are broken by the next key.',
    task: 'people is an array of { name, age }. Return the names sorted by age from oldest to youngest; people of the same age are sorted by name A–Z.',
    t: [[[{ name: 'Bo', age: 30 }, { name: 'Al', age: 30 }, { name: 'Cy', age: 40 }], ['Cy', 'Al', 'Bo']], [[], []], [[{ name: 'Z', age: 1 }], ['Z']]],
    jsSol: 'return [...people].sort((a, b) => b.age - a.age || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)).map(p => p.name);', pySol: 'return [p["name"] for p in sorted(people, key=lambda p: (-p["age"], p["name"]))]',
    hint: 'Compare age descending first; on a tie compare names.' });

  F({ title: 'Inverting a dictionary', js: 'invert', py: 'invert', params: 'mapping',
    idea: 'Swapping keys and values is a common reshaping. If several keys share a value, decide the rule: here the <b>last</b> key wins.',
    ex: '{ a: 1, b: 2 }  →  { 1: "a", 2: "b" }',
    warn: { js: 'Object keys are always text, so numbers come back as "1", "2".', py: 'Values must be hashable (numbers, text, tuples) to become keys.' },
    key: 'A mapping can be turned around in one loop.',
    task: 'return a new object where each value becomes a key and its key becomes the value. If two keys share a value, the later key wins.',
    t: [[{ a: 1, b: 2 }, { 1: 'a', 2: 'b' }], [{}, {}], [{ a: 1, b: 1 }, { 1: 'b' }], [{ x: 'p', y: 'q' }, { p: 'x', q: 'y' }]],
    jsSol: 'const out = {};\nfor (const k in mapping) out[mapping[k]] = k;\nreturn out;', pySol: 'return {v: k for k, v in mapping.items()}',
    hint: 'Loop over the entries and assign out[value] = key.' });

  F({ title: 'Top k values', js: 'topK', py: 'top_k', params: 'numbers, k',
    idea: 'To get the k largest values, sort a copy from high to low and take the first k. For huge lists a heap does it faster, but sorting is the clear first answer.',
    ex: { js: '[...nums].sort((a, b) => b - a).slice(0, k)', py: 'sorted(nums, reverse=True)[:k]' },
    warn: 'If k is bigger than the list, slicing simply returns everything.',
    key: 'Start with the simple correct solution; optimise only if needed.',
    task: 'return the k largest numbers, largest first (duplicates count separately).',
    t: [[[5, 1, 9, 3], 2, [9, 5]], [[1, 1, 1], 2, [1, 1]], [[], 3, []], [[4, 2], 5, [4, 2]], [[7], 1, [7]]],
    jsSol: 'return [...numbers].sort((a, b) => b - a).slice(0, k);', pySol: 'return sorted(numbers, reverse=True)[:k]',
    hint: 'Sort a copy high-to-low, then slice(0, k).' });

  F({ title: 'Capstone: word frequency report', js: 'topWords', py: 'top_words', params: 'text, n',
    idea: 'Real tasks mix several skills. This one needs cleaning (lower case, strip punctuation), splitting, counting with a dictionary, and a two-key sort (count high to low, then word A–Z).',
    ex: '"the cat and the hat" → the 2, and 1, cat 1, hat 1 → top 2: ["the", "and"]',
    warn: 'Sort by count <i>descending</i> but by word <i>ascending</i> for ties.',
    key: 'Break a big task into clean → count → sort → slice.',
    task: 'return the n most frequent words (letters and apostrophes only, ignoring case) as an array, most frequent first, ties broken alphabetically.',
    t: [['the cat and the hat', 2, ['the', 'and']], ['', 3, []], ['Go, go, GO! Stop.', 5, ['go', 'stop']], ["it's it's fine, fine fine", 2, ['fine', "it's"]]],
    jsSol: 'const counts = {};\nfor (const w of text.toLowerCase().match(/[a-z\']+/g) || []) counts[w] = (counts[w] || 0) + 1;\nreturn Object.keys(counts).sort((a, b) => counts[b] - counts[a] || (a < b ? -1 : 1)).slice(0, n);', pySol: 'import re\ncounts = {}\nfor w in re.findall(r"[a-z\']+", text.lower()):\n    counts[w] = counts.get(w, 0) + 1\nreturn sorted(counts, key=lambda w: (-counts[w], w))[:n]',
    hint: 'Count the words, then sort by (-count, word) and take n.' });
})();

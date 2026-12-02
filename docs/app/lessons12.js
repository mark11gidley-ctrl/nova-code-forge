/* ===================== Debugging Drills (Nova Code Forge 11.0) =====================
   Each drill is a short program with ONE bug. Learners run the checks, read what failed, and fix it. Written in JavaScript and Python. */
(() => {
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const show = v => JSON.stringify(v);
  const toPy = v => v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : typeof v === 'string' ? JSON.stringify(v) : Array.isArray(v) ? '[' + v.map(toPy).join(', ') + ']' : String(v);
  const drill = (n, key, title, symptom, concept, fnJs, fnPy, tests, jsBug, jsFix, pyBug, pyFix, hint) => {
    const body = (lang) => `<p><b>Debugging drill.</b> ${symptom}</p><p class="info">Concept: ${concept}</p><p><b>Your task:</b> the function below has <b>one bug</b>. Run the checks (F5), compare what each failing test <i>expected</i> with what it <i>received</i>, find the bug and fix it.</p>`;
    LESSONS.push({ id: 'drill-js-' + key, track: 'Debugging Drills · JavaScript', title: `${n}. ${title}`, body: body('js'), starter: jsBug, solution: jsFix, hint,
      tests: tests.map(t => ({ call: `${fnJs}(${t.args.map(show).join(', ')})`, expect: t.expect })) });
    LESSONS.push({ id: 'drill-py-' + key, lang: 'python', track: 'Debugging Drills · Python', title: `${n}. ${title}`, body: body('py'), starter: pyBug, solution: pyFix, hint,
      tests: tests.map(t => ({ call: `${fnPy}(${t.args.map(toPy).join(', ')})`, expect: t.expect })) });
  };

  drill(1, 'off-by-one', 'Off by one', 'sumTo(3) should be 6 (1 + 2 + 3) but the function gives 3.', 'An <b>off-by-one error</b>: a loop that stops one step too early (<code>&lt;</code> instead of <code>&lt;=</code>). The most common bug in programming.', 'sumTo', 'sum_to',
    [{ args: [3], expect: 6 }, { args: [1], expect: 1 }, { args: [10], expect: 55 }],
    'function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i < n; i++) {\n    total += i;\n  }\n  return total;\n}\n', 'function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    total += i;\n  }\n  return total;\n}\n',
    'def sum_to(n):\n    total = 0\n    for i in range(1, n):\n        total += i\n    return total\n', 'def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n', 'Does the loop ever reach n itself? In Python, range(1, n) stops BEFORE n.');
  drill(2, 'boundary', 'The boundary', 'isAdult(18) should be true, but it says false.', 'A <b>boundary bug</b>: <code>&gt;</code> and <code>&gt;=</code> differ only at the edge value. Always test the exact boundary.', 'isAdult', 'is_adult',
    [{ args: [18], expect: true }, { args: [17], expect: false }, { args: [40], expect: true }],
    'function isAdult(age) {\n  return age > 18;\n}\n', 'function isAdult(age) {\n  return age >= 18;\n}\n', 'def is_adult(age):\n    return age > 18\n', 'def is_adult(age):\n    return age >= 18\n', 'Which operator includes the value 18 itself?');
  drill(3, 'missing-return', 'The missing return', 'doubleIt(4) should give 8, but you get nothing back (undefined / None).', 'A function only gives a value back if it <b>returns</b> it. Calculating without <code>return</code> throws the answer away.', 'doubleIt', 'double_it',
    [{ args: [4], expect: 8 }, { args: [0], expect: 0 }, { args: [-3], expect: -6 }],
    'function doubleIt(x) {\n  const result = x * 2;\n}\n', 'function doubleIt(x) {\n  const result = x * 2;\n  return result;\n}\n', 'def double_it(x):\n    result = x * 2\n', 'def double_it(x):\n    result = x * 2\n    return result\n', 'The answer is computed… and then what happens to it?');
  drill(4, 'wrong-divisor', 'The wrong divisor', 'averageOf([2, 4, 6]) should be 4, but it gives 6.', 'Check the <b>numbers in a formula</b>: an average divides by the <i>count</i> of items, not the count minus one.', 'averageOf', 'average_of',
    [{ args: [[2, 4, 6]], expect: 4 }, { args: [[10]], expect: 10 }, { args: [[1, 2]], expect: 1.5 }],
    'function averageOf(nums) {\n  let sum = 0;\n  for (const n of nums) sum += n;\n  return sum / (nums.length - 1);\n}\n', 'function averageOf(nums) {\n  let sum = 0;\n  for (const n of nums) sum += n;\n  return sum / nums.length;\n}\n',
    'def average_of(nums):\n    return sum(nums) / (len(nums) - 1)\n', 'def average_of(nums):\n    return sum(nums) / len(nums)\n', 'How many numbers are being averaged?');
  drill(5, 'string-sort', 'Sorted… as text', 'sortNumbers([10, 9, 1]) should give [1, 9, 10] but the order is wrong.', 'Without a comparison rule, sorting treats numbers as <b>text</b>: "10" comes before "9". Sort numbers numerically.', 'sortNumbers', 'sort_numbers',
    [{ args: [[10, 9, 1]], expect: [1, 9, 10] }, { args: [[3, 20, 100]], expect: [3, 20, 100] }, { args: [[5]], expect: [5] }],
    'function sortNumbers(nums) {\n  return [...nums].sort();\n}\n', 'function sortNumbers(nums) {\n  return [...nums].sort((a, b) => a - b);\n}\n', 'def sort_numbers(nums):\n    return sorted(nums, key=str)\n', 'def sort_numbers(nums):\n    return sorted(nums)\n', 'JavaScript: pass a comparison function (a, b) => a - b. Python: what does key=str turn the numbers into?');
  drill(6, 'ignored-result', 'The ignored result', 'shout("hi") should be "HI!" but returns "hi!".', 'Strings are <b>immutable</b>: <code>s.upper()</code> does not change <code>s</code>, it <i>returns</i> a new string. If you do not use the result, nothing happens.', 'shout', 'shout',
    [{ args: ['hi'], expect: 'HI!' }, { args: ['Ada'], expect: 'ADA!' }, { args: [''], expect: '!' }],
    'function shout(s) {\n  s.toUpperCase();\n  return s + "!";\n}\n', 'function shout(s) {\n  return s.toUpperCase() + "!";\n}\n', 'def shout(s):\n    s.upper()\n    return s + "!"\n', 'def shout(s):\n    return s.upper() + "!"\n', 'Where does the upper-cased text go after the call?');
  drill(7, 'equality', 'Equal… but not the same', 'sameItems([1, 2], [1, 2]) should be true, but it says false.', 'Comparing two lists with <code>===</code> (or <code>is</code>) asks “are they the very same object?”, not “do they hold the same items?”.', 'sameItems', 'same_items',
    [{ args: [[1, 2], [1, 2]], expect: true }, { args: [[1, 2], [2, 1]], expect: false }, { args: [[], []], expect: true }],
    'function sameItems(a, b) {\n  return a === b;\n}\n', 'function sameItems(a, b) {\n  return JSON.stringify(a) === JSON.stringify(b);\n}\n', 'def same_items(a, b):\n    return a is b\n', 'def same_items(a, b):\n    return a == b\n', 'JavaScript: compare the contents (for example as JSON text). Python: is vs ==.');
  drill(8, 'integer-half', 'Half, rounded down', 'halfOf(7) should be 3, but you get 3.5.', 'The division operator gives a <b>decimal</b>. To drop the remainder use <code>Math.floor</code> (JavaScript) or <code>//</code> (Python).', 'halfOf', 'half_of',
    [{ args: [7], expect: 3 }, { args: [8], expect: 4 }, { args: [1], expect: 0 }],
    'function halfOf(n) {\n  return n / 2;\n}\n', 'function halfOf(n) {\n  return Math.floor(n / 2);\n}\n', 'def half_of(n):\n    return n / 2\n', 'def half_of(n):\n    return n // 2\n', 'Is 3.5 a whole number?');
  drill(9, 'last-index', 'The last item', 'lastItem([1, 2, 3]) should be 3, but you get undefined / an error.', 'Indexes start at <b>0</b>, so a list of length 3 has indexes 0, 1, 2. The last valid index is <code>length - 1</code>.', 'lastItem', 'last_item',
    [{ args: [[1, 2, 3]], expect: 3 }, { args: [['a']], expect: 'a' }, { args: [[7, 8]], expect: 8 }],
    'function lastItem(arr) {\n  return arr[arr.length];\n}\n', 'function lastItem(arr) {\n  return arr[arr.length - 1];\n}\n', 'def last_item(arr):\n    return arr[len(arr)]\n', 'def last_item(arr):\n    return arr[-1]\n', 'What is the index of the first item? Then what is the index of the last of 3?');
  drill(10, 'text-plus', 'Text plus text', 'addNumbers("2", "3") should be 5, but you get "23".', 'Numbers typed in a form arrive as <b>text</b>. Adding two strings <i>joins</i> them. Convert to numbers first.', 'addNumbers', 'add_numbers',
    [{ args: ['2', '3'], expect: 5 }, { args: ['10', '5'], expect: 15 }, { args: ['0', '0'], expect: 0 }],
    'function addNumbers(a, b) {\n  return a + b;\n}\n', 'function addNumbers(a, b) {\n  return Number(a) + Number(b);\n}\n', 'def add_numbers(a, b):\n    return a + b\n', 'def add_numbers(a, b):\n    return int(a) + int(b)\n', 'What does + do between two strings?');
  drill(11, 'base-case', 'The missing base case', 'myFactorial(5) works, but myFactorial(0) crashes with a stack overflow / recursion error.', 'A recursive function must stop. Without a correct <b>base case</b> it calls itself forever (until the computer gives up). 0! is 1.', 'myFactorial', 'my_factorial',
    [{ args: [5], expect: 120 }, { args: [0], expect: 1 }, { args: [1], expect: 1 }],
    'function myFactorial(n) {\n  if (n === 1) return 1;\n  return n * myFactorial(n - 1);\n}\n', 'function myFactorial(n) {\n  if (n <= 1) return 1;\n  return n * myFactorial(n - 1);\n}\n',
    'def my_factorial(n):\n    if n == 1:\n        return 1\n    return n * my_factorial(n - 1)\n', 'def my_factorial(n):\n    if n <= 1:\n        return 1\n    return n * my_factorial(n - 1)\n', 'What happens when n is 0? Does it ever reach 1?');
  drill(12, 'case-sensitive', 'Capital trouble', 'countVowels("AEIOU") should be 5, but you get 0.', 'Comparisons are <b>case-sensitive</b>: "A" is not "a". Normalise the text (lower-case it) before comparing.', 'countVowels', 'count_vowels',
    [{ args: ['Apple'], expect: 2 }, { args: ['SKY'], expect: 0 }, { args: ['AEIOU'], expect: 5 }],
    'function countVowels(s) {\n  let n = 0;\n  for (const c of s) {\n    if ("aeiou".includes(c)) n++;\n  }\n  return n;\n}\n', 'function countVowels(s) {\n  let n = 0;\n  for (const c of s.toLowerCase()) {\n    if ("aeiou".includes(c)) n++;\n  }\n  return n;\n}\n',
    'def count_vowels(s):\n    n = 0\n    for c in s:\n        if c in "aeiou":\n            n += 1\n    return n\n', 'def count_vowels(s):\n    n = 0\n    for c in s.lower():\n        if c in "aeiou":\n            n += 1\n    return n\n', 'Is "A" in the string "aeiou"?');
  finalizeLessons();
})();

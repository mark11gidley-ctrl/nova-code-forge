/* ===================== Practice IV (Nova Code Forge 19.8) =====================
   Five new tracks, 40 problems each in JavaScript and Python: Number Theory Plus, Grid Puzzles, Date & Time Plus, Text Tricks, Stacks & Queues Plus. */
Object.assign(window.PRACTICE_TIPS, {
  'Number Theory Plus': { js: '<p>Number puzzles reward loops and a little maths. Keep numbers as integers, test small cases by hand first, and remember JavaScript integers are exact up to 2<sup>53</sup>.</p>', py: '<p>Python integers never overflow, so you can focus on the idea. <code>//</code> is whole-number division, <code>%</code> is the remainder, <code>pow(a, b, m)</code> is built in.</p>' },
  'Grid Puzzles': { js: '<p>A grid is an array of rows: <code>grid[row][col]</code>. Check the bounds before you look at a neighbour, and use a visited set (or change the cell) so you never count something twice.</p>', py: '<p>A grid is a list of lists: <code>grid[row][col]</code>. Check the bounds before you look at a neighbour. <code>zip(*grid)</code> gives the columns.</p>' },
  'Date & Time Plus': { js: '<p>Do the maths with plain numbers instead of <code>Date</code>: minutes since midnight, days since a fixed day. Wrap around with <code>((x % n) + n) % n</code> so negatives work.</p>', py: '<p>Do the maths with plain numbers: minutes since midnight, days since a fixed day. Python’s <code>%</code> already returns a non-negative result for a positive divisor, which makes wrapping easy.</p>' },
  'Text Tricks': { js: '<p>Split, transform, join. Regular expressions with the <code>g</code> and <code>i</code> flags and <code>replace</code> with a function cover most text jobs. Write down the edge cases first: empty text, one character, repeated spaces.</p>', py: '<p>Split, transform, join. <code>str.split()</code> with no argument splits on any whitespace, <code>Counter</code> counts, and slicing (<code>s[::-1]</code>) is your friend. Write down the edge cases first.</p>' },
  'Stacks & Queues Plus': { js: '<p>A stack is an array you only <code>push</code> to and <code>pop</code> from. Many “nearest” and “nested” problems become one pass with a stack: push what is still waiting, pop when it is answered.</p>', py: '<p>A list is a stack: <code>append</code> and <code>pop</code> are O(1). Many “nearest” and “nested” problems become one pass: push what is still waiting, pop when it is answered. <code>collections.deque</code> is the queue.</p>' },
});

addProblems('Number Theory Plus', [
  ['sumOfDivisors2', 'n', 'return the sum of all positive divisors of n, including 1 and n itself. For 6 that is 1 + 2 + 3 + 6 = 12.', [[1, 1], [6, 12], [12, 28], [28, 56], [7, 8]], String.raw`let s = 0;
for (let i = 1; i <= n; i++) if (n % i === 0) s += i;
return s;`, String.raw`return sum(i for i in range(1, n + 1) if n % i == 0)`, 'Try every number from 1 to n and add the ones that divide evenly. A number is “perfect” when this sum is exactly 2n.'],
  ['countPrimesBelow2', 'n', 'how many prime numbers are smaller than n? (A prime has exactly two divisors: 1 and itself.)', [[10, 4], [2, 0], [3, 1], [30, 10], [100, 25]], String.raw`let count = 0;
for (let i = 2; i < n; i++) {
  let prime = true;
  for (let j = 2; j * j <= i; j++) if (i % j === 0) { prime = false; break; }
  if (prime) count++;
}
return count;`, String.raw`count = 0
for i in range(2, n):
    if all(i % j for j in range(2, int(i ** 0.5) + 1)):
        count += 1
return count`, 'You only need to test divisors up to the square root of the number.'],
  ['isPalindromeNumber2', 'n', 'is the whole number the same read forwards and backwards? Negative numbers are never palindromes (the minus sign does not mirror).', [[121, true], [-121, false], [10, false], [0, true], [1221, true]], String.raw`if (n < 0) return false;
const s = String(n);
return s === s.split("").reverse().join("");`, String.raw`if n < 0:
    return False
s = str(n)
return s == s[::-1]`, 'Turn the number into text and compare it with its reverse.'],
  ['binaryGapLength2', 'n', 'write n in binary. The longest “gap” is the longest run of zeros that has a 1 on both sides. 529 is 1000010001, so its longest gap is 4. Return 0 if there is no gap.', [[9, 2], [529, 4], [20, 1], [15, 0], [32, 0]], String.raw`const parts = n.toString(2).split("1");
return Math.max(0, ...parts.slice(1, -1).map(p => p.length));`, String.raw`parts = bin(n)[2:].split("1")
return max([len(p) for p in parts[1:-1]], default=0)`, 'Split the binary text on "1". The first and last pieces are not between two ones, so skip them.'],
  ['fibMod2', 'n,m', 'return the n-th Fibonacci number (fib(0)=0, fib(1)=1) modulo m, without ever building a huge number: keep only the remainder at every step.', [[0, 7, 0], [1, 7, 1], [10, 100, 55], [20, 10, 5], [50, 1000000, 269025]], String.raw`let a = 0, b = 1;
for (let i = 0; i < n; i++) [a, b] = [b, (a + b) % m];
return a % m;`, String.raw`a, b = 0, 1
for _ in range(n):
    a, b = b, (a + b) % m
return a % m`, '(a + b) % m is the same as ((a % m) + (b % m)) % m, so the numbers never grow.'],
  ['powMod2', 'base,exp,mod', 'compute base to the power exp, modulo mod, quickly: square the base and halve the exponent instead of multiplying exp times. Keep the base below 1000 so JavaScript numbers stay exact.', [[2, 10, 1000, 24], [3, 200, 13, 9], [7, 0, 5, 1], [10, 9, 7, 6]], String.raw`let result = 1 % mod, b = base % mod, e = exp;
while (e > 0) {
  if (e & 1) result = (result * b) % mod;
  b = (b * b) % mod;
  e = Math.floor(e / 2);
}
return result;`, String.raw`result, b, e = 1 % mod, base % mod, exp
while e > 0:
    if e & 1:
        result = result * b % mod
    b = b * b % mod
    e //= 2
return result`, 'Look at the exponent in binary: each 1 bit multiplies the answer by the current square. This is how real cryptography does huge powers.'],
  ['trailingZerosFactorial2', 'n', 'how many zeros are at the end of n! (n factorial)? A zero comes from every factor of 10 = 2 × 5, and there are always more 2s than 5s, so count the 5s.', [[5, 1], [10, 2], [25, 6], [0, 0], [100, 24]], String.raw`let count = 0;
for (let p = 5; p <= n; p *= 5) count += Math.floor(n / p);
return count;`, String.raw`count = 0
while n:
    n //= 5
    count += n
return count`, 'Multiples of 5 give one factor, multiples of 25 give another, multiples of 125 another, and so on.'],
  ['isArmstrong2', 'n', 'an Armstrong number equals the sum of its digits each raised to the power of the number of digits. 153 = 1³ + 5³ + 3³. Return true or false.', [[153, true], [9474, true], [100, false], [5, true], [10, false]], String.raw`const d = String(n).split("").map(Number);
return d.reduce((s, x) => s + x ** d.length, 0) === n;`, String.raw`d = [int(x) for x in str(n)]
return sum(x ** len(d) for x in d) == n`, 'Split into digits, raise each to the digit count, add them up and compare with n.'],
]);

addProblems('Grid Puzzles', [
  ['gridPathCount2', 'rows,cols', 'a robot starts in the top-left of a rows × cols grid and can only move right or down. How many different paths lead to the bottom-right corner?', [[1, 1, 1], [2, 2, 2], [3, 3, 6], [3, 7, 28], [7, 3, 28]], String.raw`const row = new Array(cols).fill(1);
for (let r = 1; r < rows; r++) for (let c = 1; c < cols; c++) row[c] += row[c - 1];
return row[cols - 1];`, String.raw`row = [1] * cols
for _ in range(1, rows):
    for c in range(1, cols):
        row[c] += row[c - 1]
return row[-1]`, 'Paths into a cell = paths from above + paths from the left. The first row and column are all 1.'],
  ['minPathSum2', 'grid', 'a grid of non-negative numbers: move only right or down from the top-left to the bottom-right and return the smallest possible sum of the cells you step on (both ends included).', [[[[1, 3, 1], [1, 5, 1], [4, 2, 1]], 7], [[[1, 2], [1, 1]], 3], [[[5]], 5], [[[1, 2, 3]], 6]], String.raw`const g = grid.map(r => r.slice());
for (let r = 0; r < g.length; r++) for (let c = 0; c < g[0].length; c++) {
  if (r === 0 && c === 0) continue;
  const up = r > 0 ? g[r - 1][c] : Infinity, left = c > 0 ? g[r][c - 1] : Infinity;
  g[r][c] += Math.min(up, left);
}
return g[g.length - 1][g[0].length - 1];`, String.raw`g = [row[:] for row in grid]
for r in range(len(g)):
    for c in range(len(g[0])):
        if r == 0 and c == 0:
            continue
        up = g[r - 1][c] if r > 0 else float("inf")
        left = g[r][c - 1] if c > 0 else float("inf")
        g[r][c] += min(up, left)
return g[-1][-1]`, 'Each cell’s best cost = its own value + the cheaper of the cell above and the cell to the left.'],
  ['floodFillCount2', 'grid,r,c', 'grid is a list of equal-length strings. Starting at row r, column c, count the cells you can reach by moving up, down, left or right through cells holding the same character (the start cell counts).', [[['aab', 'abb', 'bbb'], 0, 0, 3], [['aab', 'abb', 'bbb'], 0, 2, 6], [['x'], 0, 0, 1], [['ab', 'ba'], 0, 0, 1]], String.raw`const ch = grid[r][c], seen = new Set([r + "," + c]), stack = [[r, c]];
while (stack.length) {
  const [y, x] = stack.pop();
  for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const ny = y + dy, nx = x + dx;
    if (ny < 0 || nx < 0 || ny >= grid.length || nx >= grid[0].length) continue;
    if (grid[ny][nx] !== ch || seen.has(ny + "," + nx)) continue;
    seen.add(ny + "," + nx); stack.push([ny, nx]);
  }
}
return seen.size;`, String.raw`ch = grid[r][c]
seen = {(r, c)}
stack = [(r, c)]
while stack:
    y, x = stack.pop()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < len(grid) and 0 <= nx < len(grid[0]) and grid[ny][nx] == ch and (ny, nx) not in seen:
            seen.add((ny, nx))
            stack.append((ny, nx))
return len(seen)`, 'This is the “paint bucket” tool. Keep a stack of cells to visit and a set of cells already seen.'],
  ['gameOfLifeStep2', 'grid', 'one step of Conway’s Game of Life on a grid of 0s and 1s (cells outside the grid are dead). A live cell with 2 or 3 live neighbours stays alive; a dead cell with exactly 3 live neighbours becomes alive; every other cell is dead. Neighbours include diagonals. Return the new grid.', [[[[0, 1, 0], [0, 1, 0], [0, 1, 0]], [[0, 0, 0], [1, 1, 1], [0, 0, 0]]], [[[1, 1], [1, 1]], [[1, 1], [1, 1]]], [[[0]], [[0]]], [[[1, 0], [0, 0]], [[0, 0], [0, 0]]]], String.raw`return grid.map((row, r) => row.map((v, c) => {
  let n = 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (dy === 0 && dx === 0) continue;
    n += (grid[r + dy] && grid[r + dy][c + dx]) || 0;
  }
  return v ? (n === 2 || n === 3 ? 1 : 0) : (n === 3 ? 1 : 0);
}));`, String.raw`out = []
for r, row in enumerate(grid):
    new = []
    for c, v in enumerate(row):
        n = 0
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if (dy or dx) and 0 <= r + dy < len(grid) and 0 <= c + dx < len(row):
                    n += grid[r + dy][c + dx]
        new.append(1 if (n == 3 or (v and n == 2)) else 0)
    out.append(new)
return out`, 'Build a brand new grid: read from the old one, write to the new one, so changes do not leak into the same step.'],
  ['knightMoves2', 'pos', 'a knight stands on a chess square like "d4" (column a–h, row 1–8). How many of its 8 L-shaped jumps stay on the board?', [['a1', 2], ['d4', 8], ['h8', 2], ['b1', 3], ['a4', 4]], String.raw`const x = pos.charCodeAt(0) - 97, y = Number(pos[1]) - 1;
let n = 0;
for (const [dx, dy] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) {
  const nx = x + dx, ny = y + dy;
  if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) n++;
}
return n;`, String.raw`x, y = ord(pos[0]) - 97, int(pos[1]) - 1
n = 0
for dx, dy in ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)):
    if 0 <= x + dx < 8 and 0 <= y + dy < 8:
        n += 1
return n`, 'Convert the square to numbers 0–7, try all eight jumps, and count the ones that stay in range.'],
  ['matrixMultiply2', 'a,b', 'multiply two matrices (lists of rows). The cell at row i, column j of the result is the sum of a[i][k] × b[k][j] over k. You may assume the sizes fit together.', [[[[1, 2], [3, 4]], [[5, 6], [7, 8]], [[19, 22], [43, 50]]], [[[1, 0], [0, 1]], [[9, 8], [7, 6]], [[9, 8], [7, 6]]], [[[2]], [[3]], [[6]]], [[[1, 2, 3]], [[1], [2], [3]], [[14]]]], String.raw`return a.map(row => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));`, String.raw`return [[sum(x * b[k][j] for k, x in enumerate(row)) for j in range(len(b[0]))] for row in a]`, 'Each result row comes from one row of a; each result column from one column of b.'],
  ['zeroOutRowsCols2', 'm', 'if any cell of the matrix is 0, set its whole row and whole column to 0. Return a new matrix and decide from the ORIGINAL zeros only.', [[[[1, 1, 1], [1, 0, 1], [1, 1, 1]], [[1, 0, 1], [0, 0, 0], [1, 0, 1]]], [[[1, 2], [3, 4]], [[1, 2], [3, 4]]], [[[0, 1], [1, 1]], [[0, 0], [0, 1]]]], String.raw`const rows = new Set(), cols = new Set();
m.forEach((row, r) => row.forEach((v, c) => { if (v === 0) { rows.add(r); cols.add(c); } }));
return m.map((row, r) => row.map((v, c) => (rows.has(r) || cols.has(c) ? 0 : v)));`, String.raw`rows = {r for r, row in enumerate(m) for v in row if v == 0}
cols = {c for row in m for c, v in enumerate(row) if v == 0}
return [[0 if r in rows or c in cols else v for c, v in enumerate(row)] for r, row in enumerate(m)]`, 'First collect which rows and columns contain a zero; then build the answer. Changing as you scan would spread zeros too far.'],
  ['tictactoeWinner2', 'board', 'board is three strings of three characters ("X", "O" or "."). Return "X" or "O" if that player has three in a row (row, column or diagonal), otherwise "none".', [[['XXX', 'OO.', '...'], 'X'], [['XOX', 'OXO', 'OXX'], 'X'], [['XOX', 'XOO', 'OXX'], 'none'], [['OOO', 'X.X', 'X..'], 'O'], [['...', '...', '...'], 'none']], String.raw`const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const cells = board.join("");
for (const [a, b, c] of L) if (cells[a] !== "." && cells[a] === cells[b] && cells[b] === cells[c]) return cells[a];
return "none";`, String.raw`L = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
cells = "".join(board)
for a, b, c in L:
    if cells[a] != "." and cells[a] == cells[b] == cells[c]:
        return cells[a]
return "none"`, 'Flatten the board to 9 characters and check the 8 winning lines by index.'],
]);

addProblems('Date & Time Plus', [
  ['secondsToClock2', 'seconds', 'turn a number of seconds into a clock string "h:mm:ss" (hours have no leading zero; minutes and seconds have two digits). 3661 is "1:01:01".', [[3661, '1:01:01'], [59, '0:00:59'], [0, '0:00:00'], [86399, '23:59:59'], [600, '0:10:00']], String.raw`const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
return h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");`, String.raw`h, rest = divmod(seconds, 3600)
m, s = divmod(rest, 60)
return f"{h}:{m:02d}:{s:02d}"`, 'Whole hours first, then whole minutes from what is left, then the leftover seconds. padStart / :02d adds the leading zero.'],
  ['parseClock2', 's', 'a 24-hour time "HH:MM" becomes the number of minutes since midnight. "01:30" is 90.', [['00:00', 0], ['01:30', 90], ['23:59', 1439], ['12:00', 720]], String.raw`const [h, m] = s.split(":").map(Number);
return h * 60 + m;`, String.raw`h, m = (int(x) for x in s.split(":"))
return h * 60 + m`, 'Split on ":", turn both halves into numbers, multiply the hours by 60.'],
  ['sleepHours2', 'bed,wake', 'you go to bed at "HH:MM" and wake at "HH:MM" (24-hour clock; waking time may be after midnight). Return how many hours you slept, as a number like 8 or 1.5. The same time twice means 0.', [['22:30', '06:30', 8], ['23:00', '23:00', 0], ['01:00', '02:30', 1.5], ['12:00', '11:00', 23]], String.raw`const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
return (((mins(wake) - mins(bed)) % 1440 + 1440) % 1440) / 60;`, String.raw`def mins(t):
    h, m = (int(x) for x in t.split(":"))
    return h * 60 + m
return ((mins(wake) - mins(bed)) % 1440) / 60`, 'Subtract the minutes since midnight and wrap around a 24-hour day (1440 minutes) so “past midnight” works.'],
  ['isValidDate2', 'year,month,day', 'is this a real calendar date? Months run 1–12; February has 29 days in a leap year (divisible by 4, except centuries that are not divisible by 400).', [[2024, 2, 29, true], [2023, 2, 29, false], [2023, 13, 1, false], [2023, 4, 31, false], [2023, 12, 31, true], [2023, 0, 5, false]], String.raw`if (month < 1 || month > 12 || day < 1) return false;
const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
return day <= days[month - 1];`, String.raw`if month < 1 or month > 12 or day < 1:
    return False
leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
days = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
return day <= days[month - 1]`, 'Check the month first, then compare the day with that month’s length.'],
  ['ageOn2', 'birthYear,birthMonth,birthDay,year,month,day', 'how many full years old is someone on a given date? Their birthday counts on the day itself.', [[2000, 6, 15, 2024, 6, 14, 23], [2000, 6, 15, 2024, 6, 15, 24], [2000, 6, 15, 2000, 6, 15, 0], [1999, 12, 31, 2000, 1, 1, 0]], String.raw`let age = year - birthYear;
if (month < birthMonth || (month === birthMonth && day < birthDay)) age--;
return age;`, String.raw`age = year - birth_year
if (month, day) < (birth_month, birth_day):
    age -= 1
return age`, 'Subtract the years, then take one off if this year’s birthday has not happened yet.'],
  ['daysSinceEpoch2', 'year,month,day', 'count the days from 1970-01-01 to the given date (negative before 1970). 1970-01-02 is 1 and 2000-01-01 is 10957. The “days from civil” formula: shift the year so it starts in March, then use 400-year eras of 146097 days.', [[1970, 1, 1, 0], [1970, 1, 2, 1], [1969, 12, 31, -1], [2000, 1, 1, 10957], [2024, 1, 1, 19723]], String.raw`const y = month <= 2 ? year - 1 : year;
const era = Math.floor(y / 400), yoe = y - era * 400;
const doy = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1;
const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
return era * 146097 + doe - 719468;`, String.raw`y = year - 1 if month <= 2 else year
era = y // 400
yoe = y - era * 400
doy = (153 * (month + (-3 if month > 2 else 9)) + 2) // 5 + day - 1
doe = yoe * 365 + yoe // 4 - yoe // 100 + doy
return era * 146097 + doe - 719468`, 'Starting the year in March puts the leap day at the very end, which makes the formula simple. Use floor division so negative years work.'],
  ['weekdayOf2', 'year,month,day', 'which day of the week is it? Return 0 for Sunday, 1 for Monday … 6 for Saturday. 2000-01-01 was a Saturday (6). Use Sakamoto’s method: a small table of month offsets, with January and February counted as part of the previous year.', [[2000, 1, 1, 6], [2024, 2, 29, 4], [1970, 1, 1, 4], [2023, 12, 25, 1]], String.raw`const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
const y = month < 3 ? year - 1 : year;
return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[month - 1] + day) % 7;`, String.raw`t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]
y = year - 1 if month < 3 else year
return (y + y // 4 - y // 100 + y // 400 + t[month - 1] + day) % 7`, 'Leap days (every 4th year, minus centuries, plus every 400th) shift the weekday; the table handles the month lengths.'],
  ['meetingOverlap2', 'a,b', 'a and b are meetings written as [start, end] in minutes. Return how many minutes they overlap (0 if they only touch or do not meet).', [[[60, 120], [90, 150], 30], [[0, 10], [10, 20], 0], [[0, 100], [20, 30], 10], [[5, 6], [7, 8], 0]], String.raw`return Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0]));`, String.raw`return max(0, min(a[1], b[1]) - max(a[0], b[0]))`, 'The overlap starts at the later start and ends at the earlier end. If that is not positive there is none.'],
]);

addProblems('Text Tricks', [
  ['topWord2', 'text', 'return the most common word (ignoring upper/lower case; words are separated by whitespace). If several words tie, return the one that comes first alphabetically. Empty text gives "".', [['the cat and the hat', 'the'], ['a b b a', 'a'], ['One one TWO', 'one'], ['', '']], String.raw`const counts = {};
for (const w of text.toLowerCase().split(/\s+/).filter(Boolean)) counts[w] = (counts[w] || 0) + 1;
const best = Object.entries(counts).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1))[0];
return best ? best[0] : "";`, String.raw`from collections import Counter
words = text.lower().split()
if not words:
    return ""
return sorted(Counter(words).items(), key=lambda kv: (-kv[1], kv[0]))[0][0]`, 'Count with an object or Counter, then sort by count (high first) and word (A–Z).'],
  ['shiftLetters2', 'text,k', 'a Caesar cipher: move every letter k places along the alphabet (wrapping around, keeping upper/lower case). Other characters stay the same. k may be negative.', [['abc', 1, 'bcd'], ['Xyz', 3, 'Abc'], ['Hi!', 0, 'Hi!'], ['abc', -1, 'zab'], ['Hello, World', 13, 'Uryyb, Jbeyq']], String.raw`return text.replace(/[a-z]/gi, ch => {
  const base = ch < "a" ? 65 : 97;
  return String.fromCharCode(((ch.charCodeAt(0) - base + (k % 26) + 26) % 26) + base);
});`, String.raw`out = []
for ch in text:
    if "a" <= ch.lower() <= "z":
        base = 65 if ch.isupper() else 97
        out.append(chr((ord(ch) - base + k) % 26 + base))
    else:
        out.append(ch)
return "".join(out)`, 'Turn the letter into 0–25, add k, wrap with % 26 and turn it back. This old cipher is easy to break; it is for learning only.'],
  ['isIsogram2', 's', 'an isogram has no repeating letters (ignoring case). Return true if s is one. The empty string counts.', [['lumberjack', true], ['hello', false], ['', true], ['Aa', false]], String.raw`return new Set(s.toLowerCase()).size === s.length;`, String.raw`return len(set(s.lower())) == len(s)`, 'A set keeps one copy of each character. If it is smaller than the text, something repeated.'],
  ['maskCard2', 's', 'hide all but the last 4 characters of a card number by replacing them with "#". Text of 4 characters or fewer is returned unchanged.', [['4111111111111111', '############1111'], ['1234', '1234'], ['12', '12'], ['', ''], ['123456', '##3456']], String.raw`if (s.length <= 4) return s;
return "#".repeat(s.length - 4) + s.slice(-4);`, String.raw`if len(s) <= 4:
    return s
return "#" * (len(s) - 4) + s[-4:]`, 'Real apps never show or log a whole card number: keep only the end.'],
  ['countVowelWords2', 'text', 'how many words start with a vowel (a, e, i, o, u, any case)? Words are separated by whitespace.', [['an apple a day', 3], ['sky', 0], ['', 0], ['Orange Egg', 2]], String.raw`return text.split(/\s+/).filter(w => /^[aeiou]/i.test(w)).length;`, String.raw`return sum(1 for w in text.split() if w[0].lower() in "aeiou")`, 'Look only at the first letter of each word.'],
  ['longestWord2', 'text', 'return the longest word (words are separated by single spaces). If two are equally long, return the first. Empty text gives "".', [['the quick brown', 'quick'], ['a bb ccc', 'ccc'], ['', ''], ['one', 'one']], String.raw`let best = "";
for (const w of text.split(" ")) if (w.length > best.length) best = w;
return best;`, String.raw`best = ""
for w in text.split(" "):
    if len(w) > len(best):
        best = w
return best`, 'Only replace the best word when the new one is strictly longer; that keeps the first of a tie.'],
  ['stripVowels2', 's', 'remove every vowel (a, e, i, o, u in any case) from the text.', [['Hello World', 'Hll Wrld'], ['aeiou', ''], ['xyz', 'xyz'], ['', '']], String.raw`return s.replace(/[aeiou]/gi, "");`, String.raw`return "".join(c for c in s if c.lower() not in "aeiou")`, 'A regular expression with the g (all) and i (ignore case) flags does it in one line.'],
  ['isRotation2', 'a,b', 'is b the same letters as a, just rotated? "waterbottle" rotated is "erbottlewat". Return true or false.', [['waterbottle', 'erbottlewat', true], ['abc', 'acb', false], ['', '', true], ['ab', 'abc', false]], String.raw`return a.length === b.length && (a + a).includes(b);`, String.raw`return len(a) == len(b) and b in a + a`, 'Every rotation of a appears inside a + a. Check the lengths match first.'],
  ['alternatingCaps2', 's', 'make letters alternate lower/UPPER by position: the first character (index 0) is lower case, index 1 is upper case, and so on. Every character counts, including spaces.', [['hello', 'hElLo'], ['ab', 'aB'], ['', ''], ['A b', 'a b']], String.raw`return s.split("").map((c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())).join("");`, String.raw`return "".join(c.upper() if i % 2 else c.lower() for i, c in enumerate(s))`, 'Use the index: odd positions get upper case, even positions lower case.'],
]);

addProblems('Stacks & Queues Plus', [
  ['minAddToValid2', 's', 's holds only "(" and ")". What is the fewest brackets you must add anywhere to make it balanced?', [['())', 1], ['(((', 3], ['()', 0], ['', 0], [')(', 2]], String.raw`let open = 0, add = 0;
for (const ch of s) {
  if (ch === "(") open++;
  else if (open > 0) open--;
  else add++;
}
return add + open;`, String.raw`open_, add = 0, 0
for ch in s:
    if ch == "(":
        open_ += 1
    elif open_ > 0:
        open_ -= 1
    else:
        add += 1
return add + open_`, 'Count “(” still waiting for a partner, and “)” that had nobody to close. You need one new bracket for each.'],
  ['removeAdjacentDupes2', 's', 'repeatedly delete two equal letters that sit next to each other until none are left. "abbaca" becomes "aaca" and then "ca".', [['abbaca', 'ca'], ['aab', 'b'], ['', ''], ['abc', 'abc'], ['aaaa', '']], String.raw`const st = [];
for (const ch of s) {
  if (st.length && st[st.length - 1] === ch) st.pop();
  else st.push(ch);
}
return st.join("");`, String.raw`st = []
for ch in s:
    if st and st[-1] == ch:
        st.pop()
    else:
        st.append(ch)
return "".join(st)`, 'Keep the survivors on a stack. If the new letter equals the top, they cancel.'],
  ['stockSpan2', 'prices', 'for each day, the span is how many days in a row (counting today and going backwards) the price was less than or equal to today’s. Return the list of spans.', [[[100, 80, 60, 70, 60, 75, 85], [1, 1, 1, 2, 1, 4, 6]], [[10], [1]], [[1, 2, 3], [1, 2, 3]], [[3, 2, 1], [1, 1, 1]]], String.raw`const st = [], out = [];
prices.forEach((p, i) => {
  while (st.length && prices[st[st.length - 1]] <= p) st.pop();
  out.push(st.length ? i - st[st.length - 1] : i + 1);
  st.push(i);
});
return out;`, String.raw`st, out = [], []
for i, p in enumerate(prices):
    while st and prices[st[-1]] <= p:
        st.pop()
    out.append(i - st[-1] if st else i + 1)
    st.append(i)
return out`, 'Keep a stack of day numbers with higher prices. The distance back to the top of the stack is the span.'],
  ['decodeString2', 's', 'decode "k[text]" patterns, where the text inside the brackets is repeated k times. Patterns can be nested: "3[a]2[bc]" is "aaabcbc" and "2[a2[b]]" is "abbabb".', [['3[a]2[bc]', 'aaabcbc'], ['2[a2[b]]', 'abbabb'], ['abc', 'abc'], ['10[x]', 'xxxxxxxxxx'], ['', '']], String.raw`let cur = "", num = 0;
const st = [];
for (const ch of s) {
  if (ch >= "0" && ch <= "9") num = num * 10 + Number(ch);
  else if (ch === "[") { st.push([cur, num]); cur = ""; num = 0; }
  else if (ch === "]") { const [prev, n] = st.pop(); cur = prev + cur.repeat(n); }
  else cur += ch;
}
return cur;`, String.raw`cur, num = "", 0
st = []
for ch in s:
    if ch.isdigit():
        num = num * 10 + int(ch)
    elif ch == "[":
        st.append((cur, num))
        cur, num = "", 0
    elif ch == "]":
        prev, n = st.pop()
        cur = prev + cur * n
    else:
        cur += ch
return cur`, 'On “[” save what you have so far and the count; on “]” repeat the inner text and glue it back on.'],
  ['lastStoneWeight2', 'stones', 'each turn take the two heaviest stones: if equal both vanish, otherwise the lighter vanishes and the heavier loses that much weight. Return the weight of the last stone, or 0 if none is left.', [[[2, 7, 4, 1, 8, 1], 1], [[1], 1], [[3, 3], 0], [[], 0], [[10, 4, 4], 2]], String.raw`const a = stones.slice().sort((x, y) => x - y);
while (a.length > 1) {
  const x = a.pop(), y = a.pop();
  if (x !== y) { a.push(x - y); a.sort((p, q) => p - q); }
}
return a.length ? a[0] : 0;`, String.raw`a = sorted(stones)
while len(a) > 1:
    x, y = a.pop(), a.pop()
    if x != y:
        a.append(x - y)
        a.sort()
return a[0] if a else 0`, 'Keep the list sorted; the two heaviest are always at the end. (Real programs use a heap for speed.)'],
  ['bracketDepth2', 's', 'how deeply are round brackets nested? "(()(()))" reaches depth 3. Ignore every other character. Assume the brackets are balanced.', [['(()(()))', 3], ['', 0], ['()()', 1], ['a(b)c', 1], ['((a)(b(c)))', 3]], String.raw`let depth = 0, best = 0;
for (const ch of s) {
  if (ch === "(") best = Math.max(best, ++depth);
  else if (ch === ")") depth--;
}
return best;`, String.raw`depth = best = 0
for ch in s:
    if ch == "(":
        depth += 1
        best = max(best, depth)
    elif ch == ")":
        depth -= 1
return best`, 'A counter is a stack that only remembers its size. Track the biggest value it reaches.'],
  ['asteroidCollision2', 'asteroids', 'asteroids move along a line: positive numbers fly right, negative fly left, and the size is the absolute value. When a right-mover meets a left-mover the smaller one explodes (equal sizes destroy both). Return the asteroids left, in order.', [[[5, 10, -5], [5, 10]], [[8, -8], []], [[10, 2, -5], [10]], [[-2, -1, 1, 2], [-2, -1, 1, 2]], [[], []]], String.raw`const st = [];
for (const a of asteroids) {
  let alive = true;
  while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
    const top = st[st.length - 1];
    if (top < -a) st.pop();
    else { if (top === -a) st.pop(); alive = false; }
  }
  if (alive) st.push(a);
}
return st;`, String.raw`st = []
for a in asteroids:
    alive = True
    while alive and a < 0 and st and st[-1] > 0:
        top = st[-1]
        if top < -a:
            st.pop()
        else:
            if top == -a:
                st.pop()
            alive = False
    if alive:
        st.append(a)
return st`, 'Only a right-mover followed by a left-mover can collide. Keep survivors on a stack and fight the new one against the top.'],
  ['windowMax2', 'nums,k', 'return the largest number in every window of k neighbouring numbers, sliding from left to right. [1,3,-1,-3,5,3,6,7] with k = 3 gives [3,3,5,5,6,7].', [[[1, 3, -1, -3, 5, 3, 6, 7], 3, [3, 3, 5, 5, 6, 7]], [[1], 1, [1]], [[9, 8, 7], 2, [9, 8]], [[4, 2], 2, [4]]], String.raw`const out = [];
for (let i = 0; i + k <= nums.length; i++) out.push(Math.max(...nums.slice(i, i + k)));
return out;`, String.raw`return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]`, 'The simple way checks every window. (A double-ended queue makes it O(n) for huge lists.)'],
]);

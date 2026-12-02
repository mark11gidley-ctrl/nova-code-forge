// Concept quizzes, part 6 (Nova Code Forge 9.0). Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('array-methods', 'Quiz: JavaScript array methods', 'Pick the right method.', [
    ['Which returns a NEW array of the items that pass a test?', ['map', 'filter', 'forEach', 'splice'], 1, 'filter keeps items where the callback is truthy.'],
    ['Which changes the original array in place?', ['slice', 'concat', 'sort', 'map'], 2, 'sort (and push, pop, splice, reverse) mutate the array.'],
    ['<code>[1, 2, 3].reduce((a, b) =&gt; a + b, 0)</code> is…', ['[1, 2, 3]', '6', '0', 'undefined'], 1, 'reduce folds the list into one value.'],
    ['Which finds the FIRST matching item?', ['find', 'filter', 'every', 'flat'], 0, 'filter returns all matches; find returns the first (or undefined).'],
    ['<code>[[1], [2, [3]]].flat()</code> gives…', ['[1, 2, 3]', '[1, 2, [3]]', '[[1], [2, 3]]', 'error'], 1, 'flat() goes one level deep unless you pass a depth.'],
  ]);
  Q('sql-queries', 'Quiz: SQL queries', 'Reading and writing queries.', [
    ['Which clause filters rows BEFORE grouping?', ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'], 1, 'HAVING filters after GROUP BY.'],
    ['<code>COUNT(*)</code> counts…', ['columns', 'rows', 'distinct values only', 'NULLs only'], 1, 'COUNT(column) skips NULLs; COUNT(*) counts rows.'],
    ['A LEFT JOIN keeps…', ['only matches', 'every row from the left table', 'every row from the right table', 'no rows'], 1, 'Unmatched right-side columns are NULL.'],
    ['To compare with NULL use…', ['= NULL', 'IS NULL', '== NULL', 'EQUALS NULL'], 1, 'NULL is never equal to anything, even NULL.'],
    ['<code>ORDER BY price DESC LIMIT 3</code> returns…', ['the 3 cheapest', 'the 3 most expensive', 'any 3 rows', 'an error'], 1, 'Sort high to low, then take 3.'],
  ]);
  Q('linux-perms', 'Quiz: Files & permissions', 'Linux/macOS permissions and paths.', [
    ['<code>chmod 755 file</code> means the owner can…', ['only read', 'read, write and execute', 'only execute', 'nothing'], 1, '7 = rwx for the owner; 5 = r-x for group and others.'],
    ['<code>644</code> is a good default for…', ['programs', 'normal files', 'private keys', 'folders only'], 1, 'Owner read/write, everyone else read.'],
    ['<code>~</code> in a path means…', ['the root', 'your home folder', 'the current folder', 'the parent'], 1, '. is current, .. is parent.'],
    ['A path starting with <code>/</code> is…', ['relative', 'absolute from the root', 'a URL', 'hidden'], 1, 'Windows absolute paths start with a drive letter such as C:\\.'],
    ['Why not <code>chmod 777</code>?', ['it is slow', 'anyone can change the file', 'it deletes it', 'it is not allowed'], 1, 'Give only the access that is needed.'],
  ]);
  Q('git-workflow', 'Quiz: Everyday Git', 'The commands you will use daily.', [
    ['Which sends your commits to GitHub?', ['git add', 'git commit', 'git push', 'git status'], 2, 'commit saves locally; push uploads.'],
    ['<code>git pull</code> is…', ['fetch + merge', 'push + merge', 'commit + push', 'clone'], 0, 'It downloads and combines remote changes.'],
    ['To make a new branch and switch to it:', ['git switch -c name', 'git branch -d name', 'git merge name', 'git stash'], 0, 'git checkout -b also works.'],
    ['Which is safe for a commit that is already pushed?', ['git reset --hard', 'git revert', 'git push --force', 'git rebase'], 1, 'revert adds a new commit that undoes it.'],
  ]);
  finalizeLessons();
})();

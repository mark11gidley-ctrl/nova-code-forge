// Concept quizzes, part 8 (Nova Code Forge 11.0): the fundamentals, checked properly. Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('variables-types', 'Quiz: Variables & types', 'What a value is and what you can do with it.', [
    ['A variable is…', ['a fixed number', 'a name that refers to a value', 'a type of loop', 'a file'], 1, 'You can point the name at a different value later (unless it is a constant).'],
    ['<code>typeof "5"</code> in JavaScript is…', ['"number"', '"string"', '"text"', '"char"'], 1, 'Quotes make it text, even if it looks like a number.'],
    ['<code>"5" + 3</code> in JavaScript gives…', ['8', '"53"', 'error', '53 (number)'], 1, '+ joins as soon as one side is text.'],
    ['In Python <code>"5" + 3</code> gives…', ['"53"', '8', 'a TypeError', 'None'], 2, 'Python refuses to mix text and numbers — convert with int() or str().'],
    ['<code>const x = 1; x = 2;</code> in JavaScript…', ['works', 'throws a TypeError', 'is ignored silently', 'makes x a list'], 1, 'const forbids re-assigning the name.'],
  ]);
  Q('scope-functions', 'Quiz: Functions & scope', 'Where variables live and how functions behave.', [
    ['A parameter is…', ['the value you pass in', 'the name in the function definition that receives it', 'a return value', 'a global'], 1, 'The value passed in a call is the argument.'],
    ['A variable declared INSIDE a function is visible…', ['everywhere', 'only inside that function', 'only after the function ends', 'in other files'], 1, 'That is local scope.'],
    ['A function without a <code>return</code> gives back…', ['0', 'an empty string', 'undefined (JS) / None (Python)', 'an error'], 2, 'Forgetting to return is a very common bug.'],
    ['Calling <code>f(3)</code> does not change a number you passed in because…', ['numbers are copied by value', 'functions cannot change things', 'it is a bug', 'f is global'], 0, 'But lists and objects can be changed in place through the same reference.'],
    ['<code>def f(x=[]):</code> is risky because…', ['lists are slow', 'the default list is shared between calls', 'x is read-only', 'it is a syntax error'], 1, 'Use None and create a new list inside.'],
  ]);
  Q('debug-mindset', 'Quiz: Debugging mindset', 'How good programmers find bugs.', [
    ['First step when something breaks?', ['rewrite it', 'read the error message and find the line', 'restart the computer', 'ask someone immediately'], 1, 'The message and line number usually point right at the problem.'],
    ['A failing test says “expected 6, received 3”. Most useful next move?', ['ignore it', 'work out by hand how the code gets 3', 'delete the test', 'add more code'], 1, 'Tracing the wrong answer back to its cause is debugging.'],
    ['Printing variables while the program runs is called…', ['logging / print debugging', 'compiling', 'refactoring', 'linting'], 0, 'console.log and print are the simplest debugging tools.'],
    ['After fixing a bug it is smart to…', ['move on', 'add a test so it cannot come back', 'rename the function', 'make the code longer'], 1, 'A regression test guards the fix.'],
    ['“It works on my example” means…', ['it is correct', 'you should try edge cases too (empty, zero, huge, negative)', 'tests are unnecessary', 'it is optimised'], 1, 'Bugs hide at the edges.'],
  ]);
  Q('loops-lists', 'Quiz: Loops & lists', 'Repetition and collections.', [
    ['<code>range(3)</code> in Python gives…', ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3'], 1, 'It starts at 0 and stops BEFORE 3.'],
    ['The index of the first item in a list is…', ['1', '0', '-1', 'depends'], 1, 'Counting starts at zero.'],
    ['A list of length 5 has a last index of…', ['5', '4', '6', '0'], 1, 'length − 1.'],
    ['Which loop is best when you know how many times to repeat?', ['for', 'while true', 'if', 'switch'], 0, 'while is for “until something happens”.'],
    ['<code>break</code> inside a loop…', ['skips one round', 'ends the whole loop', 'restarts it', 'ends the program'], 1, '<code>continue</code> skips just one round.'],
  ]);
  finalizeLessons();
})();

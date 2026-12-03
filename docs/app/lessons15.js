// Course · App Building (Nova Code Forge 14.0): read-then-quiz lessons. Same shape as lessons13.js.
(() => {
  const C = (n, title, body, qs) => LESSONS.push({ id: 'course-app-building-' + n, track: 'Course · App Building', title: `${n}. ${title}`, guide: true,
    quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: body + '<p class="info">Read the lesson, then answer the questions and press <b>Check answers</b>. Then build it: <b>Ctrl+Alt+B</b> opens tested starter apps.</p>' });

  C(1, 'Pick a small idea', `<p>The first app is about <b>finishing</b>, not impressing. Pick something you would use: a to-do list, a unit converter, a quiz, a tracker. Write one sentence: “<i>It lets [who] do [what] so they can [why].</i>”</p><p>Then list the <b>3 things</b> it must do for version 1. Everything else goes in a “later” list.</p>`,
    [['What is the best first goal for an app?', ['The most features', 'A small version you can finish', 'A perfect design', 'A new programming language'], 1, 'Finished and small beats ambitious and abandoned.'],
     ['A “later” list is for…', ['deleting ideas', 'features that are not in version 1', 'bugs', 'passwords'], 1, 'It stops scope creep without losing the ideas.'],
     ['A good first step after choosing the idea is…', ['Design the logo', 'List what data the app stores', 'Buy a domain', 'Write the marketing page'], 1, 'Knowing your data shapes everything else.']]);
  C(2, 'Data first, screens second', `<p>Describe your <b>things</b> and their fields before drawing screens: a <code>Task</code> has <code>id</code>, <code>title</code>, <code>done</code>, <code>due</code>. Then list the actions: add, edit, complete, delete, search.</p><pre>task = { id: 1, title: "Buy milk", done: false }
actions: add(title), toggle(id), remove(id), search(text)</pre><p>Each action becomes a small function you can test without any screen.</p>`,
    [['A “Task” with id, title and done is an example of…', ['an algorithm', 'a data shape (model)', 'a style rule', 'a server'], 1, 'The model describes what your app stores.'],
     ['Why write actions as plain functions?', ['They run faster', 'You can test them without a screen', 'The browser requires it', 'They use less memory'], 1, 'Logic separated from the interface is easy to test.'],
     ['What should every record usually have?', ['A unique id', 'A colour', 'A password', 'An emoji'], 0, 'You need a stable way to refer to one record.']]);
  C(3, 'State and rendering', `<p>Keep the app’s <b>state</b> in one place and make the screen a function of it. When something happens, create the next state and redraw.</p><pre>state = reducer(state, { type: "add", text: "milk" })
render(state)</pre><p>Never edit the old state in place: build a new object with <code>{ ...state, ... }</code>.</p>`,
    [['“The screen is a function of the state” means…', ['the screen never changes', 'you redraw from the state after every change', 'the state is drawn once', 'you edit the HTML by hand'], 1, 'State in, screen out.'],
     ['A reducer is…', ['a function (oldState, action) → newState', 'a database', 'a CSS rule', 'a loop'], 0, 'It is pure and easy to test.'],
     ['Which is safer?', ['state.todos.push(x)', 'state = { ...state, todos: [...state.todos, x] }', 'deleting the state', 'using globals everywhere'], 1, 'Creating a new object keeps changes traceable.']]);
  C(4, 'Saving data', `<p>Memory disappears when the app closes. Choose storage by need: <code>localStorage</code> (one browser, text only, ~5 MB), a <b>file</b> (desktop and CLI apps), <b>SQLite</b> (searching and many records), or a <b>server database</b> (shared between users).</p><p>Always handle “nothing saved yet” and “the saved data is broken”: wrap <code>JSON.parse</code> in a fallback.</p>`,
    [['localStorage is best for…', ['shared data between users', 'small data in one browser', 'huge databases', 'passwords'], 1, 'It is local, small and text-only.'],
     ['Why use placeholders (?) in SQL?', ['They are shorter', 'They prevent SQL injection', 'They are required by Python', 'They make queries faster'], 1, 'The database treats the value as data, never as SQL.'],
     ['What should loading do when nothing is saved?', ['Crash', 'Start with sensible defaults', 'Delete the app', 'Ask for a password'], 1, 'A fresh install has no saved data.']]);
  C(5, 'APIs: the app’s front door', `<p>A web API lets other programs use your app’s data over HTTP. Use nouns for resources and HTTP methods for actions:</p><pre>GET    /notes        list
POST   /notes        create  → 201 Created
GET    /notes/7      read    → 200 or 404
DELETE /notes/7      remove  → 204 or 404</pre><p><b>Validate every input</b> and return clear status codes (400 bad input, 404 missing, 500 your bug). Test the failure cases too.</p>`,
    [['Which method creates a new record?', ['GET', 'POST', 'DELETE', 'HEAD'], 1, 'POST creates; the success code is usually 201.'],
     ['A request for a record that does not exist should return…', ['200', '404', '201', '500'], 1, '404 Not Found.'],
     ['Why validate input on the server?', ['Browsers cannot validate', 'Users or other programs can send anything', 'It is optional', 'It makes the server faster'], 1, 'Never trust data from outside.']]);
  C(6, 'Make it safe', `<p>Safe apps assume users make mistakes and some are hostile. Habits: <b>escape or avoid <code>innerHTML</code></b> with user text (XSS); use <b>placeholders</b> in SQL; keep <b>secrets in environment variables</b>; <b>hash passwords</b> with bcrypt/argon2; check <b>permissions on the server</b>; use <b>HTTPS</b>.</p>`,
    [['Where should an API key live?', ['In the HTML page', 'In an environment variable on the server', 'In a public GitHub file', 'In the page title'], 1, 'Anything in browser code or a public repo is visible to everyone.'],
     ['Putting user text into innerHTML can cause…', ['faster pages', 'XSS (script injection)', 'a slower database', 'nothing'], 1, 'Use textContent, or escape first.'],
     ['Passwords should be stored as…', ['plain text', 'a slow salted hash', 'base64', 'the first letter only'], 1, 'Base64 is not encryption; use bcrypt, scrypt or argon2.']]);
  C(7, 'Test and ship', `<p>Test the <b>logic</b> first, then the <b>API or data layer</b>, then try the whole flow by hand. Before you share it, run the <b>Project health check</b> and the <b>Ship checklist</b> (F1 → “App: …”). Put the code on GitHub, deploy to a host that fits (static site, server, installer), and write a README that says how to run it.</p>`,
    [['Which tests give the most value for the least effort?', ['Tests of the pure logic functions', 'Only manual clicking', 'Tests of colours', 'No tests'], 0, 'Pure logic is fast to test and breaks often.'],
     ['A README should say…', ['only the project name', 'how to install, run and test it', 'your password', 'nothing'], 1, 'The next person (or you in 6 months) needs the steps.'],
     ['A “.gitignore” keeps out…', ['your source code', 'node_modules, builds and secrets', 'the README', 'the tests'], 1, 'Generated files and secrets should not be committed.']]);
})();

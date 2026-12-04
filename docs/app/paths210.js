/* ===================== Monarch learning paths (Nova Code Forge 21.0) ===================== */
(() => {
  const mk = (id, icon, title, desc, lang) => ({ id, icon, title, desc, steps: ['Foundations Course · ' + lang, 'Data Structures from Scratch · ' + lang, 'Interview Patterns · ' + lang, 'Engineering Concepts', 'Hire-Ready Concepts', 'Game Programming · ' + lang] });
  window.LEARNING_PATHS.push(
    mk('monarch-js', '👑', 'Monarch: JavaScript', 'The full road in JavaScript: foundations, data structures built from scratch, interview patterns, engineering concepts and game programming.', 'JavaScript'),
    mk('monarch-py', '👑', 'Monarch: Python', 'The full road in Python: foundations, data structures built from scratch, interview patterns, engineering concepts and game programming.', 'Python'),
    { id: 'ds-js', icon: '🧱', title: 'Data Structures Builder: JavaScript', desc: 'Build stack, queue, linked list, hash map, heap, tree, graph, union-find and more yourself, then use them in interview problems.', steps: ['Foundations Course · JavaScript', 'Data Structures from Scratch · JavaScript', 'Interview Patterns · JavaScript'] },
    { id: 'ds-py', icon: '🧱', title: 'Data Structures Builder: Python', desc: 'The same structure-building road in Python.', steps: ['Foundations Course · Python', 'Data Structures from Scratch · Python', 'Interview Patterns · Python'] }
  );
})();

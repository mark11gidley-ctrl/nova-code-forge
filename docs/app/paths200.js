/* ===================== Hire-ready learning paths (Nova Code Forge 20.0) ===================== */
(() => {
  const mk = (id, icon, title, desc, lang) => ({ id, icon, title, desc, steps: ['Foundations Course · ' + lang, 'Mastery Concepts', 'Hire-Ready Concepts', 'Interview Patterns · ' + lang, 'Game Development Concepts', 'Game Programming · ' + lang] });
  window.LEARNING_PATHS.push(
    mk('hire-js', '💼', 'Get Hired: JavaScript', 'From foundations to interview patterns and game programming: the road for big-tech and game-studio roles, in JavaScript.', 'JavaScript'),
    mk('hire-py', '💼', 'Get Hired: Python', 'The same hiring road in Python: foundations, concepts, interview patterns and game programming.', 'Python'),
    { id: 'gamedev-js', icon: '🎮', title: 'Game Programmer: JavaScript', desc: 'Game maths, collision, state machines, pooling, pathfinding and netcode ideas, with the concepts studios ask about.', steps: ['Foundations Course · JavaScript', 'Game Development Concepts', 'Game Programming · JavaScript', 'Interview Patterns · JavaScript', 'Hire-Ready Concepts'] },
    { id: 'gamedev-py', icon: '🎮', title: 'Game Programmer: Python', desc: 'The game programmer road in Python (great for prototyping, tools and pipelines).', steps: ['Foundations Course · Python', 'Game Development Concepts', 'Game Programming · Python', 'Interview Patterns · Python', 'Hire-Ready Concepts'] }
  );
})();

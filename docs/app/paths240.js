/* ===================== Learning paths (Nova Code Forge 24.0) ===================== */
(() => {
  const mk = lang => ({
    id: 'devkit-' + (lang === 'Python' ? 'py' : 'js'), icon: '🧰', title: 'Developer Toolkit: ' + lang,
    desc: 'Foundations, then the Developer Toolkit Labs (commits, paths, Base64, CLI parsing, debounce, JSON paths), the Cloud and DevOps Labs and the engineering concept quizzes.',
    steps: ['Foundations Course · ' + lang, 'Developer Toolkit Labs · ' + lang, 'Cloud and DevOps Labs · ' + lang, 'Engineering Concepts']
  });
  window.LEARNING_PATHS.push(mk('JavaScript'), mk('Python'));
})();

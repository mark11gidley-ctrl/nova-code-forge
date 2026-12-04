/* ===================== Learning paths (Nova Code Forge 25.0) ===================== */
(() => {
  const mk = lang => ({
    id: 'systems-' + (lang === 'Python' ? 'py' : 'js'), icon: '🛰', title: 'Systems and Algorithms: ' + lang,
    desc: 'Foundations, then the Systems and Security Labs (TCP, DNS, caching, cookies, JWT, IPv6, CIDR), the Algorithms and Data Labs (graphs, dynamic programming, parsing) and the engineering concept quizzes.',
    steps: ['Foundations Course · ' + lang, 'Systems and Security Labs · ' + lang, 'Algorithms and Data Labs · ' + lang, 'Engineering Concepts']
  });
  window.LEARNING_PATHS.push(mk('JavaScript'), mk('Python'));
})();

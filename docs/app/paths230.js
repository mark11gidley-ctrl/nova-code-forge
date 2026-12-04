/* ===================== Learning paths (Nova Code Forge 23.0) ===================== */
(() => {
  const mk = lang => ({
    id: 'cloud-' + (lang === 'Python' ? 'py' : 'js'), icon: '☁️', title: 'Cloud and DevOps: ' + lang,
    desc: 'Foundations, the Cloud and DevOps Labs (cron, CIDR, load balancing, SLOs, rate limiting, circuit breakers, queues), web security labs and the cloud concept quizzes.',
    steps: ['Foundations Course · ' + lang, 'Cloud and DevOps Labs · ' + lang, 'Web and Security Labs · ' + lang, 'Engineering Concepts']
  });
  window.LEARNING_PATHS.push(mk('JavaScript'), mk('Python'));
})();

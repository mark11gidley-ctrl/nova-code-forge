/* ===================== Learning paths (Nova Code Forge 22.0) ===================== */
(() => {
  const L = (lang, ...t) => t.map(x => x + ' · ' + lang);
  const mk = (id, icon, title, desc, steps) => ({ id, icon, title, desc, steps });
  const both = (key, icon, title, desc, tracks, extra) => ['JavaScript', 'Python'].map(lang =>
    mk(key + (lang === 'Python' ? '-py' : '-js'), icon, title + ': ' + lang, desc, [...L(lang, ...tracks), ...(extra || [])]));
  window.LEARNING_PATHS.push(
    ...both('algo2', '🧮', 'Algorithms II', 'Binary-search variants, string matching, number theory, range-query structures and advanced dynamic programming.', ['Interview Patterns', 'Algorithms II']),
    ...both('build', '🔧', 'Build It Yourself', 'Write tokenizers, parsers, a regex matcher, an undo stack, a transactional store and a tiny virtual machine.', ['Foundations Course', 'Build It Yourself']),
    ...both('seclab', '🛡️', 'Web and Security Labs', 'Escape output, parse URLs and cookies, avoid injection and compare secrets safely.', ['Foundations Course', 'Web and Security Labs'], ['Engineering Concepts']),
    ...both('grand', '🏆', 'Grandmaster', 'Everything: foundations, data structures, interview patterns, algorithms II, build-it-yourself, game programming and security labs, with all engineering concepts.',
      ['Foundations Course', 'Data Structures from Scratch', 'Interview Patterns', 'Algorithms II', 'Build It Yourself', 'Game Programming', 'Web and Security Labs'], ['Engineering Concepts', 'Hire-Ready Concepts'])
  );
})();

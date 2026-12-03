// Nova Code Forge 15.0 quality fix: most quiz answers sat in option 2, which made them guessable.
// Shuffle each question's options once at load, deterministically (same order every time), and remap the answer.
(() => {
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const KEEP = /\b(all|none|both|neither) of the (above|these)\b/i; // order-dependent wording: leave those questions alone
  let moved = 0;
  for (const l of window.LESSONS || []) {
    if (!l.quiz || l._shuffled) continue; l._shuffled = true;
    l.quiz.forEach((q, qi) => {
      if (!Array.isArray(q.options) || q.options.length < 2 || !(q.answer >= 0 && q.answer < q.options.length) || q.options.some(o => KEEP.test(o))) return;
      const r = rng(hash(l.id + '#' + qi)), idx = q.options.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const right = q.options[q.answer]; q.options = idx.map(i => q.options[i]); q.answer = q.options.indexOf(right); moved++;
    });
  }
  window.quizShuffled = moved;
})();

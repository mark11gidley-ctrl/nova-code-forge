/* ===================== Five difficulty levels (Nova Code Forge 19.2) =====================
   Beginner · Easy · Medium · Hard · Expert. New lessons carry an explicit level; older ones get one from the length/shape of
   the reference solution (see levelOf). The lesson list gets level + language filters and per-level progress. */
(() => {
  const LEVELS = window.LEVELS = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];
  const MINUTES = window.LEVEL_MINUTES = [3, 6, 12, 22, 40];
  // solution-length cut-offs (characters, whitespace squashed) tuned from the existing lessons: [Beginner<, Easy<, Medium<, Hard<]
  const CUTS = { js: [85, 135, 215, 330], py: [65, 105, 170, 260], lua: [85, 135, 210, 330], sql: [38, 75, 125, 190] };
  const cache = new Map();
  window.levelOf = L => {
    if (!L || L.guide || !L.tests) return null;
    if (L.level) return L.level;
    if (cache.has(L.id)) return cache.get(L.id);
    let src = L.solution || '', kind = L.lang === 'lua' ? 'lua' : L.lang === 'python' ? 'py' : 'js';
    if (/^sql/.test(L.id)) { kind = 'sql'; src = src.split('QUERY = """')[1] || src; }
    const len = src.replace(/\s+/g, ' ').length, c = CUTS[kind];
    let i = c.findIndex(x => len < x); if (i < 0) i = 4;
    const track = L.track.replace(/^(JS|Python|Lua) Practice · /, '');
    if (/Dynamic|Graph|Backtrack|Heap|Interview|Trees|Parsing|Combinator|Sliding|Linked/i.test(track)) i = Math.max(i, 2);
    if (/^(Foundations|Loops|Math|Strings|Arrays|Objects|Everyday|Text Formatting|Logic|Basics)/i.test(track) && len < 300) i = Math.min(i, 2);
    cache.set(L.id, LEVELS[i]); return LEVELS[i];
  };
  // withLevel('Hard', () => { addProblems(...); addLuaProblems(...) }) stamps every lesson added inside the callback.
  window.withLevel = (level, fn) => { const n = LESSONS.length; fn(); for (let i = n; i < LESSONS.length; i++) LESSONS[i].level = level; };
})();

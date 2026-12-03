/* Nova Code Forge 19.2: level badges, level + language filters and per-level progress in the lesson list. */
(() => {
  const LEVELS = window.LEVELS, key = 'fc.lvFilter';
  let F = store.get(key, { level: '', lang: '' });
  const lang = L => L.lang === 'lua' ? 'Lua' : /^sql/.test(L.id) ? 'SQL' : L.lang === 'python' ? 'Python' : 'JavaScript';
  const LANGS = ['JavaScript', 'Python', 'Lua', 'SQL'];
  const prev = window.renderLessons;
  window.renderLessons = () => {
    prev();
    const list = $('#lessonList'); if (!list) return;
    const coded = LESSONS.filter(L => window.levelOf(L));
    const chip = (attr, v, label, on) => `<button class="lvchip${on ? ' on' : ''}" data-lvf="${attr}" data-v="${v}">${label}</button>`;
    const prog = LEVELS.map(n => { const all = coded.filter(L => window.levelOf(L) === n); return `<span class="diff ${n}" title="${n}: solved / total">${n} ${all.filter(L => S.done.has(L.id)).length}/${all.length}</span>`; }).join(' ');
    list.insertAdjacentHTML('afterbegin', `<div class="lvbar"><div>${chip('level', '', 'All levels', !F.level)}${LEVELS.map(n => chip('level', n, n, F.level === n)).join('')}</div>
      <div>${chip('lang', '', 'All languages', !F.lang)}${LANGS.map(n => chip('lang', n, n, F.lang === n)).join('')}</div><div class="lvprog">${prog}</div></div>`);
    const active = F.level || F.lang;
    list.querySelectorAll('[data-lesson]').forEach(row => {
      const L = LESSONS.find(x => x.id === row.dataset.lesson), lv = L && window.levelOf(L);
      if (lv) row.insertAdjacentHTML('beforeend', `<span class="diff ${lv}" style="font-size:10px">${lv}</span>`);
      if (active && !(lv && (!F.level || lv === F.level) && (!F.lang || lang(L) === F.lang))) row.hidden = true;
    });
    if (active) list.querySelectorAll('details[data-track]').forEach(d => { if (![...d.querySelectorAll('[data-lesson]')].some(r => !r.hidden)) d.hidden = true; else d.open = true; });
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lvf]'); if (!b) return;
    F = { ...F, [b.dataset.lvf]: b.dataset.v }; store.set(key, F); renderLessons();
  });
})();

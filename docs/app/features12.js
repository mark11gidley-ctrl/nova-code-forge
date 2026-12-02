// Nova Code Forge 12.0: Mock interview — 3 practice problems, one clock, a score at the end.
(() => {
  const $ = s => document.querySelector(s);
  const modal = (html, wide) => { $("#modal").style.display = "flex"; const box = $("#modalBox"); box.className = "box" + (wide ? " wide" : ""); box.innerHTML = html + `<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>`; return box; };
  let mock = null;
  const left = () => Math.max(0, mock.limit - (Date.now() - mock.start) / 1000);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function pick() {
    const pool = LESSONS.filter(l => !l.guide && l.track.includes('Practice') && !S.done.has(l.id));
    const out = [];
    while (out.length < 3 && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }
  function start() {
    if (mock) return toast('A mock interview is already running — use “Mock interview: Finish”.');
    const qs = pick();
    if (qs.length < 3) return toast('Not enough unsolved practice problems left for a mock interview.');
    mock = { qs, start: Date.now(), limit: 45 * 60, i: 0, solved: new Set() };
    openLesson(qs[0].id);
    toast('🎤 Mock interview: 3 problems, 45 minutes. Explain your thinking out loud! Use “Mock interview: Next question” to move on.', 7000);
  }
  function next() {
    if (!mock) return toast('Start one first: “Mock interview: Start”.');
    mock.i = (mock.i + 1) % mock.qs.length; openLesson(mock.qs[mock.i].id);
  }
  function finish() {
    if (!mock) return toast('No mock interview is running.');
    const m = mock; mock = null;
    const rows = m.qs.map(q => `<li>${S.done.has(q.id) ? '✅' : '❌'} ${esc(q.title)}</li>`).join('');
    const n = m.qs.filter(q => S.done.has(q.id)).length;
    const verdict = n === 3 ? 'Excellent — you would likely pass.' : n === 2 ? 'Good. Review the one you missed, then try again.' : n === 1 ? 'A start. Study the patterns guide, then retry.' : 'Tough one. Do the lessons for the patterns first, then try again.';
    modal(`<h2 style="margin-top:0">🎤 Mock interview result</h2><p><b>${n}/3 solved</b> in ${fmt((Date.now() - m.start) / 1000)}. ${verdict}</p><ul>${rows}</ul><p class="info">Tip: before coding, state the approach and its Big-O out loud.</p>`, true);
  }
  setInterval(() => {
    if (!mock) { const e = document.getElementById('stMock'); if (e) e.textContent = ''; return; }
    const el = addStatus('stMock', 'Mock interview — time left');
    el.textContent = `🎤 ${fmt(left())}`;
    if (!left() && !mock.warned) { mock.warned = true; toast('⏰ Mock interview time is up — finish and see your score.', 6000); }
  }, 1000);
  const add = (name, fn) => COMMANDS.push([name, '', fn]);
  add('Mock interview: Start', start); add('Mock interview: Next question', next); add('Mock interview: Finish', finish);
  window.mockInterview = { start, next, finish, state: () => mock };
})();

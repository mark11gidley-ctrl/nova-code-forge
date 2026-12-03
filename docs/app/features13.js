// Nova Code Forge 13.0: quality-of-life for learners — Go to Lesson, per-lesson notes, "hard" flags, resume-where-you-left-off.
(() => {
  const q = s => document.querySelector(s);
  const modal = (html, wide) => { q('#modal').style.display = 'flex'; const box = q('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const notes = () => store.get('fc.lnotes', {}), hard = () => store.get('fc.lhard', []);
  const title = id => LESSONS.find(l => l.id === id)?.title || id;
  const closeM = () => { q('#modal').style.display = 'none'; };
  const open = id => { closeM(); if (typeof setView === 'function') setView('learn'); openLesson(id); };

  /* ---- Go to Lesson ---- */
  function goToLesson() {
    modal(`<h2 style="margin-top:0">🔎 Go to lesson</h2><input id="glQ" style="width:100%" placeholder="Type part of a title, track or id (e.g. “binary search”, “python”, “course”)"><div id="glOut" style="max-height:55vh;overflow:auto;margin-top:8px"></div>`, true);
    const draw = () => {
      const t = q('#glQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean), done = S.done;
      const hits = LESSONS.filter(l => t.every(w => (l.title + ' ' + l.track + ' ' + l.id).toLowerCase().includes(w))).slice(0, 60);
      q('#glOut').innerHTML = hits.length ? hits.map(l => `<div class="gl-row" data-gl="${esc(l.id)}" style="padding:5px 6px;cursor:pointer;border-bottom:1px solid var(--line)">${done.has(l.id) ? '✅' : '▫️'} <b>${esc(l.title)}</b> <span style="color:var(--dim)">· ${esc(l.track)}</span></div>`).join('') : '<p class="info">No lesson matches.</p>';
    };
    q('#glQ').oninput = draw; q('#glQ').onkeydown = e => { if (e.key === 'Enter') { const f = q('.gl-row'); if (f) open(f.dataset.gl); } }; q('#glQ').focus(); draw();
  }

  /* ---- per-lesson notes ---- */
  function lessonNotes(id) {
    id ||= S.lesson?.id; if (!id) return toast('Open a lesson first.');
    modal(`<h2 style="margin-top:0">📝 Notes: ${esc(title(id))}</h2><p class="info">Private notes for this lesson. Saved on this device as you type.</p><textarea id="lnTxt" rows="10" style="width:100%" placeholder="What did you learn? What tripped you up?">${esc(notes()[id] || '')}</textarea>`, true);
    q('#lnTxt').oninput = () => { const n = notes(); if (q('#lnTxt').value.trim()) n[id] = q('#lnTxt').value; else delete n[id]; store.set('fc.lnotes', n); };
    q('#lnTxt').focus();
  }
  function allNotes() {
    const n = notes(), ids = Object.keys(n);
    if (!ids.length) return toast('No lesson notes yet — open a lesson and press 📝 Notes.');
    const md = ids.map(id => `## ${title(id)}\n\n${n[id]}\n`).join('\n');
    navigator.clipboard?.writeText(md).then(() => toast(`Copied ${ids.length} lesson note(s) as Markdown.`), () => toast('Could not copy.'));
  }

  /* ---- hard flag ---- */
  function toggleHard(id) {
    id ||= S.lesson?.id; if (!id) return toast('Open a lesson first.');
    const h = hard(), i = h.indexOf(id); if (i >= 0) h.splice(i, 1); else h.push(id);
    store.set('fc.lhard', h); toast(i >= 0 ? 'Removed from “come back to this”.' : '🚩 Flagged — find it under Learn: Come Back To These.'); refreshButtons();
  }
  function hardList() {
    const h = hard().filter(id => LESSONS.some(l => l.id === id));
    modal(`<h2 style="margin-top:0">🚩 Come back to these (${h.length})</h2>` + (h.length ? h.map(id => `<div class="gl-row" data-gl="${esc(id)}" style="padding:5px 6px;cursor:pointer;border-bottom:1px solid var(--line)">${S.done.has(id) ? '✅' : '▫️'} <b>${esc(title(id))}</b></div>`).join('') : '<p class="info">Nothing flagged. Press 🚩 on a lesson that feels hard and it appears here.</p>'), true);
  }

  /* ---- buttons in the lesson toolbar ---- */
  function refreshButtons() {
    const t = q('#lTools'); if (!t) return; t.querySelectorAll('.q13').forEach(b => b.remove());
    const L = S.lesson; if (!L) return;
    const flagged = hard().includes(L.id), hasNote = !!notes()[L.id];
    t.insertAdjacentHTML('beforeend', `<button class="q13" data-q13="note" title="Your private notes for this lesson">📝 Notes${hasNote ? ' •' : ''}</button><button class="q13" data-q13="hard" title="Flag to come back to later">${flagged ? '🚩 Flagged' : '🏳️ Flag'}</button>`);
  }
  const prevOpen = openLesson;
  window.openLesson = id => { prevOpen(id); store.set('fc.lastLesson', id); refreshButtons(); };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-q13],[data-gl]'); if (!t) return;
    if (t.dataset.gl) return open(t.dataset.gl);
    if (t.dataset.q13 === 'note') return lessonNotes();
    if (t.dataset.q13 === 'hard') return toggleHard();
  });

  /* ---- resume on start ---- */
  const last = store.get('fc.lastLesson', ''), prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); if (last && LESSONS.some(l => l.id === last) && !S.done.has(last)) { setTimeout(() => toast(`▶ You were on “${title(last)}” — Ctrl+Alt+G, or F1 → “Learn: Resume Last Lesson”.`, 6000), 2500); } };

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Go to Lesson…', 'Ctrl+Alt+G', goToLesson);
  add('Learn: Resume Last Lesson', '', () => { const id = store.get('fc.lastLesson', ''); id && LESSONS.some(l => l.id === id) ? open(id) : toast('No lesson opened yet.'); });
  add('Learn: Notes for This Lesson', '', () => lessonNotes());
  add('Learn: Copy All My Lesson Notes (Markdown)', '', allNotes);
  add('Learn: Flag / Unflag This Lesson', '', () => toggleHard());
  add('Learn: Come Back To These', '', hardList);
  window.q13 = { goToLesson, lessonNotes, toggleHard, hardList, hard, notes };
})();

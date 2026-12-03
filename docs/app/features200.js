/* ===================== Nova Code Forge 20.0: Hire-Ready dashboard, mock interview, pattern chooser, game-dev tools ===================== */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  function box(title, html) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x200">Close</button></div>';
    $('#x200').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const TRACKS = ['Interview Patterns · JavaScript', 'Interview Patterns · Python', 'Game Programming · JavaScript', 'Game Programming · Python', 'Hire-Ready Concepts', 'Game Development Concepts'];
  const inTrack = t => LESSONS.filter(l => l.track === t);
  const nextIn = t => inTrack(t).find(l => !S.done.has(l.id));
  const wire = b => b.querySelectorAll('[data-open]').forEach(a => { a.onclick = () => { $('#modal').style.display = 'none'; openLesson(a.dataset.open); }; });
  const lang = () => (S.lesson && S.lesson.lang === 'python') ? 'Python' : 'JavaScript';

  add('Learn: Hire-Ready Dashboard', () => {
    const rows = TRACKS.map(t => {
      const all = inTrack(t), done = all.filter(l => S.done.has(l.id)).length, pct = all.length ? Math.round(100 * done / all.length) : 0, nx = nextIn(t);
      return '<tr><td>' + esc(t) + '</td><td style="width:36%"><div style="height:10px;border-radius:5px;background:#8884;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--accent,#4c9)"></div></div></td><td>' + done + '/' + all.length + '</td><td>' + (nx ? '<a href="#" data-open="' + esc(nx.id) + '">Next →</a>' : '✅') + '</td></tr>';
    }).join('');
    const all = TRACKS.flatMap(inTrack), d = all.filter(l => S.done.has(l.id)).length;
    wire(box('💼 Hire-Ready Dashboard', '<p class="info">Overall: <b>' + d + '</b> of <b>' + all.length + '</b> lessons (' + Math.round(100 * d / Math.max(1, all.length)) + '%). Interview patterns and game programming come in both languages; do the one you will interview in.</p><table style="width:100%">' + rows + '</table>'));
  });

  add('Learn: Mock Interview (45 minutes)', () => {
    const L = lang(), pool = inTrack('Interview Patterns · ' + L), fresh = pool.filter(l => !S.done.has(l.id)), pick = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh.length : pool.length))];
    if (!pick) { toast('No interview lessons found', 3000); return; }
    const phases = [['Clarify and examples', 5], ['Plan: brute force, then improve', 10], ['Code', 20], ['Test and state the complexity', 10]];
    const b = box('🎤 Mock interview', '<p class="info">Your problem: <b>' + esc(pick.title) + '</b> (' + L + '). Do not read the lesson text first. Open the problem, say your thinking out loud, and follow the clock. Reading the explanation afterwards is the learning.</p>'
      + '<div id="mi200" style="font-size:2em;font-weight:700;margin:8px 0">45:00</div><div id="mp200"></div>'
      + '<div class="row"><button id="ms200">Start the clock</button><button id="mo200">Open problem</button></div>');
    let left = 45 * 60, timer = null;
    const paint = () => {
      const el = $('#mi200'); if (!el) { clearInterval(timer); return; }
      el.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
      let acc = 0, html = '';
      for (const [n, m] of phases) { const start = acc * 60; acc += m; const on = (45 * 60 - left) >= start && (45 * 60 - left) < acc * 60; html += '<div style="padding:2px 0;' + (on ? 'font-weight:700' : 'opacity:.7') + '">' + (on ? '▶ ' : '• ') + esc(n) + ' (' + m + ' min)</div>'; }
      $('#mp200').innerHTML = html;
    };
    paint();
    $('#ms200').onclick = () => { clearInterval(timer); left = 45 * 60; timer = setInterval(() => { left--; paint(); if (left <= 0) { clearInterval(timer); toast('⏰ Time! Say what you would do with more time.', 5000); } }, 1000); };
    $('#mo200').onclick = () => { $('#modal').style.display = 'none'; openLesson(pick.id); };
    $('#x200').addEventListener('click', () => clearInterval(timer));
  });

  const PATTERNS = [
    ['Find a pair or a complement (“what number do I need?”)', 'Hash map'], ['Sorted data, pair or triple', 'Two pointers'], ['Longest or shortest contiguous piece with a rule', 'Sliding window'],
    ['Sum of a contiguous range, or “count subarrays equal to k”', 'Prefix sums + map'], ['Matching or nested brackets, undo, “most recent unfinished”', 'Stack'], ['Next greater or smaller element', 'Monotonic stack'],
    ['Fewest steps, unweighted graph or grid', 'BFS (queue)'], ['Cheapest route with positive costs', 'Dijkstra / A*'], ['Every combination, subset, permutation, arrangement', 'Backtracking'],
    ['Count the ways, or best value, with repeated sub-questions', 'Dynamic programming'], ['Top k, k-th largest, always need the smallest or largest', 'Heap'], ['Sorted input, or a yes/no test that flips once', 'Binary search (maybe on the answer)'],
    ['“A before B” dependencies, ordering tasks', 'Topological sort'], ['Are these connected? How many groups?', 'Union-find or DFS/BFS'], ['Prefix search, autocomplete', 'Trie'],
    ['Overlapping ranges, meetings, merging', 'Sort by start + sweep'], ['Middle of a list, cycle in a list', 'Fast and slow pointers'], ['Pairs cancel, find the odd one out', 'XOR'], ['Trees: depth, paths, validity', 'Recursion on the structure (DFS)'], ['Level by level in a tree', 'BFS with a queue']];
  add('Help: Interview Pattern Chooser', () => box('🧭 Which pattern fits?', '<p class="info">Read the problem, find the signal in the left column, and try the pattern on the right first. Say your reasoning aloud in the interview.</p><table style="width:100%">'
    + PATTERNS.map(p => '<tr><td>' + esc(p[0]) + '</td><td><b>' + esc(p[1]) + '</b></td></tr>').join('') + '</table>'));

  const CHECK = ['One playable or runnable project with a link anyone can open', 'A README: what it is, how to run it, a screenshot or short video, what you learned', 'A game jam entry or a game finished in under a month', 'One project where you wrote a system yourself (pathfinding, inventory, state machine, networking…)', 'Clean public repository with meaningful commit messages', 'A one-page resume with honest, specific results', 'Practised 30 interview problems out loud, in your interview language', 'Prepared 5 true STAR stories', 'Know the engine and language of the studio you are applying to', 'Played and can discuss the studio’s games (design, not just fun)'];
  add('Help: Hiring Checklist (games and big tech)', () => {
    const got = new Set(JSON.parse(store.get('fc.hire200', '[]')));
    const b = box('✅ Hiring checklist', '<p class="info">Tick what is honestly done. Your ticks are saved on this computer.</p>' + CHECK.map((c, i) => '<label class="row" style="gap:8px"><input type="checkbox" data-i="' + i + '"' + (got.has(i) ? ' checked' : '') + '> ' + esc(c) + '</label>').join('') + '<p id="hc200" class="info"></p>');
    const upd = () => { $('#hc200').textContent = got.size + ' of ' + CHECK.length + ' done'; };
    b.querySelectorAll('input[type=checkbox]').forEach(cb => cb.onchange = () => { const i = Number(cb.dataset.i); cb.checked ? got.add(i) : got.delete(i); store.set('fc.hire200', JSON.stringify([...got])); upd(); });
    upd();
  });

  add('Tools: Frame Budget Calculator', () => {
    const b = box('🎞️ Frame budget', '<p class="info">Everything in a frame (logic, physics, AI, animation, audio, rendering work) must fit in this time.</p><div class="row"><label>Frames per second <input id="fb1" type="number" min="1" value="60" style="width:6em"></label><span id="fb1o"></span></div><div class="row"><label>Milliseconds per frame <input id="fb2" type="number" min="0.1" step="0.1" value="16.7" style="width:6em"></label><span id="fb2o"></span></div>'
      + '<table style="width:100%"><tr><th>FPS</th><th>ms per frame</th></tr>' + [30, 60, 90, 120, 144, 240].map(f => '<tr><td>' + f + '</td><td>' + (1000 / f).toFixed(2) + '</td></tr>').join('') + '</table>');
    const a = () => { const f = Number($('#fb1').value); $('#fb1o').textContent = f > 0 ? '= ' + (1000 / f).toFixed(2) + ' ms' : ''; };
    const c = () => { const m = Number($('#fb2').value); $('#fb2o').textContent = m > 0 ? '= ' + (1000 / m).toFixed(1) + ' FPS' : ''; };
    $('#fb1').oninput = a; $('#fb2').oninput = c; a(); c();
  });

  add('Help: Game Math Cheat Sheet', () => box('📐 Game maths cheat sheet', `<table style="width:100%">
<tr><td>Move</td><td><code>pos += vel × dt</code></td></tr>
<tr><td>Lerp</td><td><code>a + (b − a) × t</code></td></tr>
<tr><td>Length / distance²</td><td><code>√(x² + y²)</code> · compare <code>dx² + dy²</code> with <code>r²</code> to skip the root</td></tr>
<tr><td>Normalise</td><td><code>v / |v|</code> (not for the zero vector)</td></tr>
<tr><td>Dot product</td><td><code>ax·bx + ay·by = |a||b|cos θ</code>: &gt; 0 same way · 0 perpendicular · &lt; 0 opposite</td></tr>
<tr><td>Angle of a direction</td><td><code>atan2(y, x)</code> (radians); degrees = radians × 180 / π</td></tr>
<tr><td>AABB overlap</td><td>overlap on x <b>and</b> on y</td></tr>
<tr><td>Circle vs box</td><td>clamp the centre into the box; compare squared distance with r²</td></tr>
<tr><td>Remap</td><td><code>t = clamp((v − inMin)/(inMax − inMin)); lerp(outMin, outMax, t)</code></td></tr>
<tr><td>Smoothstep</td><td><code>t²(3 − 2t)</code> for t in 0..1</td></tr>
<tr><td>Frame time</td><td><code>1000 / FPS</code> ms (60 FPS ≈ 16.7 ms)</td></tr>
<tr><td>World → screen</td><td><code>(p − camera) × zoom + screen/2</code></td></tr>
<tr><td>Fixed timestep</td><td><code>acc += frame; while (acc ≥ step) { update(step); acc −= step; }</code></td></tr></table>`));
})();

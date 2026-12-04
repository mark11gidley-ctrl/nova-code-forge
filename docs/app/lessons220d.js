/* ===================== Game Programming III (Nova Code Forge 22.0) =====================
   Physics, geometry, AI trees, procedural generation, tile logic and rating systems. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const G = o => F(Object.assign({ track: 'Game Programming', pre: 'gm-' }, o));

  G({ title: 'Verlet integration', js: 'verletStep', py: 'verlet_step', params: 'pos, prev, acc, dt',
    idea: 'Instead of storing a velocity, <b>Verlet integration</b> stores the <i>current and previous position</i>; the velocity is implied by the difference. One step is <code>new = 2·pos − prev + acc·dt²</code>. It is simple, stable, and constraints (ropes, cloth, ragdolls) are easy: just move points and let the next step infer the speed. Many physics demos and engines use it.',
    ex: 'pos 10, previous 9, no acceleration → keeps moving at +1 per step → 11',
    warn: 'After the step, the old “pos” becomes the new “prev”. Here you only compute the new position.',
    key: 'new = 2·pos − prev + acc·dt²',
    task: 'return the next position (one dimension).',
    t: [[10, 9, 0, 1, 11], [0, 0, -10, 1, -10], [5, 4, 2, 0.5, 6.5], [3, 3, 0, 1, 3]],
    jsSol: `return 2 * pos - prev + acc * dt * dt;`,
    pySol: `return 2 * pos - prev + acc * dt * dt`,
    hint: 'Apply the formula: 2*pos - prev + acc*dt*dt.' });

  G({ title: 'Push two circles apart', js: 'pushOut', py: 'push_out', params: 'a, b',
    idea: 'Detecting a collision is not enough: you must <b>resolve</b> it, moving objects so they no longer overlap. For circles <code>[x, y, r]</code> the overlap is <code>(rA + rB) − distance</code>. Move circle A along the line from B’s centre to A’s centre by exactly that overlap: the <b>minimum translation vector</b>. If they do not overlap, no move is needed. Compare squared distances first to avoid a square root when circles are far apart.',
    ex: 'A (0,0,r5) and B (8,0,r5): distance 8 &lt; 10, overlap 2 → move A by (−2, 0)',
    warn: 'Direction is (A − B) divided by the distance. Circles at exactly the same centre need a special direction; tests avoid that case.',
    key: 'overlap = rA + rB − distance, along (A − B).',
    task: 'return the [dx, dy] to add to circle A so it just touches B, or [0, 0] if they do not overlap.',
    t: [[[0, 0, 5], [8, 0, 5], [-2, 0]], [[0, 0, 5], [3, 4, 5], [-3, -4]], [[0, 0, 1], [5, 0, 1], [0, 0]], [[0, 0, 2], [0, 3, 2], [0, -1]]],
    jsSol: `const dx = a[0] - b[0], dy = a[1] - b[1];
const dist = Math.hypot(dx, dy), min = a[2] + b[2];
if (dist >= min || dist === 0) return [0, 0];
const push = (min - dist) / dist;
return [dx * push, dy * push];`,
    pySol: `import math
dx, dy = a[0] - b[0], a[1] - b[1]
dist = math.hypot(dx, dy)
min_d = a[2] + b[2]
if dist >= min_d or dist == 0:
    return [0, 0]
push = (min_d - dist) / dist
return [dx * push, dy * push]`,
    hint: 'dx, dy = A - B; dist = hypot; if dist >= rA + rB return [0,0]; otherwise scale (dx, dy) by (rA + rB - dist) / dist.' });

  G({ title: 'Reflect a vector (bouncing)', js: 'reflect', py: 'reflect', params: 'v, n',
    idea: 'A ball hits a wall and bounces. With the wall’s <b>unit normal</b> n (a length-1 vector pointing away from the wall), the reflected velocity is <code>v − 2·(v·n)·n</code>. The dot product <code>v·n</code> says how fast you move into the wall; subtracting twice that component along n reverses it while the sliding part is unchanged. The same formula drives light reflections in ray tracing.',
    ex: 'v = (1, −1) hits a floor with normal (0, 1) → (1, 1)',
    warn: 'n must have length 1. If you are given a longer vector, normalise it first.',
    key: 'r = v − 2(v·n)n',
    task: 'return the reflected vector [x, y]. n is a unit vector.',
    t: [[[1, -1], [0, 1], [1, 1]], [[3, 4], [1, 0], [-3, 4]], [[0, -5], [0, 1], [0, 5]], [[2, 2], [0, 1], [2, -2]]],
    jsSol: `const d = v[0] * n[0] + v[1] * n[1];
return [v[0] - 2 * d * n[0], v[1] - 2 * d * n[1]];`,
    pySol: `d = v[0] * n[0] + v[1] * n[1]
return [v[0] - 2 * d * n[0], v[1] - 2 * d * n[1]]`,
    hint: 'd = dot(v, n); return v - 2*d*n for each component.' });

  G({ title: 'Rotate along the shortest arc', js: 'lerpAngle', py: 'lerp_angle', params: 'a, b, t',
    idea: 'Blending 350° toward 10° with a plain lerp swings the long way round through 180°. Angles wrap, so first find the <b>shortest signed difference</b>: <code>d = ((b − a + 540) mod 360) − 180</code> lies in −180…180. Then move a fraction t of it, and wrap the result back into 0…360. Turrets, cameras and character turning all use this.',
    ex: 'from 350° to 10° halfway: d = +20, so 350 + 10 = 360 → 0°',
    warn: 'In JavaScript, <code>%</code> can return negative numbers; wrap with <code>((x % 360) + 360) % 360</code>.',
    key: 'Shortest signed difference, then wrap.',
    task: 'return the angle (degrees, 0 ≤ result &lt; 360) a fraction t of the way from a to b along the shortest arc.',
    t: [[350, 10, 0.5, 0], [10, 350, 0.5, 0], [0, 90, 0.5, 45], [90, 0, 1, 0], [20, 60, 0.25, 30]],
    jsSol: `const d = ((b - a + 540) % 360) - 180;
return (((a + d * t) % 360) + 360) % 360;`,
    pySol: `d = ((b - a + 540) % 360) - 180
return (a + d * t) % 360`,
    hint: 'd = ((b - a + 540) % 360) - 180; result = a + d*t wrapped into 0..360.' });

  G({ title: 'Quadratic Bézier curve', js: 'quadBezier', py: 'quad_bezier', params: 'p0, p1, p2, t',
    idea: 'A <b>Bézier curve</b> bends smoothly between two end points, pulled toward control points. The quadratic one has three points and the formula <code>(1−t)²·p0 + 2(1−t)t·p1 + t²·p2</code> for t from 0 to 1. It is just two nested lerps. Games use it for projectile arcs, camera paths, UI animation curves and vector fonts.',
    ex: 'p0 (0,0), p1 (5,10), p2 (10,0), t = 0.5 → (5, 5)',
    warn: 'The curve passes through p0 and p2 but usually <i>not</i> through p1.',
    key: '(1−t)²p0 + 2(1−t)t·p1 + t²p2',
    task: 'return the point [x, y] on the curve at t.',
    t: [[[0, 0], [5, 10], [10, 0], 0.5, [5, 5]], [[0, 0], [5, 10], [10, 0], 0, [0, 0]], [[0, 0], [5, 10], [10, 0], 1, [10, 0]], [[0, 0], [0, 8], [8, 8], 0.5, [2, 6]]],
    jsSol: `const u = 1 - t;
const f = (a, b, c) => u * u * a + 2 * u * t * b + t * t * c;
return [f(p0[0], p1[0], p2[0]), f(p0[1], p1[1], p2[1])];`,
    pySol: `u = 1 - t
def f(a, b, c):
    return u * u * a + 2 * u * t * b + t * t * c
return [f(p0[0], p1[0], p2[0]), f(p0[1], p1[1], p2[1])]`,
    hint: 'Apply (1-t)^2*a + 2*(1-t)*t*b + t^2*c to the x values and then the y values.' });

  G({ title: 'Combo counter', js: 'comboCount', py: 'combo_count', params: 'hits, window',
    idea: 'Fighting and rhythm games track <b>combos</b>: a hit continues the combo only if it lands soon enough after the previous hit. Walk the sorted hit times, keeping the current streak length; if the gap to the previous hit is larger than the window, restart the streak at 1. Remember the largest streak seen. It is a single pass: O(n).',
    ex: 'hits at 0, 1, 2, 10, 11 with a window of 2 → streaks of 3 and 2 → best 3',
    warn: 'A gap <i>equal</i> to the window still continues the combo.',
    key: 'Reset the streak when the gap is too large.',
    task: 'hits is a sorted list of times. Return the longest streak where each hit is at most <code>window</code> after the one before it (0 if there are no hits).',
    t: [[[0, 1, 2, 10, 11], 2, 3], [[], 5, 0], [[5], 1, 1], [[0, 5, 10], 4, 1], [[0, 2, 4, 6], 2, 4]],
    jsSol: `let best = 0, run = 0;
for (let i = 0; i < hits.length; i++) {
  run = i > 0 && hits[i] - hits[i - 1] <= window ? run + 1 : 1;
  best = Math.max(best, run);
}
return best;`,
    pySol: `best = run = 0
for i, t in enumerate(hits):
    run = run + 1 if i > 0 and t - hits[i - 1] <= window else 1
    best = max(best, run)
return best`,
    hint: 'run = run + 1 when the gap to the previous hit is <= window, otherwise 1. Track the maximum.' });

  G({ title: 'Behaviour tree', js: 'runTree', py: 'run_tree', params: 'node, bb',
    idea: 'A <b>behaviour tree</b> organises game AI as a tree evaluated top-down each tick. Leaves are <b>conditions</b> (check the blackboard of facts: “has ammo?”) and <b>actions</b> (do something). Inner nodes combine children: a <b>sequence</b> runs children in order and <i>stops at the first failure</i> (“all of these must work”); a <b>selector</b> tries children in order and <i>stops at the first success</i> (“try plans until one works”). Unlike a state machine, behaviours stay modular and reusable. Unreal and many studios use them.',
    ex: 'selector[ sequence[has ammo, sees enemy, shoot], patrol ] → shoot if possible, otherwise patrol',
    warn: 'Sequence = AND (stop on failure); selector = OR (stop on success). Skipped children must not run.',
    key: 'Sequence stops on failure, selector stops on success.',
    task: 'node is a list: <code>["seq", child…]</code>, <code>["sel", child…]</code>, <code>["cond", key]</code> (succeeds if bb[key] is truthy) or <code>["act", name]</code> (always succeeds and appends name to the log). Return [result, log] where result is "success" or "failure" and log lists the actions executed in order.',
    t: [[['sel', ['seq', ['cond', 'hasAmmo'], ['cond', 'enemyVisible'], ['act', 'shoot']], ['act', 'patrol']], { hasAmmo: true, enemyVisible: true }, ['success', ['shoot']]], [['sel', ['seq', ['cond', 'hasAmmo'], ['cond', 'enemyVisible'], ['act', 'shoot']], ['act', 'patrol']], { hasAmmo: true, enemyVisible: false }, ['success', ['patrol']]], [['seq', ['act', 'a'], ['cond', 'x'], ['act', 'b']], {}, ['failure', ['a']]], [['sel', ['cond', 'p'], ['cond', 'q']], { q: 1 }, ['success', []]]],
    jsSol: `const log = [];
const run = n => {
  const kind = n[0];
  if (kind === 'cond') return !!bb[n[1]];
  if (kind === 'act') { log.push(n[1]); return true; }
  if (kind === 'seq') { for (let i = 1; i < n.length; i++) if (!run(n[i])) return false; return true; }
  for (let i = 1; i < n.length; i++) if (run(n[i])) return true;
  return false;
};
return [run(node) ? 'success' : 'failure', log];`,
    pySol: `log = []
def run(n):
    kind = n[0]
    if kind == "cond":
        return bool(bb.get(n[1]))
    if kind == "act":
        log.append(n[1])
        return True
    if kind == "seq":
        for child in n[1:]:
            if not run(child):
                return False
        return True
    for child in n[1:]:
        if run(child):
            return True
    return False
return ["success" if run(node) else "failure", log]`,
    hint: 'Recursive run(n): cond → truthiness of bb[key]; act → log and True; seq → False at the first failing child; sel → True at the first succeeding child.' });

  G({ title: 'Value noise', js: 'valueNoise', py: 'value_noise', params: 'x, seed',
    idea: 'Random numbers look like static; games want <b>smooth</b> randomness for terrain, clouds and wobble. <b>Value noise</b>: give every integer position a pseudo-random value from a hash, then blend between the two neighbouring integers. Blending with a straight lerp creates visible creases, so first smooth the fraction with <code>f²(3 − 2f)</code> (smoothstep). Same seed and position always give the same value, so worlds are reproducible. Perlin and simplex noise refine this idea.',
    ex: 'hash values at 0 and 1 are fixed; at x = 0.5 the result is a smooth in-between value',
    warn: 'Use the integer cell <code>floor(x)</code> and the fraction <code>x − floor(x)</code>; hash cells, not floats.',
    key: 'Hash the corners, smoothstep the fraction, lerp.',
    task: 'let h(n) = ((n·37 + seed·101) mod 89) / 88. Return the noise at x (x ≥ 0): lerp between h(⌊x⌋) and h(⌊x⌋ + 1) using s = f²(3 − 2f), rounded to 4 decimals (JavaScript <code>Math.round(v * 10000) / 10000</code>, Python <code>round(v, 4)</code>).',
    t: [[0, 3, 0.4091], [1, 3, 0.8295], [0.5, 3, 0.6193], [2.25, 7, 0.6918], [10, 0, 0.1591]],
    jsSol: `const h = n => ((n * 37 + seed * 101) % 89) / 88;
const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f);
const v = h(i) + (h(i + 1) - h(i)) * s;
return Math.round(v * 10000) / 10000;`,
    pySol: `import math
def h(n):
    return ((n * 37 + seed * 101) % 89) / 88
i = math.floor(x)
f = x - i
s = f * f * (3 - 2 * f)
v = h(i) + (h(i + 1) - h(i)) * s
return round(v, 4)`,
    hint: 'i = floor(x), f = x - i, s = f*f*(3-2f). Return h(i) + (h(i+1) - h(i)) * s, rounded to 4 decimals.' });

  G({ title: 'Dungeon corridor', js: 'carveCorridor', py: 'carve_corridor', params: 'a, b',
    idea: 'Roguelike dungeons place rooms, then connect them with <b>corridors</b>. The classic “L-shaped” corridor goes horizontally from the first room’s centre to the second room’s column, then vertically to its row. Walking cell by cell with a step of −1, 0 or +1 handles all directions. The list of cells is then carved out of the wall grid.',
    ex: 'from (0,0) to (2,1): (0,0), (1,0), (2,0), (2,1)',
    warn: 'Include both end cells once, and handle the case where start and end are equal.',
    key: 'Horizontal first, then vertical.',
    task: 'a and b are [x, y] cells. Return the list of cells from a to b, moving along x first and then along y, including both ends.',
    t: [[[0, 0], [2, 1], [[0, 0], [1, 0], [2, 0], [2, 1]]], [[0, 0], [0, 0], [[0, 0]]], [[3, 2], [1, 2], [[3, 2], [2, 2], [1, 2]]], [[1, 3], [1, 1], [[1, 3], [1, 2], [1, 1]]]],
    jsSol: `const out = [[a[0], a[1]]];
let [x, y] = a;
const sx = Math.sign(b[0] - x), sy = Math.sign(b[1] - y);
while (x !== b[0]) { x += sx; out.push([x, y]); }
while (y !== b[1]) { y += sy; out.push([x, y]); }
return out;`,
    pySol: `out = [[a[0], a[1]]]
x, y = a
sx = (b[0] > x) - (b[0] < x)
sy = (b[1] > y) - (b[1] < y)
while x != b[0]:
    x += sx
    out.append([x, y])
while y != b[1]:
    y += sy
    out.append([x, y])
return out`,
    hint: 'Start with a. Step x toward b[0] one cell at a time, recording each; then step y toward b[1].' });

  G({ title: 'Cave generation (cellular automaton)', js: 'caveStep', py: 'cave_step', params: 'grid',
    idea: 'Natural-looking caves come from a simple <b>cellular automaton</b>. Fill a grid randomly with walls (1) and floor (0), then repeat a smoothing rule on every cell: it becomes a wall if <b>5 or more of its 8 neighbours</b> are walls, otherwise floor. Cells outside the map count as walls, which keeps solid borders. A few rounds turn noise into blobby caverns. Here you implement one smoothing step; all cells update <i>simultaneously</i> from the old grid.',
    ex: 'a 3×3 floor grid: corners have 5 out-of-map neighbours → wall; edges have 3 → floor; the centre has 0 → floor',
    warn: 'Read neighbours from the old grid and write into a new one, otherwise results depend on the visiting order.',
    key: '≥ 5 wall neighbours → wall. Outside the map = wall.',
    task: 'return the grid after one smoothing step.',
    t: [[[[0, 0, 0], [0, 0, 0], [0, 0, 0]], [[1, 0, 1], [0, 0, 0], [1, 0, 1]]], [[[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]], [[[0]], [[1]]]],
    jsSol: `const R = grid.length, C = grid[0].length;
return grid.map((row, r) => row.map((_, c) => {
  let walls = 0;
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const rr = r + dr, cc = c + dc;
    if (rr < 0 || cc < 0 || rr >= R || cc >= C || grid[rr][cc] === 1) walls++;
  }
  return walls >= 5 ? 1 : 0;
}));`,
    pySol: `R, C = len(grid), len(grid[0])
out = []
for r in range(R):
    row = []
    for c in range(C):
        walls = 0
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if dr == 0 and dc == 0:
                    continue
                rr, cc = r + dr, c + dc
                if rr < 0 or cc < 0 or rr >= R or cc >= C or grid[rr][cc] == 1:
                    walls += 1
        row.append(1 if walls >= 5 else 0)
    out.append(row)
return out`,
    hint: 'For each cell count the 8 neighbours that are walls or outside the grid; the new cell is 1 when the count is at least 5.' });

  G({ title: 'Knockback with friction', js: 'slideDistance', py: 'slide_distance', params: 'v0, friction',
    idea: 'When a character is knocked back, it should slide and slow down. A simple per-frame model: move by the current speed, then reduce the speed by a fixed <b>friction</b>; stop when the speed reaches 0. The total distance is the sum <code>v0 + (v0 − f) + (v0 − 2f) + …</code> over the positive terms, an <b>arithmetic series</b>. Simulating it frame by frame is clear; there is also a closed form, but understand the loop first.',
    ex: 'speed 10, friction 3: 10 + 7 + 4 + 1 = 22',
    warn: 'Stop when the speed is no longer positive; do not add negative distances.',
    key: 'Move, then subtract friction, until speed ≤ 0.',
    task: 'return the total distance moved (v0 and friction are whole numbers; friction &gt; 0).',
    t: [[10, 3, 22], [5, 5, 5], [0, 1, 0], [9, 2, 25], [1, 7, 1]],
    jsSol: `let d = 0;
for (let v = v0; v > 0; v -= friction) d += v;
return d;`,
    pySol: `d = 0
v = v0
while v > 0:
    d += v
    v -= friction
return d`,
    hint: 'Loop: add the current speed to the distance, subtract friction, stop when speed <= 0.' });

  G({ title: 'Pathfinding heuristics', js: 'gridHeuristic', py: 'grid_heuristic', params: 'a, b, mode',
    idea: 'A* needs a <b>heuristic</b>: a quick guess of the remaining cost. It must never <i>over</i>-estimate (be “admissible”) or A* may miss the best path. The right guess depends on how units move: <b>manhattan</b> <code>|dx| + |dy|</code> for 4-direction movement; <b>chebyshev</b> <code>max(|dx|, |dy|)</code> when diagonals cost the same as straight steps; <b>octile</b> when diagonals cost more (say 1.5): you walk <code>min</code> diagonal steps and the rest straight, <code>max + (1.5 − 1)·min</code>; <b>euclidean</b> for free movement.',
    ex: 'from (0,0) to (3,4): manhattan 7, chebyshev 4, euclidean 5, octile (diagonal 1.5) 5.5',
    warn: 'Using manhattan on a grid that allows diagonal moves over-estimates and can give non-optimal paths.',
    key: 'Match the heuristic to the movement rules.',
    task: 'mode is "manhattan", "chebyshev", "euclidean" or "octile" (diagonal cost 1.5, straight cost 1). Return the estimated cost between cells a and b.',
    t: [[[0, 0], [3, 4], 'manhattan', 7], [[0, 0], [3, 4], 'chebyshev', 4], [[0, 0], [3, 4], 'euclidean', 5], [[0, 0], [3, 4], 'octile', 5.5], [[5, 5], [2, 1], 'octile', 5.5]],
    jsSol: `const dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]);
if (mode === 'manhattan') return dx + dy;
if (mode === 'chebyshev') return Math.max(dx, dy);
if (mode === 'euclidean') return Math.hypot(dx, dy);
return Math.max(dx, dy) + 0.5 * Math.min(dx, dy);`,
    pySol: `import math
dx, dy = abs(a[0] - b[0]), abs(a[1] - b[1])
if mode == "manhattan":
    return dx + dy
if mode == "chebyshev":
    return max(dx, dy)
if mode == "euclidean":
    return math.hypot(dx, dy)
return max(dx, dy) + 0.5 * min(dx, dy)`,
    hint: 'dx and dy are absolute differences. Return the formula for each mode; octile = max + 0.5 * min.' });

  G({ title: 'Autotile bitmask', js: 'autotileMask', py: 'autotile_mask', params: 'grid, r, c',
    idea: 'Tile maps look hand-drawn when each wall tile picks a sprite that <b>matches its neighbours</b> (a corner, an edge, a pillar). The standard trick is a <b>bitmask</b>: give each neighbour a bit (North 1, East 2, South 4, West 8) and add the bits of the neighbours that are the same kind of tile. The result, 0 to 15, is the index into a tileset of 16 sprites. Cells outside the map count as empty here.',
    ex: 'a plus-shaped wall: the centre has all four neighbours → 1 + 2 + 4 + 8 = 15',
    warn: 'Check the map bounds before reading a neighbour.',
    key: 'N=1, E=2, S=4, W=8; add the ones that are walls.',
    task: 'grid has 1 for wall and 0 for empty. Return the mask (0–15) for the cell at row r, column c.',
    t: [[[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 1, 1, 15], [[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 0, 1, 4], [[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 1, 0, 2], [[[1]], 0, 0, 0], [[[1, 1], [1, 1]], 0, 0, 6]],
    jsSol: `const at = (rr, cc) => (rr >= 0 && cc >= 0 && rr < grid.length && cc < grid[0].length && grid[rr][cc] === 1 ? 1 : 0);
return at(r - 1, c) * 1 + at(r, c + 1) * 2 + at(r + 1, c) * 4 + at(r, c - 1) * 8;`,
    pySol: `def at(rr, cc):
    return 1 if 0 <= rr < len(grid) and 0 <= cc < len(grid[0]) and grid[rr][cc] == 1 else 0
return at(r - 1, c) * 1 + at(r, c + 1) * 2 + at(r + 1, c) * 4 + at(r, c - 1) * 8`,
    hint: 'Write at(row, col) returning 1 for an in-bounds wall, else 0. mask = N*1 + E*2 + S*4 + W*8.' });

  G({ title: 'Elo rating update', js: 'eloUpdate', py: 'elo_update', params: 'ra, rb, scoreA, k',
    idea: 'Matchmaking needs a number for skill. The <b>Elo</b> system predicts the chance that A beats B from the rating gap: <code>expected = 1 / (1 + 10^((rb − ra) / 400))</code>. After the game, A’s rating moves by <code>k × (actual − expected)</code>, where actual is 1 for a win, 0.5 for a draw and 0 for a loss. Beating a stronger player gains more than beating a weaker one; the total of both ratings stays constant. The constant <b>k</b> controls how fast ratings change.',
    ex: 'equal 1500 ratings, A wins, k = 32 → expected 0.5 → +16 → 1516',
    warn: 'Round only for display; here the result is rounded to 2 decimals so tests are exact.',
    key: 'new = old + k × (result − expected)',
    task: 'return A’s new rating rounded to 2 decimals (JavaScript <code>Math.round(x * 100) / 100</code>, Python <code>round(x, 2)</code>).',
    t: [[1500, 1500, 1, 32, 1516], [1600, 1400, 0, 32, 1575.69], [1400, 1600, 1, 32, 1424.31], [1500, 1500, 0.5, 32, 1500]],
    jsSol: `const expected = 1 / (1 + Math.pow(10, (rb - ra) / 400));
return Math.round((ra + k * (scoreA - expected)) * 100) / 100;`,
    pySol: `expected = 1 / (1 + 10 ** ((rb - ra) / 400))
return round(ra + k * (score_a - expected), 2)`,
    hint: 'expected = 1 / (1 + 10 ** ((rb - ra) / 400)); new = ra + k * (scoreA - expected); round to 2 decimals.' });
})();

/* ===================== Game Programming II (Nova Code Forge 21.0 "Monarch") =====================
   Game feel, tile worlds, steering, flow fields, dialogue, saves and RPG maths. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const G = o => F(Object.assign({ track: 'Game Programming', pre: 'gm-' }, o));

  G({ title: 'Easing: ease-in-out quad', js: 'easeInOutQuad', py: 'ease_in_out_quad', params: 't',
    idea: '<b>Easing</b> reshapes a straight 0 → 1 progress value <code>t</code> so motion feels natural: slow start, fast middle, slow end. The quadratic ease-in-out squares t on the first half and mirrors it on the second: for t &lt; 0.5 use <code>2t²</code>; otherwise <code>1 − (−2t + 2)² / 2</code>. The result still runs from 0 to 1, so you can feed it into <code>lerp</code> to animate menus, cameras and UI.',
    ex: 't = 0.25 → 2 × 0.0625 = 0.125;   t = 0.75 → 1 − 0.125 = 0.875',
    warn: 'Both halves must meet at t = 0.5 with value 0.5, or the animation jumps.',
    key: 'Ease = a curve applied to t before lerp.',
    task: 'return the eased value for t between 0 and 1.',
    t: [[0, 0], [0.25, 0.125], [0.5, 0.5], [0.75, 0.875], [1, 1]],
    jsSol: `if (t < 0.5) return 2 * t * t;
return 1 - ((-2 * t + 2) ** 2) / 2;`,
    pySol: `if t < 0.5:
    return 2 * t * t
return 1 - ((-2 * t + 2) ** 2) / 2`,
    hint: 'Two branches: t < 0.5 gives 2*t*t; otherwise 1 - (-2*t + 2)^2 / 2.' });

  G({ title: 'Camera follow that ignores frame rate', js: 'followExp', py: 'follow_exp', params: 'cam, target, rate, dt',
    idea: 'A common camera smoothing line is <code>cam += (target − cam) × 0.1</code> every frame, but it moves <i>faster at 120 fps than at 30 fps</i>. The frame-rate independent version uses exponential decay: <code>cam + (target − cam) × (1 − e^(−rate × dt))</code>. Two half-size steps now land exactly where one full-size step does, on any machine.',
    ex: 'cam 0, target 10, rate 1, dt 1 → 10 × (1 − e⁻¹) = 6.321',
    warn: 'Use the real dt of the frame. Round only for display; here the result is rounded to 3 decimals to make testing exact.',
    key: 'fraction closed = 1 − e^(−rate × dt), not a fixed 0.1.',
    task: 'return the new camera position, rounded to 3 decimals. (JavaScript: <code>Math.round(x * 1000) / 1000</code>; Python: <code>round(x, 3)</code>.)',
    t: [[0, 10, 1, 1, 6.321], [0, 10, 1, 0, 0], [10, 0, 1, 1, 3.679], [5, 5, 3, 0.5, 5], [0, 10, 2, 0.5, 6.321]],
    jsSol: `const x = cam + (target - cam) * (1 - Math.exp(-rate * dt));
return Math.round(x * 1000) / 1000;`,
    pySol: `import math
x = cam + (target - cam) * (1 - math.exp(-rate * dt))
return round(x, 3)`,
    hint: 'k = 1 - exp(-rate * dt); result = cam + (target - cam) * k; round to 3 decimals.' });

  G({ title: 'Projectile position', js: 'projectile', py: 'projectile', params: 'x0, y0, vx, vy, g, t',
    idea: 'With constant gravity <code>g</code>, a projectile moves at a steady speed sideways and is pulled down: <code>x = x₀ + vx·t</code>, <code>y = y₀ + vy·t − ½·g·t²</code> (y points up). This is the shape of an arrow, a thrown grenade or a jump. Games often step it with <code>dt</code> each frame; the formula gives the exact position at any time, which is handy for aiming and trajectory previews.',
    ex: 'start (0, 0), vx 3, vy 20, g 10, t 2 → x = 6, y = 40 − 20 = 20',
    warn: 'The ½ belongs only to the gravity term.',
    key: 'y = y0 + vy·t − ½·g·t²',
    task: 'return [x, y] at time t.',
    t: [[0, 0, 3, 20, 10, 2, [6, 20]], [0, 10, 5, 0, 10, 1, [5, 5]], [1, 1, 0, 0, 10, 0, [1, 1]], [0, 0, 2, 10, 10, 2, [4, 0]]],
    jsSol: `return [x0 + vx * t, y0 + vy * t - 0.5 * g * t * t];`,
    pySol: `return [x0 + vx * t, y0 + vy * t - 0.5 * g * t * t]`,
    hint: 'x = x0 + vx*t. y = y0 + vy*t - 0.5*g*t*t.' });

  G({ title: 'Time to land', js: 'timeToLand', py: 'time_to_land', params: 'y0, vy, g',
    idea: 'When does a thrown object hit the ground (y = 0)? Solve <code>y₀ + vy·t − ½·g·t² = 0</code>. With the quadratic formula the positive root is <code>t = (vy + √(vy² + 2·g·y₀)) / g</code>. Use it to schedule an explosion, play a landing sound or decide how long a jump lasts.',
    ex: 'thrown up at 20 from the ground, g 10 → (20 + √400) / 10 = 4 seconds',
    warn: 'Take the <i>positive</i> root; the negative one is a time before the throw.',
    key: 't = (vy + √(vy² + 2·g·y0)) / g',
    task: 'return the time in seconds until height 0 is reached (y0 ≥ 0, g &gt; 0).',
    t: [[0, 20, 10, 4], [45, 0, 10, 3], [0, 0, 10, 0], [10, 0, 5, 2], [0, 10, 10, 2]],
    jsSol: `return (vy + Math.sqrt(vy * vy + 2 * g * y0)) / g;`,
    pySol: `import math
return (vy + math.sqrt(vy * vy + 2 * g * y0)) / g`,
    hint: 'Apply the formula directly: (vy + sqrt(vy*vy + 2*g*y0)) / g.' });

  G({ title: 'Slide movement on a tile map', js: 'slideMove', py: 'slide_move', params: 'grid, pos, delta, tileSize',
    idea: 'To stop a character walking through walls without sticking to them, move <b>one axis at a time</b>. Try the x move; if the tile at the new position is a wall, cancel only x. Then try the y move on its own. Diagonal pushes against a wall now <i>slide</i> along it. A tile is found by dividing the position by the tile size and rounding down: <code>col = floor(x / size)</code>, <code>row = floor(y / size)</code>. Anything outside the map counts as a wall.',
    ex: 'moving diagonally into a wall on the right: x is cancelled, y still moves',
    warn: 'Check bounds before reading the grid. Negative positions are outside, too.',
    key: 'Resolve x and y separately.',
    task: 'grid has 1 for wall, 0 for floor. The character is a point at pos. Try pos.x + delta.x first, then pos.y + delta.y (each accepted only if its tile is free). Return the final [x, y].',
    t: [[[[0, 0, 0], [0, 1, 0], [0, 0, 0]], [5, 5], [10, 10], 10, [15, 5]], [[[0, 0, 0], [0, 1, 0], [0, 0, 0]], [5, 15], [10, 0], 10, [5, 15]], [[[0, 0, 0], [0, 1, 0], [0, 0, 0]], [25, 5], [10, 0], 10, [25, 5]], [[[0, 0], [0, 0]], [5, 5], [-10, 0], 10, [5, 5]], [[[0, 0], [0, 0]], [5, 5], [10, 10], 10, [15, 15]]],
    jsSol: `const blocked = (x, y) => {
  const c = Math.floor(x / tileSize), r = Math.floor(y / tileSize);
  return r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] === 1;
};
let [x, y] = pos;
if (!blocked(x + delta[0], y)) x += delta[0];
if (!blocked(x, y + delta[1])) y += delta[1];
return [x, y];`,
    pySol: `import math
def blocked(x, y):
    c, r = math.floor(x / tile_size), math.floor(y / tile_size)
    return r < 0 or c < 0 or r >= len(grid) or c >= len(grid[0]) or grid[r][c] == 1
x, y = pos
if not blocked(x + delta[0], y):
    x += delta[0]
if not blocked(x, y + delta[1]):
    y += delta[1]
return [x, y]`,
    hint: 'Write blocked(x, y) (bounds check, then grid lookup). Try x alone, then y alone.' });

  G({ title: 'Steering: seek and arrive', js: 'seekArrive', py: 'seek_arrive', params: 'pos, target, maxSpeed',
    idea: '<b>Steering behaviours</b> give game agents lifelike movement from small vector rules. <b>Seek</b>: head straight for the target at full speed. <b>Arrive</b>: do not overshoot; never move faster than the remaining distance. So the speed is <code>min(maxSpeed, distance)</code> in the direction of the target: <code>(dx, dy) × speed / distance</code>. When already at the target, the velocity is zero (avoid dividing by zero).',
    ex: 'pos (0, 0), target (3, 4), maxSpeed 10 → distance 5, speed 5 → velocity (3, 4); with maxSpeed 2.5 → (1.5, 2)',
    warn: 'Handle distance 0 before dividing.',
    key: 'direction × min(maxSpeed, distance)',
    task: 'return the velocity [vx, vy] that moves from pos toward target.',
    t: [[[0, 0], [3, 4], 10, [3, 4]], [[0, 0], [3, 4], 2.5, [1.5, 2]], [[1, 1], [1, 1], 5, [0, 0]], [[5, 0], [0, 0], 1, [-1, 0]]],
    jsSol: `const dx = target[0] - pos[0], dy = target[1] - pos[1];
const d = Math.hypot(dx, dy);
if (d === 0) return [0, 0];
const s = Math.min(maxSpeed, d);
return [dx * s / d, dy * s / d];`,
    pySol: `import math
dx, dy = target[0] - pos[0], target[1] - pos[1]
d = math.hypot(dx, dy)
if d == 0:
    return [0, 0]
s = min(max_speed, d)
return [dx * s / d, dy * s / d]`,
    hint: 'dx, dy, distance. If 0 return [0,0]. speed = min(maxSpeed, distance); velocity = (dx*speed/distance, dy*speed/distance).' });

  G({ title: 'Flocking: separation', js: 'separation', py: 'separation', params: 'boids, i, radius',
    idea: '<b>Flocking</b> (Reynolds’ boids) combines three rules: <i>separation</i> (do not crowd neighbours), <i>alignment</i> (match direction), <i>cohesion</i> (stay with the group). Separation is the simplest: for every other boid closer than <code>radius</code>, add a push away from it, the vector <code>(my position − their position)</code>. The sum is this boid’s steering push. Real games weight each push by closeness and add the three rules together.',
    ex: 'me at (0,0), neighbours at (1,0) and (0,2): pushes (−1,0) and (0,−2) → total (−1,−2)',
    warn: 'Skip yourself, and use “strictly closer than radius”.',
    key: 'Sum of (me − neighbour) over nearby neighbours.',
    task: 'boids is a list of [x, y]. For boid number i, return the summed push [px, py] from every other boid whose distance is less than radius.',
    t: [[[[0, 0], [1, 0], [0, 2], [10, 10]], 0, 3, [-1, -2]], [[[0, 0], [5, 5]], 0, 3, [0, 0]], [[[2, 2], [0, 0], [3, 2]], 0, 3, [1, 2]], [[[0, 0], [3, 0]], 0, 3, [0, 0]]],
    jsSol: `let px = 0, py = 0;
const [x, y] = boids[i];
boids.forEach((b, j) => {
  if (j === i) return;
  if (Math.hypot(x - b[0], y - b[1]) < radius) { px += x - b[0]; py += y - b[1]; }
});
return [px, py];`,
    pySol: `import math
px = py = 0
x, y = boids[i]
for j, b in enumerate(boids):
    if j == i:
        continue
    if math.hypot(x - b[0], y - b[1]) < radius:
        px += x - b[0]
        py += y - b[1]
return [px, py]`,
    hint: 'Loop over the other boids; if distance < radius add (x - bx, y - by) to the total.' });

  G({ title: 'Flow field: distance map', js: 'distanceMap', py: 'distance_map', params: 'grid, goal',
    idea: 'Tower-defence and RTS games send hundreds of units to one goal. Running A* per unit is wasteful. Instead run <b>one BFS outward from the goal</b> and store each cell’s step distance. Now <i>every</i> unit just steps to the neighbouring cell with the smallest number: a <b>flow field</b>. Walls and unreachable cells get −1. Cost: one BFS, O(cells), however many units.',
    ex: 'goal at the top-left: its neighbours get 1, theirs 2, and so on around walls',
    warn: 'Mark cells with a distance when they are <i>queued</i>, not when they are popped.',
    key: 'One BFS from the goal serves every unit.',
    task: 'grid: 1 is a wall, 0 is floor. goal is [row, col]. Return a grid of the same shape with the number of steps (4-directional) from each floor cell to the goal, and -1 for walls and unreachable cells.',
    t: [[[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [[0, 1, 2], [-1, -1, 3], [6, 5, 4]]], [[[0, 1], [1, 0]], [0, 0], [[0, -1], [-1, -1]]], [[[0]], [0, 0], [[0]]], [[[0, 0], [0, 0]], [1, 1], [[2, 1], [1, 0]]]],
    jsSol: `const R = grid.length, C = grid[0].length;
const dist = grid.map(r => r.map(() => -1));
dist[goal[0]][goal[1]] = 0;
const queue = [goal];
for (let h = 0; h < queue.length; h++) {
  const [r, c] = queue[h];
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const a = r + dr, b = c + dc;
    if (a >= 0 && a < R && b >= 0 && b < C && grid[a][b] === 0 && dist[a][b] === -1) {
      dist[a][b] = dist[r][c] + 1;
      queue.push([a, b]);
    }
  }
}
return dist;`,
    pySol: `R, C = len(grid), len(grid[0])
dist = [[-1] * C for _ in range(R)]
dist[goal[0]][goal[1]] = 0
queue = [tuple(goal)]
h = 0
while h < len(queue):
    r, c = queue[h]
    h += 1
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        a, b = r + dr, c + dc
        if 0 <= a < R and 0 <= b < C and grid[a][b] == 0 and dist[a][b] == -1:
            dist[a][b] = dist[r][c] + 1
            queue.append((a, b))
return dist`,
    hint: 'dist starts at -1 everywhere, 0 at the goal. BFS: for each popped cell, set unvisited free neighbours to dist+1 and queue them.' });

  G({ title: 'Dialogue as a state machine', js: 'runDialogue', py: 'run_dialogue', params: 'nodes, choices',
    idea: 'Branching dialogue is a <b>state machine</b>: each conversation node lists the choices the player can pick and the node each choice leads to. Writers edit the data; code only follows it. The same shape drives quest logic, menus and tutorials. Invalid choices must not break the conversation: they leave you where you are.',
    ex: 'nodes = {start: {shop: "shop", leave: "end"}, shop: {back: "start"}, end: {}}; choices shop, back, leave → start, shop, start, end',
    warn: 'Check that the choice exists in the <i>current</i> node before moving.',
    key: 'Data decides the next node; code just follows it.',
    task: 'start at "start". For each choice, if the current node has that option move to its target and record it; otherwise ignore the choice. Return the list of node names visited, starting with "start".',
    t: [[{ start: { shop: 'shop', leave: 'end' }, shop: { back: 'start' }, end: {} }, ['shop', 'back', 'leave'], ['start', 'shop', 'start', 'end']], [{ start: { a: 'x' }, x: {} }, ['zzz', 'a', 'a'], ['start', 'x']], [{ start: {} }, [], ['start']]],
    jsSol: `let cur = 'start';
const out = [cur];
for (const c of choices) {
  const opts = nodes[cur] || {};
  if (Object.prototype.hasOwnProperty.call(opts, c)) { cur = opts[c]; out.push(cur); }
}
return out;`,
    pySol: `cur = "start"
out = [cur]
for c in choices:
    opts = nodes.get(cur, {})
    if c in opts:
        cur = opts[c]
        out.append(cur)
return out`,
    hint: 'Keep the current node name. For each choice, if it is a key of nodes[cur], move and record.' });

  G({ title: 'Save-file versioning', js: 'migrateSave', py: 'migrate_save', params: 'save',
    idea: 'Players keep save files for years while your game changes. Store a <b>version</b> number in every save and write a small <b>migration</b> for each step, applied in order until the save is current. Old saves keep working, and each migration stays tiny and testable. Here: version 1 had <code>{name, hp}</code>; version 2 renamed <code>hp</code> to <code>health</code>; version 3 nests the data under <code>player</code>.',
    ex: '{version:1, name:"Ava", hp:5} → v2 {version:2, name:"Ava", health:5} → v3 {version:3, player:{name:"Ava", health:5}}',
    warn: 'Apply every step in order; never skip a version, and leave saves that are already current unchanged.',
    key: 'version → migration chain → latest.',
    task: 'return the save upgraded to version 3. Keys in the result must be in this order: version, player (with name, then health). Saves that are already version 3 are returned as they are.',
    t: [[{ version: 1, name: 'Ava', hp: 5 }, { version: 3, player: { name: 'Ava', health: 5 } }], [{ version: 2, name: 'Bo', health: 9 }, { version: 3, player: { name: 'Bo', health: 9 } }], [{ version: 3, player: { name: 'Cy', health: 1 } }, { version: 3, player: { name: 'Cy', health: 1 } }]],
    jsSol: `let s = save;
if (s.version === 1) s = { version: 2, name: s.name, health: s.hp };
if (s.version === 2) s = { version: 3, player: { name: s.name, health: s.health } };
return s;`,
    pySol: `s = save
if s["version"] == 1:
    s = {"version": 2, "name": s["name"], "health": s["hp"]}
if s["version"] == 2:
    s = {"version": 3, "player": {"name": s["name"], "health": s["health"]}}
return s`,
    hint: 'Two if-blocks in order: 1 → 2 renames hp to health; 2 → 3 nests name and health under player.' });

  G({ title: 'Seeded damage and critical hits', js: 'damageRolls', py: 'damage_rolls', params: 'seed, base, chance, n',
    idea: 'Fair-feeling combat needs randomness you can <b>replay</b>: with the same seed, a bug report or a multiplayer peer gets the same fight. Use a seeded generator (the Lehmer / Park–Miller generator: <code>state = state × 48271 mod 2147483647</code>). Each attack takes two steps: the first decides bonus damage (<code>state mod 5</code>, added to base); the second decides a critical hit, which happens when <code>state / 2147483647 &lt; chance</code> and doubles the damage.',
    ex: 'seed 1, base 10, chance 0.5: first state 48271 → bonus 1 → 11; next state gives 0.085 &lt; 0.5 → crit → 22',
    warn: 'Order matters: bonus roll first, crit roll second, always the same number of rolls per attack.',
    key: 'Same seed + same order of rolls = same fight.',
    task: 'return a list of n damage values using the rules above.',
    t: [[1, 10, 0.5, 5, [22, 11, 22, 22, 11]], [42, 20, 0, 3, [22, 22, 22]], [7, 5, 1, 3, [14, 18, 10]], [1, 10, 0.5, 0, []]],
    jsSol: `let s = seed;
const out = [];
for (let i = 0; i < n; i++) {
  s = s * 48271 % 2147483647;
  let d = base + s % 5;
  s = s * 48271 % 2147483647;
  if (s / 2147483647 < chance) d *= 2;
  out.push(d);
}
return out;`,
    pySol: `s = seed
out = []
for _ in range(n):
    s = s * 48271 % 2147483647
    d = base + s % 5
    s = s * 48271 % 2147483647
    if s / 2147483647 < chance:
        d *= 2
    out.append(d)
return out`,
    hint: 'Per attack: step the state, damage = base + state % 5; step again, double damage if state / 2147483647 < chance.' });

  G({ title: 'Experience and level curve', js: 'levelFor', py: 'level_for', params: 'xp, base',
    idea: 'RPGs reward effort with a <b>level curve</b>. A common design: reaching level L needs <code>base × (L − 1)²</code> total experience, so each level costs more than the last. Inverting it gives the level for any xp: <code>level = 1 + floor(√(xp / base))</code>. The threshold for the next level is <code>base × level²</code>, so xp still needed is that minus xp. Designers tune the curve with one number, <code>base</code>.',
    ex: 'base 100: level 2 at 100 xp, level 3 at 400, level 4 at 900. At 150 xp: level 2, next threshold 400 → 250 to go',
    warn: 'Test the boundaries: at exactly 400 xp you are already level 3.',
    key: 'level = 1 + ⌊√(xp / base)⌋',
    task: 'return [level, xpToNextLevel].',
    t: [[0, 100, [1, 100]], [99, 100, [1, 1]], [100, 100, [2, 300]], [150, 100, [2, 250]], [400, 100, [3, 500]], [899, 100, [3, 1]]],
    jsSol: `const level = 1 + Math.floor(Math.sqrt(xp / base));
return [level, base * level * level - xp];`,
    pySol: `import math
level = 1 + math.floor(math.sqrt(xp / base))
return [level, base * level * level - xp]`,
    hint: 'level = 1 + floor(sqrt(xp / base)); next threshold = base * level * level; subtract xp.' });

  G({ title: 'Coyote time', js: 'coyoteJump', py: 'coyote_jump', params: 'leftGround, press, coyote',
    idea: '<b>Coyote time</b> (named after the cartoon coyote who hangs in the air after running off a cliff) is a few milliseconds after leaving a ledge during which a jump press still works. Players feel the game is fair because human timing is never perfect. It costs one subtraction: the jump is allowed if <code>press − leftGround ≤ coyote</code>. A press <i>before</i> leaving the ground (negative difference) is simply a normal jump.',
    ex: 'left the ledge at 100 ms, coyote window 100 ms: a press at 150 works, at 250 does not',
    warn: 'The boundary counts: a press exactly at the end of the window still works.',
    key: 'press − leftGround ≤ coyote',
    task: 'times are in milliseconds; return true if the jump is allowed.',
    t: [[100, 150, 100, true], [100, 250, 100, false], [100, 200, 100, true], [100, 90, 100, true], [0, 101, 100, false]],
    jsSol: `return press - leftGround <= coyote;`,
    pySol: `return press - left_ground <= coyote`,
    hint: 'One comparison: press - leftGround <= coyote.' });

  G({ title: 'Input buffering', js: 'inputBuffered', py: 'input_buffered', params: 'press, land, buffer',
    idea: '<b>Input buffering</b> is the partner of coyote time. If the player presses jump a moment <i>before</i> landing, the game remembers the press for a short window and jumps as soon as they touch the ground. Without it, a perfectly reasonable early press feels ignored. The check is: the press happened no later than the landing and no earlier than <code>buffer</code> ms before it.',
    ex: 'land at 500 ms with a 100 ms buffer: a press at 450 counts; 350 is too early; 520 is after landing (a normal press, not buffered)',
    warn: 'A press after landing is not a buffered press: it must satisfy 0 ≤ land − press ≤ buffer.',
    key: '0 ≤ land − press ≤ buffer',
    task: 'times are in milliseconds; return true if the press should still be remembered at the moment of landing.',
    t: [[450, 500, 100, true], [350, 500, 100, false], [520, 500, 100, false], [500, 500, 100, true], [400, 500, 100, true]],
    jsSol: `const d = land - press;
return d >= 0 && d <= buffer;`,
    pySol: `d = land - press
return 0 <= d <= buffer`,
    hint: 'd = land - press; return true when 0 <= d <= buffer.' });
})();

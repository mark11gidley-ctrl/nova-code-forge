/* ===================== Game Programming (Nova Code Forge 20.0) =====================
   The maths and data structures every game studio expects: vectors, collision, timing, state machines, pooling,
   random numbers, pathfinding, spatial hashing, entity-component systems, netcode interpolation. JavaScript AND Python. */
(() => {
  const F = window.__F199;
  const G = o => F(Object.assign({ track: 'Game Programming', pre: 'gm-' }, o));

  G({ title: 'Movement and delta time', js: 'stepPosition', py: 'step_position', params: 'pos, vel, dt',
    idea: '<b>Delta time</b> (<code>dt</code>) is how many seconds the last frame took. Velocity is “units per second”, so movement this frame is <code>velocity × dt</code>. If you instead move a fixed amount per frame, the game runs twice as fast on a 120 Hz screen as on a 60 Hz one. A position or velocity is a <b>vector</b>: a list of numbers, one per axis.',
    ex: 'pos [0, 0], vel [10, 0] (10 units per second), dt 0.5 → [5, 0]',
    warn: 'Mixing units: velocity in units per second needs dt in <i>seconds</i>, not milliseconds.',
    key: 'new position = position + velocity × dt.',
    task: 'return the new position [x, y] after dt seconds.',
    t: [[[0, 0], [10, 0], 0.5, [5, 0]], [[1, 1], [-2, 4], 0.25, [0.5, 2]], [[3, 3], [0, 0], 1, [3, 3]]],
    jsSol: 'return [pos[0] + vel[0] * dt, pos[1] + vel[1] * dt];',
    pySol: 'return [pos[0] + vel[0] * dt, pos[1] + vel[1] * dt]',
    hint: 'Add velocity times dt to each axis.' });

  G({ title: 'Lerp: blending between values', js: 'lerp', py: 'lerp', params: 'a, b, t',
    idea: '<b>Linear interpolation</b> blends two values: at <code>t = 0</code> you get a, at <code>t = 1</code> you get b, at 0.5 the middle. The formula is <code>a + (b - a) × t</code>. It drives animation, camera follow, colour fades and network smoothing. Values of t outside 0..1 <i>extrapolate</i> past the ends.',
    ex: 'lerp(10, 20, 0.25) = 10 + (20 - 10) × 0.25 = 12.5',
    warn: 'Writing <code>a × (1 - t) + b × t</code> is the same in theory; the form above is exact at t = 1 more often and is the one engines use.',
    key: 'lerp(a, b, t) = a + (b − a) × t.',
    task: 'return the blend of a and b at t (do not clamp t).',
    t: [[0, 10, 0.5, 5], [10, 20, 0.25, 12.5], [5, 5, 0.9, 5], [0, 100, 1.5, 150]],
    jsSol: 'return a + (b - a) * t;', pySol: 'return a + (b - a) * t',
    hint: 'a + (b - a) * t' });

  G({ title: 'Clamp and remap', js: 'remap', py: 'remap', params: 'v, inMin, inMax, outMin, outMax',
    idea: '<b>Remapping</b> converts a value from one range to another: a health bar from 0–200 HP to 0–100 pixels, a joystick from −1..1 to a speed. Work out how far v is through the input range (<code>t</code>), <b>clamp</b> t into 0..1 so it cannot overshoot, then lerp into the output range. The output range may run backwards.',
    ex: 'remap(5, 0, 10, 0, 100) → t = 0.5 → 50\nremap(15, 0, 10, 0, 100) → t = 1.5 clamped to 1 → 100',
    warn: 'Clamp t, not the final value: it keeps the code correct when outMin &gt; outMax.',
    key: 't = (v − inMin) / (inMax − inMin); clamp it; then lerp.',
    task: 'return v remapped from [inMin, inMax] to [outMin, outMax], clamped to the output range.',
    t: [[5, 0, 10, 0, 100, 50], [0.25, 0, 1, 10, 20, 12.5], [-5, 0, 10, 0, 100, 0], [15, 0, 10, 0, 100, 100], [50, 0, 100, 200, 100, 150]],
    jsSol: `const t = Math.min(1, Math.max(0, (v - inMin) / (inMax - inMin)));
return outMin + (outMax - outMin) * t;`,
    pySol: `t = min(1, max(0, (v - in_min) / (in_max - in_min)))
return out_min + (out_max - out_min) * t`,
    hint: 'Compute t, clamp it to [0, 1] with min and max, then outMin + (outMax - outMin) * t.' });

  G({ title: 'Smoothstep: easing', js: 'smoothstep', py: 'smoothstep', params: 'edge0, edge1, x',
    idea: '<b>Easing</b> makes motion feel natural by changing speed instead of using a constant rate. <b>Smoothstep</b> turns a straight 0→1 ramp into an S-curve that starts and ends gently: with <code>t</code> clamped to 0..1, the result is <code>t × t × (3 − 2t)</code>. Shaders, animation curves and UI transitions use it.',
    ex: 'smoothstep(0, 4, 1): t = 0.25 → 0.0625 × (3 − 0.5) = 0.15625\n(a straight ramp would give 0.25: smoothstep starts slower)',
    warn: 'Forgetting to clamp t gives values outside 0..1 when x is outside the edges.',
    key: 'Ease = reshape t before you lerp.',
    task: 'return the smoothstep value of x between edge0 and edge1 (0 at or below edge0, 1 at or above edge1).',
    t: [[0, 10, 5, 0.5], [0, 10, 0, 0], [0, 10, 20, 1], [0, 4, 1, 0.15625]],
    jsSol: `const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
return t * t * (3 - 2 * t);`,
    pySol: `t = min(1, max(0, (x - edge0) / (edge1 - edge0)))
return t * t * (3 - 2 * t)`,
    hint: 'Clamp t = (x - edge0) / (edge1 - edge0) into [0, 1], then return t*t*(3 - 2*t).' });

  G({ title: 'Dot product: is it in front of me?', js: 'inFront', py: 'in_front', params: 'forward, toTarget',
    idea: 'The <b>dot product</b> of two vectors is <code>ax × bx + ay × by</code>. It measures how much they point the same way: positive = roughly the same direction, 0 = at right angles, negative = opposite. Games use it for “is the enemy in front of me?”, field-of-view checks and lighting (surface facing a light).',
    ex: 'forward [1, 0] (facing right), target at [5, 3] → dot = 5 → in front\ntarget at [-2, 1] → dot = −2 → behind',
    warn: 'The vectors do not need the same length for the <i>sign</i> to be meaningful; normalise them if you need the actual angle.',
    key: 'dot &gt; 0 in front, 0 sideways, &lt; 0 behind.',
    task: 'return true if the target direction is in front of the forward direction (dot product strictly greater than 0).',
    t: [[[1, 0], [5, 0], true], [[1, 0], [-5, 0], false], [[0, 1], [1, 0], false], [[1, 1], [2, 1], true]],
    jsSol: 'return forward[0] * toTarget[0] + forward[1] * toTarget[1] > 0;',
    pySol: 'return forward[0] * to_target[0] + forward[1] * to_target[1] > 0',
    hint: 'Compute fx*tx + fy*ty and test > 0.' });

  G({ title: 'Range checks without a square root', js: 'inRange', py: 'in_range', params: 'a, b, radius',
    idea: 'Distance is <code>√(dx² + dy²)</code>, and square roots are comparatively slow, which matters when you test thousands of pairs per frame. But comparing <code>distance ≤ radius</code> is the same as comparing <code>distance² ≤ radius²</code> (both sides are non-negative). So skip the root.',
    ex: 'a [0, 0], b [3, 4]: dx² + dy² = 25. radius 5 → 25 ≤ 25 ✓ (distance exactly 5)',
    warn: 'Square the <i>radius</i> too. Comparing squared distance with the plain radius is a very common bug.',
    key: 'Compare squared distances; take a square root only when you need the real number.',
    task: 'return true if points a and b are at most radius apart (touching counts).',
    t: [[[0, 0], [3, 4], 5, true], [[0, 0], [3, 4], 4.9, false], [[1, 1], [1, 1], 0, true], [[-3, 0], [0, 4], 5, true]],
    jsSol: `const dx = a[0] - b[0], dy = a[1] - b[1];
return dx * dx + dy * dy <= radius * radius;`,
    pySol: `dx, dy = a[0] - b[0], a[1] - b[1]
return dx * dx + dy * dy <= radius * radius`,
    hint: 'dx*dx + dy*dy <= radius*radius' });

  G({ title: 'Box collision (AABB)', js: 'aabbOverlap', py: 'aabb_overlap', params: 'a, b',
    idea: 'An <b>AABB</b> (axis-aligned bounding box) is a rectangle that does not rotate: <code>{x, y, w, h}</code> with (x, y) the top-left corner. Two boxes overlap only if they overlap on <b>both</b> axes. On one axis, they overlap when each starts before the other ends. This is the cheapest collision test and the first one engines run (“broad phase”).',
    ex: 'a {0,0,10,10} and b {5,5,10,10} overlap on x (5 &lt; 10) and y (5 &lt; 10) → true\nb at x = 10 only touches a’s edge → not overlapping',
    warn: 'Use strict &lt;, not &lt;=, if boxes that merely touch should not count.',
    key: 'Overlap on x AND overlap on y.',
    task: 'a and b are objects (dictionaries) with x, y, w, h. Return true if their interiors overlap (touching edges do not count).',
    t: [[{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }, true], [{ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 }, false], [{ x: 0, y: 0, w: 4, h: 4 }, { x: 20, y: 20, w: 4, h: 4 }, false], [{ x: 0, y: 0, w: 10, h: 10 }, { x: 2, y: 2, w: 3, h: 3 }, true]],
    jsSol: 'return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;',
    pySol: 'return a["x"] < b["x"] + b["w"] and b["x"] < a["x"] + a["w"] and a["y"] < b["y"] + b["h"] and b["y"] < a["y"] + a["h"]',
    hint: 'a.x < b.x + b.w and b.x < a.x + a.w, and the same for y.' });

  G({ title: 'Circle vs box collision', js: 'circleHitsRect', py: 'circle_hits_rect', params: 'circle, rect',
    idea: 'To test a circle against a box, find the point of the box <b>closest</b> to the circle’s centre: clamp the centre’s x into the box’s x-range and the centre’s y into its y-range. If that closest point is closer than the radius, they overlap. Clamping handles the face and corner cases with one formula. Compare squared distances.',
    ex: 'circle (0,0) r 5, box x 3..7, y 0..4 → closest point (3, 0) → distance 3 &lt; 5 → hit',
    warn: 'If the centre is inside the box the closest point is the centre itself (distance 0): that correctly counts as a hit.',
    key: 'Clamp the centre into the box to get the closest point.',
    task: 'circle is {x, y, r}, rect is {x, y, w, h} (top-left corner). Return true if the circle overlaps the rectangle (touching exactly does not count).',
    t: [[{ x: 0, y: 0, r: 5 }, { x: 3, y: 0, w: 4, h: 4 }, true], [{ x: 0, y: 0, r: 3 }, { x: 3, y: 0, w: 4, h: 4 }, false], [{ x: 5, y: 5, r: 1 }, { x: 0, y: 0, w: 10, h: 10 }, true], [{ x: 0, y: 0, r: 5 }, { x: 3, y: 4, w: 2, h: 2 }, false], [{ x: 0, y: 0, r: 6 }, { x: 3, y: 4, w: 2, h: 2 }, true]],
    jsSol: `const cx = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
const cy = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));
const dx = circle.x - cx, dy = circle.y - cy;
return dx * dx + dy * dy < circle.r * circle.r;`,
    pySol: `cx = max(rect["x"], min(circle["x"], rect["x"] + rect["w"]))
cy = max(rect["y"], min(circle["y"], rect["y"] + rect["h"]))
dx, dy = circle["x"] - cx, circle["y"] - cy
return dx * dx + dy * dy < circle["r"] * circle["r"]`,
    hint: 'closest = clamp(centre, box min, box max) on each axis; then compare squared distance with r*r using <.' });

  G({ title: 'Which way am I facing?', js: 'facingAngle', py: 'facing_angle', params: 'origin, to',
    idea: '<b>atan2(dy, dx)</b> gives the angle of a direction in radians, in the range −π..π, and handles every quadrant (plain <code>atan(dy/dx)</code> does not, and divides by zero when dx = 0). Convert radians to degrees with <code>× 180 / π</code>. Angles that go negative are usually wrapped into 0..360 with <code>((a % 360) + 360) % 360</code>.',
    ex: 'from [0, 0] to [0, 1] (straight “up”) → 90°\nfrom [0, 0] to [0, −1] → −90° → wrapped to 270°',
    warn: 'The argument order is <code>atan2(y, x)</code>: y first.',
    key: 'Use atan2 for angles, then wrap into your preferred range.',
    task: 'return the angle in whole degrees (rounded), measured counter-clockwise from the +x direction, wrapped into 0..359, from the first point to the second. (y increases upwards.)',
    t: [[[0, 0], [1, 0], 0], [[0, 0], [0, 1], 90], [[0, 0], [-1, 0], 180], [[0, 0], [0, -1], 270], [[2, 2], [3, 3], 45], [[0, 0], [-1, -1], 225]],
    jsSol: `const deg = Math.atan2(to[1] - origin[1], to[0] - origin[0]) * 180 / Math.PI;
return Math.round(((deg % 360) + 360) % 360) % 360;`,
    pySol: `import math
deg = math.atan2(to[1] - origin[1], to[0] - origin[0]) * 180 / math.pi
return round(((deg % 360) + 360) % 360) % 360`,
    hint: 'atan2(dy, dx) → degrees → wrap with ((d % 360) + 360) % 360 → round.' });

  G({ title: 'Fixed timestep loop', js: 'stepsPerFrame', py: 'steps_per_frame', params: 'frames, step',
    idea: 'Physics behaves best with a <b>fixed timestep</b> (for example 10 ms) so results do not depend on the frame rate. The loop keeps an <b>accumulator</b>: add each frame’s elapsed time, then run as many fixed steps as fit, subtracting the step each time. Rendering then happens once per frame with whatever time is left over. (Real engines also cap the steps per frame to avoid the “spiral of death” on slow machines.)',
    ex: 'step 10 ms, frames of 16, 16, 16 ms:\nacc 16 → 1 step (6 left) · 22 → 2 steps (2 left) · 18 → 1 step (8 left)',
    warn: 'Do not throw away the remainder: leftover time carries over to the next frame.',
    key: 'accumulator += frame time; while accumulator ≥ step: update, accumulator −= step.',
    task: 'frames is a list of frame durations in milliseconds (whole numbers). Return a list with the number of fixed steps run on each frame.',
    t: [[[16, 16, 16], 10, [1, 2, 1]], [[5, 5, 5], 10, [0, 1, 0]], [[100], 10, [10]], [[], 10, []]],
    jsSol: `let acc = 0;
return frames.map(f => {
  acc += f;
  let n = 0;
  while (acc >= step) { acc -= step; n++; }
  return n;
});`,
    pySol: `acc = 0
out = []
for f in frames:
    acc += f
    n = 0
    while acc >= step:
        acc -= step
        n += 1
    out.append(n)
return out`,
    hint: 'Keep acc across frames; add the frame time; count how many times you can subtract step.' });

  G({ title: 'Finite state machine (enemy AI)', js: 'runAi', py: 'run_ai', params: 'events',
    idea: 'A <b>finite state machine</b> has a current <i>state</i> and a table of <i>transitions</i>: “in state S, on event E, go to state T”. Events that the current state does not list are ignored. Table-driven machines are easy to read, test and extend, and they power enemy AI, animation controllers and menus. States: <code>idle</code>, <code>chase</code>, <code>attack</code>, <code>dead</code>.',
    ex: 'idle --seePlayer→ chase --inRange→ attack --outOfRange→ chase --lostPlayer→ idle\nany living state --die→ dead (and dead ignores everything)',
    warn: 'An unknown event in a state must leave the state unchanged, not crash.',
    key: 'Data (a transition table) beats a tangle of if-statements.',
    task: 'start in <code>idle</code>. Transitions: idle+seePlayer→chase · chase+lostPlayer→idle · chase+inRange→attack · attack+outOfRange→chase · idle/chase/attack+die→dead. Return the list of states after each event.',
    t: [[['seePlayer', 'inRange', 'outOfRange', 'lostPlayer'], ['chase', 'attack', 'chase', 'idle']], [['inRange'], ['idle']], [['seePlayer', 'die', 'seePlayer'], ['chase', 'dead', 'dead']], [[], []]],
    jsSol: `const table = {
  idle: { seePlayer: 'chase', die: 'dead' },
  chase: { lostPlayer: 'idle', inRange: 'attack', die: 'dead' },
  attack: { outOfRange: 'chase', die: 'dead' },
  dead: {},
};
let state = 'idle';
return events.map(e => (state = table[state][e] ?? state));`,
    pySol: `table = {
    "idle": {"seePlayer": "chase", "die": "dead"},
    "chase": {"lostPlayer": "idle", "inRange": "attack", "die": "dead"},
    "attack": {"outOfRange": "chase", "die": "dead"},
    "dead": {},
}
state = "idle"
out = []
for e in events:
    state = table[state].get(e, state)
    out.append(state)
return out`,
    hint: 'Build a dictionary of dictionaries; look up table[state][event], falling back to the current state.' });

  G({ title: 'Cooldown timers', js: 'fireResults', py: 'fire_results', params: 'presses, cooldown',
    idea: 'An ability with a <b>cooldown</b> can fire only if enough time has passed since it last <i>fired</i> (not since the last button press). Store one number: <code>lastFired</code>. This is cheaper and simpler than a countdown timer per ability, and it works with any clock.',
    ex: 'cooldown 200, presses at 0, 100, 250: fires at 0 ✓; 100 is only 100 later ✗; 250 is 250 after 0 ✓',
    warn: 'Update <code>lastFired</code> only when the ability actually fires.',
    key: 'ready when now − lastFired ≥ cooldown.',
    task: 'presses is an ascending list of times in ms. Return a list of booleans: true if that press fires (the first press always can).',
    t: [[[0, 100, 250, 300, 600], 200, [true, false, true, false, true]], [[0, 0, 0], 100, [true, false, false]], [[50], 1000, [true]], [[], 5, []]],
    jsSol: `let last = -Infinity;
return presses.map(t => {
  if (t - last >= cooldown) { last = t; return true; }
  return false;
});`,
    pySol: `last = float("-inf")
out = []
for t in presses:
    if t - last >= cooldown:
        last = t
        out.append(True)
    else:
        out.append(False)
return out`,
    hint: 'Keep last (start at -infinity). If t - last >= cooldown, fire and set last = t.' });

  G({ title: 'Object pool', js: 'ObjectPool', py: 'ObjectPool', params: '',
    head: { js: 'class ObjectPool', py: 'class ObjectPool' },
    idea: 'Creating and destroying objects (bullets, particles, enemies) every frame makes the memory manager work and can cause <b>stutters</b> (garbage-collection pauses in JavaScript and C#). An <b>object pool</b> creates a fixed number of objects up front and hands them out and takes them back instead. Here the pool tracks <i>slots</i>: <code>acquire()</code> returns the lowest free slot index, <code>release(i)</code> frees it again.',
    ex: 'pool of 2: acquire → 0, acquire → 1, acquire → −1 (full), release(0), acquire → 0',
    warn: 'Reset an object’s state when you take it from the pool: it still holds its old values.',
    key: 'Allocate once, reuse forever.',
    task: '<code>new ObjectPool(size)</code>. <code>acquire()</code> returns the lowest free slot index, or -1 if none is free. <code>release(i)</code> makes slot i free again (returns nothing).',
    starters: { js: 'class ObjectPool {\n  constructor(size) {\n    // your code here\n  }\n  acquire() {}\n  release(i) {}\n}\n', py: 'class ObjectPool:\n    def __init__(self, size):\n        pass  # your code here\n\n    def acquire(self):\n        pass\n\n    def release(self, i):\n        pass\n' },
    t: [{ js: '(p => [p.acquire(), p.acquire(), p.acquire(), p.release(0), p.acquire()])(new ObjectPool(2))', py: '(lambda p: [p.acquire(), p.acquire(), p.acquire(), p.release(0), p.acquire()])(ObjectPool(2))', expect: [0, 1, -1, null, 0] },
      { js: '(p => [p.acquire(), p.acquire(), p.acquire(), p.release(1), p.release(0), p.acquire()])(new ObjectPool(3))', py: '(lambda p: [p.acquire(), p.acquire(), p.acquire(), p.release(1), p.release(0), p.acquire()])(ObjectPool(3))', expect: [0, 1, 2, null, null, 0] },
      { js: 'new ObjectPool(0).acquire()', py: 'ObjectPool(0).acquire()', expect: -1 }],
    jsSol: `class ObjectPool {
  constructor(size) { this.free = new Array(size).fill(true); }
  acquire() {
    const i = this.free.indexOf(true);
    if (i >= 0) this.free[i] = false;
    return i;
  }
  release(i) { this.free[i] = true; }
}
`,
    pySol: `class ObjectPool:
    def __init__(self, size):
        self.free = [True] * size

    def acquire(self):
        if True in self.free:
            i = self.free.index(True)
            self.free[i] = False
            return i
        return -1

    def release(self, i):
        self.free[i] = True
`,
    hint: 'Keep a list of booleans. acquire finds the first True, marks it used and returns its index.' });

  G({ title: 'Seeded random numbers', js: 'parkMiller', py: 'park_miller', params: 'seed, n',
    idea: 'Games often need <b>repeatable</b> randomness: the same seed must give the same “random” world, loot roll or replay on every machine. A <b>pseudo-random generator</b> is a formula that turns the previous number into the next. The classic Park–Miller generator is <code>next = (current × 16807) mod 2147483647</code>. Same seed → same sequence: this is how procedural levels, replays and lock-step multiplayer stay in sync. (Not secure: never use it for passwords or tokens.)',
    ex: 'seed 1 → 16807, 282475249, 1622650073, 984943658, 1144108930, …',
    warn: 'The seed must not be 0 (the sequence would stay at 0). Use a cryptographic generator for anything security-related.',
    key: 'Same seed, same sequence.',
    task: 'return the first n numbers produced from the seed (the seed itself is not included).',
    t: [[1, 5, [16807, 282475249, 1622650073, 984943658, 1144108930]], [1, 0, []], [2, 2, [33614, 564950498]], [16807, 1, [282475249]]],
    jsSol: `const out = [];
let x = seed;
for (let i = 0; i < n; i++) { x = (x * 16807) % 2147483647; out.push(x); }
return out;`,
    pySol: `out = []
x = seed
for _ in range(n):
    x = (x * 16807) % 2147483647
    out.append(x)
return out`,
    hint: 'Repeat n times: x = (x * 16807) % 2147483647 and append x.' });

  G({ title: 'Weighted loot table', js: 'pickLoot', py: 'pick_loot', params: 'table, roll',
    idea: 'A <b>loot table</b> gives each drop a <i>weight</i>. Add up all weights (the total); roll an integer from 0 to total − 1; walk the table subtracting weights until the roll falls inside an item’s slice. Items with bigger weights own bigger slices, so they drop more often. Passing the roll in (instead of calling random inside) makes the function testable and replayable.',
    ex: '[common 70, rare 25, epic 5]: rolls 0–69 common, 70–94 rare, 95–99 epic',
    warn: 'Weights are <i>relative</i>, not percentages: they need not add up to 100.',
    key: 'Walk the cumulative weights until the roll falls in a slice.',
    task: 'table is a list of [name, weight] (whole numbers). roll is a whole number from 0 up to the total weight − 1. Return the name whose slice contains the roll.',
    t: [[[['common', 70], ['rare', 25], ['epic', 5]], 0, 'common'], [[['common', 70], ['rare', 25], ['epic', 5]], 69, 'common'], [[['common', 70], ['rare', 25], ['epic', 5]], 70, 'rare'], [[['common', 70], ['rare', 25], ['epic', 5]], 95, 'epic'], [[['a', 1], ['b', 1]], 1, 'b']],
    jsSol: `for (const [name, weight] of table) {
  if (roll < weight) return name;
  roll -= weight;
}
return null;`,
    pySol: `for name, weight in table:
    if roll < weight:
        return name
    roll -= weight
return None`,
    hint: 'For each [name, weight]: if roll < weight return name, else subtract weight from roll.' });

  G({ title: 'Grid pathfinding with BFS', js: 'pathLength', py: 'path_length', params: 'grid, start, goal',
    idea: 'A tile map is a graph: each free tile connects to its four neighbours. <b>Breadth-first search</b> finds the fewest steps because it explores in rings of distance (see the BFS lesson). Cells are <code>0</code> (free) or <code>1</code> (wall). Positions are <code>[row, column]</code>.',
    ex: 'grid [[0,0,0],[1,1,0],[0,0,0]], from [0,0] to [2,0]: go right, down, down, left, left = 6 steps around the wall',
    warn: 'Mark a cell visited when you <i>queue</i> it. Check the grid bounds before looking at a neighbour.',
    key: 'BFS on a grid = shortest path when every step costs the same.',
    task: 'return the fewest steps from start to goal moving up, down, left or right through free cells, or -1 if the goal cannot be reached.',
    t: [[[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 0], 6], [[[0, 1, 0]], [0, 0], [0, 2], -1], [[[0, 0], [0, 0]], [0, 0], [0, 0], 0], [[[0, 0], [0, 0]], [0, 0], [1, 1], 2]],
    jsSol: `const seen = new Set([start.join()]);
let queue = [[start[0], start[1], 0]];
while (queue.length) {
  const [r, c, d] = queue.shift();
  if (r === goal[0] && c === goal[1]) return d;
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length) continue;
    if (grid[nr][nc] === 1 || seen.has(nr + ',' + nc)) continue;
    seen.add(nr + ',' + nc);
    queue.push([nr, nc, d + 1]);
  }
}
return -1;`,
    pySol: `from collections import deque
seen = {tuple(start)}
queue = deque([(start[0], start[1], 0)])
while queue:
    r, c, d = queue.popleft()
    if (r, c) == tuple(goal):
        return d
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if nr < 0 or nc < 0 or nr >= len(grid) or nc >= len(grid[0]):
            continue
        if grid[nr][nc] == 1 or (nr, nc) in seen:
            continue
        seen.add((nr, nc))
        queue.append((nr, nc, d + 1))
return -1`,
    hint: 'Queue of (row, col, distance); skip walls, out-of-bounds and visited cells; return the distance when you reach the goal.' });

  G({ title: 'A* search', js: 'astarSteps', py: 'astar_steps', params: 'grid, start, goal',
    idea: '<b>A*</b> (“A-star”) is the pathfinding algorithm in most games. Like Dijkstra it expands the cheapest node first, but it ranks nodes by <code>f = g + h</code>: <code>g</code> is the cost so far and <code>h</code> is a <b>heuristic</b>, an optimistic guess of the cost remaining. On a 4-direction grid the Manhattan distance <code>|Δrow| + |Δcol|</code> never overestimates, so A* stays optimal while searching far fewer cells than BFS. Production code keeps the open list in a heap; this exercise scans it for the smallest f.',
    ex: 'From [0,0] to [4,0] with a wall in between, the best route is 12 steps; A* is drawn toward the goal instead of spreading in all directions.',
    warn: 'A heuristic that <i>over</i>estimates can make A* return a longer-than-best path.',
    key: 'f = g + h: cost so far plus an optimistic estimate of what is left.',
    task: 'same grid and rules as the BFS lesson (0 free, 1 wall, [row, column]). Return the number of steps on the shortest path, or -1 if there is none.',
    t: [[[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 0], 6], [[[0, 1, 0]], [0, 0], [0, 2], -1], [[[0, 0], [0, 0]], [0, 0], [1, 1], 2], [[[0, 0, 0, 0, 0], [1, 1, 1, 1, 0], [0, 0, 0, 0, 0], [0, 1, 1, 1, 1], [0, 0, 0, 0, 0]], [0, 0], [4, 0], 12]],
    jsSol: `const h = (r, c) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);
const best = new Map([[start.join(), 0]]);
let open = [[start[0], start[1]]];
const closed = new Set();
while (open.length) {
  let bi = 0;
  for (let i = 1; i < open.length; i++) {
    const a = open[i], b = open[bi];
    if (best.get(a.join()) + h(a[0], a[1]) < best.get(b.join()) + h(b[0], b[1])) bi = i;
  }
  const [r, c] = open.splice(bi, 1)[0];
  const g = best.get(r + ',' + c);
  if (r === goal[0] && c === goal[1]) return g;
  closed.add(r + ',' + c);
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nr = r + dr, nc = c + dc, key = nr + ',' + nc;
    if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length || grid[nr][nc] === 1 || closed.has(key)) continue;
    if (!best.has(key) || g + 1 < best.get(key)) {
      if (!best.has(key)) open.push([nr, nc]);
      best.set(key, g + 1);
    }
  }
}
return -1;`,
    pySol: `def h(r, c):
    return abs(r - goal[0]) + abs(c - goal[1])
best = {tuple(start): 0}
open_list = [tuple(start)]
closed = set()
while open_list:
    cur = min(open_list, key=lambda p: best[p] + h(*p))
    open_list.remove(cur)
    r, c = cur
    g = best[cur]
    if (r, c) == tuple(goal):
        return g
    closed.add(cur)
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if nr < 0 or nc < 0 or nr >= len(grid) or nc >= len(grid[0]) or grid[nr][nc] == 1 or (nr, nc) in closed:
            continue
        if (nr, nc) not in best or g + 1 < best[(nr, nc)]:
            if (nr, nc) not in best:
                open_list.append((nr, nc))
            best[(nr, nc)] = g + 1
return -1`,
    hint: 'Open list of cells; always pop the one with the smallest g + Manhattan distance; update neighbours’ g; stop at the goal.' });

  G({ title: 'Spatial hash: who is nearby?', js: 'bucketCounts', py: 'bucket_counts', params: 'points, cell',
    idea: 'Checking every object against every other costs O(n²). A <b>spatial hash</b> cuts the world into square cells of a fixed size and files each object under its cell, using <code>floor(x / cell)</code> and <code>floor(y / cell)</code>. To find neighbours, look only in the object’s own cell and the adjacent ones. Collision, AI perception and particle systems all use this idea.',
    ex: 'cell size 10: point [12, 3] belongs to cell (1, 0) → key "1,0"',
    warn: 'Use <i>floor</i>, not truncation: −1 belongs to cell −1, not cell 0.',
    key: 'Turn position into a cell key, then group by key.',
    task: 'return an object (dictionary) mapping the cell key <code>"cx,cy"</code> to how many points fall in that cell, with keys in order of first appearance.',
    t: [[[[1, 1], [2, 2], [11, 1], [12, 3], [25, 25]], 10, { '0,0': 2, '1,0': 2, '2,2': 1 }], [[[-1, -1], [1, 1]], 10, { '-1,-1': 1, '0,0': 1 }], [[], 10, {}], [[[5, 5], [5, 5]], 5, { '1,1': 2 }]],
    jsSol: `const out = {};
for (const [x, y] of points) {
  const key = Math.floor(x / cell) + ',' + Math.floor(y / cell);
  out[key] = (out[key] || 0) + 1;
}
return out;`,
    pySol: `out = {}
for x, y in points:
    key = f"{x // cell},{y // cell}"
    out[key] = out.get(key, 0) + 1
return out`,
    hint: 'key = floor(x / cell) + "," + floor(y / cell); count with a dictionary.' });

  G({ title: 'Entity-component systems', js: 'moveSystem', py: 'move_system', params: 'entities, dt',
    idea: 'An <b>ECS</b> (entity-component-system) separates <i>data</i> from <i>behaviour</i>. An entity is just an id; components are plain data (<code>pos</code>, <code>vel</code>, <code>health</code>…); a <b>system</b> is a function that processes every entity having the components it needs. Adding a behaviour = adding a component, not editing a class tree. Engines such as Unity DOTS, Bevy and Flecs are built on it, and it is cache-friendly for thousands of entities.',
    ex: '{id 1: pos, vel} moves · {id 2: pos only} stays · {id 3: vel only} has nowhere to move',
    warn: 'Return <i>new</i> objects rather than editing the inputs in place; it keeps systems predictable.',
    key: 'Systems act on whatever entities have the right components.',
    task: 'entities is a list of objects (dictionaries) that may contain <code>pos</code> [x, y] and <code>vel</code> [vx, vy]. Return a new list where every entity with BOTH has its pos advanced by vel × dt; all others are unchanged.',
    t: [[[{ id: 1, pos: [0, 0], vel: [2, 1] }, { id: 2, pos: [5, 5] }, { id: 3, vel: [1, 1] }], 0.5, [{ id: 1, pos: [1, 0.5], vel: [2, 1] }, { id: 2, pos: [5, 5] }, { id: 3, vel: [1, 1] }]], [[], 1, []], [[{ id: 9, pos: [1, 1], vel: [0, -1] }], 2, [{ id: 9, pos: [1, -1], vel: [0, -1] }]]],
    jsSol: `return entities.map(e => e.pos && e.vel ? { ...e, pos: [e.pos[0] + e.vel[0] * dt, e.pos[1] + e.vel[1] * dt] } : e);`,
    pySol: `return [{**e, "pos": [e["pos"][0] + e["vel"][0] * dt, e["pos"][1] + e["vel"][1] * dt]} if "pos" in e and "vel" in e else e for e in entities]`,
    hint: 'Map over the entities; if it has both pos and vel, return a copy with the new pos.' });

  G({ title: 'Inventory stacking', js: 'addItem', py: 'add_item', params: 'inventory, name, qty, maxStack',
    idea: 'Inventories store <b>stacks</b>: [item name, count] with a maximum per stack. Adding items means <i>first topping up</i> existing partial stacks of that item, then creating new stacks for what is left. Small rules like this are where games hide bugs (lost items, duplicated items), so they are ideal for tests.',
    ex: 'arrows [["arrow", 9]], add 20 with max stack 10 → [["arrow",10],["arrow",10],["arrow",9]]',
    warn: 'Do not modify the original inventory list; build and return a new one.',
    key: 'Fill the existing stacks first, then open new ones.',
    task: 'inventory is a list of [name, count] slots (unlimited slots). Return a new inventory after adding qty of name: top up existing stacks of that name in order, then append new stacks of at most maxStack.',
    t: [[[], 'potion', 5, 3, [['potion', 3], ['potion', 2]]], [[['potion', 2]], 'potion', 3, 3, [['potion', 3], ['potion', 2]]], [[['sword', 1]], 'arrow', 4, 10, [['sword', 1], ['arrow', 4]]], [[['arrow', 9]], 'arrow', 20, 10, [['arrow', 10], ['arrow', 10], ['arrow', 9]]]],
    jsSol: `const inv = inventory.map(([n, c]) => [n, c]);
for (const slot of inv) {
  if (qty > 0 && slot[0] === name && slot[1] < maxStack) {
    const add = Math.min(qty, maxStack - slot[1]);
    slot[1] += add; qty -= add;
  }
}
while (qty > 0) {
  const add = Math.min(qty, maxStack);
  inv.push([name, add]); qty -= add;
}
return inv;`,
    pySol: `inv = [[n, c] for n, c in inventory]
for slot in inv:
    if qty > 0 and slot[0] == name and slot[1] < max_stack:
        add = min(qty, max_stack - slot[1])
        slot[1] += add
        qty -= add
while qty > 0:
    add = min(qty, max_stack)
    inv.append([name, add])
    qty -= add
return inv`,
    hint: 'Copy the slots. Loop once to top up partial stacks of the same name, then append new stacks until qty is 0.' });

  G({ title: 'World to screen coordinates', js: 'worldToScreen', py: 'world_to_screen', params: 'p, cam, zoom, w, h',
    idea: 'Game objects live in <b>world space</b>; the screen shows only part of it. A 2-D camera is a centre point plus a zoom. To draw something: subtract the camera position (so the camera becomes the origin), multiply by the zoom, then add half the screen size (so the camera sits in the middle of the screen). Cameras, minimaps and mouse picking all use this transform (and its inverse).',
    ex: 'camera at [100, 50], zoom 2, screen 800×600: world point [110, 50] → (10 × 2) + 400 = 420, (0 × 2) + 300 = 300',
    warn: 'Mouse picking needs the <i>inverse</i>: subtract half the screen, divide by the zoom, add the camera.',
    key: 'screen = (world − camera) × zoom + screen centre.',
    task: 'return the screen position [x, y] of world point p, for a camera at cam, the given zoom and a screen w × h (y direction is the same in both spaces).',
    t: [[[100, 50], [100, 50], 2, 800, 600, [400, 300]], [[110, 50], [100, 50], 2, 800, 600, [420, 300]], [[0, 0], [0, 0], 1, 800, 600, [400, 300]], [[96, 48], [100, 50], 0.5, 800, 600, [398, 299]]],
    jsSol: 'return [(p[0] - cam[0]) * zoom + w / 2, (p[1] - cam[1]) * zoom + h / 2];',
    pySol: 'return [(p[0] - cam[0]) * zoom + w / 2, (p[1] - cam[1]) * zoom + h / 2]',
    hint: '(p - cam) * zoom + size / 2 on each axis.' });

  G({ title: 'Collision layers with bit flags', js: 'canCollide', py: 'can_collide', params: 'a, b',
    idea: 'Not everything should collide with everything: a player’s bullet must not hit the player. Engines give every object a <b>layer</b> (which group it belongs to) and a <b>mask</b> (which layers it wants to hit), both stored as bit flags in one integer. With layers PLAYER = 1, ENEMY = 2, WALL = 4, BULLET = 8, a mask of 6 means “enemies and walls”. Test with bitwise AND: <code>a.mask &amp; b.layer</code> is non-zero when a wants to hit b’s layer.',
    ex: 'player {layer 1, mask 6} vs enemy {layer 2, mask 1}: 6 &amp; 2 = 2 ≠ 0 and 1 &amp; 1 = 1 ≠ 0 → they collide',
    warn: 'Use <code>&amp;</code> (bitwise AND), not <code>&amp;&amp;</code> (logical AND).',
    key: 'Pack many yes/no flags in one integer; test with &amp;.',
    task: 'a and b are objects (dictionaries) with whole-number <code>layer</code> and <code>mask</code>. Return true only if each one’s mask includes the other’s layer.',
    t: [[{ layer: 1, mask: 6 }, { layer: 2, mask: 1 }, true], [{ layer: 8, mask: 2 }, { layer: 1, mask: 8 }, false], [{ layer: 2, mask: 2 }, { layer: 2, mask: 2 }, true], [{ layer: 4, mask: 0 }, { layer: 1, mask: 4 }, false]],
    jsSol: 'return (a.mask & b.layer) !== 0 && (b.mask & a.layer) !== 0;',
    pySol: 'return (a["mask"] & b["layer"]) != 0 and (b["mask"] & a["layer"]) != 0',
    hint: '(a.mask & b.layer) != 0 and (b.mask & a.layer) != 0' });

  G({ title: 'Network interpolation', js: 'interpolate', py: 'interpolate', params: 'snapshots, t',
    idea: 'An online game receives <b>snapshots</b> of other players only a few times per second, as [time, position]. Drawing each one the moment it arrives looks jerky. Instead, render slightly in the past and <b>interpolate</b> between the two snapshots around the render time: find the pair (t0, x0) and (t1, x1) with t0 ≤ t ≤ t1, then blend by <code>(t − t0) / (t1 − t0)</code>. Before the first or after the last snapshot, hold the nearest value.',
    ex: '[[0, 0], [10, 100]] at t = 2.5 → 25',
    warn: 'Snapshots must be sorted by time. Guard against a zero-length interval (t1 = t0).',
    key: 'Smooth motion = lerp between the two nearest snapshots.',
    task: 'snapshots is an ascending list of [time, value]. Return the value at time t (clamped to the first/last value outside the range).',
    t: [[[[0, 0], [10, 100]], 2.5, 25], [[[0, 0], [10, 100], [20, 50]], 15, 75], [[[0, 0], [10, 100]], -5, 0], [[[0, 0], [10, 100]], 50, 100], [[[5, 7]], 9, 7]],
    jsSol: `if (t <= snapshots[0][0]) return snapshots[0][1];
for (let i = 1; i < snapshots.length; i++) {
  const [t0, x0] = snapshots[i - 1], [t1, x1] = snapshots[i];
  if (t <= t1) return x0 + (x1 - x0) * ((t - t0) / (t1 - t0));
}
return snapshots[snapshots.length - 1][1];`,
    pySol: `if t <= snapshots[0][0]:
    return snapshots[0][1]
for i in range(1, len(snapshots)):
    t0, x0 = snapshots[i - 1]
    t1, x1 = snapshots[i]
    if t <= t1:
        return x0 + (x1 - x0) * ((t - t0) / (t1 - t0))
return snapshots[-1][1]`,
    hint: 'Find the first snapshot with time ≥ t; blend with the previous one by (t - t0) / (t1 - t0).' });

  G({ title: 'Turn order: a priority scheduler', js: 'schedule', py: 'schedule', params: 'units, n',
    idea: 'Many games decide “who acts next” with a <b>priority queue</b> of events ordered by time: active-time battles, cooldown ticks, delayed spells, timers. Each unit acts every <code>interval</code> time units (at interval, 2 × interval, …). The next actor is always the earliest event; ties are broken the same way every time so the game is deterministic (here, by name).',
    ex: '[["A", 3], ["B", 2]]: B acts at 2, A at 3, B at 4, then A and B both at 6 (A first by name)',
    warn: 'Always define a tie-break; otherwise two machines can disagree about who acts first.',
    key: 'Schedule by (time, tie-break) and always take the earliest.',
    task: 'units is a list of [name, interval]. Return the names of the first n actions, ordered by time and then by name.',
    t: [[[['A', 3], ['B', 2]], 5, ['B', 'A', 'B', 'A', 'B']], [[['A', 1]], 3, ['A', 'A', 'A']], [[['slow', 10], ['fast', 3]], 4, ['fast', 'fast', 'fast', 'slow']], [[], 0, []]],
    jsSol: `const events = [];
for (const [name, interval] of units) for (let k = 1; k <= n; k++) events.push([interval * k, name]);
events.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
return events.slice(0, n).map(e => e[1]);`,
    pySol: `events = []
for name, interval in units:
    for k in range(1, n + 1):
        events.append((interval * k, name))
events.sort()
return [name for _, name in events[:n]]`,
    hint: 'Generate each unit’s first n action times, sort by (time, name), take the first n names.' });

  G({ title: 'Line of sight: Bresenham’s line', js: 'lineCells', py: 'line_cells', params: 'x0, y0, x1, y1',
    idea: 'Which grid cells does a straight line pass through? Roguelikes, strategy games and shooters ask this for line of sight, shots and laser beams. <b>Bresenham’s algorithm</b> draws a line using only integer arithmetic: keep an error term; each step moves one cell in x, in y, or both, depending on which side of the true line you are. If a wall is on the list, the view is blocked.',
    ex: '(0,0) → (3,1): cells (0,0), (1,0), (2,1), (3,1)',
    warn: 'Handle every direction: steps can be +1 or −1 on each axis, and the line can be steeper than 45°.',
    key: 'Integer error accumulation replaces floating-point slope maths.',
    task: 'return the list of [x, y] cells on the line from (x0, y0) to (x1, y1), inclusive, using the standard Bresenham error method (err = dx + dy; step x if 2·err ≥ dy; step y if 2·err ≤ dx).',
    t: [[0, 0, 3, 1, [[0, 0], [1, 0], [2, 1], [3, 1]]], [0, 0, 0, 3, [[0, 0], [0, 1], [0, 2], [0, 3]]], [3, 3, 0, 0, [[3, 3], [2, 2], [1, 1], [0, 0]]], [2, 2, 2, 2, [[2, 2]]]],
    jsSol: `const cells = [];
const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
let err = dx + dy;
for (;;) {
  cells.push([x0, y0]);
  if (x0 === x1 && y0 === y1) break;
  const e2 = 2 * err;
  if (e2 >= dy) { err += dy; x0 += sx; }
  if (e2 <= dx) { err += dx; y0 += sy; }
}
return cells;`,
    pySol: `cells = []
dx, dy = abs(x1 - x0), -abs(y1 - y0)
sx = 1 if x0 < x1 else -1
sy = 1 if y0 < y1 else -1
err = dx + dy
while True:
    cells.append([x0, y0])
    if x0 == x1 and y0 == y1:
        break
    e2 = 2 * err
    if e2 >= dy:
        err += dy
        x0 += sx
    if e2 <= dx:
        err += dx
        y0 += sy
return cells`,
    hint: 'Follow the standard loop: record the cell, stop at the end, then update err and x/y with e2 = 2*err.' });
})();

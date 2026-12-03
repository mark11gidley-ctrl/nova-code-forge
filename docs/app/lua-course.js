/* ===================== Lua course, quizzes and guides (Nova Code Forge 19.1) ===================== */
(() => {
  const mk = (slug, name) => (n, title, body, qs) => LESSONS.push({ id: `course-${slug}-${n}`, track: `Course · ${name}`, title: `${n}. ${title}`, guide: true,
    quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: body + '<p class="info">Read the lesson, then answer the questions and press <b>Check answers</b>. Then practise in the <b>Lua Practice</b> tracks: your code runs right here.</p>' });

  /* ===== Course: Lua Programming ===== */
  const P = mk('lua', 'Lua Programming');
  P(1, 'What Lua is and where it is used', `<p><b>Lua</b> (Portuguese for “moon”) is a small, fast scripting language created in Brazil in 1993. It is designed to be <b>embedded</b> in other programs. You will find it in games (<b>Roblox</b> uses the Lua dialect <b>Luau</b>, plus World of Warcraft add-ons, Garry’s Mod, LÖVE, Defold, Pico-8-style engines), in <b>Neovim</b> configuration, in <b>Nginx/OpenResty</b> web servers, <b>Redis</b> scripts, <b>Wireshark</b> dissectors, routers and many devices.</p><p>The whole language is tiny: a handful of types (<code>nil</code>, boolean, number, string, table, function, thread, userdata) and <b>one</b> data structure, the <b>table</b>. Comments start with <code>--</code>. Try <code>print("Hello, Lua!")</code>.</p>`,
    [['Lua’s main data structure is the…', ['array', 'table', 'class', 'tuple'], 1, 'Tables serve as lists, records, objects and modules.'],
     ['A Lua comment starts with…', ['//', '#', '--', '/*'], 2, 'Two hyphens; --[[ … ]] for blocks.'],
     ['Roblox uses which Lua dialect?', ['LuaJIT', 'Luau', 'Lua 4', 'MoonScript'], 1, 'Luau adds types and speed.']]);
  P(2, 'Variables, numbers and text', `<p>Use <code>local</code> for variables: <code>local score = 10</code>. Without <code>local</code> a variable becomes <b>global</b>, which is usually a bug waiting to happen. Names are case-sensitive. Numbers cover integers and decimals (Lua 5.3 has both); the operators are <code>+ - * / // % ^</code> (<code>/</code> always gives a decimal, <code>//</code> divides whole numbers, <code>^</code> is power).</p><p>Strings use quotes (<code>"hi"</code>, <code>'hi'</code>, or <code>[[long text]]</code>). Join with <code>..</code> (not +): <code>"Score: " .. score</code>. Length is <code>#s</code>. Convert with <code>tostring(n)</code> and <code>tonumber(s)</code> (nil if impossible). Several values at once: <code>local a, b = 1, 2</code>; swap: <code>a, b = b, a</code>.</p>`,
    [['Which joins two strings?', ['+', '..', '&', 'concat only'], 1, 'Lua uses .. for concatenation.'],
     ['What does 7 // 2 give?', ['3.5', '3', '4', '1'], 1, '// is whole-number (floor) division.'],
     ['Variables without local are…', ['private', 'global', 'constant', 'illegal'], 1, 'Globals are shared and easy to misuse.']]);
  P(3, 'Truth, comparisons and decisions', `<p>Only <code>nil</code> and <code>false</code> are false. <b>Everything else is true, including 0 and the empty string</b> (a big difference from many languages). Comparison: <code>== ~= &lt; &gt; &lt;= &gt;=</code>. Logic: <code>and</code>, <code>or</code>, <code>not</code>. They return one of their operands, which gives a handy default: <code>local name = input or "guest"</code>, and a short conditional: <code>local label = hp &gt; 0 and "alive" or "dead"</code>.</p><pre>if score &gt;= 90 then
  print("A")
elseif score &gt;= 80 then
  print("B")
else
  print("keep going")
end</pre>`,
    [['Which value is false in a condition?', ['0', '""', 'nil', '{}'], 2, 'Only nil and false are false.'],
     ['What is "x = a or 5" useful for?', ['A default value when a is nil/false', 'A loop', 'A comment', 'An error'], 0, 'or returns the first true operand.'],
     ['Not-equal in Lua is…', ['!=', '<>', '~=', '=!'], 2, 'The tilde-equals operator.']]);
  P(4, 'Loops', `<p><b>Numeric for:</b> <code>for i = 1, 10 do … end</code> (inclusive; optional step: <code>for i = 10, 1, -1</code>). <b>Generic for:</b> <code>for i, v in ipairs(list) do … end</code> walks a list in order, <code>for k, v in pairs(t) do … end</code> walks every key (order not guaranteed). <b>While:</b> <code>while cond do … end</code> and <b>repeat:</b> <code>repeat … until cond</code> (runs at least once). Leave early with <code>break</code>. Lua has no <code>continue</code>, but <code>goto continue</code> with a label <code>::continue::</code> does the job.</p>`,
    [['for i = 1, 3 do prints how many times?', ['2', '3', '4', 'infinite'], 1, 'The upper limit is included.'],
     ['Which walks a list in order?', ['pairs', 'ipairs', 'next only', 'each'], 1, 'ipairs stops at the first nil.'],
     ['repeat … until runs…', ['at least once', 'never', 'twice', 'only if true first'], 0, 'The test is at the end.']]);
  P(5, 'Functions', `<p><code>function add(a, b) return a + b end</code> or <code>local add = function(a, b) … end</code>. Functions are <b>values</b>: store them in variables and tables, pass them in, return them. They may return <b>several values</b> (<code>return x, y</code>) and take a variable number of arguments with <code>...</code> (<code>select("#", ...)</code> counts them, <code>{...}</code> packs them). Missing arguments are <code>nil</code>. Prefer <code>local function</code> so helpers stay private. Recursion works as you expect, and Lua optimises <b>tail calls</b> so <code>return f(x)</code> does not grow the stack.</p>`,
    [['Can a Lua function return more than one value?', ['No', 'Yes', 'Only two', 'Only numbers'], 1, 'return a, b, c works.'],
     ['What does ... mean in a parameter list?', ['A variable number of arguments', 'a comment', 'a range', 'an error'], 0, 'Varargs.'],
     ['Missing arguments are…', ['0', 'nil', 'errors', 'empty strings'], 1, 'They are filled with nil.']]);
  P(6, 'Tables as lists and records', `<p>A table is created with <code>{}</code>. As a <b>list</b>: <code>local t = {"a", "b", "c"}</code>, indexes start at <b>1</b>, <code>#t</code> is the length, <code>t[#t + 1] = "d"</code> appends. As a <b>record</b>: <code>local p = {name = "Ada", age = 36}</code>, read <code>p.name</code> or <code>p["name"]</code>. Mix both freely; nest tables for structures. Library helpers: <code>table.insert(t, v)</code>, <code>table.insert(t, pos, v)</code>, <code>table.remove(t, pos)</code>, <code>table.sort(t, cmp)</code>, <code>table.concat(t, sep)</code>, <code>table.unpack(t)</code>. Tables are <b>references</b>: <code>b = a</code> does not copy, both names point at one table.</p>`,
    [['In Lua, the first list index is…', ['0', '1', '-1', 'it depends'], 1, 'Lists are 1-based.'],
     ['What does #t give?', ['The number of keys of any table', 'The length of a list', 'The last value', 'The first key'], 1, 'The border (length) of a sequence.'],
     ['After b = a (both tables), changing b…', ['does not affect a', 'also changes a', 'is an error', 'copies a'], 1, 'Tables are shared by reference.']]);
  P(7, 'Strings and patterns', `<p>Strings are immutable and byte-based. Methods use the colon: <code>s:upper()</code>, <code>s:sub(2, 4)</code>, <code>s:rep(3)</code>, <code>s:find("lo")</code>, <code>s:format(…)</code>/<code>string.format("%5.2f", x)</code>. <b>Patterns</b> are Lua’s lightweight cousin of regular expressions: <code>%d</code> digit, <code>%a</code> letter, <code>%w</code> alphanumeric, <code>%s</code> space, <code>%p</code> punctuation, <code>.</code> any character, <code>[abc]</code> set, <code>^</code> and <code>$</code> anchors, quantifiers <code>*</code> (0+), <code>+</code> (1+), <code>-</code> (lazy 0+), <code>?</code> (0/1), and <code>( )</code> captures. Functions: <code>s:match(p)</code>, <code>s:gmatch(p)</code> (iterate), <code>s:gsub(p, repl)</code> (replace; repl may be a string, table or function). Special characters are escaped with <code>%</code> (not a backslash).</p>`,
    [['Which method iterates over all matches?', ['match', 'gmatch', 'find', 'sub'], 1, 'gmatch returns an iterator.'],
     ['In a Lua pattern, %d matches…', ['a digit', 'any letter', 'a space', 'a dot'], 0, '%d is a digit.'],
     ['Escape a special character with…', ['\\', '%', '#', '$'], 1, 'The escape character in patterns is %.']]);
  P(8, 'Scope, closures and modules', `<p><code>local</code> variables live until the end of their block. A function that uses a local from an outer scope keeps it alive: a <b>closure</b>. Closures give private state: <code>local function counter() local n = 0; return function() n = n + 1; return n end end</code>. A <b>module</b> is a file that builds a table of functions and returns it; <code>require("name")</code> loads it once and caches the result. Keep everything <code>local</code> except what the module returns.</p>`,
    [['A closure is…', ['a function with access to variables of its outer scope', 'a loop', 'an error type', 'a table'], 0, 'The captured variables survive.'],
     ['What does require do with a module?', ['Runs it every time', 'Loads it once and caches the result', 'Deletes it', 'Compiles C'], 1, 'Results are cached in package.loaded.'],
     ['Why keep module helpers local?', ['It is required', 'To avoid polluting the global environment', 'For speed only', 'No reason'], 1, 'Globals are shared by everyone.']]);
  P(9, 'Metatables and metamethods', `<p>A <b>metatable</b> customises a table. <code>setmetatable(t, mt)</code> attaches it; <code>getmetatable(t)</code> reads it. Special keys: <code>__index</code> (what to do for a missing key: a table gives inheritance, a function computes a value), <code>__newindex</code> (assignments to missing keys), <code>__call</code> (make the table callable), <code>__tostring</code>, <code>__len</code>, <code>__eq</code>, <code>__lt</code>, <code>__le</code>, <code>__concat</code>, and arithmetic <code>__add</code>, <code>__sub</code>, <code>__mul</code>, <code>__div</code>, <code>__unm</code>. <code>rawget</code>/<code>rawset</code> bypass them. Use them for vectors, fractions, default values, read-only tables and proxies.</p>`,
    [['__index is used when…', ['a key is missing', 'a key is deleted', 'a table is printed', 'a loop ends'], 0, 'It supplies a fallback.'],
     ['Which metamethod makes + work on your objects?', ['__plus', '__add', '__sum', '__concat'], 1, '__add handles +.'],
     ['__tostring is used by…', ['print and tostring', 'only pairs', 'only require', 'nothing'], 0, 'It controls the text form.']]);
  P(10, 'Object-oriented programming', `<p>Lua has no classes; you build them from tables and metatables.</p><pre>local Dog = {}
Dog.__index = Dog
function Dog.new(name) return setmetatable({name = name}, Dog) end
function Dog:speak() return self.name .. " says woof" end
local d = Dog.new("Rex")
print(d:speak())</pre><p><code>obj:method(x)</code> is sugar for <code>obj.method(obj, x)</code>; inside a method <code>self</code> is the object. <b>Inheritance:</b> make the child’s metatable point <code>__index</code> at the parent: <code>setmetatable(Puppy, {__index = Dog})</code>. Prefer composition (objects that contain other objects) when inheritance gets deep.</p>`,
    [['In obj:method(), self is…', ['the module', 'obj', 'nil', 'the class name'], 1, 'The colon passes the object first.'],
     ['Inheritance is set up with…', ['extends', 'a metatable whose __index is the parent', 'import', 'super()'], 1, 'Missing methods are looked up in the parent.'],
     ['Dog.new is typically…', ['a constructor function', 'a loop', 'a comment', 'a string'], 0, 'It builds and returns an object.']]);
  P(11, 'Errors and pcall', `<p>Raise an error with <code>error("message")</code> (add a second argument <code>0</code> to leave out the position). <code>assert(cond, "message")</code> raises if cond is false/nil. Catch errors with <code>pcall(f, ...)</code>: it returns <code>true, results…</code> or <code>false, errorValue</code>. <code>xpcall(f, handler)</code> lets a handler add a traceback (<code>debug.traceback</code>). Errors can be any value, including tables, so you can carry codes and details. Use errors for exceptional situations; for expected failures return <code>nil, "reason"</code>, a very common Lua convention.</p>`,
    [['pcall returns…', ['the value only', 'true plus results, or false plus the error', 'nothing', 'a table always'], 1, 'It never throws.'],
     ['assert(cond, msg) raises when…', ['cond is true', 'cond is false or nil', 'msg is empty', 'always'], 1, 'It checks a condition.'],
     ['A common Lua style for an expected failure is…', ['crash', 'return nil, "reason"', 'exit()', 'print and ignore'], 1, 'Return nil plus a message.']]);
  P(12, 'Iterators, varargs and coroutines', `<p>A <b>generic for</b> calls an iterator function until it returns <code>nil</code>, so you can write your own with a closure. <b>Coroutines</b> are cooperative threads: <code>coroutine.create(f)</code>, <code>coroutine.resume(co, …)</code>, <code>coroutine.yield(…)</code>, <code>coroutine.status(co)</code>, and <code>coroutine.wrap(f)</code> (returns a function that resumes). They suspend in the middle of a function and continue later, perfect for generators, game scripts that “wait”, state machines and cooperative multitasking. Only one runs at a time; nothing is preempted.</p>`,
    [['A coroutine is…', ['an OS thread running in parallel', 'a function that can pause and resume', 'a loop type', 'an error'], 1, 'Cooperative, one at a time.'],
     ['coroutine.yield…', ['ends the program', 'pauses the coroutine and gives control back', 'creates a table', 'prints'], 1, 'Resume continues after it.'],
     ['A generic for stops when the iterator returns…', ['0', 'false only', 'nil', 'an error'], 2, 'nil ends the loop.']]);
  P(13, 'The standard library tour', `<p><b>math:</b> <code>floor ceil abs max min sqrt sin cos pi huge random randomseed tointeger type</code>. <b>string:</b> <code>byte char find format gmatch gsub len lower upper match rep reverse sub</code>. <b>table:</b> <code>concat insert remove sort unpack pack move</code>. <b>os:</b> <code>time date clock getenv</code> (here limited). <b>utf8</b> (5.3): <code>utf8.char</code>, <code>utf8.len</code>, <code>utf8.codepoint</code> for Unicode. <b>Bit operators</b> in 5.3: <code>&amp; | ~ &lt;&lt; &gt;&gt;</code>. Random numbers: <code>math.randomseed(os.time()); math.random(1, 6)</code>. For tests and replays use a seed you choose.</p>`,
    [['Which function rounds down?', ['math.ceil', 'math.floor', 'math.round', 'math.trunc'], 1, 'floor goes down; Lua has no built-in round.'],
     ['XOR in Lua 5.3 is…', ['^', '~', '!=', '||'], 1, 'Binary ~ is XOR; ^ is power.'],
     ['Why seed the random generator yourself in tests?', ['To make results repeatable', 'It is faster', 'It is required', 'To hide bugs'], 0, 'Same seed, same numbers.']]);
  P(14, 'Writing clean, fast Lua', `<p><b>Style:</b> prefer <code>local</code> everywhere, short functions, clear names, early returns, and tables for options (<code>f{width = 5, height = 3}</code>). <b>Speed:</b> cache global functions in locals inside hot loops (<code>local floor = math.floor</code>), build large strings with <code>table.concat</code> instead of repeated <code>..</code>, avoid creating tables in tight loops, and use <code>ipairs</code> for lists. <b>Tools:</b> <code>luacheck</code> and <code>luacov</code> find mistakes and test coverage; <code>StyLua</code> formats code; <code>busted</code> is a test framework. Measure before optimising.</p>`,
    [['A good way to build a long string in a loop?', ['repeated ..', 'table.concat of pieces', 'a goto', 'print'], 1, 'It avoids creating many temporary strings.'],
     ['Why cache math.floor in a local?', ['Looks nicer', 'Local access is faster than a global lookup', 'It is required', 'It changes the result'], 1, 'Globals need a table lookup each time.'],
     ['luacheck is…', ['a linter that finds mistakes', 'a game engine', 'a database', 'a font'], 0, 'Static analysis for Lua.']]);
  P(15, 'Lua and security: sandboxes and safe use', `<p>Lua is often embedded to run <b>untrusted scripts</b> (mods, plugins, server rules). Embedding is only safe if you <b>sandbox</b>: run the script with a restricted environment table (<code>load(code, name, "t", env)</code> with <code>env</code> holding only allowed functions), remove <code>os</code>, <code>io</code>, <code>debug</code>, <code>dofile</code>, <code>loadfile</code> and <code>require</code>, limit <b>time</b> and <b>memory</b> (instruction-count hooks), and never expose raw file or network access. Load only <b>text</b> chunks (<code>"t"</code>), because precompiled bytecode can crash or exploit the interpreter. In OpenResty and Redis, escape user data instead of building commands or SQL with <code>..</code>. This very app runs lesson code in a Lua sandbox with the <code>io</code> library removed and a time limit.</p>`,
    [['What does loading with mode "t" mean?', ['Only text source is accepted, not bytecode', 'Run twice', 'Trace', 'Test mode'], 0, 'Bytecode can be malicious.'],
     ['A safe sandbox gives scripts…', ['the full global environment', 'only the functions you choose', 'the file system', 'network sockets'], 1, 'Give the least power needed.'],
     ['How do you stop an infinite loop in untrusted code?', ['Hope', 'An instruction-count or time hook', 'Print more', 'Nothing can'], 1, 'debug.sethook can abort long runs.']]);
  P(16, 'Where to go next', `<p>Pick a target and build something: a <b>LÖVE</b> 2D game (love2d.org), a <b>Roblox</b> experience in Luau (Roblox Studio, free), a <b>Neovim</b> plugin or config, an <b>OpenResty</b> web endpoint, a <b>Defold</b> game, or a <b>Redis</b> script. Read the official manual (lua.org/manual/5.3) and the free book <i>Programming in Lua</i> (first edition online). Keep practising in the <b>Lua Practice</b> tracks: Basics, Tables, Functions &amp; Closures, Strings, Metatables &amp; OOP, Algorithms, Game Logic, Security and Utilities. Finish a small project and publish it: that is how skills stick.</p>`,
    [['Which is a Lua game framework?', ['LÖVE', 'Rails', 'Spring', 'Flask'], 0, 'LÖVE (Love2D).'],
     ['Where is the official manual?', ['lua.org/manual', 'a random forum', 'it has none', 'only in books'], 0, 'The reference manual is free online.'],
     ['The best way to make skills stick is…', ['reading only', 'building and finishing small projects', 'memorising', 'skipping practice'], 1, 'Build things.']]);

  /* ===== Course: Lua for Games ===== */
  const G = mk('luagames', 'Lua for Game Scripting');
  G(1, 'The game loop and delta time', `<p>Nearly every game runs a loop: <b>read input → update the world → draw</b>, many times a second. In LÖVE you write <code>love.load()</code>, <code>love.update(dt)</code> and <code>love.draw()</code>; in Roblox you connect to <code>RunService.Heartbeat</code>. <code>dt</code> (delta time) is the seconds since the last frame. Multiply speeds by <code>dt</code> so movement is the same on fast and slow computers: <code>x = x + speed * dt</code>. Keep game rules in pure functions (like the ones in the <b>Game Logic</b> track) so they are easy to test.</p>`,
    [['dt is…', ['the time since the previous frame', 'the total time', 'a damage type', 'a table'], 0, 'Seconds between frames.'],
     ['Why multiply speed by dt?', ['To slow the game', 'So movement is independent of frame rate', 'To avoid bugs in menus', 'It is a Lua rule'], 1, 'Same speed on every machine.'],
     ['The three steps of a game loop are…', ['input, update, draw', 'load, save, quit', 'read, write, print', 'start, stop, pause'], 0, 'Then repeat.']]);
  G(2, 'Vectors, collisions and movement', `<p>Positions and velocities are pairs (x, y). Distance is <code>math.sqrt(dx*dx + dy*dy)</code>; compare <b>squared</b> distances to avoid the square root. <b>AABB collision</b> (axis-aligned boxes) overlap when neither box is fully left, right, above or below the other. Circles collide when the distance between centres is less than the sum of the radii. To move toward a target at a fixed speed, normalise the direction vector (divide by its length) and multiply by speed × dt. Wrap or clamp positions at the screen edges.</p>`,
    [['AABB stands for…', ['axis-aligned bounding box', 'angle and bone', 'asset and bundle', 'auto-aim ball'], 0, 'The simplest collision shape.'],
     ['Why compare squared distances?', ['It is rounder', 'It avoids a slow square root', 'It is required', 'It is more accurate'], 1, 'Same ordering, cheaper.'],
     ['Normalising a vector makes its length…', ['0', '1', '10', 'random'], 1, 'Then you can scale by speed.']]);
  G(3, 'State machines and game scripts with coroutines', `<p>Characters and menus are easiest as <b>state machines</b>: a state variable (<code>"idle"</code>, <code>"walk"</code>, <code>"attack"</code>) plus rules for moving between states. A table of functions keyed by state keeps it tidy: <code>states[state](self, dt)</code>. <b>Coroutines</b> let scripts read like a story: <code>say("Hello"); wait(2); spawnEnemy()</code>, where <code>wait</code> yields until time has passed and the game loop resumes the coroutine. This is how many cutscene, quest and AI scripts are written.</p>`,
    [['A state machine has…', ['one state at a time and rules to change it', 'no rules', 'only loops', 'only tables'], 0, 'Clear, testable behaviour.'],
     ['Coroutines help game scripts because…', ['they can wait without blocking the game', 'they run on another CPU', 'they are faster than functions', 'they replace tables'], 0, 'yield hands control back to the loop.'],
     ['A table keyed by state name can hold…', ['the function to run for each state', 'only numbers', 'only text', 'nothing'], 0, 'Dispatch tables avoid long if chains.']]);
  G(4, 'Data-driven design: items, levels and loot', `<p>Put game <b>data</b> (item stats, enemy lists, level maps) in tables, separate from the <b>code</b> that uses them. <code>local items = {sword = {damage = 5, price = 10}, potion = {heal = 20, price = 5}}</code> lets designers change numbers without touching logic, and Lua tables double as a config format. Weighted loot tables pick an item by adding up weights and choosing a random number in that range. Saving and loading is just writing a table out as text and reading it back (serialising), so keep saved data free of functions.</p>`,
    [['Data-driven design means…', ['hard-coding numbers in code', 'keeping stats and levels in tables separate from logic', 'using only globals', 'avoiding tables'], 1, 'Change data without changing code.'],
     ['A weighted loot table…', ['picks items with different chances', 'always gives the same item', 'sorts items', 'deletes items'], 0, 'Add weights, roll in that range.'],
     ['Which cannot be saved as plain text data?', ['numbers', 'strings', 'functions', 'lists of numbers'], 2, 'Save data, not code.']]);
  G(5, 'Roblox Luau, LÖVE and other engines at a glance', `<p><b>Luau</b> (Roblox) is Lua 5.1 plus optional <b>type annotations</b> (<code>local x: number = 5</code>), <code>continue</code>, string interpolation (<code>`+'`'+`Hi {name}`+'`'+`</code>), and a fast VM. Scripts run on the server or the client; use <code>RemoteEvent</code>s to talk between them and <b>never trust the client</b> (validate everything on the server, a classic security rule). <b>LÖVE</b> is a free 2D engine: <code>love.graphics</code>, <code>love.keyboard</code>, <code>love.audio</code>. <b>Defold</b> and <b>Solar2D</b> are other Lua engines, <b>Pico-8</b> and <b>TIC-80</b> are tiny fantasy consoles. The core language you practise here is the same everywhere; only the engine API changes.</p>`,
    [['Luau adds to Lua…', ['optional type annotations and extras', 'a different syntax for everything', 'nothing', 'only graphics'], 0, 'Roblox’s dialect.'],
     ['On a Roblox server you should…', ['trust everything the client says', 'validate what the client sends', 'ignore remote events', 'store passwords in scripts'], 1, 'Clients can be modified by cheaters.'],
     ['Which is a free 2D Lua game engine?', ['LÖVE', 'Unreal', 'Unity', 'Godot'], 0, 'LÖVE (love2d.org).']]);
  G(6, 'Cheating, security and fair play in games', `<p>Game security is a real cybersecurity field. <b>Never trust the client</b>: speed hacks, teleporting, item duplication and aimbots all come from servers that believe what players send. Defences: the server owns the truth (positions, health, inventory), checks every request is <b>possible</b> (distance, cooldown, cost), <b>rate-limits</b> actions, logs suspicious patterns and bans fairly. Keep secrets (API keys, admin commands) out of client scripts, because anything the client has can be read. Report security bugs through the game’s official channel; testing someone else’s live game without permission is not allowed.</p>`,
    [['Who should be the authority on health and inventory?', ['the client', 'the server', 'the player', 'no one'], 1, 'The server owns game state.'],
     ['A server check that stops teleport hacks looks at…', ['whether the move is physically possible in the elapsed time', 'the player’s name', 'the colour', 'the ping only'], 0, 'Distance divided by time must be reasonable.'],
     ['Secrets in client scripts are…', ['safe', 'readable by players', 'encrypted by Lua', 'hidden'], 1, 'Anything sent to the client can be read.']]);

  /* ===== Concept quizzes ===== */
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('lua-basics', 'Quiz: Lua basics', 'Syntax and everyday rules.', [
    ['How do you declare a local variable?', ['var x = 1', 'local x = 1', 'let x = 1', 'x := 1'], 1, 'The local keyword.'],
    ['Which is true in Lua?', ['0', 'nil', 'false', 'none of these'], 0, 'Only nil and false are false, so 0 is true.'],
    ['What does #"hello" give?', ['5', '6', '4', 'error'], 0, '# is the length.'],
    ['How do you write "not equal"?', ['!=', '~=', '<>', '=/='], 1, 'Tilde-equals.'],
    ['Which loop runs 1 to 5 inclusive?', ['for i = 1, 5 do', 'for i = 0, 5 do', 'for (i = 1; i < 5; i++)', 'for i in 1..5'], 0, 'Numeric for includes the limit.'],
    ['What does print(10 // 3) show?', ['3.33', '3', '4', '1'], 1, 'Floor division.'],
  ]);
  Q('lua-tables', 'Quiz: Lua tables', 'Lists, records and references.', [
    ['Lists start at index…', ['0', '1', '-1', 'any'], 1, 'Lua is 1-based.'],
    ['How do you add to the end of a list t?', ['t.push(v)', 't[#t + 1] = v', 't.add(v)', 't += v'], 1, 'Or table.insert(t, v).'],
    ['Which walks key/value pairs?', ['ipairs only', 'pairs', 'each', 'foreach'], 1, 'pairs handles every key.'],
    ['b = a (tables) means…', ['a copy', 'both names refer to the same table', 'an error', 'a merge'], 1, 'Tables are references.'],
    ['table.concat({"a","b"}, "-") gives…', ['a-b', 'ab-', '-ab', 'error'], 0, 'Join with a separator.'],
  ]);
  Q('lua-functions', 'Quiz: Lua functions and closures', 'Values, scope and varargs.', [
    ['A function that remembers a local from its outer function is a…', ['closure', 'loop', 'module', 'metatable'], 0, 'It closes over the variable.'],
    ['What does select("#", ...) return?', ['the number of arguments', 'the first argument', 'nil', 'a table'], 0, 'Count of varargs.'],
    ['return a, b, c returns…', ['only a', 'three values', 'a table', 'an error'], 1, 'Lua supports multiple returns.'],
    ['Which keyword avoids making a function global?', ['private', 'local', 'static', 'my'], 1, 'local function f() … end.'],
    ['pcall(f) returns…', ['true or false then results/error', 'only results', 'nothing', 'a thread'], 0, 'It catches errors.'],
  ]);
  Q('lua-strings', 'Quiz: Lua strings and patterns', 'Methods and pattern matching.', [
    ['Which operator joins strings?', ['+', '..', '&', '.'], 1, 'Two dots.'],
    ['In a pattern, %a matches…', ['a letter', 'a digit', 'a space', 'any char'], 0, '%a is a letter.'],
    ['How many values does s:gsub(p, r) return?', ['one', 'two (text and count)', 'three', 'none'], 1, 'The new string and the number of replacements.'],
    ['How do you escape a magic character in a pattern?', ['\\', '%', '^', '#'], 1, '%.'],
    ['"abc":sub(2, 3) is…', ['bc', 'ab', 'abc', 'b'], 0, 'Positions 2 to 3.'],
  ]);
  Q('lua-meta', 'Quiz: Metatables and OOP in Lua', 'Customising table behaviour.', [
    ['setmetatable(t, mt) returns…', ['t', 'mt', 'nil', 'a copy'], 0, 'It returns the table, handy for chaining.'],
    ['__index with a table gives…', ['inheritance', 'a loop', 'an error', 'a sort'], 0, 'Missing keys are looked up there.'],
    ['obj:method() equals…', ['obj.method(obj)', 'obj.method()', 'method(obj.obj)', 'obj[method]'], 0, 'The colon passes self.'],
    ['Which makes a table callable like a function?', ['__call', '__run', '__invoke', '__fn'], 0, 'Then t(args) works.'],
    ['__newindex runs when…', ['assigning to a missing key', 'reading', 'printing', 'looping'], 0, 'Useful for read-only tables.'],
  ]);
  Q('lua-coroutines', 'Quiz: Coroutines and iterators', 'Pausing and resuming.', [
    ['coroutine.wrap(f) returns…', ['a function that resumes the coroutine', 'a table', 'a number', 'nil'], 0, 'Call it to resume.'],
    ['Which suspends a coroutine?', ['coroutine.yield', 'coroutine.stop', 'coroutine.pause', 'return only'], 0, 'yield hands control back.'],
    ['A generic for ends when the iterator returns…', ['nil', '0', 'false only', 'an empty string'], 0, 'nil ends it.'],
    ['Coroutines in Lua are…', ['cooperative', 'preemptive', 'parallel', 'native threads'], 0, 'Only one runs at a time.'],
    ['A good use is…', ['generators and game scripts', 'encryption', 'networking only', 'font loading'], 0, 'Anything that must pause and continue.'],
  ]);
  Q('lua-games', 'Quiz: Lua in games', 'Loops, collisions and server trust.', [
    ['In love.update(dt), dt is…', ['seconds since the last frame', 'damage', 'a direction', 'the level'], 0, 'Use it to scale movement.'],
    ['AABB overlap needs…', ['no gap on both axes', 'equal sizes', 'a circle', 'a texture'], 0, 'Overlap on x and y.'],
    ['Cheat-proof games treat the client as…', ['trusted', 'untrusted', 'the server', 'read-only'], 1, 'Validate on the server.'],
    ['Roblox’s Lua dialect is…', ['Luau', 'Lua 3', 'LuaJIT', 'Moonscript'], 0, 'Luau.'],
    ['A weighted loot table lets rare items…', ['have lower chance', 'never drop', 'drop always', 'be deleted'], 0, 'Chance follows the weights.'],
  ]);
  Q('lua-security', 'Quiz: Lua sandboxing and safe embedding', 'Running untrusted scripts safely.', [
    ['A sandbox for untrusted Lua should remove…', ['os and io access', 'math', 'string', 'table'], 0, 'No files or processes.'],
    ['Loading precompiled bytecode from users is…', ['safe', 'risky', 'required', 'faster and safe'], 1, 'Load text only.'],
    ['How do you stop runaway loops?', ['an instruction-count hook with a time limit', 'a longer timeout', 'nothing', 'a print'], 0, 'debug.sethook.'],
    ['In OpenResty, building SQL with .. and user input is…', ['fine', 'a SQL-injection risk', 'required', 'secure'], 1, 'Use parameters.'],
    ['What is the principle for the environment you give a script?', ['least privilege', 'full access', 'random access', 'admin only'], 0, 'Give only what it needs.'],
  ]);

})();

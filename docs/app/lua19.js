/* ===================== Lua support (Nova Code Forge 19.1) =====================
   Runs Lua lessons with Fengari, a Lua 5.3 virtual machine written in JavaScript (MIT licence, vendor/fengari-web.js).
   It loads the first time a Lua lesson is checked, so it costs nothing at start-up. Everything runs inside the page, with no files or network. */
(() => {
  /* JS value -> Lua source text (used to build test calls) */
  const luaStr = s => '"' + JSON.stringify(String(s)).slice(1, -1).replace(/\\u([0-9a-f]{4})/gi, '\\u{$1}') + '"';
  const luaShow = v => v === null || v === undefined ? 'nil'
    : typeof v === 'string' ? luaStr(v)
    : typeof v === 'number' || typeof v === 'boolean' ? String(v)
    : Array.isArray(v) ? '{' + v.map(luaShow).join(', ') + '}'
    : '{' + Object.keys(v).map(k => '[' + luaStr(k) + '] = ' + luaShow(v[k])).join(', ') + '}';
  const norm = v => Array.isArray(v) ? v.map(norm) : v && typeof v === 'object' ? (Object.keys(v).length ? Object.fromEntries(Object.keys(v).sort().map(k => [k, norm(v[k])])) : []) : v;

  const PRELUDE = `
__logs = {}
print = function(...)
  local t = {}
  for i = 1, select('#', ...) do t[#t + 1] = tostring((select(i, ...))) end
  __logs[#__logs + 1] = table.concat(t, "\\t")
end
io = nil; dofile = nil; loadfile = nil
os.execute = nil; os.exit = nil; os.remove = nil; os.rename = nil; os.getenv = nil; os.tmpname = nil
package.loadlib = nil; package.preload = {}; package.loaded.js = nil; require = nil
local function esc(s)
  return '"' .. (s:gsub('[%c"\\\\]', function(c)
    if c == '"' then return '\\\\"' elseif c == '\\\\' then return '\\\\\\\\'
    elseif c == '\\n' then return '\\\\n' elseif c == '\\r' then return '\\\\r' elseif c == '\\t' then return '\\\\t'
    else return string.format('\\\\u%04x', c:byte()) end
  end)) .. '"'
end
local function ser(v)
  local t = type(v)
  if v == nil then return 'null'
  elseif t == 'boolean' then return tostring(v)
  elseif t == 'number' then
    if v ~= v or v == math.huge or v == -math.huge then return 'null' end
    if v == math.floor(v) and math.abs(v) < 1e15 then return string.format('%d', v) end
    return string.format('%.14g', v)
  elseif t == 'string' then return esc(v)
  elseif t == 'table' then
    local n, cnt = #v, 0
    for _ in pairs(v) do cnt = cnt + 1 end
    local out = {}
    if cnt == n then
      for i = 1, n do out[i] = ser(v[i]) end
      return '[' .. table.concat(out, ',') .. ']'
    end
    local keys = {}
    for k in pairs(v) do keys[#keys + 1] = k end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    for _, k in ipairs(keys) do out[#out + 1] = esc(tostring(k)) .. ':' .. ser(v[k]) end
    return '{' .. table.concat(out, ',') .. '}'
  end
  return esc(tostring(v))
end
__ser = ser
__deadline = math.huge
debug.sethook(function() if os.clock() > __deadline then error("Timed out: infinite loop?", 0) end end, "", 100000)
`;

  function runLuaWith(F, code, tests, ms = 3000) {
    const { lua, lauxlib, lualib, to_luastring, to_jsstring } = F;
    const L = lauxlib.luaL_newstate();
    lualib.luaL_openlibs(L);
    const errText = () => { const m = lua.lua_tojsstring ? lua.lua_tojsstring(L, -1) : to_jsstring(lua.lua_tolstring(L, -1)); lua.lua_pop(L, 1); return m; };
    const exec = (src, name) => {
      const b = to_luastring(src);
      let st = lauxlib.luaL_loadbuffer(L, b, b.length, to_luastring(name));
      if (st === lua.LUA_OK) st = lua.lua_pcall(L, 0, 1, 0);
      if (st !== lua.LUA_OK) return { err: errText() };
      const v = lua.lua_isstring(L, -1) ? (lua.lua_tojsstring ? lua.lua_tojsstring(L, -1) : to_jsstring(lua.lua_tolstring(L, -1))) : null;
      lua.lua_pop(L, 1);
      return { v };
    };
    const setDeadline = () => exec(`__deadline = os.clock() + ${ms / 1000}`, '=deadline');
    const logs = () => { const r = exec('return table.concat(__logs, "\\n")', '=logs'); return r.v || ''; };
    try {
      let r = exec(PRELUDE, '=prelude'); if (r.err) return { error: r.err };
      setDeadline();
      r = exec(code, '=lesson');
      if (r.err) return { error: r.err.replace(/^lesson:/, 'line ') };
      const results = [];
      for (const t of tests) {
        const want = JSON.stringify(norm(t.expect));
        setDeadline();
        const g = exec('return __ser((' + t.call + '))', '=test');
        results.push(g.err ? { ok: false, call: t.call, got: g.err.replace(/^test:\d+:\s*/, ''), want } : { ok: g.v === want, call: t.call, got: g.v, want });
      }
      return { results, logs: logs() };
    } catch (e) { return { error: String(e && e.message || e) }; }
  }

  let loading;
  const loadFengari = () => window.fengari ? Promise.resolve(window.fengari)
    : loading || (loading = new Promise((res, rej) => {
        // Monaco's AMD loader defines window.define, which would swallow the library as an AMD module: hide it while loading.
        const amd = window.define; window.define = undefined;
        const s = document.createElement('script'); s.src = 'vendor/fengari-web.js';
        const done = () => { window.define = amd; };
        s.onload = () => { done(); window.fengari ? res(window.fengari) : rej(new Error('Lua engine did not start.')); };
        s.onerror = () => { done(); loading = null; rej(new Error('Could not load the Lua engine.')); }; document.head.appendChild(s);
      }));

  window.__runLuaWith = runLuaWith;               // used by validate-lessons.mjs (Node)
  window.luaShow = luaShow;
  window.runLuaLesson = async (code, tests) => {
    try { return runLuaWith(await loadFengari(), code, tests); } catch (e) { return { error: e.message }; }
  };

  /* ---------- lesson factory: addLuaProblems(track, [[name, params, description, tests, solutionBody, hint], …]) ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const indent = (t, p) => t.split('\n').map(l => l ? p + l : l).join('\n');
  window.LUA_TIPS = window.LUA_TIPS || {};
  window.addLuaProblems = (track, list) => {
    const tip = window.LUA_TIPS[track] || '<p>Lua basics: <code>local</code> variables, <code>function name(args) … end</code>, tables for lists (<code>{1, 2, 3}</code>, 1-based!) and records (<code>{name = "Ada"}</code>), <code>#t</code> is the length, <code>..</code> joins strings, <code>~=</code> means “not equal”.</p>';
    for (const [name, params, desc, tests, body, hint] of list) {
      const ps = params ? params.split(',').map(s => s.trim()) : [];
      const calls = tests.concat((window.EXTRA_TESTS && window.EXTRA_TESTS['lua:' + name]) || []).map(t => ({ call: name + '(' + t.slice(0, -1).map(luaShow).join(', ') + ')', expect: t[t.length - 1] }));
      const shown = e => e === null ? 'nil' : luaShow(e);
      LESSONS.push({ id: 'lua-' + name, lang: 'lua', track: 'Lua Practice · ' + track, title: name,
        body: tip + `<p><b>Your task:</b> write <code>${name}(${ps.join(', ')})</code>: ${desc}</p><p>Examples:</p><pre>${calls.slice(0, 3).map(c => esc(c.call + '  →  ' + shown(c.expect))).join('\n')}</pre><p class="info">Define it as a global function (<code>function ${name}(…) … end</code>) so the tests can call it.</p>`,
        starter: `function ${name}(${ps.join(', ')})\n  -- your code here\nend\n`,
        tests: calls, hint,
        solution: `function ${name}(${ps.join(', ')})\n${indent(body, '  ')}\nend\n` });
    }
  };
})();

// Lua guides (Nova Code Forge 19.1). Loaded after guides14.js.
(() => {
  /* ===== Guides ===== */
  window.GUIDES.push(
{ id: 'lua-cheatsheet', cat: 'Lua', title: 'Lua cheat sheet (5.3)', html: `
<h3>Basics</h3><pre>local x = 10           -- variable
local s = "hi" .. "!"  -- join text
local n = #s           -- length
print(x, s)
-- comment   --[[ block ]]</pre>
<h3>Decisions and loops</h3><pre>if a &gt; b then … elseif a == b then … else … end
for i = 1, 10 do … end        -- inclusive
for i = 10, 1, -1 do … end    -- step -1
for i, v in ipairs(list) do … end
for k, v in pairs(tbl) do … end
while cond do … end
repeat … until cond</pre>
<h3>Functions</h3><pre>local function add(a, b) return a + b end
local function many(...) local t = {...}; return #t end
local a, b = f()          -- multiple returns
pcall(f, x)               -- catch errors</pre>
<h3>Tables</h3><pre>local t = {10, 20, 30}      -- 1-based
local p = {name = "Ada", age = 36}
t[#t + 1] = 40; table.insert(t, 50)
table.remove(t, 1); table.sort(t)
table.concat(t, ", ")</pre>
<h3>Operators</h3><p><code>+ - * / // % ^</code> arithmetic; <code>== ~= &lt; &gt; &lt;= &gt;=</code> comparison; <code>and or not</code> logic; <code>..</code> join; <code>#</code> length; <code>&amp; | ~ &lt;&lt; &gt;&gt;</code> bits (5.3).</p>` },
{ id: 'lua-patterns', cat: 'Lua', title: 'Lua patterns cheat sheet', html: `
<table><tr><th>Item</th><th>Meaning</th></tr>
<tr><td><code>.</code></td><td>any character</td></tr><tr><td><code>%a %d %l %u %w %s %p %x</code></td><td>letter, digit, lower, upper, alphanumeric, space, punctuation, hex digit</td></tr>
<tr><td><code>%A %D %S …</code></td><td>the opposite of each class</td></tr><tr><td><code>[abc] [^abc] [a-z]</code></td><td>set, negated set, range</td></tr>
<tr><td><code>* + - ?</code></td><td>0 or more, 1 or more, 0 or more (shortest), 0 or 1</td></tr>
<tr><td><code>^ $</code></td><td>start / end of the text</td></tr><tr><td><code>( )</code></td><td>capture</td></tr>
<tr><td><code>%1</code></td><td>repeat the first capture</td></tr><tr><td><code>%b()</code></td><td>balanced pair of ( )</td></tr><tr><td><code>%.</code> <code>%%</code></td><td>escape a special character</td></tr></table>
<h3>Examples</h3><pre>("2024-05-17"):match("(%d+)-(%d+)-(%d+)")  --&gt; "2024" "05" "17"
for w in ("a b  c"):gmatch("%S+") do … end
("hello world"):gsub("o", "0")             --&gt; "hell0 w0rld", 2
("  trim me "):match("^%s*(.-)%s*$")      --&gt; "trim me"</pre>
<p class="info">Lua patterns are not full regular expressions: there is no <code>|</code> (or) and no <code>{n,m}</code>.</p>` },
{ id: 'lua-vs-js-python', cat: 'Lua', title: 'Lua compared with JavaScript and Python', html: `
<table><tr><th>Idea</th><th>Lua</th><th>JavaScript</th><th>Python</th></tr>
<tr><td>Variable</td><td><code>local x = 1</code></td><td><code>let x = 1</code></td><td><code>x = 1</code></td></tr>
<tr><td>Not equal</td><td><code>~=</code></td><td><code>!==</code></td><td><code>!=</code></td></tr>
<tr><td>Join text</td><td><code>a .. b</code></td><td><code>a + b</code></td><td><code>a + b</code></td></tr>
<tr><td>List start</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>Length</td><td><code>#t</code></td><td><code>t.length</code></td><td><code>len(t)</code></td></tr>
<tr><td>False values</td><td>nil, false</td><td>0, "", null, undefined, NaN, false</td><td>0, "", None, [], {}, False</td></tr>
<tr><td>Containers</td><td>table (for everything)</td><td>array, object</td><td>list, dict, tuple</td></tr>
<tr><td>Blocks</td><td><code>then … end</code></td><td><code>{ … }</code></td><td>indentation</td></tr>
<tr><td>Method call</td><td><code>obj:f()</code></td><td><code>obj.f()</code></td><td><code>obj.f()</code></td></tr>
<tr><td>Classes</td><td>metatables</td><td>class</td><td>class</td></tr></table>
<p>Biggest surprises for newcomers: <b>1-based lists</b>, <b>0 is true</b>, and <b>variables are global unless you write local</b>.</p>` },
{ id: 'lua-metatables-guide', cat: 'Lua', title: 'Metatables and metamethods reference', html: `
<table><tr><th>Key</th><th>Runs when</th></tr>
<tr><td><code>__index</code></td><td>reading a missing key (table or function)</td></tr><tr><td><code>__newindex</code></td><td>assigning to a missing key</td></tr>
<tr><td><code>__call</code></td><td>calling the table like a function</td></tr><tr><td><code>__tostring</code></td><td>tostring / print</td></tr>
<tr><td><code>__len</code></td><td>the # operator</td></tr><tr><td><code>__eq __lt __le</code></td><td>comparisons</td></tr>
<tr><td><code>__add __sub __mul __div __mod __pow __unm</code></td><td>arithmetic</td></tr><tr><td><code>__concat</code></td><td>the .. operator</td></tr>
<tr><td><code>__gc __close</code></td><td>clean-up</td></tr><tr><td><code>__metatable</code></td><td>hides or locks the metatable</td></tr></table>
<h3>Class pattern</h3><pre>local Point = {}
Point.__index = Point
function Point.new(x, y) return setmetatable({x = x, y = y}, Point) end
function Point:len() return math.sqrt(self.x ^ 2 + self.y ^ 2) end
Point.__add = function(a, b) return Point.new(a.x + b.x, a.y + b.y) end
Point.__tostring = function(p) return "(" .. p.x .. ", " .. p.y .. ")" end</pre>` },
{ id: 'lua-love2d-start', cat: 'Lua', title: 'Your first LÖVE (Love2D) game', html: `
<p>LÖVE is a free 2D game framework scripted in Lua (love2d.org). Install it, make a folder with a file called <code>main.lua</code>, and drag the folder onto the LÖVE program.</p>
<pre>local player = {x = 100, y = 100, speed = 200}

function love.update(dt)
  if love.keyboard.isDown("right") then player.x = player.x + player.speed * dt end
  if love.keyboard.isDown("left")  then player.x = player.x - player.speed * dt end
  if love.keyboard.isDown("down")  then player.y = player.y + player.speed * dt end
  if love.keyboard.isDown("up")    then player.y = player.y - player.speed * dt end
end

function love.draw()
  love.graphics.rectangle("fill", player.x, player.y, 40, 40)
  love.graphics.print("Arrow keys move the square", 10, 10)
end</pre>
<h3>Next steps</h3><ul><li>Keep the screen inside bounds with the <b>clamp</b> function from Lua Practice · Basics</li><li>Add a second rectangle and test overlap with <b>rectsOverlap</b> (Game Logic)</li><li>Load images with <code>love.graphics.newImage</code> and play sounds with <code>love.audio</code></li></ul>
<p class="info">LÖVE runs on your computer. Nova Code Forge’s built-in Lua runs the lesson exercises; it does not include LÖVE.</p>` },
{ id: 'lua-roblox-luau-start', cat: 'Lua', title: 'Roblox Luau: first steps', html: `
<p>Roblox games are scripted in <b>Luau</b>, a fast Lua 5.1-based language with optional types. Roblox Studio is free (create.roblox.com).</p>
<h3>Basics</h3><pre>local Players = game:GetService("Players")
Players.PlayerAdded:Connect(function(player)
  print(player.Name .. " joined")
end)

local part = Instance.new("Part")
part.Position = Vector3.new(0, 10, 0)
part.Parent = workspace</pre>
<h3>Good habits</h3><ul><li><b>Server scripts</b> (ServerScriptService) hold the truth; <b>LocalScripts</b> handle input and visuals</li><li>Communicate with <b>RemoteEvents</b>; validate every argument on the server</li><li>Use <code>task.wait()</code> and <code>task.spawn()</code> instead of the old wait/spawn</li><li>Type your code: <code>local speed: number = 16</code></li><li>Never put secrets in scripts the client can read</li></ul>
<p class="info">Differences from standard Lua: <code>continue</code> exists, no <code>goto</code>, string interpolation with backticks, integers and floats are one number type.</p>` },
{ id: 'lua-neovim-start', cat: 'Lua', title: 'Configuring Neovim with Lua', html: `
<p>Neovim uses Lua as its configuration and plugin language. Your config lives in <code>~/.config/nvim/init.lua</code> (Windows: <code>%LOCALAPPDATA%\\nvim\\init.lua</code>).</p>
<pre>vim.opt.number = true          -- line numbers
vim.opt.tabstop = 2
vim.opt.shiftwidth = 2
vim.opt.expandtab = true
vim.g.mapleader = " "

vim.keymap.set("n", "&lt;leader&gt;w", ":write&lt;CR&gt;", { desc = "Save file" })
vim.api.nvim_create_autocmd("BufWritePre", {
  pattern = "*.lua",
  callback = function() print("saving a Lua file") end,
})</pre>
<h3>Tips</h3><ul><li>Split your config into modules: <code>lua/plugins.lua</code>, then <code>require("plugins")</code></li><li>Use a plugin manager such as lazy.nvim</li><li>Read <code>:help lua-guide</code> inside Neovim</li><li>Only install plugins you trust: they run with your user’s rights</li></ul>` },
{ id: 'lua-security-uses', cat: 'Lua', title: 'Lua in security tools: Wireshark, Nginx, Redis, Nmap', html: `
<p>Lua is embedded in many security tools, which makes it a useful skill for defenders and testers working legally on their own systems.</p>
<ul><li><b>Wireshark:</b> write dissectors and post-dissectors in Lua to decode custom protocols and mark packets.</li><li><b>Nmap NSE:</b> scripts for service detection and checks are Lua (use only against systems you are allowed to scan).</li><li><b>OpenResty / Nginx:</b> run Lua inside the web server for rate limiting, authentication and WAF rules; escape all input.</li><li><b>Redis:</b> <code>EVAL</code> scripts run atomically; never build keys or commands from untrusted text without validation.</li><li><b>Snort / Suricata, HAProxy, Kong, Envoy:</b> Lua hooks for custom detections and filters.</li><li><b>Game servers:</b> server-side checks against cheating (see the “Lua for Game Scripting” course).</li></ul>
<h3>Safe embedding checklist</h3><ol><li>Run untrusted scripts in a restricted environment, without io/os/debug</li><li>Limit execution time and memory</li><li>Load text only, never bytecode from users</li><li>Log what scripts do</li></ol>` },
{ id: 'lua-projects', cat: 'Lua', title: '20 Lua project ideas, from easy to ambitious', html: `
<ol><li>Number-guessing game in the terminal</li><li>Temperature and unit converter</li><li>To-do list that saves to a file</li><li>Word counter and text statistics</li><li>Password strength checker (try it with <b>passwordScore</b>)</li><li>Tic-tac-toe with a simple AI</li><li>Caesar and Vigenère cipher tool</li><li>Roman numeral converter</li><li>Maze solver using breadth-first search (<b>gridPathLength</b>)</li><li>Inventory system with stacking rules</li><li>Pong or Breakout in LÖVE</li><li>A top-down shooter with collision (<b>rectsOverlap</b>)</li><li>Roblox obby with checkpoints</li><li>Neovim plugin that formats a file</li><li>Log analyser that flags brute-force logins (<b>bruteForceSources</b>)</li><li>Wireshark dissector for a toy protocol</li><li>A tiny virtual machine in Lua</li><li>JSON encoder and decoder</li><li>Turn-based RPG with a data-driven item list</li><li>A sandbox that safely runs player scripts</li></ol>
<p class="info">Pick one, write down three small steps, and finish the first step today.</p>` }
  );
})();

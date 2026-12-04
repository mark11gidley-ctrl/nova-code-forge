/* ===================== Developer Toolkit Labs, part 2 (Nova Code Forge 24.0) =====================
   Encoding, text, timing, CLI and data helpers. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Developer Toolkit Labs', pre: 'dv-' }, o));

  A({ title: 'Base64 encode by hand', js: 'base64Encode', py: 'base64_encode', params: 'text',
    idea: '<b>Base64</b> turns any bytes into 64 safe printable characters (<code>A–Z a–z 0–9 + /</code>) so they can travel inside JSON, URLs, emails and config files. It reads the input as a stream of bits and cuts it into <b>6-bit</b> pieces; each piece picks one character from the alphabet. When the input length is not a multiple of 3 bytes, <code>=</code> signs pad the end to a multiple of 4 characters. It is an <i>encoding</i>, not encryption: anyone can decode it.',
    ex: '<code>Man</code> → <code>TWFu</code>; <code>M</code> → <code>TQ==</code>',
    warn: 'Handle plain ASCII text only. Leftover bits at the end are padded with zeros on the right.',
    key: 'Feed 8 bits in, take 6 bits out, repeat; pad at the end.',
    task: 'return the Base64 encoding of the ASCII string <code>text</code>.',
    t: [['Man', 'TWFu'], ['Ma', 'TWE='], ['M', 'TQ=='], ['hello', 'aGVsbG8='], ['', ''], ['Hello, World!', 'SGVsbG8sIFdvcmxkIQ==']],
    jsSol: `const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
let buf = 0, bits = 0, out = '';
for (let i = 0; i < text.length; i++) {
  buf = buf * 256 + text.charCodeAt(i);
  bits += 8;
  while (bits >= 6) {
    bits -= 6;
    const p = Math.pow(2, bits);
    out += abc[Math.floor(buf / p)];
    buf = buf % p;
  }
}
if (bits > 0) out += abc[buf * Math.pow(2, 6 - bits)];
while (out.length % 4 !== 0) out += '=';
return out;`,
    pySol: `abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
buf = 0
bits = 0
out = ''
for ch in text:
    buf = buf * 256 + ord(ch)
    bits += 8
    while bits >= 6:
        bits -= 6
        p = 2 ** bits
        out += abc[buf // p]
        buf = buf % p
if bits > 0:
    out += abc[buf * 2 ** (6 - bits)]
while len(out) % 4 != 0:
    out += '='
return out`,
    hint: 'Keep a number buffer and a bit counter. Add 8 bits per character; while 6 or more bits are available, output one alphabet letter.' });

  A({ title: 'Base64 decode by hand', js: 'base64Decode', py: 'base64_decode', params: 's',
    idea: 'Decoding reverses the trick: each Base64 character is worth <b>6 bits</b>; collect them and every time 8 bits are available, emit one byte (one character). The <code>=</code> padding carries no data and is simply ignored.',
    ex: '<code>TWFu</code> → <code>Man</code>',
    warn: 'Strip the “=” signs first. The leftover bits at the end (fewer than 8) are discarded.',
    key: 'Take 6 bits in, give 8 bits out.',
    task: 'return the ASCII text that the Base64 string <code>s</code> encodes.',
    t: [['TWFu', 'Man'], ['TWE=', 'Ma'], ['TQ==', 'M'], ['aGVsbG8=', 'hello'], ['', ''], ['SGVsbG8sIFdvcmxkIQ==', 'Hello, World!']],
    jsSol: `const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
let buf = 0, bits = 0, out = '';
for (const c of s) {
  if (c === '=') continue;
  buf = buf * 64 + abc.indexOf(c);
  bits += 6;
  if (bits >= 8) {
    bits -= 8;
    const p = Math.pow(2, bits);
    out += String.fromCharCode(Math.floor(buf / p));
    buf = buf % p;
  }
}
return out;`,
    pySol: `abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
buf = 0
bits = 0
out = ''
for c in s:
    if c == '=':
        continue
    buf = buf * 64 + abc.index(c)
    bits += 6
    if bits >= 8:
        bits -= 8
        p = 2 ** bits
        out += chr(buf // p)
        buf = buf % p
return out`,
    hint: 'Add each letter’s index (6 bits) to the buffer; when you hold 8 or more bits, output a character.' });

  A({ title: 'Convert between naming styles', js: 'caseConvert', py: 'case_convert', params: 'text, style',
    idea: 'Every language and tool has its own naming style: <code>camelCase</code> (JavaScript variables), <code>PascalCase</code> (classes), <code>snake_case</code> (Python, databases), <code>kebab-case</code> (URLs, CSS), <code>CONSTANT_CASE</code> (constants). To convert, first split the name into <b>words</b>: break at anything that is not a letter or digit, and where a capital letter follows a lowercase letter or digit. Then rejoin the words in the new style.',
    ex: '<code>helloWorldFoo</code> → snake → <code>hello_world_foo</code>',
    warn: 'Styles: “snake”, “kebab”, “camel”, “pascal”, “constant”.',
    key: 'Split into lowercase words first; styles only differ in how they join them.',
    task: 'return <code>text</code> converted to <code>style</code>.',
    t: [['helloWorldFoo', 'snake', 'hello_world_foo'], ['hello_world', 'camel', 'helloWorld'], ['Hello World', 'kebab', 'hello-world'], ['foo-bar_baz', 'pascal', 'FooBarBaz'], ['userID', 'constant', 'USER_ID'], ['a', 'camel', 'a']],
    jsSol: `const words = [];
let cur = '';
const isL = c => c >= 'a' && c <= 'z', isU = c => c >= 'A' && c <= 'Z', isD = c => c >= '0' && c <= '9';
for (let i = 0; i < text.length; i++) {
  const c = text[i];
  if (!(isL(c) || isU(c) || isD(c))) { if (cur) words.push(cur); cur = ''; continue; }
  if (isU(c) && i > 0 && (isL(text[i - 1]) || isD(text[i - 1])) && cur) { words.push(cur); cur = ''; }
  cur += c.toLowerCase();
}
if (cur) words.push(cur);
const cap = w => w[0].toUpperCase() + w.slice(1);
if (style === 'snake') return words.join('_');
if (style === 'kebab') return words.join('-');
if (style === 'constant') return words.join('_').toUpperCase();
if (style === 'pascal') return words.map(cap).join('');
return words.map((w, i) => i === 0 ? w : cap(w)).join('');`,
    pySol: `words = []
cur = ''
def is_l(c):
    return 'a' <= c <= 'z'
def is_u(c):
    return 'A' <= c <= 'Z'
def is_d(c):
    return '0' <= c <= '9'
for i in range(len(text)):
    c = text[i]
    if not (is_l(c) or is_u(c) or is_d(c)):
        if cur:
            words.append(cur)
        cur = ''
        continue
    if is_u(c) and i > 0 and (is_l(text[i - 1]) or is_d(text[i - 1])) and cur:
        words.append(cur)
        cur = ''
    cur += c.lower()
if cur:
    words.append(cur)
def cap(w):
    return w[0].upper() + w[1:]
if style == 'snake':
    return '_'.join(words)
if style == 'kebab':
    return '-'.join(words)
if style == 'constant':
    return '_'.join(words).upper()
if style == 'pascal':
    return ''.join(cap(w) for w in words)
return ''.join(w if i == 0 else cap(w) for i, w in enumerate(words))`,
    hint: 'Build a list of lowercase words (start a new word at separators and at lower→UPPER boundaries), then join as the style needs.' });

  A({ title: 'Shorten a long name in the middle', js: 'truncateMiddle', py: 'truncate_middle', params: 's, max',
    idea: 'File paths and IDs are most recognisable at their <b>start and end</b>, so UIs cut out the middle: <code>very-lo…name.txt</code>. The result (including the one-character ellipsis <code>…</code>) must be exactly <code>max</code> long when shortening is needed: keep <code>floor(max/2)</code> characters from the start and <code>floor((max−1)/2)</code> from the end. If the text already fits, return it unchanged.',
    ex: '<code>abcdefghij</code> at max 7 → <code>abc…hij</code>',
    warn: 'Taking “zero characters from the end” must give an empty string, not the whole text.',
    key: 'start + “…” + end, with lengths that add up to max.',
    task: 'return <code>s</code> shortened in the middle to at most <code>max</code> characters.',
    t: [['abcdefghij', 7, 'abc…hij'], ['abcdefghij', 6, 'abc…ij'], ['short', 10, 'short'], ['abcdef', 6, 'abcdef'], ['abcdefghij', 2, 'a…'], ['abcdefghij', 1, '…']],
    jsSol: `if (s.length <= max) return s;
const left = Math.floor(max / 2), right = Math.floor((max - 1) / 2);
return s.slice(0, left) + '…' + s.slice(s.length - right);`,
    pySol: `if len(s) <= max:
    return s
left = max // 2
right = (max - 1) // 2
return s[:left] + '…' + s[len(s) - right:]`,
    hint: 'left = floor(max/2), right = floor((max-1)/2). Use s.slice(len - right) so right = 0 gives an empty end.' });

  A({ title: 'Count code, comment and blank lines', js: 'countLoc', py: 'count_loc', params: 'lines, comment',
    idea: '“Lines of code” tools (like <code>cloc</code>) split a file into <b>code</b>, <b>comment</b> and <b>blank</b> lines. A blank line is empty or only spaces. A comment line is one whose first non-space characters are the comment marker (<code>#</code> in Python, <code>//</code> in JavaScript). Everything else is code, even if it has a comment at the end.',
    ex: '[“x = 1”, “# hi”, “”, “  # indented”, “y = 2 # trailing”] with “#” → code 2, comment 2, blank 1',
    warn: 'A trailing comment does not make a code line a comment line.',
    key: 'Trim each line, then test: empty? starts with the marker? otherwise code.',
    task: 'return an object with the counts <code>code</code>, <code>comment</code> and <code>blank</code>.',
    t: [[['x = 1', '# hi', '', '  # indented', 'y = 2   # trailing'], '#', { code: 2, comment: 2, blank: 1 }], [[], '//', { code: 0, comment: 0, blank: 0 }], [['// a', 'b', '  '], '//', { code: 1, comment: 1, blank: 1 }]],
    jsSol: `const r = { code: 0, comment: 0, blank: 0 };
for (const line of lines) {
  const t = line.trim();
  if (t === '') r.blank++;
  else if (t.startsWith(comment)) r.comment++;
  else r.code++;
}
return r;`,
    pySol: `r = {'code': 0, 'comment': 0, 'blank': 0}
for line in lines:
    t = line.strip()
    if t == '':
        r['blank'] += 1
    elif t.startswith(comment):
        r['comment'] += 1
    else:
        r['code'] += 1
return r`,
    hint: 'Trim the line. Empty → blank. Starts with the marker → comment. Otherwise → code.' });

  A({ title: 'Are the brackets balanced?', js: 'balanced', py: 'balanced', params: 's',
    idea: 'Every editor, compiler and JSON parser must check that <code>( ) [ ] { }</code> are <b>balanced</b>: every opener has a closer of the same kind, closed in the right order. Use a <b>stack</b>: push each opener; at each closer the top of the stack must be its partner. At the end the stack must be empty. Ignore all other characters.',
    ex: '<code>{[()]}</code> is balanced; <code>([)]</code> is not',
    warn: 'A closer with an empty stack is an immediate failure.',
    key: 'Stack: push openers, pop and compare on closers.',
    task: 'return true if the brackets in <code>s</code> are balanced.',
    t: [['(a[b]{c})', true], ['(]', false], ['((', false], ['', true], ['a)', false], ['{[()]}', true], ['([)]', false]],
    jsSol: `const pair = { ')': '(', ']': '[', '}': '{' };
const st = [];
for (const c of s) {
  if (c === '(' || c === '[' || c === '{') st.push(c);
  else if (c in pair) { if (st.pop() !== pair[c]) return false; }
}
return st.length === 0;`,
    pySol: `pair = {')': '(', ']': '[', '}': '{'}
st = []
for c in s:
    if c in '([{':
        st.append(c)
    elif c in pair:
        if not st or st.pop() != pair[c]:
            return False
return len(st) == 0`,
    hint: 'Push openers. On a closer, pop and make sure it matches. The stack must end empty.' });

  A({ title: 'Evaluate a reverse-Polish expression', js: 'evalRpn', py: 'eval_rpn', params: 'tokens',
    idea: 'In <b>reverse Polish notation</b> (postfix) the operator comes after its numbers: <code>3 4 +</code> means 3 + 4. No brackets are ever needed, which makes it the favourite of calculators and compilers. Evaluate with a stack: push numbers; on an operator pop two values (the second popped is the <i>left</i> operand), apply it, push the result. The answer is the last value left.',
    ex: '[“3”, “4”, “+”, “2”, “*”] means (3 + 4) × 2 = 14',
    warn: 'For “−” and “/” the order matters: the value pushed first is on the left.',
    key: 'Numbers go on the stack; operators combine the top two.',
    task: 'return the value of the postfix expression (tokens are text: numbers and + − * /).',
    t: [[['3', '4', '+', '2', '*'], 14], [['2', '1', '+', '3', '*'], 9], [['8', '2', '/'], 4], [['5'], 5], [['10', '2', '-'], 8], [['2', '3', '4', '*', '+'], 14]],
    jsSol: `const st = [];
for (const t of tokens) {
  if (t === '+' || t === '-' || t === '*' || t === '/') {
    const b = st.pop(), a = st.pop();
    st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : a / b);
  } else st.push(Number(t));
}
return st[st.length - 1];`,
    pySol: `st = []
for t in tokens:
    if t in ('+', '-', '*', '/'):
        b = st.pop()
        a = st.pop()
        if t == '+':
            st.append(a + b)
        elif t == '-':
            st.append(a - b)
        elif t == '*':
            st.append(a * b)
        else:
            st.append(a / b)
    else:
        st.append(float(t))
r = st[-1]
return int(r) if r == int(r) else r`,
    hint: 'On an operator, pop b first, then a, and push a (op) b.' });

  A({ title: 'Debounce: when does it fire?', js: 'debounceFires', py: 'debounce_fires', params: 'times, wait',
    idea: 'A <b>debounced</b> function (used for search-as-you-type and auto-save) waits until calls have stopped for <code>wait</code> milliseconds, then runs <b>once</b>. Every new call inside the waiting time restarts the timer. So a burst of events produces just one run, at <code>last event time + wait</code>. A new burst starts when the gap to the previous event is <b>at least</b> <code>wait</code>.',
    ex: 'events at 0, 100, 150, 1000 with wait 200 → fires at 350 and 1200',
    warn: 'Event times are given in ascending order.',
    key: 'An event fires if the next event is at least wait later (or there is none).',
    task: 'return the list of times at which the debounced function actually runs.',
    t: [[[0, 100, 150, 1000], 200, [350, 1200]], [[], 200, []], [[0], 50, [50]], [[0, 50, 100], 50, [50, 100, 150]], [[0, 10, 20, 30], 100, [130]]],
    jsSol: `const out = [];
for (let i = 0; i < times.length; i++) {
  if (i === times.length - 1 || times[i + 1] - times[i] >= wait) out.push(times[i] + wait);
}
return out;`,
    pySol: `out = []
for i in range(len(times)):
    if i == len(times) - 1 or times[i + 1] - times[i] >= wait:
        out.append(times[i] + wait)
return out`,
    hint: 'For each event, look at the gap to the next one. If the gap is at least wait (or it is the last event), the timer completes: record time + wait.' });

  A({ title: 'Throttle: which events pass?', js: 'throttleFires', py: 'throttle_fires', params: 'times, interval',
    idea: 'A <b>throttled</b> function (scroll handlers, API calls, button mashing) runs at most once per <code>interval</code>. The first event always passes. After that, an event passes only if at least <code>interval</code> milliseconds have gone by since the <i>last event that passed</i>. Events that arrive too early are dropped (not delayed).',
    ex: 'events 0, 10, 50, 100, 120, 200 with interval 100 → 0, 100, 200 pass',
    warn: 'Measure from the last event that <b>passed</b>, not from the last event that arrived.',
    key: 'Remember the time of the last pass.',
    task: 'return the list of event times that are allowed through.',
    t: [[[0, 10, 50, 100, 120, 200], 100, [0, 100, 200]], [[], 50, []], [[5, 6, 7], 0, [5, 6, 7]], [[0, 99, 100], 100, [0, 100]]],
    jsSol: `const out = [];
let last = null;
for (const t of times) {
  if (last === null || t - last >= interval) { out.push(t); last = t; }
}
return out;`,
    pySol: `out = []
last = None
for t in times:
    if last is None or t - last >= interval:
        out.append(t)
        last = t
return out`,
    hint: 'Keep last (the last passing time). Let an event through if there is no last or t - last >= interval.' });

  A({ title: 'Parse command-line arguments', js: 'parseArgs', py: 'parse_args', params: 'args',
    idea: 'Every command-line tool turns <code>["--name=ana", "-v", "--port", "80", "file.txt"]</code> into options and plain arguments. Rules: <code>--key=value</code> sets a value; <code>--key value</code> takes the next word as its value if that word does not start with a dash; a lone <code>--key</code> is a true flag; <code>-abc</code> sets each letter a, b, c to true; everything else is a <b>positional</b> argument.',
    ex: '<code>--port 80</code> → port: “80”; <code>--force</code> → force: true',
    warn: 'A word starting with a dash is never taken as a value.',
    key: 'Walk the list with an index so an option can consume the next word.',
    task: 'return an object <code>{flags, positional}</code>. Values are text; bare flags are true.',
    t: [[['--name=ana', '-v', '--port', '80', 'file.txt'], { flags: { name: 'ana', v: true, port: '80' }, positional: ['file.txt'] }], [['a', 'b'], { flags: {}, positional: ['a', 'b'] }], [['--force'], { flags: { force: true }, positional: [] }], [['--a', '--b'], { flags: { a: true, b: true }, positional: [] }], [['-abc'], { flags: { a: true, b: true, c: true }, positional: [] }], [[], { flags: {}, positional: [] }]],
    jsSol: `const flags = {}, positional = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const e = a.indexOf('=');
    if (e >= 0) flags[a.slice(2, e)] = a.slice(e + 1);
    else if (i + 1 < args.length && !args[i + 1].startsWith('-')) { flags[a.slice(2)] = args[i + 1]; i++; }
    else flags[a.slice(2)] = true;
  } else if (a.startsWith('-') && a.length > 1) {
    for (const c of a.slice(1)) flags[c] = true;
  } else positional.push(a);
}
return { flags, positional };`,
    pySol: `flags = {}
positional = []
i = 0
while i < len(args):
    a = args[i]
    if a.startswith('--'):
        e = a.find('=')
        if e >= 0:
            flags[a[2:e]] = a[e + 1:]
        elif i + 1 < len(args) and not args[i + 1].startswith('-'):
            flags[a[2:]] = args[i + 1]
            i += 1
        else:
            flags[a[2:]] = True
    elif a.startswith('-') and len(a) > 1:
        for c in a[1:]:
            flags[c] = True
    else:
        positional.append(a)
    i += 1
return {'flags': flags, 'positional': positional}`,
    hint: 'Use an index loop. For “--key”, look at the next word; if it exists and does not start with “-”, consume it as the value.' });

  A({ title: 'Read a value by JSON path', js: 'jsonGet', py: 'json_get', params: 'obj, path',
    idea: 'Config tools, API clients and test frameworks pull one value out of nested JSON with a <b>path</b> such as <code>a.b[0].c</code>: names separated by dots go into objects, and <code>[n]</code> picks list item n. If any step does not exist (missing name, index out of range, or trying to go into a plain value) the answer is the text <code>N/A</code>.',
    ex: '{a:{b:[10,{c:"x"}]}} with <code>a.b[1].c</code> → x',
    warn: 'Do not crash on a path that goes too deep.',
    key: 'Turn the path into a list of steps, then walk.',
    task: 'return the value at <code>path</code> in <code>obj</code>, or “N/A” if it does not exist.',
    t: [[{ a: { b: [10, { c: 'x' }] } }, 'a.b[1].c', 'x'], [{ a: { b: [10, { c: 'x' }] } }, 'a.b[0]', 10], [{ a: 1 }, 'a.b', 'N/A'], [{ a: [1, 2] }, 'a[5]', 'N/A'], [{ a: 1 }, 'a', 1], [{}, 'x', 'N/A']],
    jsSol: `const steps = path.split('[').join('.').split(']').join('').split('.').filter(Boolean);
let cur = obj;
for (const s of steps) {
  if (Array.isArray(cur)) {
    const i = Number(s);
    if (!Number.isInteger(i) || i < 0 || i >= cur.length) return 'N/A';
    cur = cur[i];
  } else if (cur !== null && typeof cur === 'object' && s in cur) cur = cur[s];
  else return 'N/A';
}
return cur;`,
    pySol: `steps = [s for s in path.replace('[', '.').replace(']', '').split('.') if s]
cur = obj
for s in steps:
    if isinstance(cur, list):
        if not s.isdigit() or int(s) >= len(cur):
            return 'N/A'
        cur = cur[int(s)]
    elif isinstance(cur, dict) and s in cur:
        cur = cur[s]
    else:
        return 'N/A'
return cur`,
    hint: 'Replace “[” with “.” and drop “]”, split on “.”, then walk: lists need a valid number, objects need the key.' });

  A({ title: 'Flatten nested JSON', js: 'flatten', py: 'flatten', params: 'obj',
    idea: 'Spreadsheets, environment variables and log indexes cannot hold nested data, so tools <b>flatten</b> it: <code>{a:{b:1,c:[1,2]}}</code> becomes <code>{"a.b":1,"a.c.0":1,"a.c.1":2}</code>. Each key is the path to the value, joined by dots; list items use their index. Only the leaf values (text, numbers, true/false) appear in the result.',
    ex: '{a:[{b:2}]} → {“a.0.b”: 2}',
    warn: 'A recursive helper function makes this short.',
    key: 'Recurse with the path so far.',
    task: 'return a flat object mapping dotted paths to leaf values.',
    t: [[{ a: { b: 1, c: [1, 2] } }, { 'a.b': 1, 'a.c.0': 1, 'a.c.1': 2 }], [{}, {}], [{ x: 1 }, { x: 1 }], [{ a: [{ b: 2 }] }, { 'a.0.b': 2 }], [{ name: 'Ann', tags: ['x'] }, { name: 'Ann', 'tags.0': 'x' }]],
    jsSol: `const out = {};
function walk(v, prefix) {
  if (Array.isArray(v)) v.forEach((x, i) => walk(x, prefix ? prefix + '.' + i : String(i)));
  else if (v !== null && typeof v === 'object') Object.keys(v).forEach(k => walk(v[k], prefix ? prefix + '.' + k : k));
  else out[prefix] = v;
}
walk(obj, '');
return out;`,
    pySol: `out = {}
def walk(v, prefix):
    if isinstance(v, list):
        for i, x in enumerate(v):
            walk(x, prefix + '.' + str(i) if prefix else str(i))
    elif isinstance(v, dict):
        for k in v:
            walk(v[k], prefix + '.' + k if prefix else k)
    else:
        out[prefix] = v
walk(obj, '')
return out`,
    hint: 'Write walk(value, prefix): lists and objects recurse with prefix + “.” + key; anything else is stored under prefix.' });

  A({ title: 'Format a text table', js: 'formatTable', py: 'format_table', params: 'rows',
    idea: 'CLI tools such as <code>kubectl get pods</code> and <code>docker ps</code> print neat columns. To align text, find the <b>widest cell in each column</b>, pad every cell with spaces on the right to that width, and join the cells with <code> | </code>. Remove trailing spaces from each line. An empty table gives no lines.',
    ex: '[[“name”,“age”],[“Ann”,“30”]] → “name | age”, “Ann  | 30”',
    warn: 'Rows all have the same number of cells.',
    key: 'Column widths first, then pad.',
    task: 'return a list of formatted lines.',
    t: [[[['a', 'bb'], ['ccc', 'd']], ['a   | bb', 'ccc | d']], [[], []], [[['x']], ['x']], [[['name', 'age'], ['Ann', '30']], ['name | age', 'Ann  | 30']]],
    jsSol: `if (!rows.length) return [];
const widths = rows[0].map((_, c) => Math.max(...rows.map(r => String(r[c]).length)));
return rows.map(r => r.map((cell, c) => String(cell).padEnd(widths[c])).join(' | ').trimEnd());`,
    pySol: `if not rows:
    return []
widths = [max(len(str(r[c])) for r in rows) for c in range(len(rows[0]))]
return [' | '.join(str(cell).ljust(widths[c]) for c, cell in enumerate(r)).rstrip() for r in rows]`,
    hint: 'Compute each column’s maximum length, pad cells with padEnd / ljust, join with “ | ”, then trim the end.' });
})();

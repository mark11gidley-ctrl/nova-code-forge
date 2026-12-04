/* ===================== Build It Yourself (Nova Code Forge 22.0) =====================
   Small versions of real tools: tokenizer, calculator, regex, undo, transactions, stack machine, encodings. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const B = o => F(Object.assign({ track: 'Build It Yourself', pre: 'bi-', params: '' }, o, o.cls ? { head: { js: 'class ' + o.cls, py: 'class ' + o.cls } } : {}));
  const sk = (name, jsBody, pyBody) => ({ js: 'class ' + name + ' {\n' + jsBody + '}\n', py: 'class ' + name + ':\n' + pyBody });

  B({ title: 'Tokenizer', js: 'tokenize', py: 'tokenize', params: 'expr',
    idea: 'Every language tool (compiler, calculator, search box, syntax highlighter) starts the same way: a <b>tokenizer</b> (lexer) turns raw text into a list of meaningful pieces called <i>tokens</i>. Walk the characters once: skip spaces, gather digits (and a decimal point) into a number token, and emit each operator or bracket as its own token. Later stages work on tokens, not characters, which makes them much simpler.',
    ex: '"12+3*(4-1)" → "12", "+", "3", "*", "(", "4", "-", "1", ")"',
    warn: 'Numbers can have several characters: keep reading while you see digits or ".".',
    key: 'Characters in, tokens out.',
    task: 'return the tokens of an arithmetic expression as a list of strings. Numbers are digits with an optional decimal point; every other non-space character (+ − * / ( )) is a one-character token.',
    t: [['12+3*(4-1)', ['12', '+', '3', '*', '(', '4', '-', '1', ')']], [' 7 ', ['7']], ['3.5*2', ['3.5', '*', '2']], ['', []], ['(1)', ['(', '1', ')']]],
    jsSol: `const out = [];
let i = 0;
while (i < expr.length) {
  const ch = expr[i];
  if (ch === ' ') { i++; continue; }
  if ((ch >= '0' && ch <= '9') || ch === '.') {
    let j = i;
    while (j < expr.length && ((expr[j] >= '0' && expr[j] <= '9') || expr[j] === '.')) j++;
    out.push(expr.slice(i, j));
    i = j;
  } else { out.push(ch); i++; }
}
return out;`,
    pySol: `out = []
i = 0
while i < len(expr):
    ch = expr[i]
    if ch == " ":
        i += 1
        continue
    if ch.isdigit() or ch == ".":
        j = i
        while j < len(expr) and (expr[j].isdigit() or expr[j] == "."):
            j += 1
        out.append(expr[i:j])
        i = j
    else:
        out.append(ch)
        i += 1
return out`,
    hint: 'Loop with an index. Skip spaces; for a digit or ".", advance j while digits continue and push the slice; otherwise push the single character.' });

  B({ title: 'Calculator (recursive descent parser)', js: 'evalExpr', py: 'eval_expr', params: 'expr',
    idea: 'To respect “multiplication before addition” and brackets, write one small function per level of the grammar: <code>expr</code> handles + and − between <code>term</code>s; <code>term</code> handles × and ÷ between <code>factor</code>s; <code>factor</code> is a number, a bracketed <code>expr</code>, or a unary minus. Each function calls the next level down, so tighter-binding operators are evaluated first automatically. This <b>recursive-descent</b> style is how many real parsers are written. Operators of equal rank group left to right (8 ÷ 2 ÷ 2 = 2).',
    ex: '"2+3*4" → term 2, then term 3*4 = 12 → 14;   "(2+3)*4" → 20',
    warn: 'Loop (do not recurse) over repeated operators of the same level, or subtraction would group to the right.',
    key: 'One function per precedence level; each calls the tighter one.',
    task: 'evaluate an expression with numbers (decimals allowed), + − * /, brackets and unary minus. Input is valid.',
    t: [['2+3*4', 14], ['(2+3)*4', 20], ['10/4', 2.5], ['-3+5', 2], ['2*(3+(4-1))', 12], ['8/2/2', 2], ['2-3-4', -5], [' 1 + 2 ', 3]],
    jsSol: `const toks = expr.match(/\\d+\\.?\\d*|\\.\\d+|[-+*/()]/g) || [];
let pos = 0;
const peek = () => toks[pos], next = () => toks[pos++];
const parseExpr = () => {
  let v = parseTerm();
  while (peek() === '+' || peek() === '-') { const op = next(); const r = parseTerm(); v = op === '+' ? v + r : v - r; }
  return v;
};
const parseTerm = () => {
  let v = parseFactor();
  while (peek() === '*' || peek() === '/') { const op = next(); const r = parseFactor(); v = op === '*' ? v * r : v / r; }
  return v;
};
const parseFactor = () => {
  const t = next();
  if (t === '-') return -parseFactor();
  if (t === '(') { const v = parseExpr(); next(); return v; }
  return Number(t);
};
return parseExpr();`,
    pySol: `import re
toks = re.findall(r"\\d+\\.?\\d*|\\.\\d+|[-+*/()]", expr)
pos = [0]
def peek():
    return toks[pos[0]] if pos[0] < len(toks) else None
def nxt():
    pos[0] += 1
    return toks[pos[0] - 1]
def parse_expr():
    v = parse_term()
    while peek() in ("+", "-"):
        op = nxt()
        r = parse_term()
        v = v + r if op == "+" else v - r
    return v
def parse_term():
    v = parse_factor()
    while peek() in ("*", "/"):
        op = nxt()
        r = parse_factor()
        v = v * r if op == "*" else v / r
    return v
def parse_factor():
    t = nxt()
    if t == "-":
        return -parse_factor()
    if t == "(":
        v = parse_expr()
        nxt()
        return v
    return float(t)
return parse_expr()`,
    hint: 'Three functions: parseExpr (+,-) calls parseTerm (*,/) calls parseFactor (number, brackets, unary minus). Use while loops for repeated operators.' });

  B({ title: 'Reverse Polish notation evaluator', js: 'evalRpn', py: 'eval_rpn', params: 'tokens',
    idea: '<b>Reverse Polish notation</b> (postfix) writes the operator <i>after</i> its operands, so no brackets or precedence rules are needed: <code>(2 + 1) × 3</code> becomes <code>2 1 + 3 ×</code>. Evaluate it with a <b>stack</b>: push numbers; on an operator, pop the right operand, then the left operand, apply it and push the result. Calculators, bytecode interpreters and spreadsheet engines work this way internally.',
    ex: '["2","1","+","3","*"] → push 2, 1; "+" gives 3; push 3; "*" gives 9',
    warn: 'The <i>first</i> value popped is the right-hand operand: it matters for − and ÷. Integer division here truncates toward zero.',
    key: 'Numbers push; operators pop two and push the result.',
    task: 'tokens is a list of strings: integers or one of + − * /. Return the result. Division truncates toward zero (13 / 5 = 2, −13 / 5 = −2).',
    t: [[['2', '1', '+', '3', '*'], 9], [['4', '13', '5', '/', '+'], 6], [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'], 22], [['7'], 7], [['3', '4', '-'], -1]],
    jsSol: `const st = [];
for (const t of tokens) {
  if (t === '+' || t === '-' || t === '*' || t === '/') {
    const b = st.pop(), a = st.pop();
    st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b));
  } else st.push(Number(t));
}
return st.pop();`,
    pySol: `st = []
for t in tokens:
    if t in ("+", "-", "*", "/"):
        b = st.pop()
        a = st.pop()
        if t == "+":
            st.append(a + b)
        elif t == "-":
            st.append(a - b)
        elif t == "*":
            st.append(a * b)
        else:
            st.append(int(a / b))
    else:
        st.append(int(t))
return st.pop()`,
    hint: 'Stack. Number → push. Operator → b = pop, a = pop, push a op b (truncate for division).' });

  B({ title: 'Wildcard matching', js: 'matchWild', py: 'match_wild', params: 'pattern, text',
    idea: 'File searches use <b>glob</b> patterns: <code>?</code> matches exactly one character and <code>*</code> matches any run of characters, including none. Let <code>dp[i][j]</code> be true if the first i pattern characters match the first j text characters. A normal letter or <code>?</code> needs <code>dp[i−1][j−1]</code> and a matching character. A <code>*</code> either matches nothing (<code>dp[i−1][j]</code>) or swallows one more character (<code>dp[i][j−1]</code>). Cost: O(len(pattern) × len(text)).',
    ex: '"a*b?c" matches "aXXbYc": * = "XX", ? = "Y"',
    warn: 'A leading <code>*</code> can match the empty text, so initialise row 0 carefully.',
    key: '* = skip nothing or eat one more.',
    task: 'return true if the whole text matches the whole pattern.',
    t: [['a*b?c', 'aXXbYc', true], ['*', '', true], ['a?c', 'ac', false], ['*a*', 'bab', true], ['abc', 'abc', true], ['a*b', 'acd', false]],
    jsSol: `const m = pattern.length, n = text.length;
const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
dp[0][0] = true;
for (let i = 1; i <= m; i++) {
  if (pattern[i - 1] === '*') dp[i][0] = dp[i - 1][0];
  for (let j = 1; j <= n; j++) {
    const p = pattern[i - 1];
    if (p === '*') dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
    else dp[i][j] = dp[i - 1][j - 1] && (p === '?' || p === text[j - 1]);
  }
}
return dp[m][n];`,
    pySol: `m, n = len(pattern), len(text)
dp = [[False] * (n + 1) for _ in range(m + 1)]
dp[0][0] = True
for i in range(1, m + 1):
    p = pattern[i - 1]
    if p == "*":
        dp[i][0] = dp[i - 1][0]
    for j in range(1, n + 1):
        if p == "*":
            dp[i][j] = dp[i - 1][j] or dp[i][j - 1]
        else:
            dp[i][j] = dp[i - 1][j - 1] and (p == "?" or p == text[j - 1])
return dp[m][n]`,
    hint: 'dp[0][0] = true. For "*": dp[i][j] = dp[i-1][j] or dp[i][j-1]. Otherwise dp[i-1][j-1] and (p is "?" or p equals the text letter).' });

  B({ title: 'Regular expression matching (. and *)', js: 'regexMatch', py: 'regex_match', params: 's, p',
    idea: 'A tiny regex engine: <code>.</code> matches any one character and <code>x*</code> matches <i>zero or more</i> copies of the character (or dot) before it. Recursion on the front of the pattern: if the next pattern item is followed by <code>*</code>, either skip it entirely (<code>match(s, p[2:])</code>) or, if the first character matches, consume one text character and keep the star (<code>match(s[1:], p)</code>). Otherwise match one character and move both on. Memoise or use a table to avoid repeated work.',
    ex: '"aab" matches "c*a*b": c* = nothing, a* = "aa", b = "b"',
    warn: 'The star belongs to the character <i>before</i> it and may repeat zero times.',
    key: 'Star: skip it, or eat one matching character and stay.',
    task: 'return true if the entire string s matches the entire pattern p (p contains letters, "." and "*"; a "*" always follows a letter or ".").',
    t: [['aa', 'a', false], ['aa', 'a*', true], ['ab', '.*', true], ['aab', 'c*a*b', true], ['mississippi', 'mis*is*p*.', false], ['', 'a*', true]],
    jsSol: `const memo = new Map();
const go = (i, j) => {
  const key = i * 1000 + j;
  if (memo.has(key)) return memo.get(key);
  let res;
  if (j === p.length) res = i === s.length;
  else {
    const first = i < s.length && (p[j] === '.' || p[j] === s[i]);
    if (p[j + 1] === '*') res = go(i, j + 2) || (first && go(i + 1, j));
    else res = first && go(i + 1, j + 1);
  }
  memo.set(key, res);
  return res;
};
return go(0, 0);`,
    pySol: `from functools import lru_cache
@lru_cache(None)
def go(i, j):
    if j == len(p):
        return i == len(s)
    first = i < len(s) and (p[j] == "." or p[j] == s[i])
    if j + 1 < len(p) and p[j + 1] == "*":
        return go(i, j + 2) or (first and go(i + 1, j))
    return first and go(i + 1, j + 1)
return bool(go(0, 0))`,
    hint: 'go(i, j): if the pattern is used up, text must be used up. If p[j+1] is "*": skip it (j+2) or, if the first letters match, advance i. Else match one letter and advance both.' });

  B({ title: 'Autocomplete with a trie', js: 'Autocomplete', py: 'Autocomplete', cls: 'Autocomplete',
    idea: 'A search box that suggests words as you type needs “all words starting with this prefix”, fast. A <b>trie</b> stores words letter by letter so words sharing a prefix share a path. To suggest: walk down the prefix, then collect words below that node. Visiting children in alphabetical order yields suggestions already sorted. Cost depends on the prefix length and the number of suggestions, not on how many words are stored.',
    ex: 'words car, card, care, cat, dog → suggest("car", 2) = ["car", "card"]',
    warn: 'A node can both end a word and have children (“car” and “card”): keep a flag for word-end.',
    key: 'Shared prefixes share nodes; sorted children give sorted results.',
    task: '<code>insert(word)</code> (duplicates are ignored; returns nothing) and <code>suggest(prefix, k)</code> returning at most k stored words that start with prefix, in alphabetical order.',
    starters: sk('Autocomplete', '  constructor() {\n    // your code here\n  }\n  insert(word) {}\n  suggest(prefix, k) {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def insert(self, word):\n        pass\n\n    def suggest(self, prefix, k):\n        pass\n'),
    t: [{ js: '(a => { ["car", "card", "care", "cat", "dog", "car"].forEach(w => a.insert(w)); return [a.suggest("car", 2), a.suggest("ca", 10), a.suggest("x", 3), a.suggest("", 2)]; })(new Autocomplete())', py: '(lambda a: ([a.insert(w) for w in ["car", "card", "care", "cat", "dog", "car"]], [a.suggest("car", 2), a.suggest("ca", 10), a.suggest("x", 3), a.suggest("", 2)])[1])(Autocomplete())', expect: [['car', 'card'], ['car', 'card', 'care', 'cat'], [], ['car', 'card']] }],
    jsSol: `class Autocomplete {
  constructor() { this.root = { kids: {}, end: false }; }
  insert(word) {
    let node = this.root;
    for (const ch of word) node = node.kids[ch] ??= { kids: {}, end: false };
    node.end = true;
  }
  suggest(prefix, k) {
    let node = this.root;
    for (const ch of prefix) { node = node.kids[ch]; if (!node) return []; }
    const out = [];
    const walk = (n, path) => {
      if (out.length >= k) return;
      if (n.end) out.push(path);
      for (const ch of Object.keys(n.kids).sort()) walk(n.kids[ch], path + ch);
    };
    walk(node, prefix);
    return out;
  }
}
`,
    pySol: `class Autocomplete:
    def __init__(self):
        self.root = {"kids": {}, "end": False}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node["kids"].setdefault(ch, {"kids": {}, "end": False})
        node["end"] = True

    def suggest(self, prefix, k):
        node = self.root
        for ch in prefix:
            node = node["kids"].get(ch)
            if node is None:
                return []
        out = []
        def walk(n, path):
            if len(out) >= k:
                return
            if n["end"]:
                out.append(path)
            for ch in sorted(n["kids"]):
                walk(n["kids"][ch], path + ch)
        walk(node, prefix)
        return out
`,
    hint: 'Nodes hold kids and an end flag. suggest: walk down the prefix, then depth-first through sorted kids, collecting words until k are found.' });

  B({ title: 'Key-value store with transactions', js: 'TxStore', py: 'TxStore', cls: 'TxStore',
    idea: 'Databases let you try changes and then <b>commit</b> (keep) or <b>roll back</b> (undo) them. A simple way to build that: keep the permanent data plus a <i>stack of layers</i>. <code>begin</code> pushes an empty layer; writes go to the top layer; a read looks from the top layer downwards and falls back to the permanent data. Deleting inside a transaction must be recorded as a special “deleted” marker so it hides older values. <code>rollback</code> just throws the top layer away; <code>commit</code> merges every layer into the permanent data.',
    ex: 'set a=1; begin; set a=2; begin; delete a; get a → none; rollback; get a → 2',
    warn: 'A deletion in a layer is not the same as “missing from the layer”: use a marker.',
    key: 'Layers on a stack: read downwards, rollback pops, commit merges.',
    task: '<code>set(k, v)</code>, <code>get(k)</code> (null / None if missing or deleted), <code>delete(k)</code>, <code>begin()</code>, <code>rollback()</code> (undo the innermost transaction; true, or false if none is open) and <code>commit()</code> (make all open transactions permanent; true, or false if none is open). set/delete/begin return nothing.',
    starters: sk('TxStore', '  constructor() {\n    // your code here\n  }\n  set(k, v) {}\n  get(k) {}\n  delete(k) {}\n  begin() {}\n  rollback() {}\n  commit() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def set(self, k, v):\n        pass\n\n    def get(self, k):\n        pass\n\n    def delete(self, k):\n        pass\n\n    def begin(self):\n        pass\n\n    def rollback(self):\n        pass\n\n    def commit(self):\n        pass\n'),
    t: [{ js: '(s => [s.set("a", 1), s.begin(), s.set("a", 2), s.get("a"), s.begin(), s.delete("a"), s.get("a"), s.rollback(), s.get("a"), s.rollback(), s.get("a"), s.rollback(), s.begin(), s.set("b", 5), s.commit(), s.get("b"), s.commit()])(new TxStore())', py: '(lambda s: [s.set("a", 1), s.begin(), s.set("a", 2), s.get("a"), s.begin(), s.delete("a"), s.get("a"), s.rollback(), s.get("a"), s.rollback(), s.get("a"), s.rollback(), s.begin(), s.set("b", 5), s.commit(), s.get("b"), s.commit()])(TxStore())', expect: [null, null, null, 2, null, null, null, true, 2, true, 1, false, null, null, true, 5, false] }],
    jsSol: `class TxStore {
  constructor() { this.base = new Map(); this.layers = []; }
  set(k, v) { (this.layers.length ? this.layers[this.layers.length - 1] : this.base).set(k, v); }
  delete(k) {
    if (this.layers.length) this.layers[this.layers.length - 1].set(k, undefined);
    else this.base.delete(k);
  }
  get(k) {
    for (let i = this.layers.length - 1; i >= 0; i--) {
      if (this.layers[i].has(k)) { const v = this.layers[i].get(k); return v === undefined ? null : v; }
    }
    return this.base.has(k) ? this.base.get(k) : null;
  }
  begin() { this.layers.push(new Map()); }
  rollback() { if (!this.layers.length) return false; this.layers.pop(); return true; }
  commit() {
    if (!this.layers.length) return false;
    for (const layer of this.layers) for (const [k, v] of layer) { if (v === undefined) this.base.delete(k); else this.base.set(k, v); }
    this.layers = [];
    return true;
  }
}
`,
    pySol: `class TxStore:
    GONE = object()

    def __init__(self):
        self.base = {}
        self.layers = []

    def set(self, k, v):
        (self.layers[-1] if self.layers else self.base)[k] = v

    def delete(self, k):
        if self.layers:
            self.layers[-1][k] = TxStore.GONE
        else:
            self.base.pop(k, None)

    def get(self, k):
        for layer in reversed(self.layers):
            if k in layer:
                v = layer[k]
                return None if v is TxStore.GONE else v
        return self.base.get(k)

    def begin(self):
        self.layers.append({})

    def rollback(self):
        if not self.layers:
            return False
        self.layers.pop()
        return True

    def commit(self):
        if not self.layers:
            return False
        for layer in self.layers:
            for k, v in layer.items():
                if v is TxStore.GONE:
                    self.base.pop(k, None)
                else:
                    self.base[k] = v
        self.layers = []
        return True
`,
    hint: 'Keep base plus a list of dict layers. Writes go to the top layer (or base if none). get searches layers from the top. Use a marker value for deletes inside a layer.' });

  B({ title: 'Undo and redo', js: 'UndoEditor', py: 'UndoEditor', cls: 'UndoEditor',
    idea: 'Undo/redo is two stacks. Every edit pushes onto the <b>undo</b> stack. Undo pops from it, reverses the edit and pushes it onto the <b>redo</b> stack; redo does the opposite. The rule everyone expects: making a <i>new</i> edit after undoing throws away the redo stack (the old future no longer exists). Real editors store small “commands” rather than whole copies of the document, to save memory.',
    ex: 'type "ab", type "cd" → "abcd"; undo → "ab"; redo → "abcd"; undo, type "X" → "abX"; redo is now impossible',
    warn: 'Clear the redo stack whenever a new edit happens.',
    key: 'Two stacks; a new edit empties redo.',
    task: '<code>type(s)</code> appends text (returns nothing), <code>undo()</code> reverses the last typed piece (true, or false if there is nothing to undo), <code>redo()</code> re-applies it (true or false) and <code>text()</code> returns the current text.',
    starters: sk('UndoEditor', '  constructor() {\n    // your code here\n  }\n  type(s) {}\n  undo() {}\n  redo() {}\n  text() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def type(self, s):\n        pass\n\n    def undo(self):\n        pass\n\n    def redo(self):\n        pass\n\n    def text(self):\n        pass\n'),
    t: [{ js: '(e => [e.type("ab"), e.type("cd"), e.text(), e.undo(), e.text(), e.redo(), e.text(), e.undo(), e.type("X"), e.text(), e.redo(), e.undo(), e.undo(), e.undo(), e.text()])(new UndoEditor())', py: '(lambda e: [e.type("ab"), e.type("cd"), e.text(), e.undo(), e.text(), e.redo(), e.text(), e.undo(), e.type("X"), e.text(), e.redo(), e.undo(), e.undo(), e.undo(), e.text()])(UndoEditor())', expect: [null, null, 'abcd', true, 'ab', true, 'abcd', true, null, 'abX', false, true, true, false, ''] }],
    jsSol: `class UndoEditor {
  constructor() { this.done = []; this.undone = []; }
  type(s) { this.done.push(s); this.undone = []; }
  undo() { if (!this.done.length) return false; this.undone.push(this.done.pop()); return true; }
  redo() { if (!this.undone.length) return false; this.done.push(this.undone.pop()); return true; }
  text() { return this.done.join(''); }
}
`,
    pySol: `class UndoEditor:
    def __init__(self):
        self.done = []
        self.undone = []

    def type(self, s):
        self.done.append(s)
        self.undone = []

    def undo(self):
        if not self.done:
            return False
        self.undone.append(self.done.pop())
        return True

    def redo(self):
        if not self.undone:
            return False
        self.done.append(self.undone.pop())
        return True

    def text(self):
        return "".join(self.done)
`,
    hint: 'Two lists: done (typed pieces) and undone. type pushes to done and empties undone; undo/redo move the last piece between them; text joins done.' });

  B({ title: 'Parse nested lists', js: 'parseNested', py: 'parse_nested', params: 's',
    idea: 'JSON, config files and code all contain <b>nesting</b>: a list inside a list. The tidy way to read nesting is a <b>recursive parser</b> with an index into the text. <code>parseValue</code> looks at the current character: <code>[</code> starts a list (parse values separated by commas until <code>]</code>); otherwise it reads a (possibly negative) number. The recursion mirrors the structure of the data.',
    ex: '"[1,[2,3],4]" → [1, [2, 3], 4]',
    warn: 'Skip spaces before every token, and remember the empty list <code>[]</code>.',
    key: 'A list contains values; a value can be a list.',
    task: 'parse a string like "[1, [2, -3], []]" (lists and whole numbers only) into nested lists of numbers.',
    t: [['[1,[2,3],4]', [1, [2, 3], 4]], ['[]', []], ['[ -5 , [ [ ] ] ]', [-5, [[]]]], ['[7]', [7]], ['[10,20]', [10, 20]]],
    jsSol: `let i = 0;
const skip = () => { while (s[i] === ' ') i++; };
const value = () => {
  skip();
  if (s[i] === '[') {
    i++;
    const out = [];
    skip();
    if (s[i] === ']') { i++; return out; }
    for (;;) {
      out.push(value());
      skip();
      if (s[i] === ',') { i++; continue; }
      i++;
      return out;
    }
  }
  let j = i;
  if (s[j] === '-') j++;
  while (j < s.length && s[j] >= '0' && s[j] <= '9') j++;
  const n = Number(s.slice(i, j));
  i = j;
  return n;
};
return value();`,
    pySol: `pos = [0]
def skip():
    while s[pos[0]] == " ":
        pos[0] += 1
def value():
    skip()
    if s[pos[0]] == "[":
        pos[0] += 1
        out = []
        skip()
        if s[pos[0]] == "]":
            pos[0] += 1
            return out
        while True:
            out.append(value())
            skip()
            if s[pos[0]] == ",":
                pos[0] += 1
                continue
            pos[0] += 1
            return out
    i = j = pos[0]
    if s[j] == "-":
        j += 1
    while j < len(s) and s[j].isdigit():
        j += 1
    pos[0] = j
    return int(s[i:j])
return value()`,
    hint: 'value(): skip spaces; "[" → read values until "]" (commas between; handle empty); otherwise read an optional "-" and digits.' });

  B({ title: 'A tiny stack machine', js: 'runProgram', py: 'run_program', params: 'program',
    idea: 'Every programming language ends up as instructions for a machine. The simplest design is a <b>stack machine</b>: instructions pop their inputs from a stack and push results. Keep an <b>instruction pointer</b> (the index of the next instruction); normally it moves forward by one, but jumps change it, and that is all a loop or an <code>if</code> is at the lowest level. Java bytecode and WebAssembly are stack machines.',
    ex: '["push 2", "push 3", "add", "print"] prints 5',
    warn: 'For <code>sub</code>, the value under the top is the left operand: push 10, push 4, sub gives 6.',
    key: 'Stack + instruction pointer = a computer.',
    task: 'run the program and return the list of printed numbers. Instructions: <code>push n</code>, <code>add</code>, <code>sub</code>, <code>mul</code> (pop two, push result; sub is second-from-top minus top), <code>dup</code>, <code>swap</code>, <code>print</code> (pop and output), <code>jmp t</code> (go to instruction t), <code>jmpz t</code> (pop; if it is 0 go to t). The program ends when the pointer passes the last instruction.',
    t: [[['push 2', 'push 3', 'add', 'print'], [5]], [['push 10', 'push 4', 'sub', 'print'], [6]], [['push 1', 'push 2', 'swap', 'sub', 'print'], [1]], [['push 3', 'dup', 'print', 'push 1', 'sub', 'dup', 'jmpz 8', 'jmp 1', 'push 99', 'print'], [3, 2, 1, 99]], [[], []]],
    jsSol: `const st = [], out = [];
let ip = 0;
while (ip < program.length) {
  const [op, arg] = program[ip].split(' ');
  ip++;
  if (op === 'push') st.push(Number(arg));
  else if (op === 'add') { const b = st.pop(), a = st.pop(); st.push(a + b); }
  else if (op === 'sub') { const b = st.pop(), a = st.pop(); st.push(a - b); }
  else if (op === 'mul') { const b = st.pop(), a = st.pop(); st.push(a * b); }
  else if (op === 'dup') st.push(st[st.length - 1]);
  else if (op === 'swap') { const b = st.pop(), a = st.pop(); st.push(b, a); }
  else if (op === 'print') out.push(st.pop());
  else if (op === 'jmp') ip = Number(arg);
  else if (op === 'jmpz') { if (st.pop() === 0) ip = Number(arg); }
}
return out;`,
    pySol: `st, out = [], []
ip = 0
while ip < len(program):
    parts = program[ip].split(" ")
    op = parts[0]
    arg = parts[1] if len(parts) > 1 else None
    ip += 1
    if op == "push":
        st.append(int(arg))
    elif op == "add":
        b = st.pop()
        a = st.pop()
        st.append(a + b)
    elif op == "sub":
        b = st.pop()
        a = st.pop()
        st.append(a - b)
    elif op == "mul":
        b = st.pop()
        a = st.pop()
        st.append(a * b)
    elif op == "dup":
        st.append(st[-1])
    elif op == "swap":
        b = st.pop()
        a = st.pop()
        st.extend([b, a])
    elif op == "print":
        out.append(st.pop())
    elif op == "jmp":
        ip = int(arg)
    elif op == "jmpz":
        if st.pop() == 0:
            ip = int(arg)
return out`,
    hint: 'Loop while ip < len(program): split the instruction, advance ip, then handle each op. jmp sets ip; jmpz pops and sets ip only when the value is 0.' });

  B({ title: 'Cache with expiry (TTL)', js: 'TTLCache', py: 'TTLCache', cls: 'TTLCache',
    idea: 'Cached data goes stale, so entries get a <b>time to live</b> (TTL). Store each value with its <i>expiry time</i> (<code>now + ttl</code>). A read compares the current time with the expiry: if it has passed, treat the entry as missing and delete it (“lazy expiry”). Passing the clock in as an argument (instead of calling the system clock inside) makes the cache deterministic and testable, a habit worth copying. Here an entry stops being valid <i>at</i> its expiry time.',
    ex: 'set a for 10 at time 0 → valid at 5, gone at 10',
    warn: 'Count only live entries in <code>size</code>; expired ones may still be stored.',
    key: 'expiry = now + ttl; valid while now &lt; expiry.',
    task: '<code>set(key, value, ttl, now)</code>, <code>get(key, now)</code> (value, or null / None if missing or expired) and <code>size(now)</code> (number of live entries).',
    starters: sk('TTLCache', '  constructor() {\n    // your code here\n  }\n  set(key, value, ttl, now) {}\n  get(key, now) {}\n  size(now) {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def set(self, key, value, ttl, now):\n        pass\n\n    def get(self, key, now):\n        pass\n\n    def size(self, now):\n        pass\n'),
    t: [{ js: '(c => [c.set("a", 1, 10, 0), c.get("a", 5), c.set("b", 2, 5, 3), c.size(4), c.size(8), c.get("b", 8), c.get("a", 10), c.size(10)])(new TTLCache())', py: '(lambda c: [c.set("a", 1, 10, 0), c.get("a", 5), c.set("b", 2, 5, 3), c.size(4), c.size(8), c.get("b", 8), c.get("a", 10), c.size(10)])(TTLCache())', expect: [null, 1, null, 2, 1, null, null, 0] }],
    jsSol: `class TTLCache {
  constructor() { this.m = new Map(); }
  set(key, value, ttl, now) { this.m.set(key, { value, exp: now + ttl }); }
  get(key, now) {
    const e = this.m.get(key);
    if (!e) return null;
    if (now >= e.exp) { this.m.delete(key); return null; }
    return e.value;
  }
  size(now) {
    let n = 0;
    for (const e of this.m.values()) if (now < e.exp) n++;
    return n;
  }
}
`,
    pySol: `class TTLCache:
    def __init__(self):
        self.m = {}

    def set(self, key, value, ttl, now):
        self.m[key] = (value, now + ttl)

    def get(self, key, now):
        e = self.m.get(key)
        if e is None:
            return None
        if now >= e[1]:
            del self.m[key]
            return None
        return e[0]

    def size(self, now):
        return sum(1 for _, exp in self.m.values() if now < exp)
`,
    hint: 'Store (value, now + ttl). get returns the value only if now < expiry, otherwise delete it and return null. size counts entries with now < expiry.' });

  B({ title: 'Word wrap', js: 'wrapText', py: 'wrap_text', params: 'text, width',
    idea: 'Every text box, terminal and printer wraps lines. The simple <b>greedy</b> algorithm reads words in order and puts each on the current line if it still fits (line length + 1 space + word ≤ width); otherwise it starts a new line. It is not always the prettiest layout (word processors use smarter methods), but it is fast, predictable and easy to get right. A word longer than the width gets a line of its own rather than being cut.',
    ex: '"the quick brown fox", width 10 → "the quick" / "brown fox"',
    warn: 'Do not add a space before the first word of a line.',
    key: 'Add the word if it fits, else start a new line.',
    task: 'split text on spaces and return the list of wrapped lines (single spaces between words). Empty text gives an empty list.',
    t: [['the quick brown fox', 10, ['the quick', 'brown fox']], ['a b c', 3, ['a b', 'c']], ['', 5, []], ['supercalifragilistic is', 5, ['supercalifragilistic', 'is']], ['hi', 2, ['hi']]],
    jsSol: `const words = text.split(' ').filter(Boolean);
const lines = [];
let cur = '';
for (const w of words) {
  if (!cur) cur = w;
  else if (cur.length + 1 + w.length <= width) cur += ' ' + w;
  else { lines.push(cur); cur = w; }
}
if (cur) lines.push(cur);
return lines;`,
    pySol: `words = text.split()
lines = []
cur = ""
for w in words:
    if not cur:
        cur = w
    elif len(cur) + 1 + len(w) <= width:
        cur += " " + w
    else:
        lines.append(cur)
        cur = w
if cur:
    lines.append(cur)
return lines`,
    hint: 'Keep the current line. If empty, start with the word; if the word fits (len + 1 + len(word) <= width) append it; otherwise push the line and start a new one.' });

  B({ title: 'Huffman coding cost', js: 'huffmanCost', py: 'huffman_cost', params: 'freqs',
    idea: '<b>Huffman coding</b> compresses data by giving frequent symbols short bit codes and rare ones long codes (ZIP, PNG and JPEG use it). The code tree is built greedily: repeatedly take the <i>two smallest</i> weights, merge them into one node whose weight is their sum, and put it back. The total number of bits needed for the whole message equals the <b>sum of all the merged weights</b>, since every merge adds one bit to each symbol beneath it. No other prefix code does better.',
    ex: '[1, 2, 3, 4]: merge 1+2=3, then 3+3=6, then 4+6=10 → bits = 3 + 6 + 10 = 19',
    warn: 'A single symbol needs no merges, so its cost is 0 here.',
    key: 'Merge the two lightest, again and again; add up the merges.',
    task: 'freqs lists how many times each symbol occurs. Return the total number of bits of an optimal Huffman encoding of the whole message (sum of the merged weights).',
    t: [[[5, 9, 12, 13, 16, 45], 224], [[1], 0], [[1, 1], 2], [[], 0], [[1, 2, 3, 4], 19]],
    jsSol: `const a = [...freqs].sort((x, y) => x - y);
let total = 0;
while (a.length > 1) {
  const s = a.shift() + a.shift();
  total += s;
  let i = 0;
  while (i < a.length && a[i] < s) i++;
  a.splice(i, 0, s);
}
return total;`,
    pySol: `a = sorted(freqs)
total = 0
while len(a) > 1:
    s = a.pop(0) + a.pop(0)
    total += s
    i = 0
    while i < len(a) and a[i] < s:
        i += 1
    a.insert(i, s)
return total`,
    hint: 'Keep the weights sorted. Repeatedly remove the two smallest, add their sum to total, and insert the sum back in order.' });

  B({ title: 'Base64 encoding', js: 'base64Encode', py: 'base64_encode', params: 's',
    idea: '<b>Base64</b> writes any bytes using only 64 safe characters (A–Z, a–z, 0–9, +, /), which is why it appears in emails, data URLs and tokens. Take the bytes in groups of 3 (24 bits) and cut them into four 6-bit numbers; each number picks a letter from the table. If the last group has only 1 or 2 bytes, pad the output with <code>=</code> up to a multiple of 4. It is <i>encoding</i>, not encryption: anyone can reverse it. Output is about 33% larger than the input.',
    ex: '"Man" = 77, 97, 110 → bits 010011 010110 000101 101110 → T W F u',
    warn: 'The number of <code>=</code> signs depends on how many bytes are missing from the final group.',
    key: '3 bytes → 4 characters; pad with =.',
    task: 'return the Base64 text of an ASCII string (write the conversion yourself; do not use a built-in Base64 function).',
    t: [['Man', 'TWFu'], ['Ma', 'TWE='], ['M', 'TQ=='], ['', ''], ['hello', 'aGVsbG8=']],
    jsSol: `const T = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
let out = '';
for (let i = 0; i < s.length; i += 3) {
  const b0 = s.charCodeAt(i), b1 = i + 1 < s.length ? s.charCodeAt(i + 1) : 0, b2 = i + 2 < s.length ? s.charCodeAt(i + 2) : 0;
  const n = (b0 << 16) | (b1 << 8) | b2;
  out += T[(n >> 18) & 63] + T[(n >> 12) & 63];
  out += i + 1 < s.length ? T[(n >> 6) & 63] : '=';
  out += i + 2 < s.length ? T[n & 63] : '=';
}
return out;`,
    pySol: `T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
out = ""
for i in range(0, len(s), 3):
    b0 = ord(s[i])
    b1 = ord(s[i + 1]) if i + 1 < len(s) else 0
    b2 = ord(s[i + 2]) if i + 2 < len(s) else 0
    n = (b0 << 16) | (b1 << 8) | b2
    out += T[(n >> 18) & 63] + T[(n >> 12) & 63]
    out += T[(n >> 6) & 63] if i + 1 < len(s) else "="
    out += T[n & 63] if i + 2 < len(s) else "="
return out`,
    hint: 'For each group of up to 3 bytes build n = b0<<16 | b1<<8 | b2 (missing bytes = 0), take four 6-bit slices, and replace the slices for missing bytes with "=".' });

  B({ title: 'Luhn check digit', js: 'luhnValid', py: 'luhn_valid', params: 'digits',
    idea: 'Card and ID numbers end with a <b>check digit</b> that catches typing mistakes. The <b>Luhn algorithm</b>: starting from the right, leave the last digit as it is, <i>double every second digit</i> to its left (if doubling gives more than 9, subtract 9), add everything up. The number is valid if the total is a multiple of 10. It catches any single wrong digit and most swaps of neighbouring digits. It is a typo detector, not a security feature.',
    ex: '79927398713: doubling every second digit from the right gives a total of 70 → valid',
    warn: 'Start doubling with the second digit from the right, not the last one.',
    key: 'Double every second digit from the right; the total must end in 0.',
    task: 'digits is a string of digits. Return true if it passes the Luhn check.',
    t: [['79927398713', true], ['79927398710', false], ['0', true], ['4111111111111111', true], ['1234567812345678', false]],
    jsSol: `let sum = 0, dbl = false;
for (let i = digits.length - 1; i >= 0; i--) {
  let d = Number(digits[i]);
  if (dbl) { d *= 2; if (d > 9) d -= 9; }
  sum += d;
  dbl = !dbl;
}
return sum % 10 === 0;`,
    pySol: `total = 0
dbl = False
for ch in reversed(digits):
    d = int(ch)
    if dbl:
        d *= 2
        if d > 9:
            d -= 9
    total += d
    dbl = not dbl
return total % 10 == 0`,
    hint: 'Walk from the right with a flag that flips each step; double (and subtract 9 if over 9) when the flag is set; check sum % 10 == 0.' });

  B({ title: 'Compare version numbers', js: 'compareVersions', py: 'compare_versions', params: 'a, b',
    idea: 'Version strings like <code>1.2.10</code> are <b>not</b> decimals and not plain text: comparing as text says "1.2.10" &lt; "1.2.9". Split on dots and compare the parts as <i>numbers</i>, left to right; the first difference decides. If one version is shorter, missing parts count as 0, so <code>1.0</code> equals <code>1.0.0</code>. Package managers use this (with extra rules for pre-releases) every time they choose which versions are compatible.',
    ex: '"1.2.10" vs "1.2.9": 10 &gt; 9 → first is newer',
    warn: 'Convert the pieces to numbers before comparing.',
    key: 'Split, compare numerically part by part, pad with 0.',
    task: 'return 1 if a is newer than b, −1 if older, 0 if equal.',
    t: [['1.2.10', '1.2.9', 1], ['1.0', '1.0.0', 0], ['0.9', '1.0', -1], ['2', '1.99.99', 1], ['1.01', '1.001', 0]],
    jsSol: `const x = a.split('.').map(Number), y = b.split('.').map(Number);
const n = Math.max(x.length, y.length);
for (let i = 0; i < n; i++) {
  const p = x[i] || 0, q = y[i] || 0;
  if (p !== q) return p > q ? 1 : -1;
}
return 0;`,
    pySol: `x = [int(p) for p in a.split(".")]
y = [int(p) for p in b.split(".")]
n = max(len(x), len(y))
for i in range(n):
    p = x[i] if i < len(x) else 0
    q = y[i] if i < len(y) else 0
    if p != q:
        return 1 if p > q else -1
return 0`,
    hint: 'Split both on ".", convert to numbers, compare position by position treating missing parts as 0.' });

  B({ title: 'Roman numerals', js: 'toRoman', py: 'to_roman', params: 'n',
    idea: 'Roman numerals are a classic <b>greedy</b> conversion. List the values from largest to smallest, <i>including the subtractive pairs</i> (900 = CM, 400 = CD, 90 = XC, 40 = XL, 9 = IX, 4 = IV). For each value, write its symbol as many times as it fits in what is left of the number. Because the table is ordered and contains the special pairs, the first value that fits is always the right choice.',
    ex: '1994 = 1000 (M) + 900 (CM) + 90 (XC) + 4 (IV) → MCMXCIV',
    warn: 'Forgetting the pairs (CM, CD, XC, XL, IX, IV) gives “IIII” instead of “IV”.',
    key: 'Greedy over a sorted value table that includes the pairs.',
    task: 'return the Roman numeral for 1 ≤ n ≤ 3999.',
    t: [[1994, 'MCMXCIV'], [4, 'IV'], [58, 'LVIII'], [3999, 'MMMCMXCIX'], [9, 'IX']],
    jsSol: `const vals = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
let out = '';
for (const [v, sym] of vals) while (n >= v) { out += sym; n -= v; }
return out;`,
    pySol: `vals = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
out = ""
for v, sym in vals:
    while n >= v:
        out += sym
        n -= v
return out`,
    hint: 'Table of (value, symbol) from 1000 down to 1 with the six pairs. For each, append the symbol while n >= value, subtracting.' });

  B({ title: 'Multiply big numbers as strings', js: 'multiplyStrings', py: 'multiply_strings', params: 'a, b',
    idea: 'Ordinary numbers overflow (JavaScript loses exactness above 2⁵³). To multiply numbers of any size, do what you learned in school, <b>digit by digit</b>. The digit at position i of a times the digit at position j of b contributes to result positions <code>i + j + 1</code> (the units place of this product) and <code>i + j</code> (the carry). Add into a result array of length <code>len(a) + len(b)</code>, then handle carries from the right. Strip leading zeros at the end. Cost: O(len(a) · len(b)).',
    ex: '"123" × "456" = "56088"',
    warn: 'Process carries after adding, and return "0" (not "000") when the product is zero.',
    key: 'digit i × digit j lands at i + j + 1.',
    task: 'return the product of two non-negative integers given as digit strings, as a string. Do not convert the whole strings to numbers.',
    t: [['123', '456', '56088'], ['0', '999', '0'], ['999', '999', '998001'], ['2', '3', '6'], ['12345678901234567890', '98765432109876543210', '1219326311370217952237463801111263526900']],
    jsSol: `const res = new Array(a.length + b.length).fill(0);
for (let i = a.length - 1; i >= 0; i--) {
  for (let j = b.length - 1; j >= 0; j--) {
    const sum = Number(a[i]) * Number(b[j]) + res[i + j + 1];
    res[i + j + 1] = sum % 10;
    res[i + j] += Math.floor(sum / 10);
  }
}
const s = res.join('').replace(/^0+/, '');
return s === '' ? '0' : s;`,
    pySol: `res = [0] * (len(a) + len(b))
for i in range(len(a) - 1, -1, -1):
    for j in range(len(b) - 1, -1, -1):
        total = int(a[i]) * int(b[j]) + res[i + j + 1]
        res[i + j + 1] = total % 10
        res[i + j] += total // 10
s = "".join(map(str, res)).lstrip("0")
return s if s else "0"`,
    hint: 'res has len(a)+len(b) zeros. For each pair add digit*digit to res[i+j+1], keep the units there and add the carry to res[i+j]. Join and strip leading zeros.' });
})();

/* ===================== Data Structures from Scratch (Nova Code Forge 21.0 "Monarch") =====================
   Build the structures you use every day, yourself. Each class is checked by tests in JavaScript AND Python. */
(() => {
  const F = window.__F199;
  const D = o => F(Object.assign({ track: 'Data Structures from Scratch', pre: 'ds-', params: '' }, o,
    o.cls ? { head: { js: 'class ' + o.cls, py: 'class ' + o.cls } } : {}));
  const sk = (name, jsBody, pyBody) => ({ js: 'class ' + name + ' {\n' + jsBody + '}\n', py: 'class ' + name + ':\n' + pyBody });

  D({ title: 'Stack', js: 'Stack', py: 'Stack', cls: 'Stack',
    idea: 'A <b>stack</b> is last in, first out (LIFO), like a pile of plates: you only touch the top. <code>push</code> adds to the top, <code>pop</code> removes and returns the top, <code>peek</code> looks at the top without removing it. With a list/array all three are O(1). Stacks power undo, bracket matching, the function call stack and depth-first search.',
    ex: 'push 1, push 2 → [1, 2]   peek → 2   pop → 2 (stack is now [1])',
    warn: 'Decide what pop and peek do on an empty stack. Here they return null (None) instead of crashing.',
    key: 'Last in, first out; every operation touches only the top.',
    task: '<code>push(x)</code> (returns nothing), <code>pop()</code>, <code>peek()</code> (both return null / None when empty), <code>size()</code> and <code>isEmpty()</code> (Python: <code>is_empty()</code>).',
    starters: sk('Stack', '  constructor() {\n    // your code here\n  }\n  push(x) {}\n  pop() {}\n  peek() {}\n  size() {}\n  isEmpty() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def push(self, x):\n        pass\n\n    def pop(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def size(self):\n        pass\n\n    def is_empty(self):\n        pass\n'),
    t: [{ js: '(s => [s.push(1), s.push(2), s.peek(), s.pop(), s.size(), s.pop(), s.pop(), s.isEmpty()])(new Stack())', py: '(lambda s: [s.push(1), s.push(2), s.peek(), s.pop(), s.size(), s.pop(), s.pop(), s.is_empty()])(Stack())', expect: [null, null, 2, 2, 1, 1, null, true] },
      { js: 'new Stack().peek()', py: 'Stack().peek()', expect: null }],
    jsSol: `class Stack {
  constructor() { this.items = []; }
  push(x) { this.items.push(x); }
  pop() { return this.items.length ? this.items.pop() : null; }
  peek() { return this.items.length ? this.items[this.items.length - 1] : null; }
  size() { return this.items.length; }
  isEmpty() { return this.items.length === 0; }
}
`,
    pySol: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop() if self.items else None

    def peek(self):
        return self.items[-1] if self.items else None

    def size(self):
        return len(self.items)

    def is_empty(self):
        return len(self.items) == 0
`,
    hint: 'Keep a list. push appends, pop removes the last item (check for empty first), peek reads the last item.' });

  D({ title: 'Queue', js: 'Queue', py: 'Queue', cls: 'Queue',
    idea: 'A <b>queue</b> is first in, first out (FIFO), like a line at a shop. <code>enqueue</code> adds at the back, <code>dequeue</code> removes from the front. Removing from the front of a plain array shifts every item, which is O(n). A fast queue keeps a <b>head index</b> that moves forward (or uses a linked list or a deque), so each operation is O(1). Queues drive breadth-first search, task schedulers and message buffers.',
    ex: 'enqueue 1, 2, 3 → dequeue gives 1, then 2, then 3',
    warn: 'Using <code>array.shift()</code> (JS) or <code>list.pop(0)</code> (Python) is O(n) per call; for big queues use a head index or a deque.',
    key: 'First in, first out; track the front with an index instead of shifting.',
    task: '<code>enqueue(x)</code> (returns nothing), <code>dequeue()</code> (null / None when empty) and <code>size()</code>.',
    starters: sk('Queue', '  constructor() {\n    // your code here\n  }\n  enqueue(x) {}\n  dequeue() {}\n  size() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(q => [q.enqueue(1), q.enqueue(2), q.dequeue(), q.enqueue(3), q.dequeue(), q.dequeue(), q.dequeue(), q.size()])(new Queue())', py: '(lambda q: [q.enqueue(1), q.enqueue(2), q.dequeue(), q.enqueue(3), q.dequeue(), q.dequeue(), q.dequeue(), q.size()])(Queue())', expect: [null, null, 1, null, 2, 3, null, 0] },
      { js: '(q => [q.enqueue("a"), q.size()])(new Queue())', py: '(lambda q: [q.enqueue("a"), q.size()])(Queue())', expect: [null, 1] }],
    jsSol: `class Queue {
  constructor() { this.items = []; this.head = 0; }
  enqueue(x) { this.items.push(x); }
  dequeue() {
    if (this.head >= this.items.length) return null;
    return this.items[this.head++];
  }
  size() { return this.items.length - this.head; }
}
`,
    pySol: `class Queue:
    def __init__(self):
        self.items = []
        self.head = 0

    def enqueue(self, x):
        self.items.append(x)

    def dequeue(self):
        if self.head >= len(self.items):
            return None
        x = self.items[self.head]
        self.head += 1
        return x

    def size(self):
        return len(self.items) - self.head
`,
    hint: 'Keep a list and a head index. dequeue returns items[head] and moves head forward; size = len - head.' });

  D({ title: 'Linked list', js: 'LinkedList', py: 'LinkedList', cls: 'LinkedList',
    idea: 'A <b>linked list</b> is a chain of nodes; each node holds a value and a link to the next node. You only keep the first node (the <i>head</i>). Adding at the front is O(1). Reaching the n-th item means walking n links: O(n). Inserting or removing is cheap once you stand on the right node, but you must reconnect the links carefully.',
    ex: 'head → 0 → 1 → 2 → null\nremove 1: the node before it (0) now links to 2',
    warn: 'To remove the head node, move the head forward; for any other node, you need the <i>previous</i> node to relink.',
    key: 'A node is a value plus a link; the list is just the head.',
    task: '<code>append(v)</code> (to the end), <code>prepend(v)</code> (to the front), <code>remove(v)</code> (first match; return true, or false if absent) and <code>toList()</code> (Python: <code>to_list()</code>) returning the values in order. Use nodes, not a built-in list.',
    starters: sk('LinkedList', '  constructor() {\n    // your code here\n  }\n  append(v) {}\n  prepend(v) {}\n  remove(v) {}\n  toList() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def append(self, v):\n        pass\n\n    def prepend(self, v):\n        pass\n\n    def remove(self, v):\n        pass\n\n    def to_list(self):\n        pass\n'),
    t: [{ js: '(l => [l.append(1), l.append(2), l.prepend(0), l.toList(), l.remove(1), l.toList(), l.remove(9)])(new LinkedList())', py: '(lambda l: [l.append(1), l.append(2), l.prepend(0), l.to_list(), l.remove(1), l.to_list(), l.remove(9)])(LinkedList())', expect: [null, null, null, [0, 1, 2], true, [0, 2], false] },
      { js: '(l => [l.prepend(5), l.remove(5), l.toList(), l.append(7), l.toList()])(new LinkedList())', py: '(lambda l: [l.prepend(5), l.remove(5), l.to_list(), l.append(7), l.to_list()])(LinkedList())', expect: [null, true, [], null, [7]] }],
    jsSol: `class LinkedList {
  constructor() { this.head = null; }
  append(v) {
    const node = { val: v, next: null };
    if (!this.head) { this.head = node; return; }
    let cur = this.head;
    while (cur.next) cur = cur.next;
    cur.next = node;
  }
  prepend(v) { this.head = { val: v, next: this.head }; }
  remove(v) {
    if (!this.head) return false;
    if (this.head.val === v) { this.head = this.head.next; return true; }
    let cur = this.head;
    while (cur.next && cur.next.val !== v) cur = cur.next;
    if (!cur.next) return false;
    cur.next = cur.next.next;
    return true;
  }
  toList() {
    const out = [];
    for (let cur = this.head; cur; cur = cur.next) out.push(cur.val);
    return out;
  }
}
`,
    pySol: `class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, v):
        node = {"val": v, "next": None}
        if self.head is None:
            self.head = node
            return
        cur = self.head
        while cur["next"] is not None:
            cur = cur["next"]
        cur["next"] = node

    def prepend(self, v):
        self.head = {"val": v, "next": self.head}

    def remove(self, v):
        if self.head is None:
            return False
        if self.head["val"] == v:
            self.head = self.head["next"]
            return True
        cur = self.head
        while cur["next"] is not None and cur["next"]["val"] != v:
            cur = cur["next"]
        if cur["next"] is None:
            return False
        cur["next"] = cur["next"]["next"]
        return True

    def to_list(self):
        out = []
        cur = self.head
        while cur is not None:
            out.append(cur["val"])
            cur = cur["next"]
        return out
`,
    hint: 'Nodes are {val, next}. remove: handle the head separately, otherwise find the node whose next has the value and skip over it.' });

  D({ title: 'Deque (double-ended queue)', js: 'Deque', py: 'Deque', cls: 'Deque',
    idea: 'A <b>deque</b> (say “deck”) lets you add and remove at <i>both</i> ends in O(1). It works as a stack, a queue, or both at once. It is the right tool for sliding-window maximums, undo/redo histories and work-stealing schedulers. Python ships <code>collections.deque</code>; JavaScript has no built-in one, so you build it (two indexes into an object is enough).',
    ex: 'pushBack 1, 2; pushFront 0 → [0, 1, 2]; popBack → 2; popFront → 0',
    warn: 'Handle “empty” in all four pop/push directions; negative and positive indexes can both be used as keys.',
    key: 'Both ends O(1): a stack and a queue in one.',
    task: '<code>pushFront(x)</code>, <code>pushBack(x)</code> (return nothing), <code>popFront()</code>, <code>popBack()</code> (null / None when empty) and <code>size()</code>. Python names: <code>push_front</code>, <code>push_back</code>, <code>pop_front</code>, <code>pop_back</code>.',
    starters: sk('Deque', '  constructor() {\n    // your code here\n  }\n  pushFront(x) {}\n  pushBack(x) {}\n  popFront() {}\n  popBack() {}\n  size() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def push_front(self, x):\n        pass\n\n    def push_back(self, x):\n        pass\n\n    def pop_front(self):\n        pass\n\n    def pop_back(self):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(d => [d.pushBack(1), d.pushBack(2), d.pushFront(0), d.popBack(), d.popFront(), d.popFront(), d.popFront(), d.size()])(new Deque())', py: '(lambda d: [d.push_back(1), d.push_back(2), d.push_front(0), d.pop_back(), d.pop_front(), d.pop_front(), d.pop_front(), d.size()])(Deque())', expect: [null, null, null, 2, 0, 1, null, 0] },
      { js: '(d => [d.pushFront(1), d.pushFront(2), d.popBack(), d.size()])(new Deque())', py: '(lambda d: [d.push_front(1), d.push_front(2), d.pop_back(), d.size()])(Deque())', expect: [null, null, 1, 1] }],
    jsSol: `class Deque {
  constructor() { this.data = {}; this.lo = 0; this.hi = 0; }
  pushFront(x) { this.data[--this.lo] = x; }
  pushBack(x) { this.data[this.hi++] = x; }
  popFront() {
    if (this.lo === this.hi) return null;
    const x = this.data[this.lo]; delete this.data[this.lo++]; return x;
  }
  popBack() {
    if (this.lo === this.hi) return null;
    const x = this.data[--this.hi]; delete this.data[this.hi]; return x;
  }
  size() { return this.hi - this.lo; }
}
`,
    pySol: `class Deque:
    def __init__(self):
        self.data = {}
        self.lo = 0
        self.hi = 0

    def push_front(self, x):
        self.lo -= 1
        self.data[self.lo] = x

    def push_back(self, x):
        self.data[self.hi] = x
        self.hi += 1

    def pop_front(self):
        if self.lo == self.hi:
            return None
        x = self.data.pop(self.lo)
        self.lo += 1
        return x

    def pop_back(self):
        if self.lo == self.hi:
            return None
        self.hi -= 1
        return self.data.pop(self.hi)

    def size(self):
        return self.hi - self.lo
`,
    hint: 'Store items under integer keys between lo and hi. Front pushes decrease lo; back pushes use hi.' });

  D({ title: 'Ring buffer', js: 'RingBuffer', py: 'RingBuffer', cls: 'RingBuffer',
    idea: 'A <b>ring (circular) buffer</b> is a fixed-size array used as a loop: when the write position reaches the end it wraps to the start, using <code>index % capacity</code>. Memory is allocated once, so there is no garbage and no resizing, which is why audio engines, network packet queues and game input buffers use it. Keep a <b>read position</b> and a <b>count</b>.',
    ex: 'capacity 3: write 1, 2, 3 (full); read 1; write 4 goes into the freed slot at the start',
    warn: 'Distinguish “full” from “empty”: the positions alone can look the same; keep a separate count.',
    key: 'Fixed memory, positions wrap around with modulo.',
    task: '<code>new RingBuffer(capacity)</code>; <code>write(x)</code> returns true, or false if full (nothing is overwritten); <code>read()</code> returns the oldest item or null / None; <code>size()</code> returns how many items are stored.',
    starters: sk('RingBuffer', '  constructor(capacity) {\n    // your code here\n  }\n  write(x) {}\n  read() {}\n  size() {}\n', '    def __init__(self, capacity):\n        pass  # your code here\n\n    def write(self, x):\n        pass\n\n    def read(self):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(b => [b.write(1), b.write(2), b.write(3), b.write(9), b.read(), b.write(4), b.size(), b.read(), b.read(), b.read(), b.read()])(new RingBuffer(3))', py: '(lambda b: [b.write(1), b.write(2), b.write(3), b.write(9), b.read(), b.write(4), b.size(), b.read(), b.read(), b.read(), b.read()])(RingBuffer(3))', expect: [true, true, true, false, 1, true, 3, 2, 3, 4, null] },
      { js: '(b => [b.write(1), b.write(2)])(new RingBuffer(1))', py: '(lambda b: [b.write(1), b.write(2)])(RingBuffer(1))', expect: [true, false] }],
    jsSol: `class RingBuffer {
  constructor(capacity) { this.buf = new Array(capacity); this.cap = capacity; this.start = 0; this.count = 0; }
  write(x) {
    if (this.count === this.cap) return false;
    this.buf[(this.start + this.count) % this.cap] = x;
    this.count++;
    return true;
  }
  read() {
    if (this.count === 0) return null;
    const x = this.buf[this.start];
    this.start = (this.start + 1) % this.cap;
    this.count--;
    return x;
  }
  size() { return this.count; }
}
`,
    pySol: `class RingBuffer:
    def __init__(self, capacity):
        self.buf = [None] * capacity
        self.cap = capacity
        self.start = 0
        self.count = 0

    def write(self, x):
        if self.count == self.cap:
            return False
        self.buf[(self.start + self.count) % self.cap] = x
        self.count += 1
        return True

    def read(self):
        if self.count == 0:
            return None
        x = self.buf[self.start]
        self.start = (self.start + 1) % self.cap
        self.count -= 1
        return x

    def size(self):
        return self.count
`,
    hint: 'Keep start and count. Write at (start + count) % capacity; read at start, then advance start with modulo.' });

  D({ title: 'Hash map with chaining', js: 'HashMap', py: 'HashMap', cls: 'HashMap',
    idea: 'A <b>hash map</b> turns a key into a bucket number with a <b>hash function</b>, then looks only in that bucket. Different keys can land in the same bucket (a <b>collision</b>); <b>chaining</b> handles this by keeping a small list of (key, value) pairs per bucket. With a good hash and enough buckets each list stays tiny, so get, put and remove are O(1) on average, O(n) if everything collides. Real maps also <i>resize</i> as they fill.',
    ex: 'hash("ab") = sum of letter codes mod 8 → bucket 3; "ba" has the same letters → same bucket → both stored in that bucket’s list',
    warn: 'On put, check whether the key already exists in the bucket and update it instead of adding a duplicate.',
    key: 'Hash picks the bucket; the bucket’s list resolves collisions.',
    task: 'with 8 buckets and hash = (sum of the character codes of the key) % 8, implement <code>put(k, v)</code> (add or update; returns nothing), <code>get(k)</code> (null / None if absent), <code>remove(k)</code> (true if it was present) and <code>size()</code>. Keys are strings.',
    starters: sk('HashMap', '  constructor() {\n    // your code here\n  }\n  put(k, v) {}\n  get(k) {}\n  remove(k) {}\n  size() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def put(self, k, v):\n        pass\n\n    def get(self, k):\n        pass\n\n    def remove(self, k):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(m => [m.put("ab", 1), m.put("ba", 2), m.get("ab"), m.get("ba"), m.put("ab", 9), m.get("ab"), m.size(), m.remove("ba"), m.remove("ba"), m.get("ba"), m.size()])(new HashMap())', py: '(lambda m: [m.put("ab", 1), m.put("ba", 2), m.get("ab"), m.get("ba"), m.put("ab", 9), m.get("ab"), m.size(), m.remove("ba"), m.remove("ba"), m.get("ba"), m.size()])(HashMap())', expect: [null, null, 1, 2, null, 9, 2, true, false, null, 1] },
      { js: 'new HashMap().get("x")', py: 'HashMap().get("x")', expect: null }],
    jsSol: `class HashMap {
  constructor() { this.buckets = Array.from({ length: 8 }, () => []); this.n = 0; }
  bucket(k) { let h = 0; for (const ch of k) h += ch.charCodeAt(0); return this.buckets[h % 8]; }
  put(k, v) {
    const b = this.bucket(k);
    for (const pair of b) if (pair[0] === k) { pair[1] = v; return; }
    b.push([k, v]); this.n++;
  }
  get(k) {
    for (const pair of this.bucket(k)) if (pair[0] === k) return pair[1];
    return null;
  }
  remove(k) {
    const b = this.bucket(k);
    const i = b.findIndex(p => p[0] === k);
    if (i < 0) return false;
    b.splice(i, 1); this.n--;
    return true;
  }
  size() { return this.n; }
}
`,
    pySol: `class HashMap:
    def __init__(self):
        self.buckets = [[] for _ in range(8)]
        self.n = 0

    def bucket(self, k):
        return self.buckets[sum(ord(ch) for ch in k) % 8]

    def put(self, k, v):
        b = self.bucket(k)
        for pair in b:
            if pair[0] == k:
                pair[1] = v
                return
        b.append([k, v])
        self.n += 1

    def get(self, k):
        for pair in self.bucket(k):
            if pair[0] == k:
                return pair[1]
        return None

    def remove(self, k):
        b = self.bucket(k)
        for i, pair in enumerate(b):
            if pair[0] == k:
                b.pop(i)
                self.n -= 1
                return True
        return False

    def size(self):
        return self.n
`,
    hint: 'bucket = buckets[sum of char codes % 8]; search that list for the key; update, append or remove there.' });

  D({ title: 'Dynamic array', js: 'DynamicArray', py: 'DynamicArray', cls: 'DynamicArray',
    idea: 'A <b>dynamic array</b> (JavaScript array, Python list) wraps a fixed block of memory. When it fills up, it allocates a block twice as big, copies everything over and continues. One resize costs O(n), but doubling means resizes get rarer, so the <b>average (amortised)</b> cost of <code>push</code> is O(1). Reading by index is O(1) because items sit side by side.',
    ex: 'capacity 2: push 1, 2 (full); push 3 → grow to 4; push 4, 5 → grow to 8',
    warn: 'Grow <i>before</i> writing into a full block, and copy the old items across.',
    key: 'Double when full: occasional O(n), average O(1).',
    task: 'start with capacity 2. <code>push(x)</code> (doubles the capacity when full; returns nothing), <code>get(i)</code> (null / None if out of range), <code>length()</code> and <code>capacity()</code>. Use your own fixed-size storage and copy on growth.',
    starters: sk('DynamicArray', '  constructor() {\n    // your code here\n  }\n  push(x) {}\n  get(i) {}\n  length() {}\n  capacity() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def push(self, x):\n        pass\n\n    def get(self, i):\n        pass\n\n    def length(self):\n        pass\n\n    def capacity(self):\n        pass\n'),
    t: [{ js: '(a => [a.push(1), a.push(2), a.capacity(), a.push(3), a.capacity(), a.push(4), a.push(5), a.capacity(), a.length(), a.get(4), a.get(9)])(new DynamicArray())', py: '(lambda a: [a.push(1), a.push(2), a.capacity(), a.push(3), a.capacity(), a.push(4), a.push(5), a.capacity(), a.length(), a.get(4), a.get(9)])(DynamicArray())', expect: [null, null, 2, null, 4, null, null, 8, 5, 5, null] }],
    jsSol: `class DynamicArray {
  constructor() { this.cap = 2; this.store = new Array(2); this.n = 0; }
  push(x) {
    if (this.n === this.cap) {
      const bigger = new Array(this.cap * 2);
      for (let i = 0; i < this.n; i++) bigger[i] = this.store[i];
      this.store = bigger; this.cap *= 2;
    }
    this.store[this.n++] = x;
  }
  get(i) { return i >= 0 && i < this.n ? this.store[i] : null; }
  length() { return this.n; }
  capacity() { return this.cap; }
}
`,
    pySol: `class DynamicArray:
    def __init__(self):
        self.cap = 2
        self.store = [None] * 2
        self.n = 0

    def push(self, x):
        if self.n == self.cap:
            bigger = [None] * (self.cap * 2)
            for i in range(self.n):
                bigger[i] = self.store[i]
            self.store = bigger
            self.cap *= 2
        self.store[self.n] = x
        self.n += 1

    def get(self, i):
        return self.store[i] if 0 <= i < self.n else None

    def length(self):
        return self.n

    def capacity(self):
        return self.cap
`,
    hint: 'If n == capacity: make a block twice as big, copy the items, switch to it. Then store the new item at index n.' });

  D({ title: 'Min-heap', js: 'MinHeap', py: 'MinHeap', cls: 'MinHeap',
    idea: 'A <b>binary min-heap</b> is a tree stored in an array where every parent is ≤ its children, so the smallest item is always at index 0. For the node at index <code>i</code>: children are at <code>2i + 1</code> and <code>2i + 2</code>, the parent is at <code>(i − 1) // 2</code>. <b>push</b>: add at the end and <i>sift up</i> while smaller than the parent. <b>pop</b>: take the root, move the last item to the root and <i>sift down</i> by swapping with the smaller child. Both O(log n); peek is O(1).',
    ex: 'push 5, 2, 8, 1 → root is 1. pop gives 1, then 2, then 5, then 8',
    warn: 'When sifting down, swap with the <i>smaller</i> child, and check that the child index exists.',
    key: 'Parent ≤ children; array indexes encode the tree.',
    task: '<code>push(x)</code> (returns nothing), <code>pop()</code> (smallest, or null / None when empty), <code>peek()</code> and <code>size()</code>. Do not use a built-in heap or sort.',
    starters: sk('MinHeap', '  constructor() {\n    // your code here\n  }\n  push(x) {}\n  pop() {}\n  peek() {}\n  size() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def push(self, x):\n        pass\n\n    def pop(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(h => [h.push(5), h.push(2), h.push(8), h.push(1), h.peek(), h.pop(), h.pop(), h.size(), h.pop(), h.pop(), h.pop()])(new MinHeap())', py: '(lambda h: [h.push(5), h.push(2), h.push(8), h.push(1), h.peek(), h.pop(), h.pop(), h.size(), h.pop(), h.pop(), h.pop()])(MinHeap())', expect: [null, null, null, null, 1, 1, 2, 2, 5, 8, null] },
      { js: '(h => { [9, 4, 7, 1, 3, 8, 2].forEach(x => h.push(x)); const out = []; while (h.size()) out.push(h.pop()); return out; })(new MinHeap())', py: '(lambda h: ([h.push(x) for x in [9, 4, 7, 1, 3, 8, 2]], [h.pop() for _ in range(7)])[1])(MinHeap())', expect: [1, 2, 3, 4, 7, 8, 9] }],
    jsSol: `class MinHeap {
  constructor() { this.a = []; }
  push(x) {
    const a = this.a; a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]]; i = p;
    }
  }
  pop() {
    const a = this.a;
    if (!a.length) return null;
    const top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let m = i; const l = 2 * i + 1, r = l + 1;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]]; i = m;
      }
    }
    return top;
  }
  peek() { return this.a.length ? this.a[0] : null; }
  size() { return this.a.length; }
}
`,
    pySol: `class MinHeap:
    def __init__(self):
        self.a = []

    def push(self, x):
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0:
            p = (i - 1) // 2
            if a[p] <= a[i]:
                break
            a[p], a[i] = a[i], a[p]
            i = p

    def pop(self):
        a = self.a
        if not a:
            return None
        top, last = a[0], a.pop()
        if a:
            a[0] = last
            i = 0
            while True:
                m = i
                l, r = 2 * i + 1, 2 * i + 2
                if l < len(a) and a[l] < a[m]:
                    m = l
                if r < len(a) and a[r] < a[m]:
                    m = r
                if m == i:
                    break
                a[m], a[i] = a[i], a[m]
                i = m
        return top

    def peek(self):
        return self.a[0] if self.a else None

    def size(self):
        return len(self.a)
`,
    hint: 'push: append then swap upward while smaller than the parent. pop: save root, put the last item at the root, swap downward with the smaller child.' });

  D({ title: 'Priority queue', js: 'PriorityQueue', py: 'PriorityQueue', cls: 'PriorityQueue',
    idea: 'A <b>priority queue</b> serves the most important item first, not the oldest. It is a heap with a rule for equal priorities. To keep it <b>fair</b> (first come, first served among equals) attach an increasing <b>sequence number</b> to each item and compare (priority, then sequence). Schedulers, game AI action selection, event systems and Dijkstra all use one.',
    ex: 'enqueue a(1), b(5), c(5), d(3) → dequeue order b, c, d, a',
    warn: 'Without a tie-breaker, equal priorities may come out in arbitrary order.',
    key: 'Highest priority first; ties in arrival order.',
    task: '<code>enqueue(item, priority)</code> (returns nothing), <code>dequeue()</code> returns the item with the highest priority (earliest first on ties), or null / None when empty, and <code>size()</code>.',
    starters: sk('PriorityQueue', '  constructor() {\n    // your code here\n  }\n  enqueue(item, priority) {}\n  dequeue() {}\n  size() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def enqueue(self, item, priority):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def size(self):\n        pass\n'),
    t: [{ js: '(q => [q.enqueue("a", 1), q.enqueue("b", 5), q.enqueue("c", 5), q.enqueue("d", 3), q.dequeue(), q.dequeue(), q.size(), q.dequeue(), q.dequeue(), q.dequeue()])(new PriorityQueue())', py: '(lambda q: [q.enqueue("a", 1), q.enqueue("b", 5), q.enqueue("c", 5), q.enqueue("d", 3), q.dequeue(), q.dequeue(), q.size(), q.dequeue(), q.dequeue(), q.dequeue()])(PriorityQueue())', expect: [null, null, null, null, 'b', 'c', 2, 'd', 'a', null] }],
    jsSol: `class PriorityQueue {
  constructor() { this.items = []; this.seq = 0; }
  enqueue(item, priority) { this.items.push({ item, priority, seq: this.seq++ }); }
  dequeue() {
    if (!this.items.length) return null;
    let best = 0;
    for (let i = 1; i < this.items.length; i++) {
      const a = this.items[i], b = this.items[best];
      if (a.priority > b.priority || (a.priority === b.priority && a.seq < b.seq)) best = i;
    }
    return this.items.splice(best, 1)[0].item;
  }
  size() { return this.items.length; }
}
`,
    pySol: `class PriorityQueue:
    def __init__(self):
        self.items = []
        self.seq = 0

    def enqueue(self, item, priority):
        self.items.append((priority, self.seq, item))
        self.seq += 1

    def dequeue(self):
        if not self.items:
            return None
        best = 0
        for i in range(1, len(self.items)):
            a, b = self.items[i], self.items[best]
            if a[0] > b[0] or (a[0] == b[0] and a[1] < b[1]):
                best = i
        return self.items.pop(best)[2]

    def size(self):
        return len(self.items)
`,
    hint: 'Store (priority, sequence, item). Dequeue picks the highest priority, smallest sequence on ties. (A heap does it in O(log n); a scan is fine here.)' });

  D({ title: 'Binary search tree', js: 'BST', py: 'BST', cls: 'BST',
    idea: 'In a <b>binary search tree</b>, each node’s left subtree holds smaller values and its right subtree larger ones. Searching or inserting follows one branch per level: O(height), which is O(log n) when the tree is balanced and O(n) when it degrades into a chain (for example inserting already-sorted data). An <b>in-order</b> walk (left, node, right) visits values in sorted order.',
    ex: 'insert 5, 3, 8, 1, 4 → in-order: 1, 3, 4, 5, 8; height 3',
    warn: 'Decide how to treat duplicates. Here duplicates are ignored.',
    key: 'Smaller left, larger right; in-order = sorted.',
    task: '<code>insert(x)</code> (ignore duplicates; returns nothing), <code>contains(x)</code>, <code>inorder()</code> (a list in ascending order) and <code>height()</code> (0 for an empty tree, 1 for a single node).',
    starters: sk('BST', '  constructor() {\n    // your code here\n  }\n  insert(x) {}\n  contains(x) {}\n  inorder() {}\n  height() {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def insert(self, x):\n        pass\n\n    def contains(self, x):\n        pass\n\n    def inorder(self):\n        pass\n\n    def height(self):\n        pass\n'),
    t: [{ js: '(t => [t.insert(5), t.insert(3), t.insert(8), t.insert(1), t.insert(4), t.insert(3), t.contains(4), t.contains(7), t.inorder(), t.height()])(new BST())', py: '(lambda t: [t.insert(5), t.insert(3), t.insert(8), t.insert(1), t.insert(4), t.insert(3), t.contains(4), t.contains(7), t.inorder(), t.height()])(BST())', expect: [null, null, null, null, null, null, true, false, [1, 3, 4, 5, 8], 3] },
      { js: '(t => [t.height(), t.inorder(), t.contains(1)])(new BST())', py: '(lambda t: [t.height(), t.inorder(), t.contains(1)])(BST())', expect: [0, [], false] }],
    jsSol: `class BST {
  constructor() { this.root = null; }
  insert(x) {
    const node = { val: x, left: null, right: null };
    if (!this.root) { this.root = node; return; }
    let cur = this.root;
    for (;;) {
      if (x === cur.val) return;
      const side = x < cur.val ? 'left' : 'right';
      if (!cur[side]) { cur[side] = node; return; }
      cur = cur[side];
    }
  }
  contains(x) {
    let cur = this.root;
    while (cur) {
      if (x === cur.val) return true;
      cur = x < cur.val ? cur.left : cur.right;
    }
    return false;
  }
  inorder() {
    const out = [];
    const walk = n => { if (!n) return; walk(n.left); out.push(n.val); walk(n.right); };
    walk(this.root);
    return out;
  }
  height() {
    const h = n => (n ? 1 + Math.max(h(n.left), h(n.right)) : 0);
    return h(this.root);
  }
}
`,
    pySol: `class BST:
    def __init__(self):
        self.root = None

    def insert(self, x):
        node = {"val": x, "left": None, "right": None}
        if self.root is None:
            self.root = node
            return
        cur = self.root
        while True:
            if x == cur["val"]:
                return
            side = "left" if x < cur["val"] else "right"
            if cur[side] is None:
                cur[side] = node
                return
            cur = cur[side]

    def contains(self, x):
        cur = self.root
        while cur is not None:
            if x == cur["val"]:
                return True
            cur = cur["left"] if x < cur["val"] else cur["right"]
        return False

    def inorder(self):
        out = []
        def walk(n):
            if n is None:
                return
            walk(n["left"])
            out.append(n["val"])
            walk(n["right"])
        walk(self.root)
        return out

    def height(self):
        def h(n):
            return 1 + max(h(n["left"]), h(n["right"])) if n is not None else 0
        return h(self.root)
`,
    hint: 'Walk down comparing with each node. inorder: recurse left, record, recurse right. height: 1 + max of the children, 0 for empty.' });

  D({ title: 'Graph (adjacency list)', js: 'Graph', py: 'Graph', cls: 'Graph',
    idea: 'A <b>graph</b> is nodes joined by edges. An <b>adjacency list</b> stores, for each node, the list of its neighbours: memory O(nodes + edges), and finding a node’s neighbours is instant. (An adjacency <i>matrix</i> uses O(nodes²) memory but answers “is there an edge a–b?” in O(1).) Breadth-first search visits nodes in rings of distance using a queue and a visited set.',
    ex: 'edges a–b, a–c, b–d → neighbours of a: [b, c]; BFS from a: a, b, c, d',
    warn: 'For undirected graphs add the edge in <i>both</i> directions. Mark nodes visited when queued.',
    key: 'A dictionary from node to its neighbours is a graph.',
    task: 'undirected graph with string nodes. <code>addEdge(a, b)</code> (returns nothing), <code>neighbors(a)</code> (sorted list; [] for unknown nodes) and <code>bfs(start)</code> returning nodes in visit order, always visiting neighbours in sorted order.',
    starters: sk('Graph', '  constructor() {\n    // your code here\n  }\n  addEdge(a, b) {}\n  neighbors(a) {}\n  bfs(start) {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def add_edge(self, a, b):\n        pass\n\n    def neighbors(self, a):\n        pass\n\n    def bfs(self, start):\n        pass\n'),
    t: [{ js: '(g => [g.addEdge("a", "b"), g.addEdge("a", "c"), g.addEdge("b", "d"), g.addEdge("c", "d"), g.addEdge("d", "e"), g.neighbors("d"), g.bfs("a"), g.bfs("e"), g.neighbors("z")])(new Graph())', py: '(lambda g: [g.add_edge("a", "b"), g.add_edge("a", "c"), g.add_edge("b", "d"), g.add_edge("c", "d"), g.add_edge("d", "e"), g.neighbors("d"), g.bfs("a"), g.bfs("e"), g.neighbors("z")])(Graph())', expect: [null, null, null, null, null, ['b', 'c', 'e'], ['a', 'b', 'c', 'd', 'e'], ['e', 'd', 'b', 'c', 'a'], []] }],
    jsSol: `class Graph {
  constructor() { this.adj = {}; }
  addEdge(a, b) {
    (this.adj[a] ??= new Set()).add(b);
    (this.adj[b] ??= new Set()).add(a);
  }
  neighbors(a) { return this.adj[a] ? [...this.adj[a]].sort() : []; }
  bfs(start) {
    const seen = new Set([start]), order = [], queue = [start];
    while (queue.length) {
      const n = queue.shift();
      order.push(n);
      for (const m of this.neighbors(n)) if (!seen.has(m)) { seen.add(m); queue.push(m); }
    }
    return order;
  }
}
`,
    pySol: `from collections import deque

class Graph:
    def __init__(self):
        self.adj = {}

    def add_edge(self, a, b):
        self.adj.setdefault(a, set()).add(b)
        self.adj.setdefault(b, set()).add(a)

    def neighbors(self, a):
        return sorted(self.adj.get(a, []))

    def bfs(self, start):
        seen = {start}
        order = []
        queue = deque([start])
        while queue:
            n = queue.popleft()
            order.append(n)
            for m in self.neighbors(n):
                if m not in seen:
                    seen.add(m)
                    queue.append(m)
        return order
`,
    hint: 'adj maps each node to a set. addEdge adds both directions. BFS: queue + seen set, visiting sorted neighbours.' });

  D({ title: 'Union-find', js: 'UnionFind', py: 'UnionFind', cls: 'UnionFind',
    idea: '<b>Union-find</b> (disjoint-set union) tracks which items are in the same group. Each item points to a parent; the group’s <b>root</b> points to itself. <code>find</code> follows parents to the root (and shortens the path, called <b>path compression</b>); <code>union</code> joins two roots. With path compression and union by size, operations are almost O(1). Used for connected components, Kruskal’s minimum spanning tree, and “are these two connected?”.',
    ex: 'start with {0} {1} {2} {3} {4} (5 groups); union(0,1), union(1,2) → {0,1,2} {3} {4} (3 groups)',
    warn: 'Join the <i>roots</i>, not the items themselves; and only count a merge if the roots differ.',
    key: 'Same root ⇔ same group.',
    task: '<code>new UnionFind(n)</code> for items 0..n-1; <code>union(a, b)</code> returns true if two groups were merged, false if already together; <code>connected(a, b)</code>; <code>components()</code> returns the current number of groups.',
    starters: sk('UnionFind', '  constructor(n) {\n    // your code here\n  }\n  union(a, b) {}\n  connected(a, b) {}\n  components() {}\n', '    def __init__(self, n):\n        pass  # your code here\n\n    def union(self, a, b):\n        pass\n\n    def connected(self, a, b):\n        pass\n\n    def components(self):\n        pass\n'),
    t: [{ js: '(u => [u.union(0, 1), u.union(1, 2), u.union(0, 2), u.connected(0, 2), u.connected(0, 3), u.components()])(new UnionFind(5))', py: '(lambda u: [u.union(0, 1), u.union(1, 2), u.union(0, 2), u.connected(0, 2), u.connected(0, 3), u.components()])(UnionFind(5))', expect: [true, true, false, true, false, 3] }],
    jsSol: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = new Array(n).fill(1); this.count = n; }
  find(x) { while (this.parent[x] !== x) { this.parent[x] = this.parent[this.parent[x]]; x = this.parent[x]; } return x; }
  union(a, b) {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra; this.size[ra] += this.size[rb]; this.count--;
    return true;
  }
  connected(a, b) { return this.find(a) === this.find(b); }
  components() { return this.count; }
}
`,
    pySol: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.count = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.count -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)

    def components(self):
        return self.count
`,
    hint: 'find walks to the root (compress the path). union joins two different roots (attach the smaller to the larger) and reduces the count.' });

  D({ title: 'Counter (multiset)', js: 'Counter', py: 'Counter', cls: 'Counter',
    idea: 'A <b>multiset</b> (bag, counter) remembers <i>how many times</i> each item was added. A hash map from item to count does it: add is O(1). Asking for the most common items means sorting the entries by count; ties need a rule so the answer is deterministic. Counters answer “top words”, “most frequent errors”, anagram checks and histograms.',
    ex: 'add b, a, b, c, a → counts a:2 b:2 c:1; most common 2 → [a, b] (tie broken by name)',
    warn: 'Python’s own <code>collections.Counter</code> exists, but in this lesson build the behaviour yourself with a plain dictionary.',
    key: 'A dictionary of counts.',
    task: '<code>add(x)</code> (returns nothing), <code>count(x)</code> (0 if never added) and <code>mostCommon(n)</code> (Python: <code>most_common(n)</code>) returning the n largest as [item, count] pairs, highest count first, ties by item in ascending order.',
    starters: sk('Counter', '  constructor() {\n    // your code here\n  }\n  add(x) {}\n  count(x) {}\n  mostCommon(n) {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def add(self, x):\n        pass\n\n    def count(self, x):\n        pass\n\n    def most_common(self, n):\n        pass\n'),
    t: [{ js: '(c => [c.add("b"), c.add("a"), c.add("b"), c.add("c"), c.add("a"), c.count("a"), c.count("z"), c.mostCommon(2), c.mostCommon(9)])(new Counter())', py: '(lambda c: [c.add("b"), c.add("a"), c.add("b"), c.add("c"), c.add("a"), c.count("a"), c.count("z"), c.most_common(2), c.most_common(9)])(Counter())', expect: [null, null, null, null, null, 2, 0, [['a', 2], ['b', 2]], [['a', 2], ['b', 2], ['c', 1]]] }],
    jsSol: `class Counter {
  constructor() { this.m = new Map(); }
  add(x) { this.m.set(x, (this.m.get(x) || 0) + 1); }
  count(x) { return this.m.get(x) || 0; }
  mostCommon(n) {
    return [...this.m.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).slice(0, n);
  }
}
`,
    pySol: `class Counter:
    def __init__(self):
        self.m = {}

    def add(self, x):
        self.m[x] = self.m.get(x, 0) + 1

    def count(self, x):
        return self.m.get(x, 0)

    def most_common(self, n):
        pairs = sorted(self.m.items(), key=lambda kv: (-kv[1], kv[0]))
        return [[k, v] for k, v in pairs[:n]]
`,
    hint: 'Keep a map of counts. For mostCommon sort entries by (-count, item) and slice the first n.' });

  D({ title: 'Matrix', js: 'Matrix', py: 'Matrix', cls: 'Matrix',
    idea: 'A <b>matrix</b> is a grid of numbers. The product of an (a × b) matrix and a (b × c) matrix is an (a × c) matrix whose cell (i, j) is the <b>dot product</b> of row i of the first with column j of the second. The <b>transpose</b> swaps rows and columns. Matrix products are not commutative: A × B is usually not B × A. Graphics, physics, machine learning and graph algorithms all rest on this.',
    ex: '[[1,2],[3,4]] × [[0,1],[1,0]] = [[2,1],[4,3]] (multiplying by a swap matrix swaps the columns)',
    warn: 'The inner sizes must match: columns of the first = rows of the second.',
    key: 'Cell (i, j) = row i · column j.',
    task: '<code>new Matrix(rows)</code> (a list of rows); <code>multiply(other)</code> and <code>transpose()</code> both return a new Matrix; <code>toList()</code> (Python: <code>to_list()</code>) returns the rows.',
    starters: sk('Matrix', '  constructor(rows) {\n    // your code here\n  }\n  multiply(other) {}\n  transpose() {}\n  toList() {}\n', '    def __init__(self, rows):\n        pass  # your code here\n\n    def multiply(self, other):\n        pass\n\n    def transpose(self):\n        pass\n\n    def to_list(self):\n        pass\n'),
    t: [{ js: 'new Matrix([[1, 2], [3, 4]]).multiply(new Matrix([[0, 1], [1, 0]])).toList()', py: 'Matrix([[1, 2], [3, 4]]).multiply(Matrix([[0, 1], [1, 0]])).to_list()', expect: [[2, 1], [4, 3]] },
      { js: 'new Matrix([[1, 2, 3], [4, 5, 6]]).transpose().toList()', py: 'Matrix([[1, 2, 3], [4, 5, 6]]).transpose().to_list()', expect: [[1, 4], [2, 5], [3, 6]] },
      { js: 'new Matrix([[1, 2, 3], [4, 5, 6]]).multiply(new Matrix([[1], [0], [2]])).toList()', py: 'Matrix([[1, 2, 3], [4, 5, 6]]).multiply(Matrix([[1], [0], [2]])).to_list()', expect: [[7], [16]] }],
    jsSol: `class Matrix {
  constructor(rows) { this.rows = rows.map(r => [...r]); }
  multiply(other) {
    const b = other.rows;
    return new Matrix(this.rows.map(row => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0))));
  }
  transpose() { return new Matrix(this.rows[0].map((_, j) => this.rows.map(r => r[j]))); }
  toList() { return this.rows.map(r => [...r]); }
}
`,
    pySol: `class Matrix:
    def __init__(self, rows):
        self.rows = [list(r) for r in rows]

    def multiply(self, other):
        b = other.rows
        return Matrix([[sum(x * b[k][j] for k, x in enumerate(row)) for j in range(len(b[0]))] for row in self.rows])

    def transpose(self):
        return Matrix([[r[j] for r in self.rows] for j in range(len(self.rows[0]))])

    def to_list(self):
        return [list(r) for r in self.rows]
`,
    hint: 'multiply: for each row and each column j, sum row[k] * other[k][j]. transpose: the new row j is column j.' });

  D({ title: 'Event emitter', js: 'EventEmitter', py: 'EventEmitter', cls: 'EventEmitter',
    idea: 'The <b>observer pattern</b> lets parts of a program react to things without knowing about each other: a game fires “enemyDied” and the score, sound and achievements systems each listen. An <b>event emitter</b> stores a list of callbacks per event name. <code>on</code> subscribes, <code>off</code> unsubscribes, <code>emit</code> calls every subscribed function in order with the arguments. Node.js, browsers and every game engine have one.',
    ex: 'on("hit", a); on("hit", b); emit("hit", 1) → a(1) then b(1)',
    warn: 'If a listener unsubscribes during an emit, iterate over a <i>copy</i> of the list.',
    key: 'Event name → list of callbacks.',
    task: '<code>on(name, fn)</code>, <code>off(name, fn)</code> (both return nothing) and <code>emit(name, arg)</code> which calls each listener for that name in subscription order with arg, and returns how many listeners were called (0 for an unknown name).',
    starters: sk('EventEmitter', '  constructor() {\n    // your code here\n  }\n  on(name, fn) {}\n  off(name, fn) {}\n  emit(name, arg) {}\n', '    def __init__(self):\n        pass  # your code here\n\n    def on(self, name, fn):\n        pass\n\n    def off(self, name, fn):\n        pass\n\n    def emit(self, name, arg=None):\n        pass\n'),
    t: [{ js: '(e => { const log = []; const a = x => log.push("a" + x), b = x => log.push("b" + x); e.on("hit", a); e.on("hit", b); const n1 = e.emit("hit", 1); e.off("hit", a); const n2 = e.emit("hit", 2); const n3 = e.emit("none"); return [n1, n2, n3, log]; })(new EventEmitter())', py: '(lambda e, log: (lambda a, b: (e.on("hit", a), e.on("hit", b), [e.emit("hit", 1), (e.off("hit", a), e.emit("hit", 2))[1], e.emit("none"), log])[2])(lambda x: log.append("a" + str(x)), lambda x: log.append("b" + str(x))))(EventEmitter(), [])', expect: [2, 1, 0, ['a1', 'b1', 'b2']] }],
    jsSol: `class EventEmitter {
  constructor() { this.handlers = {}; }
  on(name, fn) { (this.handlers[name] ??= []).push(fn); }
  off(name, fn) {
    const list = this.handlers[name];
    if (!list) return;
    const i = list.indexOf(fn);
    if (i >= 0) list.splice(i, 1);
  }
  emit(name, arg) {
    const list = [...(this.handlers[name] || [])];
    for (const fn of list) fn(arg);
    return list.length;
  }
}
`,
    pySol: `class EventEmitter:
    def __init__(self):
        self.handlers = {}

    def on(self, name, fn):
        self.handlers.setdefault(name, []).append(fn)

    def off(self, name, fn):
        lst = self.handlers.get(name)
        if lst and fn in lst:
            lst.remove(fn)

    def emit(self, name, arg=None):
        lst = list(self.handlers.get(name, []))
        for fn in lst:
            fn(arg)
        return len(lst)
`,
    hint: 'handlers[name] is a list of functions. emit loops over a copy of that list and counts the calls.' });

  D({ title: 'Fenwick tree (range sums)', js: 'FenwickTree', py: 'FenwickTree', cls: 'FenwickTree',
    idea: 'How do you keep prefix sums when values <i>change</i>? Recomputing is O(n) per update. A <b>Fenwick tree</b> (binary indexed tree) stores partial sums in one array so that both <code>add</code> and <code>prefixSum</code> take O(log n). The trick: <code>i &amp; -i</code> isolates the lowest set bit of i. To update, start at i and repeatedly do <code>i += i &amp; -i</code>; to query, start at i and repeatedly do <code>i -= i &amp; -i</code>, adding up cells. Positions are numbered from 1.',
    ex: 'prefixSum(7) adds cells 7, 6, 4 (7 → 7−1=6 → 6−2=4 → 4−4=0)',
    warn: 'Indexes start at 1, not 0: with index 0, <code>i &amp; -i</code> is 0 and the loop never ends.',
    key: 'The lowest set bit decides how far each cell reaches.',
    task: '<code>new FenwickTree(n)</code> (positions 1..n, all zero); <code>add(i, delta)</code> (returns nothing); <code>prefixSum(i)</code> sum of positions 1..i; <code>rangeSum(l, r)</code> sum of positions l..r. Python: <code>prefix_sum</code>, <code>range_sum</code>.',
    starters: sk('FenwickTree', '  constructor(n) {\n    // your code here\n  }\n  add(i, delta) {}\n  prefixSum(i) {}\n  rangeSum(l, r) {}\n', '    def __init__(self, n):\n        pass  # your code here\n\n    def add(self, i, delta):\n        pass\n\n    def prefix_sum(self, i):\n        pass\n\n    def range_sum(self, l, r):\n        pass\n'),
    t: [{ js: '(f => [f.add(1, 5), f.add(3, 2), f.add(8, 7), f.prefixSum(3), f.prefixSum(8), f.rangeSum(2, 8), f.add(3, -2), f.prefixSum(3)])(new FenwickTree(8))', py: '(lambda f: [f.add(1, 5), f.add(3, 2), f.add(8, 7), f.prefix_sum(3), f.prefix_sum(8), f.range_sum(2, 8), f.add(3, -2), f.prefix_sum(3)])(FenwickTree(8))', expect: [null, null, null, 7, 14, 9, null, 5] }],
    jsSol: `class FenwickTree {
  constructor(n) { this.n = n; this.t = new Array(n + 1).fill(0); }
  add(i, delta) { for (; i <= this.n; i += i & -i) this.t[i] += delta; }
  prefixSum(i) { let s = 0; for (; i > 0; i -= i & -i) s += this.t[i]; return s; }
  rangeSum(l, r) { return this.prefixSum(r) - this.prefixSum(l - 1); }
}
`,
    pySol: `class FenwickTree:
    def __init__(self, n):
        self.n = n
        self.t = [0] * (n + 1)

    def add(self, i, delta):
        while i <= self.n:
            self.t[i] += delta
            i += i & -i

    def prefix_sum(self, i):
        s = 0
        while i > 0:
            s += self.t[i]
            i -= i & -i
        return s

    def range_sum(self, l, r):
        return self.prefix_sum(r) - self.prefix_sum(l - 1)
`,
    hint: 'add: loop i += i & -i adding delta. prefix: loop i -= i & -i summing. range = prefix(r) - prefix(l - 1).' });

  D({ title: 'Memoize', js: 'memoize', py: 'memoize', params: 'fn',
    idea: '<b>Memoisation</b> wraps a function so that calling it again with the same argument returns a stored answer instead of recomputing. It is a <i>higher-order function</i>: it takes a function and returns a new one that remembers results in a map. It only makes sense for <b>pure</b> functions (same input always gives the same output, no side effects).',
    ex: 'slow = n => expensive(n);   fast = memoize(slow);   fast(3); fast(3)   // expensive runs once',
    warn: 'Test <code>cache.has(key)</code>, not “is the cached value truthy”: a cached 0 or false is a valid result.',
    key: 'Same input → stored output.',
    task: 'return a function that takes one argument, calls <code>fn</code> only the first time it sees that argument, and returns the stored result on later calls.',
    t: [{ js: '(() => { let calls = 0; const f = memoize(x => { calls++; return x * 2; }); return [f(2), f(2), f(3), f(2), calls]; })()', py: '(lambda calls: (lambda f: [f(2), f(2), f(3), f(2), calls[0]])(memoize(lambda x: (calls.__setitem__(0, calls[0] + 1), x * 2)[1])))([0])', expect: [4, 4, 6, 4, 2] },
      { js: '(() => { let calls = 0; const f = memoize(x => { calls++; return 0; }); return [f(1), f(1), calls]; })()', py: '(lambda calls: (lambda f: [f(1), f(1), calls[0]])(memoize(lambda x: (calls.__setitem__(0, calls[0] + 1), 0)[1])))([0])', expect: [0, 0, 1] }],
    jsSol: `const cache = new Map();
return x => {
  if (!cache.has(x)) cache.set(x, fn(x));
  return cache.get(x);
};`,
    pySol: `cache = {}
def wrapped(x):
    if x not in cache:
        cache[x] = fn(x)
    return cache[x]
return wrapped`,
    hint: 'Keep a map in the outer function; the returned function checks it with has / in before calling fn.' });

  D({ title: 'Debounce (by the clock)', js: 'debounceFires', py: 'debounce_fires', params: 'events, wait',
    idea: '<b>Debouncing</b> delays an action until things go quiet: a search box should search after the user <i>stops</i> typing, not on every key. Each new event restarts a timer of <code>wait</code>; the action runs only if the timer finishes with no newer event. Here we model it with plain times so it is easy to test.',
    ex: 'events at 1, 2, 3, 10 with wait 5: the timer after 3 ends at 8 and nothing arrives before then → fires at 8; the event at 10 fires at 15',
    warn: 'A new event arriving at exactly the moment the timer would end counts as arriving first (it restarts the timer).',
    key: 'Fire only after a quiet gap of <i>wait</i>.',
    task: 'events is an ascending list of times. Return the list of times at which the debounced action runs: an event at time t fires at t + wait if the next event comes strictly after t + wait (or there is no next event).',
    t: [[[1, 2, 3, 10], 5, [8, 15]], [[0, 5, 10], 5, [15]], [[], 3, []], [[4], 2, [6]], [[0, 10, 20], 5, [5, 15, 25]]],
    jsSol: `const out = [];
for (let i = 0; i < events.length; i++) {
  if (i === events.length - 1 || events[i + 1] > events[i] + wait) out.push(events[i] + wait);
}
return out;`,
    pySol: `out = []
for i, t in enumerate(events):
    if i == len(events) - 1 or events[i + 1] > t + wait:
        out.append(t + wait)
return out`,
    hint: 'For each event, look at the next one: if there is none or it is later than t + wait, record t + wait.' });

  D({ title: 'Throttle (by the clock)', js: 'throttleAllowed', py: 'throttle_allowed', params: 'events, interval',
    idea: '<b>Throttling</b> limits how often something runs: a scroll or mouse-move handler may fire hundreds of times a second, but you only want it at most once per <code>interval</code>. The simplest (“leading edge”) form runs the first event, then ignores events until <code>interval</code> has passed since the last <i>allowed</i> one. Debounce waits for quiet; throttle keeps a steady maximum rate.',
    ex: 'events at 0, 1, 2, 10, 11, 20 with interval 10 → allowed: 0, 10, 20',
    warn: 'Measure from the last <i>allowed</i> event, not from the last event of any kind.',
    key: 'At most one run per interval.',
    task: 'events is an ascending list of times. Return the times that are allowed: the first, then any event at least <code>interval</code> after the last allowed one.',
    t: [[[0, 1, 2, 10, 11, 20], 10, [0, 10, 20]], [[5], 3, [5]], [[], 3, []], [[0, 3, 6, 9], 3, [0, 3, 6, 9]], [[0, 0, 0], 1, [0]]],
    jsSol: `const out = [];
let last = -Infinity;
for (const t of events) if (t - last >= interval) { out.push(t); last = t; }
return out;`,
    pySol: `out = []
last = float("-inf")
for t in events:
    if t - last >= interval:
        out.append(t)
        last = t
return out`,
    hint: 'Keep last (start at -infinity); allow t when t - last >= interval and then set last = t.' });
})();

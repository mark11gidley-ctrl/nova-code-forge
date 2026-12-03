// node cloud/test-worker.mjs — runs the Cloudflare Worker against an in-memory KV and checks the same API.
import worker from './worker/worker.mjs'; import assert from 'node:assert/strict';
const store = new Map();
const env = { ALLOW_SIGNUP: 'true', NOVA: {
  async get(k) { const e = store.get(k); return e && (!e.exp || e.exp > Date.now()) ? e.v : null; },
  async put(k, v, o = {}) { store.set(k, { v, meta: o.metadata, exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0 }); },
  async delete(k) { store.delete(k); },
  async list({ prefix = '' } = {}) { return { keys: [...store].filter(([k, e]) => k.startsWith(prefix) && (!e.exp || e.exp > Date.now())).map(([name, e]) => ({ name, metadata: e.meta })), list_complete: true }; } } };
const call = async (m, p, b, t) => { const r = await worker.fetch(new Request('https://x.test' + p, { method: m, headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4', ...(t ? { Authorization: 'Bearer ' + t } : {}) }, body: b ? JSON.stringify(b) : undefined }), env); return { s: r.status, j: await r.json().catch(() => ({})) }; };
let n = 0; const ok = (name, c) => { assert.ok(c, name); n++; };
ok('health', (await call('GET', '/health')).j.ok);
ok('no token = 401', (await call('GET', '/api/me')).s === 401);
ok('weak password rejected', (await call('POST', '/api/signup', { username: 'alice', password: 'short' })).s === 400);
const su = await call('POST', '/api/signup', { username: 'Alice', password: 'correct horse battery' }); ok('signup', su.s === 201 && su.j.token && su.j.user.username === 'alice');
ok('duplicate name', (await call('POST', '/api/signup', { username: 'alice', password: 'another long pw 1' })).s === 409);
const T = su.j.token; ok('me', (await call('GET', '/api/me', null, T)).j.user.username === 'alice');
const prof = { format: 'nova-profile', v: 1, name: 'Alice', avatar: '🦊', updated: 123, data: { 'fc.done': '["a"]' } };
ok('put profile', (await call('PUT', '/api/profiles/p1', prof, T)).s === 200);
ok('bad profile rejected', (await call('PUT', '/api/profiles/p2', { format: 'x' }, T)).s === 400);
const lst = await call('GET', '/api/profiles', null, T); ok('list', lst.j.profiles.length === 1 && lst.j.profiles[0].name === 'Alice' && lst.j.profiles[0].size > 10);
ok('get profile', (await call('GET', '/api/profiles/p1', null, T)).j.data['fc.done'] === '["a"]');
const bob = await call('POST', '/api/signup', { username: 'bob', password: 'bobs very long pw' }); ok('bob cannot read alice', (await call('GET', '/api/profiles/p1', null, bob.j.token)).s === 404);
ok('wrong password', (await call('POST', '/api/login', { username: 'alice', password: 'nope nope nope' })).s === 401);
const li = await call('POST', '/api/login', { username: 'alice', password: 'correct horse battery' }); ok('login', li.s === 200);
ok('change password', (await call('POST', '/api/password', { oldPassword: 'correct horse battery', newPassword: 'brand new password!' }, li.j.token)).s === 200);
ok('other sessions revoked after password change', (await call('GET', '/api/me', null, T)).s === 401 && (await call('GET', '/api/me', null, li.j.token)).s === 200);
for (let i = 0; i < 5; i++) await call('POST', '/api/login', { username: 'bob', password: 'wrong wrong wrong' });
ok('lockout after repeated failures', (await call('POST', '/api/login', { username: 'bob', password: 'bobs very long pw' })).s === 429);
const T2 = (await call('POST', '/api/login', { username: 'alice', password: 'brand new password!' })).j.token;
ok('logout', (await call('POST', '/api/logout', null, T2)).s === 200 && (await call('GET', '/api/me', null, T2)).s === 401);
const T3 = (await call('POST', '/api/login', { username: 'alice', password: 'brand new password!' })).j.token;
ok('delete account', (await call('DELETE', '/api/me', { password: 'brand new password!' }, T3)).s === 200 && (await call('POST', '/api/login', { username: 'alice', password: 'brand new password!' })).s === 401);
ok('profiles removed with account', [...store.keys()].filter(k => k.startsWith('p:')).every(k => !k.includes(su.j.user.id)));
console.log(`cloud worker: ${n} checks passed`);

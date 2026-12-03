// Nova Code Forge profile sync server (self-hosted, zero dependencies).
//   TOKEN=choose-a-long-secret PORT=8787 DATA=./sync-data node scripts/sync-server.mjs
// Listens on 127.0.0.1 unless HOST is set. Put it behind HTTPS (e.g. a reverse proxy) when it is reachable from the internet. In the app: Profiles & sync -> enter URL + token.
// API: GET /profiles/<id> -> profile JSON | PUT /profiles/<id> (JSON body, max 8 MB). Every request needs "Authorization: Bearer <TOKEN>".
import http from 'node:http';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { timingSafeEqual } from 'node:crypto';
import { join } from 'node:path';
const TOKEN = process.env.TOKEN || '', PORT = +process.env.PORT || 8787, DATA = process.env.DATA || './sync-data', MAX = 8 * 1024 * 1024, HOST = process.env.HOST || '127.0.0.1'; // 127.0.0.1 = this PC only; set HOST=0.0.0.0 to allow your LAN
if (TOKEN.length < 12) { console.error('Set TOKEN to a secret of at least 12 characters.'); process.exit(1); }
mkdirSync(DATA, { recursive: true });
const ok = h => { const a = Buffer.from(h || ''), b = Buffer.from('Bearer ' + TOKEN); return a.length === b.length && timingSafeEqual(a, b); };
http.createServer((req, res) => {
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS' };
  const send = (code, body) => { res.writeHead(code, { ...cors, 'Content-Type': 'application/json' }); res.end(typeof body === 'string' ? body : JSON.stringify(body)); };
  if (req.method === 'OPTIONS') return send(204, '');
  if (!ok(req.headers.authorization)) return send(401, { error: 'bad token' });
  const m = /^\/profiles\/([\w-]{1,64})$/.exec(req.url.split('?')[0]); if (!m) return send(404, { error: 'not found' });
  const file = join(DATA, m[1] + '.json');
  if (req.method === 'GET') return existsSync(file) ? send(200, readFileSync(file, 'utf8')) : send(404, { error: 'none' });
  if (req.method !== 'PUT') return send(405, { error: 'method' });
  const parts = []; let n = 0;
  req.on('data', c => { n += c.length; if (n > MAX) { send(413, { error: 'too large' }); req.destroy(); } else parts.push(c); });
  req.on('end', () => { try { const j = JSON.parse(Buffer.concat(parts).toString()); if (j.format !== 'nova-profile') throw 0; writeFileSync(file, JSON.stringify(j)); send(200, { ok: true }); } catch { send(400, { error: 'bad profile' }); } });
}).listen(PORT, HOST, () => console.log('Nova sync server on ' + HOST + ':' + PORT + ', data in ' + DATA));

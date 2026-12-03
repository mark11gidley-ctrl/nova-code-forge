# Nova Code Forge Cloud

Accounts and profile sync for Nova Code Forge, in one file with no dependencies (Node 18+). Run it on your PC, a home server or any host. **Nothing is hosted for you** — you own the server and the data.

## Run it

```
node cloud/server.mjs            # http://127.0.0.1:8787, data in ./cloud-data
node cloud/test.mjs              # 21 self-checks
```

| Variable | Default | Meaning |
|---|---|---|
| `PORT` / `HOST` | 8787 / 127.0.0.1 | listen address (`0.0.0.0` for other devices) |
| `DATA` | ./cloud-data | accounts, sessions, profiles |
| `ALLOW_SIGNUP` | true | set `false` once everyone has an account |
| `MAX_USERS` | 1000 | account limit |
| `TRUST_PROXY` | false | `true` behind Caddy/nginx/a platform proxy (rate limits use X-Forwarded-For) |
| `CORS_ORIGIN` | * | restrict to your web app origin if you like |

## Put it online (pick one)

- **Docker + HTTPS:** `cd cloud && docker compose up -d`, edit the domain in `Caddyfile` first.
- **Render:** New → Blueprint, point at this repo (`render.yaml`, persistent disk included).
- **Fly.io:** `fly launch --copy-config --no-deploy`, `fly volumes create nova_data --size 1`, `fly deploy` (from `cloud/`).
- **Linux box:** `nova-cloud.service` (systemd) behind Caddy or nginx.

The app only talks to `https://` servers (plain `http://` works for `localhost`).

## In the app

Account Center → ☁ Cloud: enter the server address, create an account or sign in. Turn on **Auto-sync**, and optionally **Encrypt before upload** with a passphrase the server never sees (then even you, the server owner, cannot read the progress).

## Security notes

Passwords use scrypt with a per-user salt; session tokens are random 256-bit values stored only as SHA-256; sign-ups, sign-ins and requests are rate limited and repeated wrong passwords lock the name temporarily; changing the password signs out every other device; limits are 20 profiles, 8 MB each and 50 MB per account. Back up the `DATA` folder. Use HTTPS in front — passwords travel in the request body.

## Cloudflare Workers (no server to keep running; free tier)

`cloud/worker/` is the same API as a Cloudflare Worker with KV storage. Always on, nothing to maintain, no domain needed (you get `https://nova-code-forge-cloud.<you>.workers.dev`).

```
cd cloud/worker
npx wrangler login                          # opens your browser; free account is fine
npx wrangler kv namespace create NOVA       # copy the id it prints into wrangler.toml
npx wrangler deploy                         # prints your https address
node ../test-worker.mjs                     # 19 self-checks against an in-memory KV
```

Notes: passwords use PBKDF2-SHA-256 (100,000 rounds, the Workers maximum) instead of scrypt; rate limits are KV-based and therefore a deterrent rather than an exact guarantee; free-tier limits apply (about 1,000 KV writes per day, so a few hundred accounts syncing every few minutes needs the paid plan, $5 a month). Set `ALLOW_SIGNUP = "false"` in `wrangler.toml` to close registration.

## Making it the default for everyone

The app can prefill a default server. Put your address in `docs/cloud.json` (`{ "server": "https://…" }`) on the project site; the Cloud tab reads it when opened (a single request to the project site), so you can change the default without releasing a new version. Sign-in stays opt-in: nothing is sent anywhere until someone creates an account. If you run a public default, you are responsible for the people’s data: say so in your privacy page, back it up, and keep sign-ups limited.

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

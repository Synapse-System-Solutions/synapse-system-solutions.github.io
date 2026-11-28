# Synapse backend

Receives the website's contact form and delivers each submission to **email**, a **Google Sheet** and a **Postgres database**: whichever of them you've configured. Node.js 22, one dependency (`pg`), no framework.

```
POST /api/contact   {name, reach, message, lang}  -> {ok: true, id} | {ok: false, error, fields?}
GET  /health        -> {ok: true, channels: ["email", "sheet", "database"]}
```

A submission succeeds if at least one channel delivers it. A failing channel is logged and doesn't block the others.

## Run it locally

```bash
cd backend
cp .env.example .env      # your local settings; never committed
npm install               # installs pg
npm run dev               # restarts on every file save
```

Then, in a second terminal:

```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","reach":"test@example.com","message":"hello"}'
```

With the default `.env`, only the `log` channel is on: the submission prints in the first terminal.

## Turn on the channels

Each channel switches on when its variables are set, locally in `.env` or on the host.

**Email (Resend)**
1. Sign up at resend.com, then API Keys → Create (sending access). Put it in `RESEND_API_KEY`.
2. Set `MAIL_TO` to the email you signed up with. The default sender `onboarding@resend.dev` can only deliver to that address.
3. Later: verify your own domain in Resend (it gives you DNS records), then set `MAIL_FROM`, e.g. `Synapse Website <website@yourdomain.com>`, and any `MAIL_TO`.

When a visitor leaves an email address, pressing Reply in your inbox answers them directly.

**Google Sheet**
Follow the steps at the top of [`google-sheet/Code.gs`](google-sheet/Code.gs). Make the secret with `openssl rand -hex 24` and put it in two places: the Apps Script project's **Script Properties** (as `SECRET`) and `SHEET_SECRET` here. It never goes in `Code.gs` itself, because this repository is public. Then put the web app URL in `SHEET_WEBHOOK_URL`.

**Database (Supabase or any Postgres)**
1. Create a project, open the SQL Editor and run [`db/schema.sql`](db/schema.sql).
2. Copy a connection string into `DATABASE_URL`. On Supabase, use a **pooler** string from the Connect button: the direct connection is IPv6-only, which many hosts can't reach. Use the session pooler for Render/Oracle and the transaction pooler (port 6543) for Vercel.
3. If you get `self-signed certificate in certificate chain`, set `DATABASE_SSL=no-verify`.

Submissions appear in the `contact_submissions` table; tick `handled` once you've replied.

## Connect the website

In `../index.html`, set `API_URL` to the deployed address plus `/api/contact`, e.g. `https://synapse-backend.onrender.com/api/contact`. While it's empty, the form keeps today's copy-the-message behaviour. If the backend is down or slow to answer, the form falls back to that same copy box, so a visitor never loses their message.

`ALLOWED_ORIGINS` must contain the site's address (`https://synapse-system-solutions.github.io`, plus your own domain if you add one), or browsers will block the request.

## Deploy

Every host needs the same environment variables as `.env`, except `PORT` (the host sets it) and `LOG_SUBMISSIONS` (leave it off: it would write visitors' names and numbers into the host's logs). The backend must be served over **HTTPS**, because browsers block an HTTPS page from posting to plain HTTP.

**Render**: New → Web Service → this repo. Root Directory `backend`, Build Command `npm install`, Start Command `npm start`, Health Check Path `/health`. Free instances sleep after about 15 idle minutes and take up to a minute to wake; the form shows "Still sending…" meanwhile.

**Oracle Cloud (Always Free VM)**: install Node 22 on the VM, clone the repo, run `npm install` and `npm start` in `backend/` under a process manager (systemd or pm2) so it restarts on crashes and reboots. Put Caddy or nginx in front for HTTPS; this needs a domain or subdomain pointing at the VM. Open the HTTPS port in the VM's security list.

**Vercel**: Vercel runs functions rather than a long-running server. When you pick it, add a small `api/` entry that reuses `handleRequest` from `src/http.js` and set the project's Root Directory to `backend`. Nothing else changes. The rate limit is per function instance there, so it's looser.

## Files

| Path | Role |
| --- | --- |
| `server.js` | Starts the HTTP server (Render, Oracle, local) |
| `src/http.js` | Routes, CORS, body size limit, rate limit |
| `src/contact.js` | Core: bot check → validate → deliver to all channels |
| `src/validate.js` | Field rules (Arabic digits accepted in phone numbers) |
| `src/rate-limit.js` | 5 submissions per IP per 10 minutes (`RATE_LIMIT_MAX`) |
| `src/channels/` | One file per destination: `email`, `sheet`, `database`, `log` |
| `src/config.js` | Reads every setting from environment variables |
| `db/schema.sql` | The Postgres table |
| `google-sheet/Code.gs` | The Apps Script that writes sheet rows |

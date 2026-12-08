# Free-tier Cloudflare deployment guide

This setup hosts the static frontend on Cloudflare Pages and keeps the existing Express API on Render, with persistent user submissions in Turso. It uses free tiers only; there is no paid plan required. Provider limits and free-tier terms change, so confirm them in each dashboard and do not enable paid overages.

| Part | Service | Why |
|---|---|---|
| Frontend | **Cloudflare Pages** Free | Hosts the Vite static site from GitHub |
| API hosting | **Render** free web service | Runs the Express API; HTTPS and a public URL included |
| Database | **Turso** free plan | Keeps user-added notes, PYQs and messages when Render restarts or redeploys |
| Code and CI | **GitHub** free | Hosts the repo and runs the build check on every push |

The frontend and API are on different origins in this setup. The frontend calls the Render API using the public `VITE_API_BASE_URL` build variable, and the API only allows origins listed in `FRONTEND_ORIGINS`. Cloudflare Pages serves the frontend; it does not run this project's Express API.

## 1. Create the free database (Turso)

1. Sign up at turso.tech and create a database. Choose the region closest to your users.
2. Copy the database URL (it starts with `libsql://`).
3. Create a database token and copy it. Keep the token secret; it is only set on Render.

## 2. Deploy the frontend to Cloudflare Pages

1. In Cloudflare, open **Workers & Pages**, create a **Pages** project, and connect the `tusharsolanki9845-dev/studysphere` GitHub repository.
2. Set the production branch to `main`, framework preset to **React (Vite)**, root directory to `/`, build command to `npm ci && npm run lint && npm test && npm run build`, and build output directory to `dist`.
3. Add build environment variables `NODE_VERSION=22` and `SKIP_DEPENDENCY_INSTALL=1`. The repository includes both `bun.lock` and `package-lock.json`; this setting prevents Pages from selecting Bun's stale lockfile, while the build command installs from `package-lock.json` using npm.
4. Deploy and record the production origin. This repository's current Pages deployment is `https://studysphere-44q.pages.dev`. The hostname `studysphere.pages.dev` is reserved and cannot be attached to this project; use a custom domain you own if you need a branded hostname.

Cloudflare Pages' Vite build uses `npm run build` and `dist`. The free plan has build and asset limits; see [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/). Do not select or enable a paid plan for this setup.

## 3. Deploy the API on Render

1. In Render, choose **New, Blueprint** and select the same repository. `render.yaml` sets up the Node service, checks, and Singapore region.
2. When prompted, set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` from step 1, `APP_URL` to the Cloudflare Pages origin, and `FRONTEND_ORIGINS` to that exact same origin (currently `https://studysphere-44q.pages.dev`).
3. After deploy, open `/api/health`. It should show `"storage":"turso"`. If it says `"file"`, the database values are missing or wrong, so check the Render logs.

Render free web services can spin down when idle, so the first API call may be slow. A monitor does not guarantee uptime or change plan limits. Check the [Render free-instance limits](https://render.com/docs/free); this setup is suitable for a prototype or low-traffic pilot, not a production availability guarantee.

## 4. Connect Pages to the API

1. In the Cloudflare Pages project, open **Settings** > **Variables and Secrets** and add `VITE_API_BASE_URL` with the Render service origin, such as `https://studysphere.onrender.com` (no `/api` suffix and no trailing slash).
2. Trigger a new production deployment. Vite embeds this value at build time; changing it requires a new build.
3. Open the Pages site, confirm `/api/health` on the Render URL reports `"storage":"turso"`, then test catalog loading and one contribution submission.

`VITE_API_BASE_URL` is public and must contain only the API URL, never a secret. Do not put Turso credentials in Cloudflare Pages variables or frontend code.

For a custom frontend domain, add it to the Pages project and update both Render's `APP_URL` and `FRONTEND_ORIGINS` to the new `https://` origin, then redeploy. `FRONTEND_ORIGINS` accepts a comma-separated list of exact origins; do not use a wildcard for all `*.pages.dev` preview URLs. Add an exact preview origin only if you intend to allow that deployment to use the API.

## Environment variables

| Name | Purpose |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Free database connection; set on Render only |
| `APP_URL` | Public Cloudflare Pages address, used in `sitemap.xml` and `robots.txt` |
| `FRONTEND_ORIGINS` | Comma-separated exact browser origins allowed by API CORS |
| `VITE_API_BASE_URL` | Public Render API origin, compiled into the frontend by Pages |
| `TRUST_PROXY_HOPS` | Proxies in front of the app (Render: `1`) |
| `TRUST_CLOUDFLARE` | Leave `false` when the browser calls Render directly; enable only if the API itself is proxied through Cloudflare |
| `ADS_ENABLED` | `false` unless you add ad scripts |

## Avoid accidental charges

- Use only the Cloudflare Pages Free, Render Free, and Turso Free plans.
- Do not enable paid overages or upgrades, and do not add a payment method unless you explicitly accept possible charges.
- Check current quotas and account usage in each provider dashboard. Free plans can change and may pause, throttle, or limit service when quotas are reached.
- No free-tier provider guarantees permanent free hosting, continuous availability, or durable backups. Export database content regularly before important releases.

## Local development

Run `npm ci`, then `npm run dev`. Leave `VITE_API_BASE_URL` empty for the local same-origin API. With no database values set, data is stored in a local `data/` folder.

## What is built in

- Gzip compression, long-lived caching for hashed assets, and always-fresh service worker files.
- Installable offline-capable PWA, so repeat visitors load instantly even if the API is waking up.
- Bounded in-memory rate limiting with proxy-aware client IP handling; limits are per instance, not shared across multiple server instances.
- `robots.txt` and `sitemap.xml` for search engines.

## Known limits

- The free database holds user-added content only. The built-in school, course and syllabus data ships with the code.
- The interface is English. Translating it is a separate piece of work.
- Study streaks, flashcards, exams and school progress are stored in each visitor's own browser and do not sync across devices.

---

## Deploy everything on Cloudflare (Worker + D1, no Render)

One Worker serves the React app **and** the API from the same origin, and stores community uploads in Cloudflare D1.
Pages (`studysphere-44q.pages.dev`) can keep running until you switch the domain over.

```bash
npm ci
npx wrangler login

# 1. (Already created: studysphere, id is in wrangler.jsonc. Skip if you use this project as-is.)
# npx wrangler d1 create studysphere

# 2. Create the tables
npm run db:migrate

# 3. Set the admin token (16+ random characters). Never commit it.
npx wrangler secret put ADMIN_TOKEN

# 4. Build the app and deploy the Worker
npm run worker:deploy
```

Local test: put `ADMIN_TOKEN=some-long-local-token` in `.dev.vars`, then `npm run db:migrate:local && npm run worker:dev`.

### Moderation
- Every public note, paper and blueprint is saved as **pending** and is invisible until approved.
- Open `/admin`, sign in with `ADMIN_TOKEN`, then approve, reject or delete submissions and handle contact messages.
- Bundled editorial content is never touched by the review tools.
- Without `ADMIN_TOKEN` the admin API is switched off (it returns 404).

### Data retention
A daily cron deletes contact messages and rejected uploads older than `RETENTION_DAYS` (default 90, set in `wrangler.jsonc`).

### If you keep the frontend on Pages
Build with `VITE_API_BASE_URL=https://<your-worker>.workers.dev` and set the Worker variable `FRONTEND_ORIGINS=https://studysphere-44q.pages.dev` so CORS allows it.

### Rate limits
The built-in limiter is per Worker instance. For a hard limit, add a Cloudflare WAF rate-limiting rule on `/api/*` (free plan includes one).

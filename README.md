# Jatelo Technologies — Portfolio Site

Single-page marketing/portfolio site for Jatelo Technologies, served as a static
site through a minimal Express server (Railway needs a running process, not
raw static files, so this small server just hands out `public/index.html`
and any assets you add alongside it).

## Structure

```
.
├── public/
│   └── index.html      # the site itself (all CSS/JS inline)
├── server.js            # Express static file server
├── package.json
├── railway.json          # Railway build/deploy config
├── Procfile              # fallback process declaration
└── .gitignore
```

There is no backend/API in this project — the page is fully self-contained
(styles and scripts are inline in `index.html`). If you later add a contact
form, newsletter signup, or any endpoint that needs server logic, add routes
in `server.js` (e.g. `app.post("/api/contact", ...)`) — the same server can
handle both the static site and API routes.

## Run locally

```bash
npm install
npm start
```

Visit http://localhost:3000

## Deploy: push to GitHub

```bash
git init
git add .
git commit -m "Initial commit — Jatelo portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy: Railway

1. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**.
2. Select this repo.
3. Railway auto-detects Node via Nixpacks and reads `railway.json` for the
   start command (`npm start`). No extra config needed.
4. Once deployed, go to the service → **Settings → Networking** and click
   **Generate Domain** (or attach your custom domain, e.g. `jatelo-techs.com`,
   under **Custom Domain** — you'll add the CNAME Railway gives you to your
   DNS provider).
5. Railway sets `PORT` automatically; `server.js` already reads
   `process.env.PORT`, so no changes needed there.

## Updating the site later

Edit `public/index.html`, commit, and push — Railway redeploys automatically
on every push to the connected branch.

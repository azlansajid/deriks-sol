# Devriks Sol — RetainIQ website

Static site, no build step. Three files do all the work:

- `index.html` — the page
- `styles.css` — all styling
- `script.js` — animations (donut chart, count-up stats, scroll reveal, mobile menu)
- `sample-report.html` — the downloadable sample report, linked from the "Download sample report" button

WhatsApp number wired in: **+92 339 8740213** (as `wa.me/923398740213` links in the nav, hero, floating button, and contact section).

## Deploy for free — Netlify vs Vercel vs GitHub Pages

All three are free and fine for a static site like this. Recommendation: **Vercel** if you want git-based auto-deploys with the least friction, or **Netlify** if you just want to drag a folder in and be done in 30 seconds with zero setup. GitHub Pages works too but is the most manual of the three and has no drag-and-drop option.

| | Best for | Custom domain later | Effort now |
|---|---|---|---|
| **Netlify** | Fastest zero-setup launch | Yes, free | Drag & drop folder |
| **Vercel** | Auto-deploy on every change via GitHub | Yes, free | Connect GitHub repo |
| **GitHub Pages** | If you already live in GitHub | Yes, free | Push to a repo + enable Pages |

### Option A — Netlify (fastest, no account needed to start)
1. Go to https://app.netlify.com/drop
2. Drag the whole `site` folder (containing `index.html`, `styles.css`, `script.js`, `sample-report.html`) into the browser window.
3. Netlify gives you a live URL immediately (something like `random-name-123.netlify.app`).
4. Create a free account to keep the site permanently and rename the subdomain (Site settings → Change site name).

### Option B — Vercel (best if you'll keep editing via GitHub)
1. Create a free GitHub account if you don't have one, and create a new repository, e.g. `retainiq-website`.
2. Upload these 4 files to that repository (GitHub web UI → "Add file" → "Upload files" works fine, no command line needed).
3. Go to https://vercel.com, sign up with GitHub, click "Add New Project", select the repository.
4. Leave all settings as default (no build command needed, it's static) and click Deploy.
5. Vercel gives you a live URL (`retainiq-website.vercel.app`) and redeploys automatically every time you push a change to GitHub.

### Option C — GitHub Pages
1. Create a repository, upload the 4 files to it.
2. Go to Settings → Pages → set Source to "Deploy from a branch", branch `main`, folder `/root`.
3. Save. Your site will be live at `https://<username>.github.io/<repo-name>/` within a minute or two.

## Buying a domain later
Once you're ready, buy a domain (Namecheap, Google Domains successor Squarespace Domains, or GoDaddy all work), then in Netlify/Vercel/GitHub Pages settings add it under "Custom domain" and follow the DNS instructions each gives you. All three issue free HTTPS automatically.

## Editing content later
- Text: edit directly inside `index.html` — copy is in plain English inside each `<section>`.
- Colors: all colors are defined once at the top of `styles.css` under `:root { ... }` (e.g. `--green: #1D9E75;`). Change there to change everywhere.
- WhatsApp message: the pre-filled text is in the `?text=` part of each `wa.me` link in `index.html` — edit and re-encode spaces as `%20` if you change it.
- Sample report: replace `sample-report.html` with a fresh export any time; the download button always points to that filename.

# Deployment Guide — jaswantjatav.github.io

This project is a **static Next.js export** designed for **GitHub Pages** with
**zero manual deployment** after the one-time repository setup below.

Published URL:

```
https://jaswantjatav.github.io
```

---

## 1. Create the repository

1. Open [GitHub → New repository](https://github.com/new).
2. Set the repository name **exactly** to:

   ```
   jaswantjatav.github.io
   ```

   GitHub uses this special name for your **user site** (served at the domain root).
3. Choose **Public**.
4. Do **not** initialize with a README, `.gitignore`, or license if you will push this existing project.
5. Create the repository.

---

## 2. Push this project

From the project root (this codebase):

```bash
git init
git add .
git commit -m "Initial commit: personal engineering website"
git branch -M main
git remote add origin git@github.com:jaswantjatav/jaswantjatav.github.io.git
git push -u origin main
```

If the remote already exists and points elsewhere:

```bash
git remote set-url origin git@github.com:jaswantjatav/jaswantjatav.github.io.git
git push -u origin main
```

HTTPS alternative:

```bash
git remote add origin https://github.com/jaswantjatav/jaswantjatav.github.io.git
git push -u origin main
```

---

## 3. Enable GitHub Pages (one-time)

1. Open the repository on GitHub:
   `https://github.com/jaswantjatav/jaswantjatav.github.io`
2. Navigate to:

   ```
   Repository → Settings → Pages → Source → GitHub Actions
   ```

3. Select **GitHub Actions** as the Pages source (not “Deploy from a branch”).
4. Save if prompted.

You only need to do this once.

---

## 4. Automatic deployments

The workflow at `.github/workflows/deploy.yml`:

- Runs on every push to `main` (and on manual “Run workflow”)
- Installs dependencies with `npm ci`
- Builds the static site (`npm run build` → `out/`)
- Uploads `out/` as a Pages artifact
- Deploys with the official GitHub Pages actions

After Pages is set to **GitHub Actions**, every push to `main` automatically
rebuilds and publishes the site. No FTP, no manual `gh-pages` branch, no
extra steps.

Check progress under:

```
Repository → Actions → Deploy to GitHub Pages
```

When the deploy job finishes, the site is live at:

```
https://jaswantjatav.github.io
```

---

## 5. Local verification (optional)

```bash
npm install
npm run lint
npm run type-check
npm run build
```

Confirm the `out/` directory was created. That folder is what GitHub Pages serves.

---

## 6. Configuration notes

| Setting | Value for this repo |
| --- | --- |
| Site type | User site (`username.github.io`) |
| `NEXT_PUBLIC_BASE_PATH` | Empty (domain root) |
| `NEXT_PUBLIC_SITE_URL` | `https://jaswantjatav.github.io` |
| Static export | `output: "export"` in `next.config.ts` |
| Images | `images.unoptimized: true` |
| Trailing slash | `trailingSlash: true` |
| `.nojekyll` | Present in `public/` and ensured in CI |

Optional analytics secrets (repository → Settings → Secrets and variables → Actions):

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_CLARITY_PROJECT_ID`
- `NEXT_PUBLIC_GSC_VERIFICATION`

Leave them unset to keep analytics disabled.

---

## Troubleshooting

| Issue | Fix |
| --- | --- |
| `Get Pages site failed` / `configure-pages` Not Found | Enable Pages first: **Settings → Pages → Source → GitHub Actions**, then re-run the workflow |
| Deploy job waiting / environment approval | Open **Settings → Environments → github-pages** and approve the first deployment if required |
| 404 on the domain | Confirm Pages source is **GitHub Actions** and the latest workflow succeeded |
| Workflow never runs | Confirm the file is on `main` at `.github/workflows/deploy.yml` |
| Assets 404 | Do not set `NEXT_PUBLIC_BASE_PATH` for this user site |
| Build fails in CI | Run `npm ci && npm run build` locally and fix errors before pushing |

### Required one-time step

Before the first successful deploy, set:

```
Settings → Pages → Build and deployment → Source → GitHub Actions
```

Without this, GitHub has no Pages site configured and deployment actions will fail.

No additional configuration is required beyond enabling GitHub Pages with the
**GitHub Actions** source.

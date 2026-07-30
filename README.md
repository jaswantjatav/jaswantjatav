# Jaswant Singh Jatav — Personal Engineering Website

Production-ready personal developer site for **Jaswant Singh Jatav** — Engineering Leader, Solution Architect, Open Source Maintainer, and Founder of [CyberInfoware](https://www.cyberinfoware.com).

Built for **GitHub Pages** with Next.js static export.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion (subtle motion)
- Lucide Icons
- Static export (`output: "export"`)
- Dark mode default + light mode toggle

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |
| `npm run type-check` | Strict TypeScript check |
| `npm run format` | Format with Prettier |

## GitHub Pages

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for the full setup guide.

Quick path:

1. Create repository `jaswantjatav.github.io`
2. Push `main`
3. **Settings → Pages → Source → GitHub Actions**
4. Every subsequent push to `main` redeploys automatically to `https://jaswantjatav.github.io`

## Updating content

Most copy and links are config-driven:

| Path | Purpose |
| --- | --- |
| `src/config/site.ts` | Name, email, GitHub, LinkedIn, CyberInfoware URL, SEO defaults |
| `src/content/site-content.ts` | Hero, about, experience, expertise, OSS, products, articles, etc. |
| `src/lib/github.ts` | GitHub stats data source (static today → API later) |
| `.env.example` | Site URL, base path, analytics IDs |

Comments in those files mark placeholders (repos, article URLs, testimonials, stats).

## Analytics (optional)

Add repository secrets (or `.env.local`):

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_CLARITY_PROJECT_ID`
- `NEXT_PUBLIC_GSC_VERIFICATION`

Leave blank to keep analytics disabled.

## Architecture

```
src/
  app/                 # Routes, SEO (robots, sitemap, manifest)
  components/
    layout/            # Header, footer, theme toggle
    sections/          # Page sections
    shared/            # Reusable cards, motion, CTAs
    ui/                # shadcn primitives
  config/              # Site config
  content/             # Section content
  lib/                 # SEO, GitHub, analytics, icons
  types/               # Shared TypeScript types
public/                # Static assets, favicons, .nojekyll
```

## License

Private / personal brand site. Product content © CyberInfoware.

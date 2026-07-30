# Development

Developer notes for the personal engineering website in this repository.

For GitHub Pages setup, see **[DEPLOYMENT.md](./DEPLOYMENT.md)**.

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

## Updating content

| Path | Purpose |
| --- | --- |
| `src/config/site.ts` | Name, email, GitHub, LinkedIn, CyberInfoware URL, SEO defaults |
| `src/content/site-content.ts` | Hero, about, experience, expertise, OSS, products, articles, etc. |
| `src/lib/github.ts` | GitHub stats data source (static today → API later) |
| `.env.example` | Site URL, base path, analytics IDs |
| `README.md` | GitHub profile README (visible on your profile) |

## Analytics (optional)

Repository secrets or `.env.local`:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_CLARITY_PROJECT_ID`
- `NEXT_PUBLIC_GSC_VERIFICATION`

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

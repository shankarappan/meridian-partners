# Meridian Partners

Modern redesign of [mplaw.nz](https://mplaw.nz) — an Auckland barristers & solicitors marketing site.

## Live site (GitHub Pages)

**https://shankarappan.github.io/meridian-partners/**

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Static export for GitHub Pages
- Content modules in `src/content/`

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Pushes to `main` build and publish via GitHub Actions (`.github/workflows/deploy-pages.yml`).

## Pages

- `/` Home
- `/about` Team overview
- `/team/[slug]` Lawyer profiles
- `/services` + `/services/[slug]` Practice areas
- `/notary` Notary Public
- `/articles` + `/articles/[slug]` Insights
- `/contact` Contact form
- `/book` Free consultation booking

# Kenn Vun Gan — Portfolio

Personal portfolio of Kenn Vun Gan, a full-stack developer in Tokyo. Content mirrors the CV: experience, stack, and contact — nothing more.

**Live:** https://kennghuser.vercel.app (English) · https://kennghuser.vercel.app/ja/ (日本語)

**Stack:** Astro 7 + TypeScript + Tailwind CSS 4 + MDX. Static output, ~0 KB of JavaScript by default.

## What's here

- **Bilingual** — English at `/`, Japanese at `/ja/`, with hreflang alternates and a language switcher.
- **Experience** — homepage summary plus a Japannext detail page in both locales (`src/pages/work/japannext.astro`, `src/pages/ja/work/japannext.astro`).
- **Token-gated CV download** — no public PDF URL. The button fetches a short-lived signed token (`api/cv-token.js`), then `api/download-cv.js` serves the PDF only to same-site, non-bot requests. `robots.txt` also disallows named AI/training crawlers site-wide.
- **SEO/sharing** — canonical URLs, Open Graph/Twitter cards with a generated preview image, `@astrojs/sitemap`, `robots.txt`.
- **Self-hosted fonts** — Inter and Space Grotesk via Fontsource; no Google Fonts requests.
- **Branded 404 pages** in both locales.
- **Vercel Analytics + Speed Insights** wired in the base layout.

## Develop

```bash
pnpm install
pnpm dev        # local dev server
pnpm build      # production build to dist/
pnpm preview    # preview the production build
pnpm lint       # astro check (types + diagnostics)
```

The CV download functions in `api/` run as Vercel serverless functions and need one environment variable in the Vercel project (Production + Preview):

```
CV_TOKEN_SECRET=<random secret>
```

Without it the site works normally but CV downloads return 503.

## Notes

- TypeScript is held at 6.0.3 until `astro check` supports TypeScript 7.
- Dependencies are kept current with Dependabot (weekly) plus combined upgrade PRs; CI runs lint/build on every PR.
- Deployed on Vercel from `main`.

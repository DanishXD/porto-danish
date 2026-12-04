# Danish Hafid Wibisono, Portfolio

A portfolio for a recruiter who has thirty seconds. The content is the design: real metrics, placements stated exactly as awarded, and project descriptions that name what each system actually does.

Positioning is AI engineering, machine learning and cybersecurity. Change the availability line, the About focus line and the footer paragraph together if that target shifts, since they are read as one statement.

Live site content lives in `lib/data.ts`. UI copy lives in `lib/i18n/en.ts` and `lib/i18n/id.ts`.

## Design direction

An editorial dossier on paper rather than a dark terminal. Three typefaces do the work: Bricolage Grotesque for display, Instrument Sans for body, IBM Plex Mono for metadata and figures. One accent color (vermilion, `#c0341c`) marks measured numbers and the single win. Nothing else competes with it.

Layout rules the project follows:

- Content sits in a single 1180px column with hairline rules instead of cards.
- Section rhythm alternates between paper and paper-2. No section flips to an inverted theme except the contact footer, which is the deliberate close.
- Numbers use tabular figures so columns of metrics align.
- Motion is limited to a hero entrance and CSS transitions on hover. No scroll hijack, no reveal animations that fade content the reader is trying to read.
- Contrast was measured, not assumed. Every text and background pair passes WCAG AA.

## Pages

| URL | Content |
|---|---|
| `/` | English. Canonical public URL, rewritten to the internal `/en` tree by `middleware.ts`. |
| `/id` | Indonesian, server-rendered. |
| `/en` | Permanent redirect to `/`. |

Both locales get their own `<html lang>`, title, description, canonical URL, Open Graph and Twitter cards, and `hreflang` alternates (`en`, `id`, `x-default`). Unknown routes return a bilingual 404 with `noindex`.

The language toggle writes the last choice to `localStorage` under `portfolio-locale`, but the URL stays authoritative. Switching languages cross-fades the page: the toggle sets `data-lang-switching` on the body, waits 180ms, swaps the route at the bottom of the fade, then removes the attribute so the incoming tree fades back up. With `prefers-reduced-motion` the swap is instant.

## Content rules

These are enforced by `lib/content.test.ts`, so the build fails if a change breaks them.

- Every featured project carries a measured metric. No metric, no feature slot.
- Placements are written exactly as awarded. The Beeonic entry is 3rd place against certificate `015/EKS/EVENT/ASBE/XI/2026`, and IT Today is 8th of 43. Neither claims a higher rank.
- No em or en dashes in any copy, in either language. Straight punctuation only.
- Both dictionaries expose an identical key structure, so a missing Indonesian string fails type-checking and the test run.
- No screenshots or statistics are invented. Where a number exists in the work, it appears. Where it does not, the copy says what the project does and stops.

To add a project, append a record to `projectRecords` in `lib/data.ts` with a per-locale `copy` block. To feature it, set `featured: true` and give it a `metric`. Featured projects render in `#work`, the rest in `#index`.

## Structure

```text
app/
  [locale]/
    layout.tsx      html shell, fonts, language provider, JSON-LD
    page.tsx        localized metadata and page composition
    not-found.tsx   bilingual 404
    [...rest]/      catch-all 404
  robots.ts         crawler rules
  sitemap.ts        EN/ID sitemap with alternates
  manifest.ts       install manifest
  globals.css       design tokens, grain, link underline, entrance
components/
  SiteHeader.tsx    sticky nav, mobile menu with focus trap
  Hero.tsx          name, availability, fact table, metric strip
  Work.tsx          five featured case studies with measured outcomes
  ProjectIndex.tsx  remaining builds as a compact index
  Results.tsx       competitions and certificates
  Stack.tsx         tools grouped by system layer
  About.tsx         profile copy, pull quote, focus line
  SiteFooter.tsx    contact block and colophon
  LanguageToggle.tsx EN/ID segmented switch
  PersonJsonLd.tsx  schema.org Person
  SkipLink.tsx      localized skip link
lib/
  data.ts           all portfolio content, bilingual
  content.test.ts   content integrity tests
  site.ts           canonical URL and metadata
  fonts.ts          next/font declarations
  i18n/             provider, dictionaries, locale types
middleware.ts       `/` to internal `/en` rewrite
e2e/smoke.spec.ts   route, metadata, content, mobile, overflow tests
```

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

Verification:

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run build
npm run test:e2e
```

`npm run test:e2e` starts `next start` on port 3000 if nothing is listening, so build first.

## Design tooling

`scripts/` holds the one-off generators used to produce the static assets:

- `shoot.mjs` renders the site at several viewports and writes screenshots.
- `sections.mjs` captures individual sections at full resolution.
- `audit.mjs` measures contrast for every visible text node, checks heading order, and reports unlabelled controls.
- `icons.mjs` renders the app icons.

They are development helpers, not part of the build.

## SEO and metadata

- `lib/site.ts` builds canonical URLs, Open Graph, Twitter cards, icons, keywords and robots metadata per locale.
- `components/PersonJsonLd.tsx` emits a `Person` block with location, alumni, awards and linked projects.
- `app/robots.ts`, `app/sitemap.ts` and `app/manifest.ts` expose crawler and install metadata for both locales.
- `public/og.png` is a 1200x630 share card matching the site.

Set `NEXT_PUBLIC_SITE_URL` before building. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are used as fallbacks, and the localhost fallback only applies to local builds.

## Security headers

`next.config.mjs` adds `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS to every response, plus a production-only Content Security Policy scoped to self-hosted assets and Vercel Speed Insights. `poweredByHeader` is off.

The CSP uses `'unsafe-inline'` for Next.js hydration and inline styles. The site has no user-generated HTML, no forms and no third-party embeds. Speed Insights loads only when `process.env.VERCEL` is set.

## Accessibility

- One `h1`, and heading order has no skips. Verified by `scripts/audit.mjs`.
- Every text and background pair passes WCAG AA. Verified the same way, per locale.
- The skip link is the first focusable element, and the `main` landmark takes focus.
- The mobile menu traps focus, closes on `Escape`, and returns focus to the toggle.
- Focus rings are visible on every interactive element.
- Motion respects `prefers-reduced-motion`.

## Deployment

Deploy on Vercel or any Node host and set:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Use Node 20 or 22 LTS. The value is baked into static metadata and the sitemap, so set it before `next build`.

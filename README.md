# Danish Hafid Wibisono - Portfolio

A workstation-style personal portfolio for Danish Hafid Wibisono, an AI student at IPB University. The interface borrows its structure from engineering tools rather than a marketing-site template: file navigation, a sandboxed command prompt, build records, a dependency manifest, and a Unix manual page.

## Stack

- Next.js 15.5.28 App Router
- React 18 and TypeScript
- Tailwind CSS 3
- Framer Motion
- GSAP with ScrollTrigger
- Vercel Speed Insights (Vercel deployments only)

## Routes and languages

| URL | Content | Notes |
|---|---|---|
| `/` | English | Public canonical EN URL. Middleware rewrites it to the internal `/en` tree without changing the address bar. |
| `/id` | Indonesian | Server-rendered Indonesian page. |
| `/en` | English | Permanently redirects (`308`) to `/`. |

Both locales are rendered on the server and get their own `<html lang>`, title, description, canonical URL, Open Graph/Twitter metadata, and `hreflang` alternates (`en`, `id`, `x-default`). Unknown routes return a bilingual 404 with `noindex`.

The toggle navigates between `/` and `/id`. `localStorage` records the last choice under `portfolio-locale`, but the route is authoritative; storage never overrides the URL a visitor is on.

UI copy lives in `lib/i18n/en.ts` and `lib/i18n/id.ts`; portfolio prose lives in `lib/data.ts` as per-locale `copy` blocks. The `Dictionary` type is derived from the English dictionary, so a missing Indonesian key fails type-checking.

## Content

Portfolio content lives in `lib/data.ts`. The ten current project records are:

- EcoSmart Feeder
- Study Ringkas
- Kaggle: Wikipedia Next-Click Prediction
- Log Integrity Monitor
- ESP32 Shade Net Controller
- Football Predictive Analysis
- Celengan
- Beeonic Mini Case — Ultrasound Triage
- ARTESION Finance Dashboard
- DigiDesa Clone

`getAchievements` reads a separate `achievementRecords` list: competition results and
certificates that have a document behind them (a certificate PDF or a project report).
Each record carries `event`, optional `team` and `credential`, plus per-locale
`title`/`detail`/`result`. Placements are stated exactly as awarded, so the Beeonic
entry is the 3rd place on certificate `015/EKS/EVENT/ASBE/XI/2026` and IT Today is
8th of 43 with no other rank claimed.

Project visuals are decorative SVG artwork; there are no screenshot placeholders or fabricated statistics. Keep the profile status line current because it also appears in the footer.

## Interactive terminal

The terminal in `components/Terminal.tsx` is a local, sandboxed interface. It does not execute shell commands or make network requests. The command interpreter is extracted to `lib/terminal.ts` and unit-tested. Supported commands include:

```text
help
whoami
pwd
ls
ls projects/
cat about.txt
cat stack.txt
cat achievements.log
cat projects/<slug>.md
clear
```

All output is derived from `lib/data.ts`. Command history works with Up/Down.

## SEO and metadata

- `lib/site.ts` builds canonical URLs, Open Graph, Twitter cards, icons, keywords, and robots metadata per locale.
- `components/PersonJsonLd.tsx` emits a schema.org `Person` block with social profiles and known technologies.
- `app/robots.ts`, `app/sitemap.ts`, and `app/manifest.ts` expose crawler and install metadata with both locales and `hreflang` alternates.
- `public/og.png` is a 1200x630 share image; `public/favicon.ico` and `public/apple-icon.png` cover browser and install icons.

Set `NEXT_PUBLIC_SITE_URL` to the final public origin in production. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are used as fallbacks. The localhost fallback is only for local builds.

## Security headers

`next.config.mjs` adds:

- `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS
- A production-only Content Security Policy scoped to self-hosted assets and Vercel Speed Insights

The CSP uses `'unsafe-inline'` for Next.js hydration and inline styles. The site has no user-generated HTML, forms, or third-party embeds. Speed Insights is rendered only when `process.env.VERCEL` is set, so local and self-hosted builds do not request the Vercel-only script.

## Motion and accessibility

- The boot sequence is skippable and appears once per session. It runs for roughly 1.2 seconds on a cold session and hands off to the hero.
- Desktop project records retain the GSAP vertical-to-horizontal pinned scroll.
- Mobile and reduced-motion users receive a normal vertical project list.
- The mobile menu traps focus, closes with `Escape`, restores focus to the toggle, and closes automatically at the desktop breakpoint.
- The terminal is keyboard operable and has a visible focus outline.
- The tech stack is a semantic table with caption, column headers, and row headers.
- About uses an `About` section heading with `Name` as a subheading, and body text is capped at `70ch`.
- The page includes a skip link, semantic heading order, visible focus states, and global reduced-motion handling.

## Structure

```text
app/
  [locale]/
    layout.tsx     localized HTML shell, fonts, provider, JSON-LD
    page.tsx       localized metadata and page composition
    not-found.tsx  bilingual 404 UI
    [...rest]/     catch-all 404
  robots.ts        crawler rules
  sitemap.ts       EN/ID sitemap with alternates
  manifest.ts      install manifest
  globals.css      workstation tokens and shared pane styles
middleware.ts      `/` -> internal `/en` rewrite
components/
  HomeIntro.tsx    boot-to-hero client handoff
  Nav.tsx          file-tab navigation, focus trap, IntersectionObserver
  Hero.tsx         workstation identity panes
  Terminal.tsx     interactive data-backed shell
  Projects.tsx     GSAP pinned project process
  ProjectCard.tsx  individual build record
  Achievements.tsx semantic table of results and certificates
  ProjectVisual.tsx diagnostic SVG artwork
  TechStack.tsx    semantic dependency manifest
  About.tsx        manual-page profile
  Footer.tsx       contact session output
  PortfolioSections.tsx server composition of the page
  EasterEgg.tsx    hidden FC Barcelona interaction
  LanguageToggle.tsx EN/ID segmented language switch
  SkipLink.tsx     localized skip-to-content link
lib/
  data.ts          portfolio content (EN/ID prose + neutral facts)
  site.ts          canonical URL and metadata helpers
  fonts.ts         self-hosted font configuration
  terminal.ts      pure terminal command interpreter
  gsap.ts          browser-safe GSAP registration
  hooks.ts         reduced-motion and shared browser hooks
  i18n/            provider, locale types, EN/ID dictionaries
e2e/
  smoke.spec.ts    Playwright route, metadata, terminal, and mobile checks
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

Verification scripts:

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium   # first browser test run
npm run build
npm run test:e2e
```

`npm run test:e2e` starts `next start` on port 3000 when no server is running, so build first. The browser tests cover both locales, metadata/canonical tags, the language toggle, terminal commands, mobile focus trapping, horizontal overflow, robots, and the sitemap.

## CI

`.github/workflows/ci.yml` runs on Node 20:

1. `npm ci`
2. `npm run lint`
3. `npm run typecheck`
4. `npm test`
5. `npm run build`
6. Playwright Chromium install and `npm run test:e2e`

## Deployment

Deploy on Vercel (or any Node host) and set:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Use Node 20 or 22 LTS. `NEXT_PUBLIC_SITE_URL` must be set before `next build` because it is baked into static metadata and the sitemap.

## Dependency audit

`npm audit --omit=dev` reports **0 vulnerabilities** after the Next.js 15.5.28 upgrade and the PostCSS override for Next's bundled copy.

`npm audit` still reports dev-only findings in the Tailwind CSS 3 / ESLint 8 toolchain (for example `braces` via `chokidar`/`fast-glob`). They are build-time dependencies, not shipped client code. `npm audit fix --force` would install Tailwind CSS 4 and ESLint 9, both breaking upgrades; do those deliberately rather than through audit autofix.

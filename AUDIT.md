# Audit and redesign, Danish Hafid Portfolio

**Date:** 4 December 2026
**Baseline commit:** `f7f1447`
**Scope:** full design and content audit, then a rebuild of the presentation layer

## What the audit found

The code was clean. The problem was the costume.

The site presented itself as a fake workstation: a BIOS boot sequence, a sandboxed shell in the hero, and every section wrapped in the same mono-bordered "pane" with a file-path title bar. The boot sequence cost roughly 1.2 seconds before the hero appeared. The terminal was a second navigation system the reader had to learn before reaching any content.

Underneath that costume the content was strong. A third place at Beeonic 2026. A football pipeline with an honest 0.211 out-of-band RPS and its limitation written down. A finance dashboard an organisation actually uses. None of it was readable at a glance, because every section had the same visual weight, the same 10px mono labels, and the same border treatment.

Specific defects:

| Area | Problem |
|---|---|
| Hierarchy | Every section used the same pane chrome, so nothing led the eye. The hero had no focal point beyond a terminal prompt. |
| Typography | 10px uppercase mono for all metadata. Body copy at 14px. No display face, so headlines carried no weight. |
| Content | Metrics that existed in the work (0.211 RPS, 90% of cancers in the top 30%, 0.872 accuracy, 44 pytest cases) were buried mid-paragraph or absent. |
| Density | Ten projects rendered as ten equal cards in a horizontal scroll. Probe of the page showed no ranking of importance. |
| Motion | A GSAP pinned horizontal scroll on desktop, plus a boot overlay, plus a marquee. Three attention mechanisms competing over nothing in particular. |
| Assets | The favicon was a green `>_` glyph. The OG card was a flat dark rectangle. Project visuals were hand-drawn SVG line icons captioned as decorative. |
| Accessibility | Labels at 10px are hard to read at any distance. Contrast on the muted text was not measured. |
| Performance | First Load JS was 205 kB, mostly Framer Motion plus GSAP for two effects. |

## What I changed

### Foundation

- Replaced the dark terminal palette with a paper and ink system. One accent (vermilion `#c0341c`) marks measured numbers and the single win.
- Three typefaces: Bricolage Grotesque for display, Instrument Sans for body, IBM Plex Mono for metadata and figures.
- Removed the 32px background stripe grid and the pane component. Content is separated by hairline rules and whitespace instead of boxes.
- Added a 3.5% SVG grain overlay, fixed and non-interactive, to stop large paper areas reading as flat vector.

### Structure

- Deleted the boot sequence, the terminal, the GSAP scroll pin, Framer Motion, the sweep of pane components and the easter egg.
- Replaced them with seven server-rendered sections: header, hero, work, project index, results, stack, footer.
- The hero is now an editorial masthead with an availability line, a fact table and a four-figure metric strip.
- The five strongest projects became case studies. Each one leads with its measured number in display type, not a decorative icon.
- The remaining five became a compact index table, which is the right weight for supporting work.

### Content

- Rewrote every project description to lead with what it does and what it measured.
- Promoted the buried numbers into the layout: 0.211 RPS, 90% of cancers in the top 30%, 0.872 accuracy, 44 tests, 3,800 matches, 7 products.
- Removed the second-person terminal strings from both dictionaries. Removed em and en dashes from all copy.
- Added a four-figure metric strip to the hero that reports only facts present in the project data.
- Wrote the About section around the honest-failure theme that already ran through the project copy, and gave it a pull quote.

### Assets

- New favicon, apple icon, 512px icon and manifest entry, all from one monogram.
- New 1200x630 OG card built to match the site's type and palette.

### Verification tooling

- `lib/content.test.ts` enforces content integrity: every featured project needs a metric, placements stay exact, both dictionaries share a key structure, and no copy contains an em or en dash.
- `scripts/audit.mjs` measures computed contrast for every visible text node against its resolved background, checks heading order, and reports unlabelled controls. It is a real measurement, not a lint rule.

## Results

| Measure | Before | After |
|---|---|---|
| First Load JS | 205 kB | 121 kB |
| Contrast failures (1440px, per locale) | not measured | 0 |
| Heading order skips | 0 | 0 |
| Unlabelled interactive controls | 0 | 0 |
| Horizontal overflow at 390, 768, 820, 1024 | 0 | 0 |
| Unit tests | 6 (terminal interpreter) | 8 (content integrity) |
| Browser tests | 7 | 11 |
| Console errors on `/` and `/id` | 0 | 0 |

The first audit run after the rebuild found 78 contrast failures. The muted token resolved to 3.56:1, below the 4.5:1 floor for text under 18.66px. I darkened `--muted` and `--faint` and lifted every 10px label to 11px, then re-ran the audit until it reported zero. That number is in the table because it was measured, and the fix is why it is now zero.

## Honest limitations

- The project visuals are gone rather than replaced. There are no real screenshots in the repository, and a fabricated one would misrepresent the products. Adding two screenshots per featured project is the single highest-value remaining improvement.
- The site is light-only by design. It presents itself as a printed dossier, so a dark mode is not a toggled theme but a different document. That is a deliberate constraint, not an oversight.
- Contrast was measured programmatically against computed styles. It is not a substitute for a screen reader pass, which I did not run.
- Browser testing covers Chromium only. Safari and Firefox are untested.
- Dev-only advisories remain in the Tailwind 3 and ESLint 8 toolchain. They are build-time dependencies and do not enter the shipped bundle. Fixing them means Tailwind 4 and ESLint 9, which is a separate migration. `npm audit --omit=dev` reports zero.

## Dependency note

During the final verification pass, `npm audit --omit=dev` reported a moderate advisory in Next.js 15.5.28 covering an SVG rejection bypass in image optimisation, HttpOnly cookie exposure on Edge runtime routes, and cross-client response injection in self-hosted deployments. The fix landed in 15.5.29, a patch release. I bumped `next` and `eslint-config-next` to 15.5.29 and re-ran typecheck, lint, unit tests, build and Playwright. All passed, and `npm audit --omit=dev` now reports zero.

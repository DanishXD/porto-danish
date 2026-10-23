# Audit — Danish Hafid Portfolio

**Tanggal audit awal:** 23 Oktober 2026
**Status akhir:** P0–P2 selesai; P3 ikut diselesaikan
**Baseline commit:** `c63823b`
**Target:** `C:\Users\danis\Documents\danish-portfolio\danish-portfolio`

**Metode:** review `app/`, `components/`, `lib/`, konfigurasi; `tsc --noEmit`; `eslint`; `next build`; unit test; Playwright headless pada 1440 / 1024 / 820 / 390 px untuk EN dan ID; pemeriksaan route, metadata, header keamanan, aset, console browser, dan `npm audit`.

---

## 1. Ringkasan status

| Prioritas | Jumlah | Status |
|---|---:|---|
| P0 | 1 | Selesai |
| P1 | 7 | Selesai |
| P2 | 10 | Selesai |
| P3 | 2 | Selesai (bonus) |

Semua fitur lama dipertahankan: boot sequence, terminal + history + `barca`, GSAP pinned projects, reduced-motion fallback, contact links, dan Speed Insights (khusus deployment Vercel).

### Skor baseline dan akhir

| Area | Baseline | Akhir | Catatan |
|---|---:|---:|---|
| Identitas & desain | 8.5 | 9.0 | Konsep workstation tetap kuat dan konsisten |
| Tipografi & keterbacaan | 7.0 | 8.5 | Label 10px naik ke 11px; About dibatasi 70ch |
| Responsif & mobile | 8.0 | 9.0 | Tanpa overflow; menu mobile punya focus trap |
| Performa | 6.5 | 8.0 | Section statis menjadi RSC; boot ±1,2 dtk; LCP lokal ±1,0–1,4 dtk |
| SEO | 4.0 | 9.0 | Route EN/ID server-rendered, canonical, hreflang, OG, sitemap, robots, JSON-LD |
| Aksesibilitas | 7.5 | 9.0 | Focus ring terminal, heading About, focus trap, tabel semantik |
| Kualitas kode | 8.0 | 9.0 | Dead code dihapus, interpreter terminal diekstrak, test + CI |
| Keamanan | 5.0 | 9.0 | Next 15.5.28, header keamanan, CSP produksi, audit produksi 0 |
| Konten | 7.0 | 7.5 | Copy EN diperbaiki; screenshot asli belum ada |
| **Overall** | **±7.2** | **±8.7** | Portfolio personal yang siap deploy |

---

## 2. Temuan prioritas dan status

| ID | Prioritas | Area | Status | Implementasi |
|---|---|---|---|---|
| A-01 | P0 | Keamanan | **Selesai** | Next.js `14.2.5` → `15.5.28`; `eslint-config-next` ikut naik. Advisory critical/high pada paket `next` teratasi; temuan high yang tersisa hanya di toolchain dev Tailwind/ESLint. Override `postcss@8.5.31` untuk salinan internal Next. |
| A-02 | P1 | Performa | **Selesai** | Boot dipersingkat: 4 × 160 ms + 250 ms hold + 300 ms fade (±1,2 dtk). Hero tidak lagi menunggu 2,4 dtk. LCP lokal terukur ±1,0 dtk desktop / ±1,4 dtk mobile. |
| A-03 | P1 | SEO | **Selesai** | Metadata lengkap per locale, `metadataBase`, canonical, Open Graph, Twitter card, `robots.ts`, `sitemap.ts`, `manifest.ts`, JSON-LD `Person`, OG 1200×630, favicon, apple icon. |
| A-04 | P1 | SEO / i18n | **Selesai** | Route `/[locale]`; `/` adalah URL publik EN (middleware rewrite ke `/en`), `/id` ID server-rendered, `/en` 308 ke `/`. `<html lang>`, canonical, dan `hreflang` (`en`, `id`, `x-default`) per halaman. |
| A-05 | P1 | Aksesibilitas | **Selesai** | Override `outline-none` di input terminal dihapus; fokus global terlihat (`2px solid rgb(86,156,214)`). |
| A-06 | P1 | Aksesibilitas | **Selesai** | About memakai `h2` “About”/“Tentang”; “Name”/“Nama” menjadi `h3`. Hierarki heading benar. |
| A-07 | P1 | Aksesibilitas | **Selesai** | Menu mobile: focus trap, `Escape`, restore fokus ke tombol, tutup otomatis saat resize ke desktop. Diuji Playwright. |
| A-08 | P1 | Performa / arsitektur | **Selesai** | `page.tsx` dipecah menjadi server composition (`PortfolioSections`) + client islands (`HomeIntro`, `Nav`, `Projects`). `TechStack`, `About`, `Footer` sekarang Server Components. |
| A-09 | P2 | Tipografi | **Selesai** | Semua label informatif `text-[10px]` → `text-[11px]`; `.pane-bar` 0,6875rem. |
| A-10 | P2 | Tipografi | **Selesai** | Body About dibatasi `max-w-[70ch]`; line-height 8. |
| A-11 | P2 | UX | **Selesai** | Status dan link project card memakai `flex-wrap` + `min-w-0`; tidak bertumpuk. |
| A-12 | P2 | UX / mobile | **Selesai** | Slug panjang di pane bar di-truncate dengan `title` berisi path lengkap. |
| A-13 | P2 | Aksesibilitas | **Selesai** | `TechStack` memakai `<table>`, `<caption>`, `<th scope="col">`, dan `<th scope="row">`; mutasi `moduleIndex` dihapus. |
| A-14 | P2 | Keamanan | **Selesai** | Header `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS; CSP hanya di produksi, dengan allowlist Speed Insights. |
| A-15 | P2 | Maintainability | **Selesai** | `stats`, `about`, `projects`, `marketTicker` dihapus. Komentar PLACEHOLDER yang sudah tidak relevan dibersihkan. |
| A-16 | P2 | Maintainability | **Selesai** | Script `typecheck`, `test`, `test:e2e`; 6 unit test untuk `runCommand`; 7 smoke test Playwright; workflow CI GitHub Actions. |
| A-17 | P3 | Performa | **Selesai** | Scroll listener Nav diganti `IntersectionObserver`; contact memakai observer terpisah. Tidak ada `setState` per frame scroll. |
| A-18 | P3 | Maintainability | **Selesai** | `TechStack` menghitung baris dari `flatMap`, tanpa mutasi saat render. |

---

## 3. Verifikasi akhir

### Build dan test

- `npm run typecheck` → bersih.
- `npm run lint` → 0 warning/error.
- `npm test` → 6/6 lulus.
- `npm run build` → sukses.
  - `/[locale]` SSG untuk `/en` dan `/id`; halaman ±59,3 kB, First Load JS ±205 kB.
  - `/[locale]/[...rest]` menangani 404.
  - Middleware ±33,9 kB.
- `npm run test:e2e` → 7/7 lulus:
  - EN root server-rendered, canonical, `hreflang`, JSON-LD.
  - ID route server-rendered, canonical, tabel semantik.
  - Toggle EN ↔ ID.
  - Terminal `whoami` dan `barca`.
  - Mobile focus trap, `Escape`, restore fokus.
  - Tidak ada overflow horizontal di 390 / 820 / 1024.
  - `robots.txt` dan `sitemap.xml` memuat kedua locale.

### Dependency

- `npm audit --omit=dev` → **0 vulnerabilities**.
- `npm audit` → 9 dev-only findings (2 moderate, 7 high) dari toolchain Tailwind 3 / ESLint 8, terutama `braces` via `chokidar`/`fast-glob` dan `postcss-selector-parser` via `postcss-nested`.
- Tidak menjalankan `npm audit fix --force` karena akan memasang Tailwind CSS 4 dan ESLint 9, keduanya breaking. Temuan tersebut tidak masuk bundle produksi.

### Route dan HTTP

- `/` → 200, `lang="en"`, konten EN.
- `/id` → 200, `lang="id"`, konten ID.
- `/en` → 308 ke `/`.
- `/does-not-exist` → 404 dengan UI 404 dan `lang="en"`.
- `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `og.png`, `favicon.ico`, `apple-icon.png`, `icon.svg` → 200 dengan MIME yang benar.
- Header keamanan dan CSP terkirim pada response produksi.
- Tidak ada error console di `/` dan `/id` (Speed Insights tidak dimuat di luar Vercel).

### Performa dan tampilan

- FCP lokal ±0,3 dtk desktop / ±0,2 dtk mobile.
- LCP lokal ±1,0 dtk desktop / ±1,4 dtk mobile (headless Chromium, tanpa throttling).
- EN/ID pada 1440 / 1024 / 820 / 390: tidak ada overflow horizontal.
- Terminal focus outline terverifikasi `solid`, `2px`, `rgb(86, 156, 214)`.
- Nav active state terverifikasi untuk `projects`, `stack`, `about`, dan `contact`.

---

## 4. Residual risk dan rekomendasi berikutnya

### Risiko yang tersisa

1. **Dev dependency audit**: 9 temuan high/moderate di Tailwind 3 / ESLint 8. Bersifat build-time. Perbaikan memerlukan Tailwind CSS 4 dan/atau ESLint 9; jangan lakukan lewat `npm audit fix --force`.
2. **CSP memakai `'unsafe-inline'`**: dibutuhkan untuk hydration Next dan inline style. Tidak ada HTML dari pengguna, form, atau embed, sehingga permukaan serangan kecil. Nonce-based CSP memerlukan rendering dinamis dan belum diperlukan.
3. **ESLint tetap versi 8**: script `lint` sudah memakai ESLint CLI (bukan `next lint`), tetapi upgrade ke ESLint 9 dibutuhkan bersama Next 16. Saat ini lint bersih tanpa warning.
4. **Next 15.5.28, bukan Next 16**: semua advisory critical/high Next sudah teratasi dan audit produksi 0. Next 16 memerlukan ESLint 9 dan perubahan mayor lain; belum ada kebutuhan mendesak.
5. **Screenshot proyek belum ada**: visual saat ini adalah SVG diagnostik yang jujur. Screenshot asli akan menaikkan kredibilitas portfolio.
6. **Pengukuran performa lokal**: LCP di atas bukan Lighthouse dengan throttling. Jalankan Lighthouse di deployment final untuk angka Core Web Vitals resmi.
7. **Metadata URL fallback**: tanpa `NEXT_PUBLIC_SITE_URL`, build lokal memakai `http://localhost:3000`. Set variabel tersebut sebelum build produksi.

### Rekomendasi opsional

1. Tambah 1–2 screenshot asli per proyek dengan `alt` deskriptif.
2. Tambah metrik dampak yang terverifikasi (jumlah device, akurasi model, latency), bukan angka estimasi.
3. Tautkan demo/live URL jika tersedia.
4. Migrasi Tailwind 4 + ESLint 9 secara terpisah, lalu hapus override PostCSS bila sudah tidak diperlukan.
5. Pertimbangkan upgrade Next 16 setelah migrasi toolchain, bukan sebagai bagian dari perbaikan audit ini.

---

## 5. Catatan implementasi

### Routing dan i18n

- `/` adalah URL publik EN. `middleware.ts` me-rewrite ke `/en` tanpa mengubah address bar.
- `/id` adalah route nyata dan di-prerender.
- `/en` diarahkan permanen ke `/` lewat `next.config.mjs`.
- `LanguageProvider` menerima `initialLocale` dari route; `localStorage` mencatat preferensi terakhir, tetapi tidak menimpa route.
- Semua metadata, canonical, dan `hreflang` dibangun di server melalui `lib/site.ts`.

### Keamanan

- `next.config.mjs` menetapkan header keamanan untuk semua route.
- CSP hanya aktif saat `NODE_ENV=production`.
- `@vercel/speed-insights` dirender hanya jika `process.env.VERCEL` tersedia.
- `poweredByHeader: false`.
- `overrides.next.postcss` menambal PostCSS internal Next tanpa mengubah API Next.

### Testing

- `lib/terminal.test.ts` menguji `help`, `whoami`, `ls projects`, `cat projects/<slug>`, command tidak dikenal, normalisasi whitespace, dan easter egg `barca`.
- `e2e/smoke.spec.ts` menguji route, metadata, language toggle, terminal, focus trap, overflow, robots, dan sitemap.
- CI menjalankan lint, typecheck, unit test, build, dan Playwright pada Node 20.

---

## 6. Limitasi audit

- Audit ini berbasis kode dan render headless, bukan Lighthouse/axe penuh atau pengujian screen reader manual.
- Skor bersifat kualitatif dan dikalibrasi untuk portfolio personal.
- Pengujian browser dilakukan di Chromium; Safari/Firefox belum diuji.
- 404 mencatat satu error resource 404 di console; itu adalah status dokumen yang diminta, bukan error aplikasi.
- Temuan dev dependency tidak memengaruhi bundle produksi, tetapi tetap perlu ditangani saat upgrade toolchain.

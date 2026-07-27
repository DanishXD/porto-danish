# Danish Hafid Wibisono - Portfolio

A workstation-style personal portfolio for Danish Hafid Wibisono, an AI student at IPB University. The interface borrows its structure from engineering tools rather than a marketing-site template: file navigation, a sandboxed command prompt, process records, a dependency manifest, and a Unix manual page.

## Stack

- Next.js 14 App Router
- React 18 and TypeScript
- Tailwind CSS
- Framer Motion
- GSAP with ScrollTrigger

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Content

Portfolio content lives in `lib/data.ts`. Values marked `PLACEHOLDER` are intentionally unresolved and must not be treated as verified information. This includes contact links, status copy, statistics, and the static market data retained for possible future use.

The five current project records are:

- EcoSmart Feeder
- Study Ringkas
- Kaggle: Wikipedia Next-Click Prediction
- Log Integrity Monitor
- ESP8266 Shade Net Controller

## Interactive Terminal

The terminal in `components/Terminal.tsx` is a local, sandboxed interface. It does not execute shell commands or make network requests. Supported commands include:

```text
help
whoami
pwd
ls
ls projects/
cat about.txt
cat stack.txt
cat projects/<slug>.md
clear
```

All output is derived from `lib/data.ts`.

## Motion and Accessibility

- The boot sequence is skippable and appears once per session.
- Desktop project records retain the GSAP vertical-to-horizontal pinned scroll.
- Mobile and reduced-motion users receive a normal vertical project list.
- The terminal is keyboard operable and supports Up/Down command history.
- The page includes a skip link, semantic heading order, visible focus states, and global reduced-motion handling.

## Structure

```text
app/
  layout.tsx       fonts, metadata, global accessibility shell
  page.tsx         page composition and boot handoff
  globals.css      workstation tokens and shared pane styles
components/
  BootSequence.tsx boot-to-workspace transition
  Nav.tsx          file-tab navigation
  Hero.tsx         workstation identity panes
  Terminal.tsx     interactive data-backed shell
  Projects.tsx     GSAP pinned project process
  ProjectCard.tsx  individual build record
  ProjectVisual.tsx diagnostic SVG artwork
  TechStack.tsx    dependency manifest
  About.tsx        manual-page profile
  Footer.tsx       contact session output
  EasterEgg.tsx    hidden FC Barcelona interaction
lib/
  data.ts          portfolio content and placeholders
  gsap.ts          browser-safe GSAP registration
  hooks.ts         reduced-motion and shared browser hooks
```

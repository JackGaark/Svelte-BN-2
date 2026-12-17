# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

The repo uses pnpm (`pnpm-lock.yaml`); the README uses npm, either works.

- `pnpm dev` — Vite dev server on `0.0.0.0` (reachable from phones/tablets on the LAN)
- `pnpm build` / `pnpm preview` — production build / serve it
- `pnpm check` — `svelte-kit sync` + `svelte-check` (the only static check; there is no test suite or linter)
- Formatting is Prettier (`.prettierrc.json`): tabs, single quotes, no trailing commas, 100 cols, `prettier-plugin-svelte`.

## What this is

Bureau Normal: a SvelteKit 2 / Svelte 5 (runes) site that is a pixel-level implementation of a Figma design (BAHN). Styling is plain CSS, with no Tailwind or component library. Recent history is mostly "pixel pushing" across desktop, tablet and mobile, so layout fidelity to Figma matters more than abstraction. `README.md` lists the Figma node IDs for each page.

## Architecture

- **Routes** (`src/routes`): `/` (landing, ends in a wordmark; a fixed featured gallery slides up over it and locks page scroll), `/selection`, `/index` (project list with hover previews), `/survol` (56-image overview), `/projet/[slug]`, `/bureau`. `+layout.svelte` only imports `app.css` and sets the shared `<head>`.
- **Styling is centralised in `src/app.css`** (~1100 lines), not in per-component `<style>` blocks. It defines the CSS Grid system: desktop 8 col / 8px gutter / 20px margin (1440px reference width), tablet 6 / 5 / 15, mobile 4 / 4 / 16. Breakpoints are max-width 1023px (tablet) and 599px (mobile), plus several device-specific queries (1200px+, orientation, `hover: hover`, `prefers-reduced-motion`). Check all device ranges when changing layout.
- **Data** (`src/lib/data.ts`, `tiles.json`): the project records and image tiles are deliberate Figma placeholders (repeated sample names, empty slots). Don't "clean them up". `projectGallery.ts` builds each project's slide list from `projects` + `tiles` (cycling tiles, assigning `inset`/`portrait`/`full` formats, and inserting text slides at `textSlidePositions`).
- **Shared components** (`src/lib`): `Header`, `Footer`, `OverviewFooter`/`TabletOverviewFooter`, `Featured` (the horizontal gallery used by both `/` and `/selection`), `IndexAccordion` and `SortHeading` (index list and sorting via `projectSort.ts`), `BlinkingEye`, `DateRange`. Small helper modules (`tabletOverview.ts`, `textSlideMarker.ts`) hold per-layout logic.
- **Assets**: local only, under `static/assets` (Figma exports named like `2973-295-…`) and `static/fonts` (Greed variable font, a trial licence; swap for a licensed webfont before public launch).
- The landing and gallery interactions (wheel, swipe, arrow keys, Escape/logo to close, reduced-motion shortcuts) are described in `README.md` under "Design system". Keep them working when editing `Featured.svelte`, `+page.svelte` or `app.css`.

## Other

`.agents/skills/` holds vendored design/animation skills (see `skills-lock.json`); they are not application code. `figma.config.json` configures Figma Code Connect (`**/*.figma.ts`).

# Gateway Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static one-page site for `ban.cards` that lists every BAN game with a link to its site, says who runs BAN, and links to the changelog.

**Architecture:** An Astro project that builds to static HTML/CSS with no client JavaScript. The game list is one typed data module; the "who we are" text is a Markdown file; each page section is its own Astro component. Light and dark come from CSS custom properties switched by `prefers-color-scheme`.

**Tech Stack:** Astro 7 (latest stable), TypeScript (strict), plain CSS, Vitest, npm, Node 24. Deployed as a DigitalOcean App Platform static site.

**Spec:** `docs/superpowers/specs/2026-12-15-gateway-portal-design.md`

## Global Constraints

- Sections in order: Header, Hero, Game grid, Who we are, What's new, Footer.
- Tagline, verbatim: "Card prices and buylist offers from every major store, compared in one search."
- Games, in order, with hosts: Magic `mtg.ban.cards`, Pokémon `poke.ban.cards`, Lorcana `lorcana.ban.cards`, One Piece `onepiece.ban.cards`, Yu-Gi-Oh! `yugioh.ban.cards`, Riftbound `riftbound.ban.cards`, Flesh and Blood `fab.ban.cards`, Gundam `gundam.ban.cards`, Palworld `palworld.ban.cards`.
- What's new links to `https://mtgban.com/changelog`. Discord: `https://mtgban.com/discord`. Patreon: `https://www.patreon.com/mtgban`. Privacy: `https://mtgban.com/privacy`.
- Logo: `ban-round.png` from mtgban-website `img/logo/`; wordmark "MTG" + "BAN" with "BAN" in red, system sans stack, weight 700. Body font Geist.
- Colors: the prototype's dark and light palettes (below, Task 3). No neon.
- No client-side JavaScript in v1. No theme toggle. No "pick up where you left off" button.

## Review Focus

1. **Phone width (≤560px):** grid is one column, nav links hidden, headline shrinks to 44px, nothing overflows horizontally.
2. **Device in light mode:** every text color meets 4.5:1 on its background (the red label text uses the darker `#c42a31`).
3. **JavaScript disabled:** the page is complete; Task 3's page test asserts the built HTML has no `<script>` tag.
4. **Keyboard users:** every tile and link shows a visible focus ring (`:focus-visible` outline).
5. **Every game link is absolute https:** Task 2's tests assert each URL is `https://<host>` with no path.

---

### Task 1: Project scaffold and CI

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `.nvmrc`, `vitest.config.ts`, `src/pages/index.astro` (placeholder), `.github/workflows/ci.yml`

**Interfaces:**
- Produces: npm scripts `dev`, `build` (`astro build`), `check` (`astro check`), `test` (`vitest run`); build output in `dist/`.

- [ ] **Step 1:** `npm create astro@latest` equivalent by hand: dependencies `astro`; dev dependencies `@astrojs/check`, `typescript`, `vitest`. `tsconfig.json` extends `astro/tsconfigs/strict`. `.nvmrc` = `24`. `.gitignore`: `node_modules/`, `dist/`, `.astro/`.
- [ ] **Step 2:** `astro.config.mjs`: `site: 'https://ban.cards'`, `output: 'static'`.
- [ ] **Step 3:** CI workflow on `pull_request` and push to `master`: checkout, setup-node from `.nvmrc` with npm cache, `npm ci`, `npm run check`, `npm run build`, `npm test`.
- [ ] **Step 4:** Run `npm install && npm run check && npm run build`. Expected: 0 errors, `dist/index.html` exists.
- [ ] **Step 5:** Commit `chore: scaffold Astro project and CI`.

### Task 2: Game data

**Files:**
- Create: `src/data/games.ts`
- Test: `test/games.test.ts`

**Interfaces:**
- Produces:
  - `export interface Game { id: string; name: string; label: string; host: string; url: string; icon: string }`
  - `export const games: readonly Game[]`
  - `icon` defaults to `/img/ban-round.png` (per-game icons from #909 replace it per entry later).
  - `label` is the name shown in spaced capitals on the tile: `"Magic"` for Magic, `name` for the rest.

- [ ] **Step 1: Write the failing tests** in `test/games.test.ts`:
  - `lists the nine games in order`: `games.map(g => g.id)` equals `['magic','pokemon','lorcana','onepiece','yugioh','riftbound','fleshandblood','gundam','palworld']` (matches go-mtgban `AllGames` membership).
  - `uses the agreed hosts`: `games.map(g => g.host)` equals the Global Constraints host list, in order.
  - `every url is https://<host>/`: for each game `new URL(g.url)` has protocol `https:`, hostname `g.host`, pathname `/`.
  - `ids and hosts are unique`.
  - `magic's label is Magic`, `pokemon's name is Pokémon`.
- [ ] **Step 2:** `npm test`. Expected: FAIL, cannot find module.
- [ ] **Step 3:** Implement `src/data/games.ts`.
- [ ] **Step 4:** `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add the game list`.

### Task 3: The page

**Files:**
- Create: `public/img/ban-round.png`, `public/favicon.ico`, `public/favicon-32x32.png`, `public/apple-touch-icon.png` (copied from mtgban-website `img/logo/` and `img/favicon/`), `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/{Header,Hero,GameGrid,GameTile,About,WhatsNew,Footer,Wordmark}.astro`, `src/content/about.md`
- Modify: `src/pages/index.astro`
- Test: `test/page.test.ts`

**Interfaces:**
- Consumes: `games` from `src/data/games.ts`.
- `Wordmark.astro` props: `{ size: number }` (px). Renders `MTG<span class="wm-ban">BAN</span>`.
- `GameTile.astro` props: `{ game: Game }`.

Palette (custom properties on `:root`, light values inside `@media (prefers-color-scheme: light)`), copied from the prototype:
- dark: `--bg #0d0e11; --bg-alt #101115; --glow #1c1517; --text #ecedef; --hero-text #c4c8d0; --strong #fff; --body #b4bac3; --muted #a9afb9; --dim #8f96a1; --faint #5d636e; --line #1f2229; --card #14161b; --card-line #23262e; --card-hover #191b21; --card-hover-line #3a3f49; --chip #1a1c22; --chip-line #2a2e37; --accent #e5484d; --on-accent #0d0e11; --accent-text #ff6b6f`
- light: `--bg #f7f7f9; --bg-alt #efeff3; --glow #fde8e9; --text #15171c; --hero-text #15171c; --strong #000; --body #3d424b; --muted #4f5561; --dim #5f6570; --faint #9097a2; --line #e2e3e8; --card #fff; --card-line #e2e3e8; --card-hover #fff; --card-hover-line #c4c8d0; --chip #fff; --chip-line #d9dce2; --accent-text #c42a31`
- Also `color-scheme: dark light` on `:root`.

- [ ] **Step 1: Write the failing test** `test/page.test.ts`, reading `dist/index.html` (built by `npm run build` first):
  - `has the sections in order`: ids `games`, `about`, `news` appear in that order, after an `<h1>`.
  - `has the tagline` (verbatim string from Global Constraints).
  - `links every game`: for each game, an `<a` with `href="${g.url}"` exists; exactly 9 elements with class `tile`.
  - `links the changelog, Discord, Patreon and Privacy` (exact URLs).
  - `ships no JavaScript`: no `<script` in the HTML.
  - `has light-mode colors`: some CSS in `dist/` contains `prefers-color-scheme: light` (or `prefers-color-scheme:light`).
  - `sets lang, title and description`: `<html lang="en">`, a `<title>` containing `BAN`, a `meta name="description"` with the tagline.
- [ ] **Step 2:** `npm run build && npm test`. Expected: page tests FAIL.
- [ ] **Step 3:** Implement the layout (Geist from Google Fonts with `display=swap`, favicons, meta description = tagline), the components following the prototype's dark/light artboards, and `about.md` with the prototype's two paragraphs plus a visible `[WHO RUNS BAN: ...]` placeholder for Koda. Responsive rules: ≤900px grid 2 columns and About stacks; ≤560px grid 1 column, nav links hidden, h1 44px. `:focus-visible` outline `2px solid var(--accent-text)` offset 3px. Hover transitions disabled under `prefers-reduced-motion: reduce`.
- [ ] **Step 4:** `npm run check && npm run build && npm test`. Expected: all PASS.
- [ ] **Step 5:** Look at it: `npm run dev`, check desktop, 375px width, and light mode.
- [ ] **Step 6:** Commit `feat: build the landing page`.

### Task 4: Deploy spec and README

**Files:**
- Create: `.do/app.yaml`
- Modify: `README.md`

- [ ] **Step 1:** `.do/app.yaml`: one `static_sites` entry, `name: gateway-portal`, GitHub source `mtgban/gateway-portal` branch `master` with `deploy_on_push: true`, `build_command: npm ci && npm run build`, `output_dir: dist`, environment slug `node-js`. No domain entry (Koda adds `ban.cards`).
- [ ] **Step 2:** README: what the site is, `npm install` / `npm run dev` / `npm run build` / `npm test`, where to edit the game list and the About text, how it deploys.
- [ ] **Step 3:** Commit `docs: add deploy spec and README`.

# gateway-portal

The landing page for [ban.cards](https://ban.cards): every game BAN covers, with a link to its site, who runs BAN, and a link to the changelog.

It is a static site built with [Astro](https://astro.build). The output is plain HTML and CSS, with no JavaScript.

## Develop

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # typecheck
npm run build    # writes dist/
npm test         # tests; run npm run build first, the page tests read dist/
```

## Where things live

| To change | Edit |
|---|---|
| The games, their order, addresses or icons | `src/data/games.ts` |
| The "Who we are" text | `src/content/about.md` |
| Colors (dark and light) | the custom properties at the top of `src/styles/global.css` |
| A section of the page | `src/components/` |

A game's tile icon defaults to the shared BAN logo (`public/img/ban-round.png`). To give a game its own, put the image in `public/img/` and set `icon` on its entry in `src/data/games.ts`.

The page follows the device's light or dark setting.

## Deploy

Runs as its own DigitalOcean App Platform app, a static site described in `.do/app.yaml`. A push to `master` rebuilds and deploys it. The `ban.cards` domain is set up in the App Platform dashboard.

CI (`.github/workflows/ci.yml`) runs the typecheck, build and tests on every pull request.

## Design

- Design: `docs/superpowers/specs/2026-12-15-gateway-portal-design.md`
- Plan: `docs/superpowers/plans/2026-12-15-gateway-portal.md`

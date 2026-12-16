# Gateway portal: design

Date: 2026-12-15
Issue: [mtgban/mtgban-website#910](https://github.com/mtgban/mtgban-website/issues/910)
Prototype: [BAN landing page prototype](https://claude.ai/artifact/8D8uUL3DBK8nGuizR2JZ6Y) (private canvas; the dark and light artboards are the reference, neon is a joke and not part of this)

## Intent

BAN has one site per game and nothing that presents them together or says who is behind them. The gateway is a single front door at `ban.cards`: every supported game with a link to its site, a "who we are" section, and what's new.

It is for people who don't know BAN yet: a prospective partner, a store, someone who heard the name. Regular users keep going straight to their game's site (`mtg.ban.cards`, `poke.ban.cards`, ...). Nothing routes them through the gateway, which answers the concern about an extra click.

It is also the one place for "about BAN", so the game sites don't each grow their own About page.

## Goals

- One page at `ban.cards`, sections in this order:
  1. Header: round BAN logo + MTGBAN wordmark ("BAN" in red), anchor links (Games, Who we are, What's new) and Discord.
  2. Hero: headline, the tagline the game sites already use ("Card prices and buylist offers from every major store, compared in one search."), a "Pick your game" prompt.
  3. Game grid: one tile per game, linking to its site. Tile = logo, MTGBAN wordmark, game name in spaced capitals, host in small mono text, the same lockup the game sites use in their headers.
  4. Who we are: what BAN does, how it is funded (affiliate links), the people behind it, Discord and Patreon buttons.
  5. What's new: a link to the existing changelog (`mtgban.com/changelog`) in v1.
  6. Footer: copyright line, Privacy, Discord, Patreon.
- Light and dark follow the device setting (`prefers-color-scheme`).
- Works from phone width up: grid goes 3 → 2 → 1 columns, nav links collapse on phones.
- Fast: static HTML and CSS, little or no JavaScript in v1.

## Non-goals

- Search, accounts, prices or any per-game data.
- Replacing or changing the game sites' own home pages.
- Reading Discord directly.
- A manual theme toggle (v1 follows the device only).

## Anti-goals

- Becoming a required stop on the way to a game site.
- A heavy client-side app: if the page needs a spinner, it went wrong.

## Constraints

- New repo: `mtgban/gateway-portal`, TypeScript.
- Deployed as its own DigitalOcean App Platform app, like the game sites, as a static site (build command plus output directory, no server process).
- `ban.cards` DNS and the App Platform setup are Koda's.
- Branding matches the game sites: `ban-round.png` logo and the two-tone wordmark from mtgban-website, Geist for body text.

## Approaches

| | Approach | Trade-off |
|---|---|---|
| **Picked** | **Astro + TypeScript** | Builds to plain HTML/CSS, ships JavaScript only for parts that need it. Game list as a typed data file, "who we are" as Markdown Koda can edit. Later changelog entries can be fetched at build time or in the browser. Cost: one small framework to learn. |
| | Plain Vite + TypeScript | Fewest files, nothing new to learn, but everything hand-rolled; once the page grows (news list, About page, icons) you end up writing a small framework. |
| | React / Next.js | Ruled out: a lot of runtime and build machinery for what is basically one page, and Koda doesn't plan for the gateway to become an app. |

Astro was picked because the page is content first with a few small interactive pieces, which is the case Astro is built for.

## Decisions

- **Games and hosts** come from one data file, in this order: Magic `mtg.ban.cards`, Pokémon `poke.ban.cards`, Lorcana `lorcana.ban.cards`, One Piece `onepiece.ban.cards`, Yu-Gi-Oh! `yugioh.ban.cards`, Riftbound `riftbound.ban.cards`, Flesh and Blood `fab.ban.cards`, Gundam `gundam.ban.cards`, Palworld `palworld.ban.cards`. The list matches `AllGames` in go-mtgban. Only `mtg` and `poke` are confirmed by Koda; the rest are assumed until he confirms.
- **Tile icon**: the shared round BAN logo for every game until per-game icons are settled in [#909](https://github.com/mtgban/mtgban-website/issues/909); the data file gets an optional per-game icon path so that change is data only.
- **What's new** in v1 is a link to `mtgban.com/changelog`. Showing recent entries on the page is wanted later; it needs mtgban-website to serve recent changelog entries as JSON (and allow `ban.cards` to read it). That is a separate change in that repo.
- **Theme**: colors as CSS custom properties, one set for dark and one for light, switched by `prefers-color-scheme`. The palette is the prototype's.
- **"Pick up where you left off"** (prototype's hero button) is not in v1. It needs the game sites to write a last-visited-game cookie on the `ban.cards` domain that the gateway can read. If wanted, that comes with a mtgban-website change, and the button stays hidden when the cookie is absent.

## Left to the builder

- Astro version (latest stable), project layout, package manager.
- Plain CSS with custom properties, no CSS framework.
- Fonts: self-host Geist or load from Google Fonts.
- A GitHub Actions check that runs the build (and typecheck) on pull requests.
- An App Platform app spec in the repo (`.do/app.yaml`) if useful; Koda wires up the domain.

## Open for Koda

- Hosts for the seven unconfirmed games, and whether to list all nine games or only those that are live.
- The "who we are" copy: who runs BAN, how it started, how to reach you, partner inquiries.
- Per-game icons (#909): official logos or BAN-drawn marks.

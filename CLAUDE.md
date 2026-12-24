# CLAUDE.md

carouth.com — Jeff Carouth's personal blog/site, a [Jigsaw](https://jigsaw.tighten.co/) (Blade-based PHP static site generator) project.

Read AGENTS.md before making any change to collections, the build pipeline, or content frontmatter — it covers the architecture this file doesn't.

## Setup

```bash
composer install
npm install
```

Requires PHP ^8.2, Node 22+.

## Commands

- `npm run dev` — Vite dev server with HMR + auto Jigsaw rebuild on `.md`/`.php`/`.html` changes. Output: `build_local/`.
- `npm run production` — `vite build` then `vendor/bin/jigsaw build production`. Output: `build_production/`. This is the exact command Netlify runs on deploy (`netlify.toml`).
- No test suite or linter configured.

## Key files

- `config.php` — site config, collections, Jigsaw helper functions.
- `vite.config.js` — build config; see AGENTS.md for the custom spritemap plugin.
- `source/_layouts/master.blade.php` — the single shared layout (head, nav, footer, asset tags).
- `bootstrap.php` + `listeners/*.php` — afterBuild hooks (sitemap, search index generation).

## Workflow

- Repo history is direct commits to `master` — no PR-based workflow for routine changes. Dependabot opens PRs for npm/composer bumps; these get reviewed/merged or closed manually.
- Pushing to `master` triggers an immediate live Netlify deploy. Treat it accordingly — don't push broken builds.
- DNS is managed in Cloudflare, outside this repo.

## Known quirks

- Tailwind is pinned to v3 (not v4) deliberately — v4's CSS-first config (`@theme`) would require rewriting the custom `tailwind.config.js` theme/plugin; not yet done.
- A `DEPRECATION WARNING [import]` from Sass on every build (legacy `@import` syntax in `source/_assets/sass/main.scss`) is expected and harmless — not yet migrated to `@use`.
- `source/hot` is created by the Vite dev server and removed on exit; it's gitignored. If it's ever left behind (e.g. a crashed dev server), delete it manually — its presence makes Jigsaw's `vite()`/`@viteRefresh()` helpers assume a dev server is running.

# carouth.com

Source for [Jeff Carouth's](https://carouth.com) personal site and blog. Built with [Jigsaw](https://jigsaw.tighten.co/), a static site generator built on Laravel's Blade templating engine, styled with [Tailwind CSS](https://tailwindcss.com/) and [Alpine.js](https://alpinejs.dev/), and bundled with [Vite](https://vite.dev/) via [`@tighten/jigsaw-vite-plugin`](https://github.com/tighten/jigsaw-vite-plugin).

## Requirements

- PHP ^8.2
- [Composer](https://getcomposer.org/)
- Node 22+ and npm

## Setup

```bash
composer install
npm install
```

## Local development

```bash
npm run dev
```

This starts the Vite dev server, which triggers an initial Jigsaw build (output to `build_local/`) and rebuilds automatically when `source/**/*.{md,php,html}`, `config.php`, `bootstrap.php`, or any listener changes. JS/CSS changes hot-reload through Vite.

To build the production site without starting the dev server:

```bash
npm run production
```

This runs `vite build` (emitting hashed, versioned assets to `source/assets/build/`) and then `vendor/bin/jigsaw build production`, writing the full static site to `build_production/`.

## Content

Articles live in `source/_posts/` as Markdown files with a YAML front-matter block:

```yaml
---
extends: _layouts.post
section: content
title: Post Title
date: 2021-02-21
description: Short description used for meta tags
featured: true
categories: [Netlify, AlpineJS]
excerpt: Shown in post previews and RSS.
twitter_image: post-image.png
---
```

Posts dated in the future, or with `published: false`, are excluded from the build (see the `posts` collection filter in `config.php`). Site-wide configuration, collections, and Jigsaw helper functions live in `config.php`. The sitemap and `index.json` search-index files are regenerated after every build via `listeners/GenerateSitemap.php` and `listeners/GenerateIndex.php`.

## Deployment

The site deploys to [Cloudflare Pages](https://pages.cloudflare.com/) from GitHub Actions on every push to `master` (see `.github/workflows/deploy.yml`): it runs `npm run production` and uploads `build_production/` with Wrangler. Pull requests run the same build as a check without deploying. The Pages project and DNS are managed in Terraform in the `cloudflare-infra` repository.

# wimpys.world/blog

This repository builds the Hugo blog at `https://wimpys.world/blog/` and deploys it to Cloudflare Workers Static Assets (`wimpys-world-blog`).

## Setup

- Enter the Nix development shell with `direnv allow`, or run `nix develop` when `direnv` is absent.
- Stage any new or edited `flake.nix` before flake evaluation, because Nix flakes ignore untracked files.
- Leave `wrangler` out of `flake.nix`. The user's system `wrangler` profile wrapper supplies Cloudflare authentication and must not be shadowed on `PATH`.

## Build and test

Run every command from the repository root inside the Nix development shell:

- Preview locally with drafts: `just serve`
- Build minified site into `public/blog/`: `just build`
- Build and validate all RSS feeds and legacy GUIDs under `public/blog/`: `just check`
- Upload a Cloudflare Workers preview version: `just preview`
- Build, validate, and deploy `wimpys.world/blog`: `just publish`
- Plan or apply the Cloudflare configuration with OpenTofu: `just cloudflare-plan`, `just cloudflare-apply`
- Probe live HTTP 301 redirects across the eight legacy domains: `just verify-redirects`

## PR and commit conventions

- Write commit messages in Conventional Commits 1.0.0 format.
- Do not add AI identities to `Signed-off-by` or `Co-authored-by` commit trailers.
- Run `just check` before you push changes or deploy.
- Pin GitHub Actions `uses:` references in `.github/workflows/` to full commit SHAs with version comments.

## Architecture notes

- Deploy exclusively through Cloudflare Workers Static Assets (`wrangler.jsonc`) with Worker Routes on `wimpys.world/blog` and `wimpys.world/blog/*`, `baseURL = 'https://wimpys.world/blog/'`, and `publishDir = 'public/blog'` in `hugo.toml`. Do not re-add GitHub Pages deployment or SSH deployment to `malak.wimpys.world`.
- Do not commit generated output under `public/` or `resources/`.
- Keep Cloudflare 301 Redirect Rules active for `blog.wimpys.world/*` (to `https://wimpys.world/blog/*`) and manage the eight legacy domain redirect rulesets with OpenTofu in `cloudflare/tofu/` (read `cloudflare/README.md`).
- Keep standalone direct-load PixiJS in `static/js/pixi-blog.js`: load `/vendor/pixi.min.mjs` (fallback `/blog/vendor/pixi.min.mjs`) and `/data.json` for live deck counts, render the 5-deck dock and floating `224 x 314` post cards, and run recall-before-navigate when jumping to `/#<deck>`.
- Keep `static/js/cards.js` free of PJAX interception so native browser Back works cleanly.
- Use hero-free post bundles (`archetypes/posts.md`). Preserve real inline post images inside each post directory.

## Visual design language

Apply these rules consistently across `/blog/`, `wimpys.world`, and Vitrine README SVGs:

- **Neutral structural borders:** Frame `.post-sheet`, `.toc-sidebar`, `.pager-card`, `.post-card`, and modals with plain neutral grey borders (`1.5px solid var(--surface1)`, lifting subtly to `var(--overlay0)` on hover with shadow only). Never tint outer card borders with per-category colours or add multi-coloured corner glows.
- **Single tapered top-edge highlight:** Apply one thin (`2px`) tapered Mauve -> Blue -> Teal top-edge gradient (`transparent -> mauve -> blue -> teal -> transparent`) to `.post-sheet`, `.pager-card`, `.post-card`, and playing cards. Never use thick `3–4px` flat category bars or full-perimeter coloured outlines.
- **Quiet internal colour punctuation:** Keep Catppuccin category accents scoped to small internal details (eyebrow text, dots, links, active TOC indicators) rather than container borders.
- **Restrained motion:** Keep ambient animations calm and honour `prefers-reduced-motion: reduce` everywhere.
- **Shared identity and assets:** Text-only `Martin Wimpress` header (no brand icon), vendored circular GitHub avatar favicons (`favicon.png` and `favicon.ico`), shared `1280 x 640` Open Graph image at `https://wimpys.world/og.png` (`static/og-default.png` fallback), `Work Sans` for UI and headings, `Fira Code` for code and metadata, and Catppuccin Mocha + Latte tokens.

## Companion repository

This repository pairs with `flexiondotorg/flexiondotorg`, which builds `https://wimpys.world` (`internal/site/web/`, Worker `wimpys-world`) and the `flexiondotorg` GitHub profile README.

- Maintain the SPA integration contract for `wimpys.world`: list, pagination, and taxonomy templates must emit `<script type="application/json" id="blog-cards-data">` (`layouts/partials/post-cards-json.html`), `.section-head` (or `.section-header`), and `.pagination`. Single posts must keep `<main>`, `<nav class="article-back">` above `<div class="article-shell">` (keeping `<article class="post-sheet">` aligned with `.toc-sidebar`), `/blog/css/chroma.css`, and `#giscus-container` with `data-mapping="specific"` and `data-term="posts/<slug>/"` so the persistent SPA shell mounts them cleanly.
- Keep shared chrome identical across `/blog/` and `wimpys.world`: sticky frosted header (`min(1320px, 100%)`, `1.5px` aurora bottom hairline, text-only `Martin Wimpress` brand linking to `/` with no `W` badge, `184px x 36px` right utility slot with search, three-way theme switch), circular GitHub avatar favicons (`favicon.png` and `favicon.ico`), shared `https://wimpys.world/og.png` (`1280 x 640`), three-column frosted footer (`0.88rem`, `6px` CSS circle pip, copyright, Hugo and Catppuccin links, `Sponsor ♥`), `scrollbar-gutter: stable`, and `overflow-x: clip`.
- Keep Catppuccin Mocha and Latte tokens, `Work Sans` and `Fira Code` fonts, and the shared `localStorage` theme key (`wimpys-world-theme`) aligned across both sites.
- Keep `static/js/swirl.js` neutral mist/smoke stops (`#101114`, `#17191e`, `#20232a`, `#2a2e37` for Mocha and `#e4e6ea`, `#dadde3`, `#cfd3db`, `#c5cad4` for Latte), swirl clock `(Date.now() / 1000) % (200 * Math.PI)`, static reduced-motion phase `42.0`, PixiJS card geometry (`CARD_PAD = 2`, `maxAnisotropy: 4`), and the 14 `MINI_SCRABBLE_BOARDS` in sync with `flexiondotorg/flexiondotorg`.
- `flexiondotorg/flexiondotorg` (`vitrine.yaml`) consumes `https://wimpys.world/blog/posts/rss.xml`. Do not move or rename `/blog/posts/rss.xml` without updating `vitrine.yaml` in the companion repository.
- Whenever you change the shared header, footer, palette tokens, theme key, swirl stops or clock, `MINI_SCRABBLE_BOARDS`, SPA selectors, or `/blog/posts/rss.xml`, update `flexiondotorg/flexiondotorg` or explicitly flag the matching edit.

## Security and secrets

- Keep `.github/workflows/ci.yml` secret-free with top-level `permissions: {}` and minimal per-job permissions.
- Never commit Cloudflare API tokens or account credentials. The `cloudflare-plan` and `cloudflare-apply` recipes read `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from `~/.config/sops-nix/secrets/` only.

## Gotchas

- Preserve RSS `<guid>` parity: `layouts/_default/rss.xml` must strip `/blog` from pre-cutoff posts (`legacyGuidCutoff = '2026-11-25'` in `hugo.toml`) and emit `https://wimpysworld.com/posts/<slug>/` so RSS readers do not repost archived articles. `scripts/check-rss-guids.py` validates `public/blog` on every `just check`.
- Never use a leading `/` inside Hugo `relURL` calls and never hardcode `/posts/` in Markdown, because the site deploys under `/blog/`.
- Keep `body` on `overflow-x: clip`, never `overflow-x: hidden`. `overflow-x: hidden` breaks `position: sticky` on the site header and post table of contents.
- Keep `.bg-swirl` at `z-index: 0` with foreground layers at `z-index: 1` or higher. Negative `z-index` hides the WebGL canvas behind the opaque `body` background.
- Preserve existing Giscus `repoID`, `categoryID`, `mapping = "specific"`, and `data-term="{{ strings.TrimPrefix "/blog/" $.RelPermalink }}"` (`posts/<slug>/`) so existing GitHub Discussions remain linked under `/blog/`. If the repository is renamed, update `params.repoURL` and `params.giscus.repo` only.
- Do not replace the apex `A` or `AAAA` DNS records on the eight legacy Cloudflare zones (`wimpysworld.com`, `wimpysworld.net`, `wimpysworld.org`, `wimpress.com`, `flexion.org`, `wimpress.org`, `wimpress.io`, `wimpress.co.uk`). Their `ip.<domain>` subdomains CNAME to each apex.

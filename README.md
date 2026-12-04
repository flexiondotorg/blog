# Wimpy's World Blog

This repository holds the Hugo source, bespoke Catppuccin theme, and Cloudflare deployment config for [blog.wimpys.world](https://blog.wimpys.world).

## How the repositories fit together

| Repository | Publishes | Hosting | Integration |
| --- | --- | --- | --- |
| This repository | [blog.wimpys.world](https://blog.wimpys.world) (Hugo blog, search index, and RSS feeds) | Cloudflare Workers Static Assets (`wimpys-world-blog`) | Header, footer, Catppuccin theme, and background swirl match `wimpys.world` |
| [flexiondotorg/flexiondotorg](https://github.com/flexiondotorg/flexiondotorg) | [wimpys.world](https://wimpys.world) portfolio site and [GitHub profile README](https://github.com/flexiondotorg) | Cloudflare Workers Static Assets (`wimpys-world`) and `main` / `assets` branches | Vitrine fetches `https://blog.wimpys.world/posts/rss.xml` to populate blog cards and profile post links |

## Local development

Enter the Nix shell with `direnv allow` (or `nix develop`), then use `just`:

- `just serve`: run `hugo server -D` with drafts enabled.
- `just build`: clean `public/` and run `hugo --minify`.
- `just check`: build the site and validate RSS GUID parity across all feeds (`scripts/check-rss-guids.py`).

## Publishing

The blog deploys as Cloudflare Workers Static Assets using `wrangler.jsonc` (`assets.directory = "./public"` and custom domain `blog.wimpys.world`).

- `just preview`: run `just check` and upload a Cloudflare Workers preview version with `wrangler versions upload`.
- `just publish`: run `just check` and deploy `blog.wimpys.world` with `wrangler deploy`.
- `.github/workflows/ci.yml` runs `hugo --minify` and `scripts/check-rss-guids.py` on every push and pull request.
- Cloudflare Workers Builds deploys `main` pushes automatically and creates preview URLs for non-production branches on Worker `wimpys-world-blog`:
  - Build command: `hugo --minify && python3 scripts/check-rss-guids.py`
  - Deploy command: `npx wrangler deploy`
  - Version command: `npx wrangler versions upload`
  - Build variable: `HUGO_VERSION=0.170.0`

## Cloudflare

Eight retired blog domains redirect to `wimpys.world` with HTTP 301 Redirect Rules. OpenTofu manages the rulesets. Read [`cloudflare/README.md`](cloudflare/README.md) for the rules, the recipes, and what stays outside OpenTofu.

## Licence

- **Blog content** (`content/` and post assets): licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](LICENSE) (`CC-BY-NC-SA-4.0`).
- **Theme, templates, scripts, and build configuration** (`layouts/`, `static/`, `scripts/`, `flake.nix`, `justfile`, and workflows): licensed under the [Blue Oak Model License 1.0.0](LICENSE-CODE) (`BlueOak-1.0.0`).

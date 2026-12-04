# Cloudflare

This directory records the Cloudflare resources that this repository owns. Change them here, not in the dashboard.

| Resource | Tool | Where |
| --- | --- | --- |
| Legacy domain redirect rulesets (`http_request_dynamic_redirect`) on `flexion.org`, `wimpress.co.uk`, `wimpress.com`, `wimpress.io`, `wimpress.org`, `wimpysworld.com`, `wimpysworld.net`, and `wimpysworld.org` | OpenTofu | [`tofu/redirects.tf`](tofu/redirects.tf) |
| `wimpys-world-blog` Worker and its routes on `wimpys.world/blog` | Wrangler | [`wrangler.jsonc`](../wrangler.jsonc) |

## Everyday use

Run the recipes from the repository root, inside the development shell:

```sh
just cloudflare-plan
just cloudflare-apply
just verify-redirects
```

`cloudflare-apply` shows the plan and asks for confirmation before it changes anything. `verify-redirects` sends live HTTP `HEAD` probes to the apex and `www.` host of each legacy domain, and needs no API token. Deploy the Worker with `just publish`.

## Redirect rules

Each legacy zone has one ruleset with three HTTP 301 rules, built from one definition in [`tofu/redirects.tf`](tofu/redirects.tf):

- `/posts*`, `/tags*`, `/categories*`, `/search*`, `/page/*`, `/rss.xml`, `/index.json`, and `/sitemap.xml` redirect to `https://wimpys.world/blog<path>`, with the query string preserved.
- `/projects` and `/projects/*` redirect to `https://wimpys.world/#projects`.
- All other paths redirect to `https://wimpys.world/`.

## What OpenTofu does not manage

The `wimpys-world-blog` Worker stays with Wrangler and Cloudflare Workers Builds, which deploy it from [`wrangler.jsonc`](../wrangler.jsonc).

DNS records, zone settings, and Email Routing live in `wimpysworld/nix-config` under `cloudflare/`. This includes the proxied apex records on the legacy zones that the redirects need.

## Secrets

The recipes read `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from `~/.config/sops-nix/secrets/`. The state lives in the private `wimpysworld-tofu-state` R2 bucket under `blog/terraform.tfstate`. The recipes derive the bucket's S3 credentials from the API token: the access key is the token ID, and the secret is the SHA-256 of the token value.

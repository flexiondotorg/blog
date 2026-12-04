# List available recipes
default:
    @just --list

# Serve the blog locally with drafts enabled
serve:
    hugo server -D

# Build the minified static site into public/blog/
build:
    rm -rf public
    hugo --minify

# Build the site and validate RSS GUID parity
check: build
    python3 scripts/check-rss-guids.py

# Upload a Cloudflare Workers preview version
preview *args: check
    #!/usr/bin/env bash
    set -euo pipefail
    if ! command -v wrangler >/dev/null 2>&1; then
        echo "Error: wrangler not found in PATH." >&2
        exit 1
    fi
    wrangler versions upload {{args}}

# Build, validate, and deploy wimpys.world/blog with Wrangler
publish: check
    #!/usr/bin/env bash
    set -euo pipefail
    if ! command -v wrangler >/dev/null 2>&1; then
        echo "Error: wrangler not found in PATH." >&2
        exit 1
    fi
    wrangler deploy

# Verify live HTTP 301 redirects across all eight legacy domains
verify-redirects:
    python3 scripts/verify-redirects.py

# Plan the Cloudflare configuration with OpenTofu
cloudflare-plan: (_cloudflare-tofu "plan")

# Apply the Cloudflare configuration with OpenTofu, after confirmation
cloudflare-apply: (_cloudflare-tofu "apply")

_cloudflare-tofu action:
    #!/usr/bin/env bash
    set -euo pipefail
    secrets="${XDG_CONFIG_HOME:-$HOME/.config}/sops-nix/secrets"
    read_secret() { tr -d '\n' < "${secrets}/$1"; }
    export CLOUDFLARE_API_TOKEN TF_VAR_account_id
    export AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY
    CLOUDFLARE_API_TOKEN=$(read_secret CLOUDFLARE_API_TOKEN)
    TF_VAR_account_id=$(read_secret CLOUDFLARE_ACCOUNT_ID)
    # R2 accepts an API token as S3 credentials: the access key is the token ID
    # and the secret is the SHA-256 of the token value.
    # curl reads the header from stdin, so the token never appears in a process listing.
    AWS_ACCESS_KEY_ID=$(printf 'header = "Authorization: Bearer %s"\n' "${CLOUDFLARE_API_TOKEN}" |
        curl -fsS -K - "https://api.cloudflare.com/client/v4/accounts/${TF_VAR_account_id}/tokens/verify" |
        jq -r .result.id)
    AWS_SECRET_ACCESS_KEY=$(printf '%s' "${CLOUDFLARE_API_TOKEN}" | sha256sum | cut -d' ' -f1)
    cd cloudflare/tofu
    tofu init -input=false >/dev/null
    tofu {{ action }}

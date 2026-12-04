#!/usr/bin/env python3
"""Verify the HTTP 301 redirects on the legacy blog domains.

OpenTofu manages the redirect rulesets in `cloudflare/tofu/redirects.tf`. This
script sends live HTTP HEAD probes to the apex and `www.` host of each legacy
domain and checks the status code and `Location` header. It needs no API token.
"""

from __future__ import annotations

import concurrent.futures
import sys
import urllib.error
import urllib.request

BLOG_BASE_URL = "https://wimpys.world/blog"
PORTFOLIO_BASE_URL = "https://wimpys.world"

LEGACY_ZONES: tuple[str, ...] = (
    "flexion.org",
    "wimpress.co.uk",
    "wimpress.com",
    "wimpress.io",
    "wimpress.org",
    "wimpysworld.com",
    "wimpysworld.net",
    "wimpysworld.org",
)

VERIFY_CASES: tuple[tuple[str, str], ...] = (
    ("/", f"{PORTFOLIO_BASE_URL}/"),
    (
        "/posts/faff-ollama-conventional-commit-generator/",
        f"{BLOG_BASE_URL}/posts/faff-ollama-conventional-commit-generator/",
    ),
    ("/posts/rss.xml", f"{BLOG_BASE_URL}/posts/rss.xml"),
    ("/rss.xml", f"{BLOG_BASE_URL}/rss.xml"),
    ("/tags/nixos/rss.xml", f"{BLOG_BASE_URL}/tags/nixos/rss.xml"),
    ("/page/2/", f"{BLOG_BASE_URL}/page/2/"),
    ("/sitemap.xml", f"{BLOG_BASE_URL}/sitemap.xml"),
    ("/search/?q=nix", f"{BLOG_BASE_URL}/search/?q=nix"),
    ("/projects/deb-get/", f"{PORTFOLIO_BASE_URL}/#projects"),
)


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):  # type: ignore[override]
        return None


def _probe_redirect(host: str, path: str, expected_location: str) -> tuple[str, str | None]:
    url = f"https://{host}{path}"
    opener = urllib.request.build_opener(_NoRedirect())
    req = urllib.request.Request(
        url,
        method="HEAD",
        headers={"User-Agent": "blog-wimpys-world-redirects/1.0"},
    )
    try:
        with opener.open(req, timeout=15) as resp:
            return (url, f"expected HTTP 301, got HTTP {resp.status}")
    except urllib.error.HTTPError as exc:
        location = exc.headers.get("Location", "")
        if exc.code != 301:
            return (url, f"expected HTTP 301, got HTTP {exc.code} (Location: {location!r})")
        if location != expected_location:
            return (url, f"expected Location {expected_location!r}, got {location!r}")
        return (url, None)
    except Exception as exc:  # noqa: BLE001
        return (url, f"request error: {exc}")


def main() -> int:
    jobs: list[tuple[str, str, str]] = []
    for zone_name in LEGACY_ZONES:
        for host in (zone_name, f"www.{zone_name}"):
            for path, expected in VERIFY_CASES:
                jobs.append((host, path, expected))

    failures: list[tuple[str, str]] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        futs = [pool.submit(_probe_redirect, h, p, e) for h, p, e in jobs]
        for fut in concurrent.futures.as_completed(futs):
            url, err = fut.result()
            if err:
                failures.append((url, err))

    if failures:
        print(f"Redirect verification failed ({len(failures)} of {len(jobs)} probes):", file=sys.stderr)
        for url, err in sorted(failures):
            print(f"  - {url}: {err}", file=sys.stderr)
        return 1

    print(f"Redirect verification passed: {len(jobs)} probes across {len(LEGACY_ZONES)} zones (apex + www).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

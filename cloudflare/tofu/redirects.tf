# Legacy blog domains redirect to wimpys.world with HTTP 301. Blog paths go to
# wimpys.world/blog, project pages go to the Projects deck, and every other path
# goes to the portfolio root. Each zone has the same three rules.
locals {
  legacy_zones = {
    "flexion.org"     = "07fbf9d53a49211327befbc86abe0f64"
    "wimpress.co.uk"  = "b1324489dba5012f68499d6275593792"
    "wimpress.com"    = "b8b3febec580e6665b86cab369290aa7"
    "wimpress.io"     = "2b648001ebae61ae779275eba9aa7bde"
    "wimpress.org"    = "8758743bc9fdff358184fe2a1db4335f"
    "wimpysworld.com" = "39f16ec4cdbf78794abbd7eb47c32872"
    "wimpysworld.net" = "479ad7d0abc7a0c1bd6931ccde5b07b5"
    "wimpysworld.org" = "bd3f5608b23d1ea9a34c51b60c55a629"
  }

  blog_paths = join(" or ", concat(
    [for prefix in ["/posts", "/tags", "/categories", "/search", "/page/"] : "starts_with(http.request.uri.path, \"${prefix}\")"],
    [for path in ["/rss.xml", "/index.json", "/sitemap.xml"] : "http.request.uri.path eq \"${path}\""],
  ))
}

resource "cloudflare_ruleset" "legacy_redirects" {
  for_each = local.legacy_zones

  zone_id     = each.value
  name        = "Legacy redirects for ${each.key}"
  description = "Redirect ${each.key} blog paths to blog.wimpys.world and portfolio paths to wimpys.world"
  kind        = "zone"
  phase       = "http_request_dynamic_redirect"

  rules = [
    {
      description = "Redirect ${each.key} blog, pagination, taxonomy, search, sitemap, and RSS paths to wimpys.world/blog"
      expression  = "(http.host eq \"${each.key}\" or http.host eq \"www.${each.key}\") and (${local.blog_paths})"
      action      = "redirect"
      enabled     = true
      action_parameters = {
        from_value = {
          status_code           = 301
          preserve_query_string = true
          target_url            = { expression = "concat(\"https://wimpys.world/blog\", http.request.uri.path)" }
        }
      }
    },
    {
      description = "Redirect ${each.key} legacy project pages to wimpys.world Projects deck"
      expression  = "(http.host eq \"${each.key}\" or http.host eq \"www.${each.key}\") and (http.request.uri.path eq \"/projects\" or starts_with(http.request.uri.path, \"/projects/\"))"
      action      = "redirect"
      enabled     = true
      action_parameters = {
        from_value = {
          status_code           = 301
          preserve_query_string = false
          target_url            = { value = "https://wimpys.world/#projects" }
        }
      }
    },
    {
      description = "Redirect ${each.key} root and retired portfolio paths to wimpys.world"
      expression  = "(http.host eq \"${each.key}\" or http.host eq \"www.${each.key}\")"
      action      = "redirect"
      enabled     = true
      action_parameters = {
        from_value = {
          status_code           = 301
          preserve_query_string = false
          target_url            = { value = "https://wimpys.world/" }
        }
      }
    },
  ]
}

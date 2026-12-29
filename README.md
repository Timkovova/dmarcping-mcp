# DMARCPing MCP Server

[![Timkovova/dmarcping-mcp MCP server](https://glama.ai/mcp/servers/Timkovova/dmarcping-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Timkovova/dmarcping-mcp)

Official **Model Context Protocol (MCP)** server for [DMARCPing](https://dmarcping.com/mcp-server) — live website, DMARC/SPF/DKIM, SSL/TLS, DNS, `robots.txt`, GCLID/UTM redirect, XML Sitemap, and E-Commerce XML/YML product feed audits.

Supports **both** zero-install **Streamable HTTP** (`https://dmarcping.com/mcp`) and local **stdio / Docker** (`npx github:Timkovova/dmarcping-mcp` or `docker run -i`). Zero API key required.

## Endpoints & Discovery

- **Streamable HTTP Endpoint:** `https://dmarcping.com/mcp`
- **Local Stdio Command:** `npx -y github:Timkovova/dmarcping-mcp`
- **Authentication:** None required (zero API key)
- **Discovery Manifest:** [`https://dmarcping.com/.well-known/mcp.json`](https://dmarcping.com/.well-known/mcp.json)
- **Server Card:** [`https://dmarcping.com/.well-known/mcp-server-card.json`](https://dmarcping.com/.well-known/mcp-server-card.json)
- **Documentation:** [`https://dmarcping.com/mcp-server`](https://dmarcping.com/mcp-server)

## Quick Setup

### Option A: Remote Streamable HTTP (Zero Install)

Add to Claude Desktop (`claude_desktop_config.json`), Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), or Windsurf (`~/.codeium/windsurf/mcp_config.json`):

```json
{
  "mcpServers": {
    "dmarcping": {
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

### Option B: Local Stdio via `npx` or Docker

```json
{
  "mcpServers": {
    "dmarcping": {
      "command": "npx",
      "args": ["-y", "github:Timkovova/dmarcping-mcp"]
    }
  }
}
```

Or via Docker:

```bash
docker build -t dmarcping-mcp .
docker run -i --rm dmarcping-mcp
```

### VS Code Copilot (`.vscode/mcp.json`)

```json
{
  "servers": {
    "dmarcping": {
      "type": "http",
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

## Available Tools (6 Live Read-Only Tools)

### 1. `audit_domain`
Run a comprehensive domain health audit covering HTTP status, TTFB, SSL/TLS certificate expiry, `robots.txt`, and email authentication (DMARC, SPF, DKIM) with a `0–100` score.
- **Example prompt:** *"Audit the domain dmarcping.com for SSL, DNS, DMARC, and SPF health."*

### 2. `check_dns_records`
Inspect live DNS records (`A`, `AAAA`, `MX`, `TXT`, `CNAME`, `NS`, and `_dmarc` TXT) for any public domain.
- **Example prompt:** *"Check all DNS, MX, SPF, and DMARC records for example.com."*

### 3. `check_robots_indexing`
Fetch and analyze `robots.txt` rules, crawl directives, sitemap references, `X-Robots-Tag`, canonical URL, and meta `noindex` directives.
- **Example prompt:** *"Check if https://example.com/ is indexable by Googlebot and AI crawlers."*

### 4. `check_redirect_chain`
Trace full HTTP 301/302 redirect chains and verify whether PPC tracking parameters (`gclid`, `fbclid`, `utm_*`) survive intact across hops.
- **Example prompt:** *"Trace redirects for https://example.com/?gclid=test123&utm_source=google and check if parameters survive."*

### 5. `validate_sitemap_xml`
Fetch and validate XML sitemaps and sitemap indexes for well-formed XML, URL count, gzip support, and live HTTP 404 sampling.
- **Example prompt:** *"Validate the XML sitemap at https://example.com/sitemap.xml."*

### 6. `validate_product_feed_xml`
Validate E-Commerce XML/YML product feeds (Google Merchant Center, Shopify, WooCommerce, PrestaShop, Prom, Ceneo, Heureka) for schema compliance, missing prices/titles, and dead product URLs.
- **Example prompt:** *"Validate our Google Shopping XML product feed at https://example.com/feed.xml."*

## License

MIT License — see [LICENSE](./LICENSE).

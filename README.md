# DMARCPing MCP Server

[![npm version](https://img.shields.io/npm/v/dmarcping-mcp.svg)](https://www.npmjs.com/package/dmarcping-mcp)
[![Timkovova/dmarcping-mcp MCP server](https://glama.ai/mcp/servers/Timkovova/dmarcping-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Timkovova/dmarcping-mcp)
[![M8ven Score](https://m8ven.ai/badge/mcp/timkovova-dmarcping-mcp-g7fqhn?v=596e4e34240b742f2e0ea5fedaf939fd)](https://m8ven.ai/mcp/timkovova-dmarcping-mcp-g7fqhn?s=readme)

Official **Model Context Protocol (MCP)** server for [DMARCPing](https://dmarcping.com/mcp-server) — live website, DMARC/SPF/DKIM, SSL/TLS, DNS, `robots.txt`, GCLID/UTM redirect, XML Sitemap, and E-Commerce XML/YML product feed audits.

Supports **both** zero-install **Streamable HTTP** (`https://dmarcping.com/mcp`) and local **stdio / npx / Docker** (`npx -y dmarcping-mcp`). Zero API key required.

## Endpoints & Discovery

- **Streamable HTTP Endpoint:** `https://dmarcping.com/mcp`
- **Local Stdio Command:** `npx -y dmarcping-mcp`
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

### Option B: Local Stdio via `npx`

```json
{
  "mcpServers": {
    "dmarcping": {
      "command": "npx",
      "args": ["-y", "dmarcping-mcp"]
    }
  }
}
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

1. **`audit_domain`** — Comprehensive domain health audit: HTTP status, TTFB, SSL expiry, `robots.txt`, DMARC, SPF, DKIM, and `0–100` score.
2. **`check_dns_records`** — Live DNS records (`A`, `AAAA`, `MX`, `TXT`, `CNAME`, `NS`, `_dmarc` TXT).
3. **`check_robots_indexing`** — `robots.txt` rules, `X-Robots-Tag`, canonical URL, and meta `noindex` directives.
4. **`check_redirect_chain`** — Full HTTP 301/302 redirect trace + `gclid`, `fbclid`, `utm_*` preservation check.
5. **`validate_sitemap_xml`** — XML sitemap & sitemap index syntax, URL count, gzip support, and live HTTP 404 sampling.
6. **`validate_product_feed_xml`** — E-Commerce XML/YML product feed validation (Google Merchant, Shopify, WooCommerce, PrestaShop, Prom, Ceneo, Heureka).

## License

MIT License — see [LICENSE](./LICENSE).

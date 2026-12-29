# DMARCPing MCP Server

Remote **Model Context Protocol (MCP)** server for live website, DMARC/SPF/DKIM, SSL/TLS, DNS, `robots.txt`, GCLID/UTM redirect, XML Sitemap, and E-Commerce XML product feed audits.

## Remote Endpoint & Discovery

- **Streamable HTTP Endpoint:** `https://dmarcping.com/mcp`
- **Authentication:** Zero API key required
- **Protocol:** JSON-RPC 2.0 over HTTPS (Streamable HTTP)
- **Discovery Manifest:** [`https://dmarcping.com/.well-known/mcp.json`](https://dmarcping.com/.well-known/mcp.json)
- **Documentation:** [`https://dmarcping.com/mcp-server`](https://dmarcping.com/mcp-server)

## Quick Setup

### Claude Desktop / Claude Code

Add to your `claude_desktop_config.json` or `.mcp.json`:

```json
{
  "mcpServers": {
    "dmarcping": {
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

### Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "dmarcping": {
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "dmarcping": {
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

### VS Code Copilot

Add to `.vscode/mcp.json` (or user `mcp.json`):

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

*(If your client uses the `mcpServers` schema:)*

```json
{
  "mcpServers": {
    "dmarcping": {
      "url": "https://dmarcping.com/mcp"
    }
  }
}
```

## Available Tools (6 Live Tools)

### 1. `audit_domain`
Run a comprehensive domain health audit covering HTTP status, SSL/TLS certificate validity, DNS records, and email authentication (DMARC, SPF, DKIM).
- **Example prompt:** *"Audit the domain dmarcping.com for SSL, DNS, DMARC, and SPF health."*

### 2. `check_dns_records`
Inspect live DNS records (A, AAAA, MX, TXT, CNAME, NS) plus DMARC, SPF, and DKIM TXT policies for a domain.
- **Example prompt:** *"Check all DNS, MX, SPF, and DMARC records for example.com."*

### 3. `check_robots_indexing`
Fetch and analyze `robots.txt` rules, crawl directives, sitemap references, and `X-Robots-Tag` / meta indexing directives for search and AI crawlers.
- **Example prompt:** *"Check if https://example.com/robots.txt blocks GPTBot or Googlebot."*

### 4. `check_redirect_chain`
Trace full HTTP redirect chains and verify whether tracking parameters (`gclid`, `fbclid`, `utm_*`) are preserved across hops.
- **Example prompt:** *"Trace the redirect chain for https://example.com/?gclid=test123&utm_source=google and check if parameters survive."*

### 5. `validate_sitemap_xml`
Fetch and validate XML sitemaps and sitemap indexes for well-formed XML, URL count, `<loc>` formatting, and structural issues.
- **Example prompt:** *"Validate the XML sitemap at https://example.com/sitemap.xml."*

### 6. `validate_product_feed_xml`
Validate E-Commerce XML product feeds (Google Merchant Center / RSS / Atom) for schema compliance, required product attributes, and feed health.
- **Example prompt:** *"Validate our Google Shopping XML product feed at https://example.com/feed.xml."*

## License

MIT License — see [LICENSE](./LICENSE).

## Directory & Links

- Listed in [Glama MCP Servers](https://glama.ai/mcp/servers) and [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)
- [DMARCPing MCP Server Documentation](https://dmarcping.com/mcp-server)

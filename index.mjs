#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const ENDPOINT = process.env.DMARCPING_MCP_URL || "https://dmarcping.com/mcp";

const TOOLS = [
  {
    name: "audit_domain",
    description:
      "Run a live domain health & security audit: HTTP status, TTFB, SSL expiry, DMARC, SPF, DKIM, robots.txt, and overall 0-100 score.",
    annotations: {
      title: "Audit Domain Health & DMARC/SPF/SSL",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          description: 'Public domain name to audit (e.g. "example.com").',
        },
      },
      required: ["domain"],
      additionalProperties: false,
    },
  },
  {
    name: "check_dns_records",
    description:
      "Inspect live DNS records (A, AAAA, MX, TXT, NS, CNAME, and _dmarc TXT) for any public domain.",
    annotations: {
      title: "Check Live DNS, MX, SPF & DMARC Records",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          description: 'Public domain name (e.g. "example.com").',
        },
      },
      required: ["domain"],
      additionalProperties: false,
    },
  },
  {
    name: "check_robots_indexing",
    description:
      "Check whether a URL is indexable by Google and AI crawlers: robots.txt rules, meta robots noindex, X-Robots-Tag header, and canonical URL.",
    annotations: {
      title: "Check robots.txt & Meta Indexing Directives",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: 'Full public page URL to inspect (e.g. "https://example.com/").',
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
  {
    name: "check_redirect_chain",
    description:
      "Trace HTTP 301/302 redirect hops and verify that PPC tracking parameters (gclid, fbclid, utm_source) survive intact without being stripped.",
    annotations: {
      title: "Trace Redirect Chain & GCLID/UTM Preservation",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Landing page URL to test for UTM/gclid stripping across redirects.",
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
  {
    name: "validate_sitemap_xml",
    description:
      "Validate a live sitemap.xml or sitemap index URL: XML syntax, URL count, gzip support, and live HTTP 404 sampling.",
    annotations: {
      title: "Validate XML Sitemap & Sample 404s",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: 'Full public sitemap URL (e.g. "https://example.com/sitemap.xml").',
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
  {
    name: "validate_product_feed_xml",
    description:
      "Validate a live e-commerce XML/YML product feed (Google Merchant, Shopify, WooCommerce, PrestaShop, Prom, Ceneo, Heureka) for syntax, missing prices/titles, and dead product URLs.",
    annotations: {
      title: "Validate E-Commerce XML/YML Product Feed",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Full public XML/YML product feed URL.",
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
];

const server = new Server(
  {
    name: "dmarcping",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "dmarcping-mcp-stdio/1.0.0",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: {
          name,
          arguments: args || {},
        },
      }),
      signal: AbortSignal.timeout(25000),
    });

    if (!res.ok) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `DMARCPing remote endpoint returned HTTP ${res.status}`,
          },
        ],
      };
    }

    const rpc = await res.json();
    if (rpc.error) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: rpc.error.message || JSON.stringify(rpc.error),
          },
        ],
      };
    }
    if (rpc.result && Array.isArray(rpc.result.content)) {
      return {
        isError: Boolean(rpc.result.isError),
        content: rpc.result.content,
      };
    }
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(rpc.result ?? rpc, null, 2),
        },
      ],
    };
  } catch (err) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Failed to reach DMARCPing MCP endpoint: ${err instanceof Error ? err.message : String(err)}`,
        },
      ],
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  process.stderr.write(`Fatal error starting dmarcping-mcp: ${err}\n`);
  process.exit(1);
});

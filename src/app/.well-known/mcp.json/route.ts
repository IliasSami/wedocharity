export const dynamic = "force-static";

export async function GET() {
  const mcpCard = {
    serverInfo: {
      name: "wedocharity-audit-mcp",
      version: "2.0.0",
      description:
        "Read-only Model Context Protocol (MCP) server exposing We Do Charity Foundation's audited campaign ledger, 6 impact pillars, 64 research studies, and 12 newsroom dispatches.",
    },
    transport: {
      type: "streamable-http",
      url: "https://wedocharity.com/api/mcp",
    },
    capabilities: {
      tools: {
        list: true,
        execute: true,
      },
    },
    documentation: "https://wedocharity.com/llms.txt",
  };

  return new Response(JSON.stringify(mcpCard, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

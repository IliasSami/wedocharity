export const dynamic = "force-static";

export async function GET() {
  const serverCard = {
    mcpVersion: "2025-03-26",
    name: "wedocharity-audit-ledger",
    title: "We Do Charity Foundation Read-Only Audit Ledger MCP Server",
    description:
      "Public JSON-RPC 2.0 Model Context Protocol endpoint providing verified campaign ledgers, 6 impact pillars, 64 field research studies, and 100% direct Zakat documentation.",
    endpoint: "https://wedocharity.com/api/mcp",
    transport: "http-post-jsonrpc",
    authentication: "none",
    documentationUrl: "https://wedocharity.com/llms.txt",
    tools: [
      "get_ledger_summary",
      "list_projects",
      "get_project",
      "search_knowledge_corpus",
    ],
  };

  return new Response(JSON.stringify(serverCard, null, 2), {
    headers: {
      "Content-Type": "application/mcp-server-card+json; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

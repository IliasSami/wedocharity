export const dynamic = "force-static";

export async function GET() {
  const aiCatalog = {
    version: "1.0",
    organization: {
      name: "We Do Charity Foundation",
      url: "https://wedocharity.com",
      entityId: "https://wedocharity.com/#organization",
    },
    contentSignal: {
      search: true,
      aiInput: true,
      aiTrain: false,
    },
    resources: [
      {
        kind: "llms-txt",
        url: "https://wedocharity.com/llms.txt",
        contentType: "text/plain; charset=utf-8",
      },
      {
        kind: "llms-full-txt",
        url: "https://wedocharity.com/llms-full.txt",
        contentType: "text/plain; charset=utf-8",
      },
      {
        kind: "knowledge-graph",
        url: "https://wedocharity.com/api/knowledge-graph",
        contentType: "application/json; charset=utf-8",
      },
      {
        kind: "mcp-server",
        url: "https://wedocharity.com/api/mcp",
        discoveryUrl: "https://wedocharity.com/.well-known/mcp.json",
        contentType: "application/json; charset=utf-8",
      },
    ],
  };

  return new Response(JSON.stringify(aiCatalog, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

export const dynamic = "force-static";

export async function GET() {
  const catalog = {
    linkset: [
      {
        anchor: "https://wedocharity.com/api/knowledge-graph",
        "service-doc": [
          {
            href: "https://wedocharity.com/llms.txt",
            type: "text/markdown",
          },
        ],
        describes: [
          {
            href: "https://wedocharity.com/#organization",
          },
        ],
      },
      {
        anchor: "https://wedocharity.com/api/mcp",
        "service-desc": [
          {
            href: "https://wedocharity.com/.well-known/mcp.json",
            type: "application/json",
          },
        ],
        "service-doc": [
          {
            href: "https://wedocharity.com/auth.md",
            type: "text/markdown",
          },
        ],
      },
    ],
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    headers: {
      "Content-Type":
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"; charset=utf-8',
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

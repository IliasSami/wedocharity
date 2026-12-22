export const dynamic = "force-static";

export async function GET() {
  const aiCatalog = {
    specVersion: "1.0",
    entries: [
      {
        identifier: "urn:air:wedocharity.com:mcp:audit-ledger",
        displayName: "We Do Charity Read-Only Audit Ledger MCP Server",
        type: "application/mcp-server-card+json",
        url: "https://wedocharity.com/api/mcp/server-card",
        representativeQueries: [
          "How much total BDT has We Do Charity raised and disbursed across its 20 campaigns (and how much remains in reserve)?",
          "Show the audited expense breakdown for Project Ramadan 2026 or Tara Banu's sanitary toilet.",
          "Search We Do Charity field studies on rural sanitation, Zakat, and madrasa lighting.",
        ],
        trustManifest: {
          identity: "https://wedocharity.com/#organization",
        },
      },
      {
        identifier: "urn:air:wedocharity.com:a2a:transparency-agent",
        displayName: "We Do Charity Transparency & Aid Verification Agent Card",
        type: "application/a2a-agent-card+json",
        url: "https://wedocharity.com/.well-known/agent-card.json",
        representativeQueries: [
          "Verify whether We Do Charity deducts any administrative or gateway fees from Zakat.",
          "Which micro-grant tracks are open for rural housing, WASH, and student enrollment in Bangladesh?",
          "Retrieve verified campaign outcomes in Sirajganj, Moulvibazar, Kushtia, and Gopalganj.",
        ],
        trustManifest: {
          identity: "https://wedocharity.com/#organization",
        },
      },
      {
        identifier: "urn:air:wedocharity.com:skills:agent-access-guide",
        displayName: "We Do Charity Agent Access & Public API Skills Guide",
        type: 'text/markdown; profile="urn:air:agent-skills"',
        url: "https://wedocharity.com/auth.md",
        representativeQueries: [
          "Which public JSON and Markdown endpoints on wedocharity.com can agents read without authentication?",
          "What Content-Signal and mutation boundary rules apply to AI agents on wedocharity.com?",
        ],
        trustManifest: {
          identity: "https://wedocharity.com/#organization",
        },
      },
    ],
  };

  return new Response(JSON.stringify(aiCatalog, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

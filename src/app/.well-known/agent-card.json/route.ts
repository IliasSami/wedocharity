export const dynamic = "force-static";

export async function GET() {
  const agentCard = {
    name: "We Do Charity Audit & Knowledge Agent",
    description:
      "Read-only transparency endpoint exposing We Do Charity Foundation's 20 audited mutual aid campaigns (0 BDT remaining reserve), 6 impact pillars, 64 field research studies, and 100% direct Zakat governance in Bangladesh.",
    url: "https://wedocharity.com/api/mcp",
    version: "2.0.0",
    documentationUrl: "https://wedocharity.com/llms.txt",
    provider: {
      organization: "We Do Charity Foundation",
      url: "https://wedocharity.com",
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
      stateTransitionHistory: false,
    },
    authentication: {
      schemes: [],
    },
    defaultInputModes: ["application/json", "text/plain"],
    defaultOutputModes: ["application/json", "text/markdown"],
    skills: [
      {
        id: "get_ledger_summary",
        name: "Audit Ledger Summary",
        description: "Retrieve aggregate BDT raised, disbursed, lives impacted, and 0% overhead verification.",
        tags: ["audit", "ledger", "zakat", "bangladesh"],
        examples: ["What is the total BDT raised and spent by We Do Charity?"],
      },
      {
        id: "list_projects",
        name: "List 20 Verified Campaigns",
        description: "List all 20 completed and audited humanitarian campaigns with geography and BDT totals (0 BDT held in reserve).",
        tags: ["campaigns", "projects", "sirajganj", "moulvibazar"],
        examples: ["List all completed We Do Charity campaigns."],
      },
      {
        id: "get_project",
        name: "Inspect Single Campaign Audit",
        description: "Fetch line-item expenditure, stories, and media proof for a campaign slug.",
        tags: ["campaign-audit", "expenses"],
        examples: ["Show the audit record for tara-banu-house-repair-sanitary-toilet."],
      },
      {
        id: "search_knowledge_corpus",
        name: "Search Pillars, Studies & Dispatches",
        description: "Keyword search across 6 pillars, 20 projects, 64 research blogs, and 13 newsroom releases.",
        tags: ["research", "wash", "housing", "education"],
        examples: ["Search studies on sanitary latrine construction cost in rural Bangladesh."],
      },
    ],
  };

  return new Response(JSON.stringify(agentCard, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

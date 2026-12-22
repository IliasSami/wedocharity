export const dynamic = "force-static";

export async function GET() {
  const skillsIndex = {
    $schema: "https://agentskills.io/schema/v0.2.0/skills.json",
    organization: "We Do Charity Foundation",
    skills: [
      {
        name: "query-entity-knowledge-graph",
        type: "query",
        description:
          "Retrieve the complete JSON-LD Entity Knowledge Graph linking all 20 audited campaigns, 6 impact pillars, regional hubs, 64 research articles, and 13 dispatches.",
        url: "https://wedocharity.com/api/knowledge-graph",
      },
      {
        name: "mcp-audit-ledger",
        type: "mcp",
        description:
          "Execute JSON-RPC 2.0 MCP tools (get_ledger_summary, list_projects, get_project, search_knowledge_corpus) against the live foundation ledger.",
        url: "https://wedocharity.com/api/mcp",
      },
      {
        name: "get-full-llm-dossier",
        type: "document",
        description:
          "Retrieve the full Markdown corpus of We Do Charity's governance rules, financial totals, campaigns, pillars, and research catalog.",
        url: "https://wedocharity.com/llms-full.txt",
      },
      {
        name: "negotiate-page-markdown",
        type: "query",
        description:
          "Fetch clean structured Markdown with YAML frontmatter for any public route via Accept: text/markdown content negotiation or /api/markdown?originalPath=/dashboard.",
        url: "https://wedocharity.com/api/markdown?originalPath=/dashboard",
      },
    ],
  };

  return new Response(JSON.stringify(skillsIndex, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

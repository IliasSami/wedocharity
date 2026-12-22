import { NextResponse } from "next/server";
import {
  getBlogs,
  getGlobalStats,
  getNews,
  getPillars,
  getProjectById,
  getProjects,
} from "@/lib/contentParser";

const SERVER_INFO = {
  name: "wedocharity-audit-mcp",
  version: "2.0.0",
};

const TOOLS = [
  {
    name: "get_ledger_summary",
    description: "Return We Do Charity Foundation's audited aggregate raised, spent, and zero-overhead ledger metrics.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_projects",
    description: "List all 20 verified humanitarian and educational campaigns across Bangladesh.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_project",
    description: "Retrieve full campaign details and expenditure data by canonical project slug.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "search_knowledge_corpus",
    description: "Search across pillars, projects, research blogs, and newsroom dispatches.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
    },
  },
];

export async function GET() {
  return NextResponse.json(
    {
      serverInfo: SERVER_INFO,
      protocol: "Model Context Protocol (Streamable HTTP JSON-RPC 2.0, Read-Only)",
      tools: TOOLS,
    },
    {
      headers: {
        "X-Robots-Tag": "noindex",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}

export async function POST(req: Request) {
  try {
    const rpc = await req.json();
    const { id = null, method, params = {} } = rpc || {};

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS },
      });
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      const args = params?.arguments || {};

      if (toolName === "get_ledger_summary") {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(getGlobalStats(), null, 2) }],
          },
        });
      }

      if (toolName === "list_projects") {
        const list = getProjects().map((p) => ({
          id: p.id,
          project_number: p.project_number,
          name: p.name,
          geography: p.geography,
          raised_bdt: p.raised_bdt,
          spent_bdt: p.spent_bdt,
          url: `https://wedocharity.com/projects/${p.id}`,
        }));
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] },
        });
      }

      if (toolName === "get_project") {
        const proj = getProjectById(String(args.id || ""));
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: proj ? JSON.stringify(proj, null, 2) : "Project not found",
              },
            ],
          },
        });
      }

      if (toolName === "search_knowledge_corpus") {
        const q = String(args.query || "").toLowerCase();
        const matches = [
          ...getPillars()
            .filter((p) => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q))
            .map((p) => ({ type: "pillar", title: p.title, url: `https://wedocharity.com/impact/${p.slug}` })),
          ...getProjects()
            .filter((p) => p.name.toLowerCase().includes(q) || p.geography.toLowerCase().includes(q))
            .map((p) => ({ type: "project", title: p.name, url: `https://wedocharity.com/projects/${p.id}` })),
          ...getBlogs()
            .filter((b) => b.title.toLowerCase().includes(q) || b.primaryKeyword.toLowerCase().includes(q))
            .slice(0, 15)
            .map((b) => ({ type: "blog", title: b.title, url: `https://wedocharity.com/blog/${b.slug}` })),
          ...getNews()
            .filter((n) => n.title.toLowerCase().includes(q))
            .map((n) => ({ type: "news", title: n.title, url: `https://wedocharity.com/news/${n.slug}` })),
        ];
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(matches, null, 2) }] },
        });
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not supported: ${method}` },
    });
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }
}

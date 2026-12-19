"use client";

import { useEffect } from "react";

/**
 * Registers read-only WebMCP tools on `document.modelContext ?? navigator.modelContext`
 * with full parameter titles and descriptions for Lighthouse 13.5 `webmcp-schema-validity`.
 */
export default function WebMcpTools() {
  useEffect(() => {
    const mc =
      (document as unknown as { modelContext?: any }).modelContext ??
      (navigator as unknown as { modelContext?: any }).modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;

    const controller = new AbortController();
    const opts = { signal: controller.signal };

    const tools = [
      {
        name: "get_ledger_summary",
        title: "Get Audited Foundation Ledger Summary",
        description:
          "Fetch We Do Charity Foundation's audited aggregate BDT raised, disbursed, completed campaign count, and 0% overhead verification.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        async execute() {
          const r = await fetch("/api/mcp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              jsonrpc: "2.0",
              id: 1,
              method: "tools/call",
              params: { name: "get_ledger_summary", arguments: {} },
            }),
          });
          const data = await r.json();
          return data.result ?? { content: [{ type: "text", text: JSON.stringify(data) }] };
        },
      },
      {
        name: "search_knowledge_corpus",
        title: "Search Campaigns, Pillars & Field Studies",
        description:
          "Search We Do Charity's 19 campaigns, 6 impact pillars, 64 research studies, and 12 newsroom dispatches by keyword or district.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              title: "Search Query",
              description:
                "Keyword, beneficiary alias, or Bangladesh district (e.g. Sirajganj, Zakat, latrine)",
            },
          },
          required: ["query"],
        },
        annotations: { readOnlyHint: true },
        async execute({ query }: { query: string }) {
          const r = await fetch("/api/mcp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              jsonrpc: "2.0",
              id: 2,
              method: "tools/call",
              params: { name: "search_knowledge_corpus", arguments: { query } },
            }),
          });
          const data = await r.json();
          return data.result ?? { content: [{ type: "text", text: JSON.stringify(data) }] };
        },
      },
      {
        name: "calculate_zakat_direct_impact",
        title: "Calculate 2.5% Zakat & 0%-Overhead Field Equivalent",
        description:
          "Compute the 2.5% annual Zakat obligation in BDT from net zakatable savings and map it to audited We Do Charity field costs.",
        inputSchema: {
          type: "object",
          properties: {
            zakatableAssetsBdt: {
              type: "number",
              title: "Net Zakatable Assets (BDT)",
              description:
                "Total net zakatable cash, savings, and gold value in Bangladeshi Taka (BDT)",
            },
          },
          required: ["zakatableAssetsBdt"],
        },
        annotations: { readOnlyHint: true },
        async execute({ zakatableAssetsBdt }: { zakatableAssetsBdt: number }) {
          const zakatBdt = Math.round(Math.max(0, Number(zakatableAssetsBdt) || 0) * 0.025);
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  zakatableAssetsBdt,
                  zakatObligationBdt: zakatBdt,
                  adminDeductionBdt: 0,
                  reachesBeneficiariesBdt: zakatBdt,
                  donateUrl: "https://wedocharity.com/donate",
                }),
              },
            ],
          };
        },
      },
    ];

    for (let i = 0; i < tools.length; i++) {
      Promise.resolve(mc.registerTool(tools[i], opts)).catch(() => {});
    }

    return () => controller.abort();
  }, []);

  return null;
}

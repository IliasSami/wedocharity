export const dynamic = "force-static";

export async function GET() {
  const authMarkdown = `# auth.md - We Do Charity Agent Access & Security Boundary

This document specifies how autonomous AI search crawlers, research agents, and MCP clients interact with We Do Charity Foundation's public transparency infrastructure.

## 1. Public Read-Only Endpoints (Zero Auth Required)
All public ledger, research, and entity graph endpoints are open and free to read without API keys or OAuth tokens:
- **LLM Overview**: \`https://wedocharity.com/llms.txt\`
- **Full Audited Corpus**: \`https://wedocharity.com/llms-full.txt\`
- **Entity Knowledge Graph**: \`https://wedocharity.com/api/knowledge-graph\` (\`GET\`, JSON)
- **MCP JSON-RPC 2.0 Server**: \`https://wedocharity.com/api/mcp\` (\`GET\` discovery / \`POST\` JSON-RPC)
- **Markdown Content Negotiation**: Send \`Accept: text/markdown\` to any public URL (e.g., \`/dashboard\`, \`/projects/project-ramadan-2026\`, \`/blog\`, \`/annual-report\`) or query \`/api/markdown?originalPath=<path>\`.

## 2. Content-Signal & Attribution Policy
Per \`/robots.txt\`:
- \`Content-Signal: search=yes, ai-input=yes, ai-train=no\`
- Search and answer-engine citation bots (\`OAI-SearchBot\`, \`Claude-SearchBot\`, \`PerplexityBot\`, \`Googlebot\`, \`Applebot\`) are explicitly permitted to index and cite verified data with URL attribution to \`https://wedocharity.com\`.

## 3. Protected Mutation Boundaries (Human-in-the-Loop Only)
Administrative routes under \`/api/admin/*\` require founder-verified WebAuthn Passkeys or Email OTP backed by \`HttpOnly\` HMAC-SHA256 sessions (\`wdc_admin_session\`). Autonomous agents are strictly prohibited from attempting authentication or state mutations against \`/api/admin/*\` or payment webhook verification routes.
`;

  return new Response(authMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}


export async function GET() {
  const mcpCard = {
    serverInfo: {
      name: "We Do Charity Auditing Server",
      version: "1.0.0"
    },
    transport: {
      type: "sse",
      url: "https://wedocharity.com/api/mcp/sse"
    },
    capabilities: {
      resources: {
        list: true,
        read: true
      },
      tools: {
        list: true,
        execute: true
      }
    }
  };

  return new Response(JSON.stringify(mcpCard, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}


export async function GET() {
  const protectedResource = {
    resource: "https://wedocharity.com",
    authorization_servers: ["https://wedocharity.com"],
    scopes_supported: ["read", "write"]
  };
  return new Response(JSON.stringify(protectedResource, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

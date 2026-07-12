
export async function GET() {
  const authServer = {
    issuer: "https://wedocharity.com",
    authorization_endpoint: "https://wedocharity.com/oauth/authorize",
    token_endpoint: "https://wedocharity.com/api/oauth/token",
    jwks_uri: "https://wedocharity.com/oauth/jwks",
    grant_types_supported: ["authorization_code", "client_credentials"]
  };
  return new Response(JSON.stringify(authServer, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}


export async function GET() {
  const authServer = {
    issuer: "https://wedocharity.com",
    authorization_endpoint: "https://wedocharity.com/oauth/authorize",
    token_endpoint: "https://wedocharity.com/api/oauth/token",
    jwks_uri: "https://wedocharity.com/oauth/jwks",
    grant_types_supported: ["authorization_code", "client_credentials"],
    agent_auth: {
      skill: "https://wedocharity.com/auth.md",
      register_uri: "https://wedocharity.com/api/agent/register",
      claim_uri: "https://wedocharity.com/api/agent/claim",
      revocation_uri: "https://wedocharity.com/api/agent/revoke",
      identity_types_supported: ["id-jag", "user-claimed"]
    }
  };
  return new Response(JSON.stringify(authServer, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

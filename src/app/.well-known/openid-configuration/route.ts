
export async function GET() {
  const openidConfig = {
    issuer: "https://wedocharity.com",
    authorization_endpoint: "https://wedocharity.com/oauth/authorize",
    token_endpoint: "https://wedocharity.com/api/oauth/token",
    jwks_uri: "https://wedocharity.com/oauth/jwks",
    response_types_supported: ["code"],
    subject_types_supported: ["public"],
    id_token_signing_alg_values_supported: ["RS256"]
  };
  return new Response(JSON.stringify(openidConfig, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

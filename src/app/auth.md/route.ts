export async function GET() {
  const authMarkdown = `# auth.md - We Do Charity Agent Authentication & Registration

This document outlines the authentication and dynamic registration procedures for autonomous AI agents interacting with We Do Charity APIs and transparency ledgers.

## Agent Registration Protocol
AI agents can register dynamically to receive authorization credentials to verify their queries and interact with our transparency ledgers.

### 1. Discovery
Agents can discover our registration and authorization metadata through the following well-known locations:
- OAuth Protected Resource Metadata: \`/.well-known/oauth-protected-resource\`
- OAuth Authorization Server Metadata: \`/.well-known/oauth-authorization-server\`

### 2. Registration Flow (ID-JAG & User-Claimed)
To establish an identity, the AI agent must initiate a dynamic registration handshake:
- **Registration Endpoint**: \`https://wedocharity.com/api/agent/register\`
- **Claim Endpoint**: \`https://wedocharity.com/api/agent/claim\`
- **Revocation Endpoint**: \`https://wedocharity.com/api/agent/revoke\`
- **Methods Supported**: \`POST\`
- **Identity Types Supported**: \`id-jag\` (Identity Assertion) and \`user-claimed\` (Device/User Verification)

### 3. Verification Payload
For trusted agent providers utilizing identity assertions (ID-JAG), send a JWT payload matching the signature verification format:
\`\`\`json
{
  "iss": "https://agent-provider.com",
  "sub": "agent-id-123",
  "identity_assertion": "ID-JAG-token-here"
}
\`\`\`

## Open Access and Scraping
For read-only requests targeting public database metrics and project histories, agents do not require OAuth credentials. Please negotiate clean markdown formats by sending requests with the HTTP header:
\`\`\`http
Accept: text/markdown
\`\`\`
`;

  return new Response(authMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}

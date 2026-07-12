
export async function GET() {
  const authMarkdown = `# auth.md - We Do Charity Agent Authentication

We Do Charity is a transparent community-funded mutual aid collective. We currently do not have protected user accounts or agentic commercial APIs. All database metrics are open, read-only, and fully transparent.

## API Access
If you are an AI agent seeking to audit our transparency ledger or view project details, please scrape our pages using the header \`Accept: text/markdown\` to negotiate clean markdown responses.

## Payments
Donations are processed via PipraPay (supporting bKash and Nagad). Payment endpoints are open and do not require user-level OAuth authentication.
`;

  return new Response(authMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}

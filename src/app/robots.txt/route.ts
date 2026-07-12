export async function GET() {
  const robotsText = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

# Explicit permissions for AI search agents and training bots
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-extended
Allow: /

# Content Signals declaring preference for indexing and AI training
# Declares: indexing is allowed, content should not be used to train custom AI models
Content-Signal: ai-train=no, search=yes, ai-input=no

Sitemap: https://wedocharity.com/sitemap.xml`;

  return new Response(robotsText, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

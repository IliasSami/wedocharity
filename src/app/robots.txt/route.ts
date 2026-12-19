export const dynamic = "force-static";

export async function GET() {
  const robotsText = `# We Do Charity Foundation - RFC 9309 & Content-Signal Policy
# Search indexing & AI answer grounding (ai-input=yes) are explicitly welcomed;
# foundation-model pre-training (ai-train=no) is opted out.

User-agent: *
Allow: /
Disallow: /api/admin
Disallow: /api/piprapay
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

# Search & AI Answer/Citation Crawlers (Explicitly Allowed)
User-agent: Googlebot
Allow: /
Disallow: /api/admin
Disallow: /api/piprapay
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Bingbot
Allow: /
Disallow: /api/admin
Disallow: /api/piprapay
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: OAI-SearchBot
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Claude-SearchBot
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: PerplexityBot
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Applebot
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

# User-Triggered Browsing & Grounding Agents (Explicitly Allowed)
User-agent: ChatGPT-User
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Claude-User
Allow: /
Disallow: /api/admin
Disallow: /admin
Content-Signal: search=yes, ai-input=yes, ai-train=no

# Foundation-Model Pre-Training Crawlers (Opted Out; Zero Impact on Search Citability)
User-agent: GPTBot
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: ClaudeBot
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Google-Extended
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Applebot-Extended
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: CCBot
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: Bytespider
Disallow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

Agentmap: https://wedocharity.com/.well-known/ai-catalog.json
Sitemap: https://wedocharity.com/sitemap.xml
`;

  return new Response(robotsText, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

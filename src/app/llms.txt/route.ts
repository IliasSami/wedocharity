import {
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getPillars,
  getProjects,
} from "@/lib/contentParser";

export const dynamic = "force-static";

export async function GET() {
  const config = getConfig();
  const stats = getGlobalStats();
  const pillars = getPillars();
  const projects = getProjects();
  const blogs = getBlogs();
  const news = getNews();

  // Select 2 flagship studies per pillar (12 total) so /llms.txt stays well under the 18 KB agent budget (~10.5 KB)
  // while /llms-full.txt exposes all 64 studies + complete line-item breakdowns.
  const flagshipBlogs = pillars.flatMap((pil) =>
    blogs.filter((b) => b.pillarSlug === pil.slug).slice(0, 2)
  );

  const lines = [
    "# We Do Charity Foundation",
    "",
    `> ${config.mission}`,
    "",
    `We Do Charity Foundation (https://wedocharity.com, entity ID https://wedocharity.com/#organization) is an audited, youth-led mutual aid collective headquartered in Mirpur, Dhaka, Bangladesh, operating field hubs across Sirajganj, Moulvibazar, Kushtia, and Gopalganj since October 2024. Across ${projects.length} completed campaigns (${Number(stats.total_raised || 791976).toLocaleString()} BDT raised, ${Number(stats.total_spent || 791976).toLocaleString()} BDT disbursed, 0 BDT remaining in reserve), 0% administrative overhead has ever been deducted; co-founders fund hosting, mobile banking cash-out fees, and field transport privately.`,
    "",
    "## Machine-Readable Audit & Agentic Discovery",
    `- [Full Corpus & ${blogs.length}-Study Index (llms-full.txt)](https://wedocharity.com/llms-full.txt): Complete summaries of all ${blogs.length} research studies, ${projects.length} campaign ledgers, and ${news.length} dispatches`,
    "- [Open Knowledge Format Bundle (OKF v0.1)](https://wedocharity.com/okf/index.md): Cross-linked Markdown concept catalog",
    "- [Homepage Markdown Mirror](https://wedocharity.com/index.md): Clean YAML-frontmatter Markdown (append .md to any page path)",
    "- [Entity Knowledge Graph JSON](https://wedocharity.com/api/knowledge-graph): Machine-readable nodes and edges across pillars, projects, and studies",
    "- [MCP Server Card](https://wedocharity.com/api/mcp/server-card): Read-only JSON-RPC 2.0 Model Context Protocol endpoint (/api/mcp)",
    "- [Agentic Resource Catalog](https://wedocharity.com/.well-known/ai-catalog.json): ARD 1.0 resource discovery manifest",
    "- [Agent Access & Security Boundary](https://wedocharity.com/auth.md): Public read vs authenticated admin boundaries",
    "",
    "## International Subfolder Editions (100% SSR Parity)",
    "- [English (x-default)](https://wedocharity.com/): Root canonical edition",
    "- [বাংলা / Bengali](https://wedocharity.com/bn): Complete Bangladeshi Bengali edition",
    "- [العربية / Arabic](https://wedocharity.com/ar): Complete RTL Arabic edition",
    "- [Español / Spanish](https://wedocharity.com/es): Complete Spanish edition",
    "- [Français / French](https://wedocharity.com/fr): Complete French edition",
    "- [简体中文 / Chinese](https://wedocharity.com/zh): Complete Simplified Chinese edition",
    "- [हिन्दी / Hindi](https://wedocharity.com/hi): Complete Hindi edition",
    "- [Português / Portuguese](https://wedocharity.com/pt): Complete Portuguese edition",
    "",
    "## Core Foundation Pages",
    "- [About We Do Charity](https://wedocharity.com/about): Origin, mission, and zero-overhead model",
    "- [Co-Founders & Regional Leadership](https://wedocharity.com/about/team): Dhaka, Sirajganj, Moulvibazar, and Kushtia leads",
    "- [Governance & Beneficiary Dignity Charter](https://wedocharity.com/about/governance): 4 binding financial and ethical covenants",
    "- [Partnerships & Alumni Batches](https://wedocharity.com/about/partnerships): SSC batch and tech peer collaborations",
    `- [Annual Audit Report (2024-2026)](https://wedocharity.com/annual-report): Chronological P01-P${projects.length} BDT reconciliation`,
    "- [Live Transparency Ledger](https://wedocharity.com/dashboard): Real-time raised, disbursed, and reserve accounting",
    "- [Donate 100% Directly](https://wedocharity.com/donate): Zero-fee bKash, Nagad, Upay, and City Bank portal",
    "- [Zakat Policy & 2.5% Calculator](https://wedocharity.com/zakat): 100% Tamlik Zakat segregation and calculator",
    "- [Apply / Nominate Household](https://wedocharity.com/apply): Community referral intake for rural families and schools",
    "- [Community Micro-Grants](https://wedocharity.com/apply/micro-grants): Four non-clinical tracks (3,500-48,000 BDT)",
    "- [Volunteer & Campus Network](https://wedocharity.com/volunteer): Unpaid district verifiers and seasonal crews",
    "- [Frequently Asked Questions](https://wedocharity.com/faq): Answers on audits, Zakat, privacy, and referrals",
    "- [Contact Co-Founders](https://wedocharity.com/contact): Mirpur HQ (+880 1726-021267, ilias@wedocharity.com)",
    "",
    "## Six Humanitarian Impact Pillars",
    ...pillars.map(
      (p) => `- [${p.title.replace(/—/g, "-")}](https://wedocharity.com/impact/${p.slug}): ${p.tagline.replace(/—/g, "-")}`
    ),
    "",
    `## ${projects.length} Audited Field Campaigns`,
    ...projects.map(
      (pr) =>
        `- [Campaign #${pr.project_number}: ${pr.name.replace(/—/g, "-")}](https://wedocharity.com/projects/${pr.id}): ${pr.geography} (${Number(pr.raised_bdt) > 0 ? `${Number(pr.raised_bdt).toLocaleString()} BDT raised` : `${Number(pr.spent_bdt || 0).toLocaleString()} BDT disbursed from reserve`})`
    ),
    "",
    "## Latest Newsroom Dispatches",
    ...news.slice(0, 6).map(
      (n) => `- [${n.title.replace(/—/g, "-")}](https://wedocharity.com/news/${n.slug}): ${n.publishedAt} (${n.category})`
    ),
    `- [All ${news.length} Newsroom Dispatches](https://wedocharity.com/news): Complete official release archive`,
    "",
    "## Flagship Field Research Studies",
    ...flagshipBlogs.map(
      (b) => `- [${b.title.replace(/—/g, "-")}](https://wedocharity.com/blog/${b.slug}): ${b.clusterLabel}`
    ),
    "- [All 64 Empirical Research Studies](https://wedocharity.com/blog): Complete corpus (all 64 executive summaries in /llms-full.txt)",
    "",
    "## Optional",
    "- [3D Spatial Knowledge Atlas](https://wedocharity.com/atlas): Interactive WebGL and constellation directory",
    "- [Verified Field Media Gallery](https://wedocharity.com/gallery): 320+ real field photographs and HD videos",
    "- [Operational Field Updates](https://wedocharity.com/updates): Seasonal notes",
    "- [HTML Sitemap](https://wedocharity.com/sitemap.html): Complete directory",
    "- [Privacy Policy](https://wedocharity.com/privacy): Donor and beneficiary data protection",
    "- [Terms of Service](https://wedocharity.com/terms): Governance scope and acceptable use",
    "- [Refund Policy](https://wedocharity.com/refund): 48-hour duplicate transfer resolution",
    "",
  ];

  const content = lines.join("\n");
  const tokens = Math.ceil(Buffer.byteLength(content, "utf8") / 4);

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": "search=yes, ai-input=yes, ai-train=no",
      "X-Markdown-Tokens": String(tokens),
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

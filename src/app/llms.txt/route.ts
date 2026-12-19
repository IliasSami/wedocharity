import {
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getPillars,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";

export const dynamic = "force-static";

export async function GET() {
  const baseUrl = "https://wedocharity.com";
  const config = getConfig();
  const stats = getGlobalStats();
  const pillars = getPillars();
  const projects = getProjects();
  const news = getNews();
  const blogs = getBlogs();
  const updates = getUpdates();

  const content = `# ${config.organizationName || "We Do Charity Foundation"}

> ${config.mission}

Founded in October 2024 in Dhaka, Bangladesh by Ilias Ahmed (Ilias Sami), Rabbi Miah, Mutasim Billah Mahin, and Imtiaz Ahmed Dipto. Operating across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Mirpur (Dhaka) under a strict 100% Direct Donation Policy (${stats.total_raised?.toLocaleString() || "791,976"} BDT raised across ${projects.length} completed campaigns; 0% administrative overhead).

## Machine-Readable Audit Feeds
- [Full Audited Markdown Corpus](${baseUrl}/llms-full.txt): Unabridged 19-campaign ledger, governance covenants, pillars, and research catalog
- [Entity Knowledge Graph JSON](${baseUrl}/api/knowledge-graph): Interconnected JSON-LD graph of campaigns, pillars, studies, and dispatches
- [MCP Read-Only Audit Server](${baseUrl}/.well-known/mcp.json): Streamable HTTP JSON-RPC 2.0 endpoint at /api/mcp
- [Agent Access & Security Boundary](${baseUrl}/auth.md): Public read access and Content-Signal rules

## Core Foundation Pages
- [Home](${baseUrl}/): Foundation overview, 3D spatial operations diorama, and live calculator
- [About Us](${baseUrl}/about): Origin, mission, and six impact pillars
- [Our Team](${baseUrl}/about/team): Co-founding board and regional verification coordinators
- [Partnerships](${baseUrl}/about/partnerships): Alumni batch and institutional collaborations
- [Governance & Dignity Charter](${baseUrl}/about/governance): 100% policy, privacy aliases, and non-clinical scope
- [Annual Audit Report](${baseUrl}/annual-report): Multi-year campaign-by-campaign financial reconciliation
- [Live Transparency Ledger](${baseUrl}/dashboard): Real-time raised and spent ledger
- [Donate](${baseUrl}/donate): Zero-overhead contribution portal (bKash, Nagad, Upay, Bank)
- [Zakat Policy](${baseUrl}/zakat): 100% direct Zakat eligibility and 2.5% calculator
- [Apply / Nominate](${baseUrl}/apply): Community referral intake for shelter, WASH, and tuition
- [Community Micro-Grants](${baseUrl}/apply/micro-grants): Structured 3,500 to 48,000 BDT micro-grant tracks
- [Volunteer Network](${baseUrl}/volunteer): Unpaid student and regional verification chapters
- [Frequently Asked Questions](${baseUrl}/faq): Donor, Zakat, audit, and household referral answers
- [Field Media Gallery](${baseUrl}/gallery): 320+ real field photographs and R2 video records
- [3D Spatial Knowledge Atlas](${baseUrl}/atlas): Interactive WebGL and constellation graph explorer
- [Contact Co-Founders](${baseUrl}/contact): Mirpur, Dhaka HQ and direct founder inquiry desk

## Six Impact Pillars
${pillars.map((p) => `- [${p.title}](${baseUrl}/impact/${p.slug}): ${p.tagline}`).join("\n")}

## 19 Audited Field Campaigns
${projects.map((p) => `- [Campaign #${p.project_number}: ${p.name}](${baseUrl}/projects/${p.id}): ${p.geography} (${Number(p.raised_bdt || 0).toLocaleString()} BDT raised)`).join("\n")}

## Official Newsroom Dispatches (${news.length})
${news.map((n) => `- [${n.title}](${baseUrl}/news/${n.slug}): ${n.publishedAt} (${n.category})`).join("\n")}

## Operational Field Updates (${updates.length})
${updates.map((u) => `- [${u.title}](${baseUrl}/updates/${u.slug}): ${u.date} (${u.category})`).join("\n")}

## Research & Field Studies Corpus (${blogs.length} Articles)
${blogs.map((b) => `- [${b.title}](${baseUrl}/blog/${b.slug}): ${b.clusterLabel}`).join("\n")}

## Legal & Policies
- [Privacy Policy](${baseUrl}/privacy): Donor privacy and beneficiary alias safeguards
- [Terms of Service](${baseUrl}/terms): 100% direct donation covenant and non-clinical governance scope
- [Return & Refund Policy](${baseUrl}/refund): 48-hour duplicate transfer verification rules
- [HTML Sitemap](${baseUrl}/sitemap.html): Complete directory of all public routes
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

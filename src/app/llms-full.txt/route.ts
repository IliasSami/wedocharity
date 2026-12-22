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

  const sections = [
    `# ${config.organizationName || "We Do Charity Foundation"} - Complete Knowledge & Audit Corpus`,
    `Canonical URL: ${baseUrl} | Entity URI: ${baseUrl}/#organization`,
    `Mission: ${config.mission}`,
    `Consolidated Ledger: ${Number(stats.total_raised || 791976).toLocaleString()} BDT raised, ${Number(stats.total_spent || 791976).toLocaleString()} BDT disbursed, 0 BDT remaining in reserve across ${projects.length} completed campaigns (0% overhead).`,
    `\n## Six Impact Pillars`,
    ...pillars.map(
      (p) =>
        `### ${p.title.replace(/—/g, "-")} (${baseUrl}/impact/${p.slug})\n${p.summary}\nEvidence: ${p.evidenceNote}`
    ),
    `\n## ${projects.length} Audited Campaigns (Full Breakdown)`,
    ...projects.map((p) => {
      const exp = p.expense_breakdown
        ? Object.entries(p.expense_breakdown)
            .map(([k, v]) => `${k}: ${v}`)
            .join(" | ")
        : "100% direct procurement";
      return `### #${p.project_number} ${p.name.replace(/—/g, "-")} (${baseUrl}/projects/${p.id})\nGeography: ${p.geography} | Period: ${p.date_range} | Raised: ${p.raised_bdt} BDT | Spent: ${p.spent_bdt} BDT\nExpenses: ${exp}\nOutcome: ${p.outcome || p.need || "Direct mutual aid distribution."}`;
    }),
    `\n## ${news.length} Official Newsroom Dispatches`,
    ...news.map(
      (n) =>
        `### ${n.title} (${baseUrl}/news/${n.slug})\nDate: ${n.publishedAt} | Category: ${n.category}\nSummary: ${n.directSummary}`
    ),
    `\n## Operational Field Updates`,
    ...updates.map(
      (u) => `### ${u.title} (${baseUrl}/updates/${u.slug})\nDate: ${u.date} | Summary: ${u.excerpt}`
    ),
    `\n## 64 Empirical Research Studies (Executive Answers & Takeaways)`,
    ...blogs.map(
      (b) =>
        `### ${b.title} (${baseUrl}/blog/${b.slug})\nCluster: ${b.clusterLabel} | Primary Topic: ${b.primaryKeyword}\nExecutive Answer: ${b.directAnswer}\nTakeaways: ${(b.keyTakeaways || []).join(" ; ")}`
    ),
  ];

  const content = sections.join("\n\n");
  const tokens = Math.ceil(Buffer.byteLength(content, "utf8") / 4);

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": "search=yes, ai-input=yes, ai-train=no",
      "X-Markdown-Tokens": String(tokens),
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

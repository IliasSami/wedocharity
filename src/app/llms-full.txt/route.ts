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
  const baseUrl = "https://wedocharity.com";
  const config = getConfig();
  const stats = getGlobalStats();
  const pillars = getPillars();
  const projects = getProjects();
  const news = getNews();
  const blogs = getBlogs();

  const sections = [
    `# ${config.organizationName || "We Do Charity Foundation"} — Full Knowledge Corpus`,
    `Canonical URL: ${baseUrl}`,
    `Mission: ${config.mission}`,
    `Consolidated Ledger: ${stats.total_raised} BDT raised, ${stats.total_spent} BDT disbursed across ${projects.length} completed campaigns (0% overhead).`,
    `\n## Impact Focus Areas`,
    ...pillars.map(
      (p) =>
        `### ${p.title} (${baseUrl}/impact/${p.slug})\n${p.summary}\nEvidence: ${p.evidenceNote}`
    ),
    `\n## Audited Campaigns`,
    ...projects.map(
      (p) =>
        `### #${p.project_number} ${p.name} (${baseUrl}/projects/${p.id})\nGeography: ${p.geography} | Period: ${p.date_range} | Raised: ${p.raised_bdt} BDT | Spent: ${p.spent_bdt} BDT\nOutcome: ${p.outcome || p.need || "Direct mutual aid distribution."}`
    ),
    `\n## Newsroom Dispatches`,
    ...news.map(
      (n) =>
        `### ${n.title} (${baseUrl}/news/${n.slug})\nDate: ${n.publishedAt} | Category: ${n.category}\nSummary: ${n.directSummary}`
    ),
    `\n## Research & Insights Executive Summaries`,
    ...blogs.map(
      (b) =>
        `### ${b.title} (${baseUrl}/blog/${b.slug})\nCluster: ${b.clusterLabel} | Primary Topic: ${b.primaryKeyword}\nExecutive Answer: ${b.directAnswer}`
    ),
  ];

  return new Response(sections.join("\n\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

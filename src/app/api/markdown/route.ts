import { NextRequest } from "next/server";
import {
  getBlogBySlug,
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getNewsBySlug,
  getPillarBySlug,
  getPillars,
  getProjectById,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";

function withFrontmatter(title: string, path: string, body: string): string {
  const safeTitle = title.replace(/"/g, "'");
  return `---
title: "${safeTitle}"
url: "https://wedocharity.com${path === "/" ? "" : path}"
organization: "We Do Charity Foundation"
overhead_policy: "0% administrative deduction (100% direct)"
---

${body.trim()}
`;
}

export async function GET(request: NextRequest) {
  const rawPath = request.nextUrl.searchParams.get("originalPath") || "/";
  const originalPath = rawPath.replace(/\/+$/, "") || "/";

  const config = getConfig();
  const stats = getGlobalStats();
  const projects = getProjects();
  const pillars = getPillars();
  const updates = getUpdates();

  let title = "We Do Charity Foundation";
  let body = "";

  if (originalPath === "/") {
    title = "We Do Charity Foundation — 100% Direct Mutual Aid in Bangladesh";
    body = `# ${title}

> ${config.mission}

## Verified Key Figures
- **Campaigns Completed**: ${projects.length}
- **Total Funds Raised**: ${Number(stats.total_raised || 791976).toLocaleString()} BDT
- **Direct Field Disbursed**: ${Number(stats.total_spent || 704236).toLocaleString()} BDT
- **Administrative Overhead**: 0 BDT (0%)
- **Operating Hubs**: Sirajganj, Moulvibazar, Kushtia, Gopalganj, Mirpur (Dhaka)

## Six Impact Pillars
${pillars.map((p) => `- **[${p.title}](/impact/${p.slug})**: ${p.tagline}`).join("\n")}

## Recent Campaigns
${projects.slice(0, 6).map((p) => `- **[#${p.project_number} ${p.name}](/projects/${p.id})** (${p.geography}): ${p.outcome || p.need}`).join("\n")}`;
  } else if (originalPath === "/about" || originalPath.startsWith("/about/")) {
    title = `About & Governance (${originalPath})`;
    body = `# ${title}

${config.mission}

## Co-Founding Board
${(config.founders || []).map((f: any) => `- **${f.name}** (${f.title}): ${f.description}`).join("\n")}

## Binding Governance Covenants
1. **100% Direct Allocation**: Co-founders cover all hosting, cash-out, and transport costs privately.
2. **Beneficiary Dignity Charter**: Protective aliases and zero exploitative close-up facial photography.
3. **Non-Clinical Scope (Post-Jan 2026)**: Focused strictly on rural shelter, sanitary latrines, winter protection, food rations, and verified tuition fees.`;
  } else if (originalPath === "/impact") {
    title = "Our Impact & Six Focus Areas";
    body = `# ${title}

${pillars.map((p) => `## [${p.title}](/impact/${p.slug})\n${p.summary}\n- ${p.evidenceNote}`).join("\n\n")}`;
  } else if (originalPath.startsWith("/impact/")) {
    const slug = originalPath.split("/")[2];
    const pil = getPillarBySlug(slug);
    if (pil) {
      title = pil.title;
      body = `# ${pil.title}

> ${pil.tagline}

${pil.summary}

## Root Challenge: ${pil.challengeTitle}
${pil.challengeBody.join("\n\n")}

## Execution Protocol: ${pil.approachTitle}
${pil.approachSteps.map((s, i) => `${i + 1}. **${s.title}**: ${s.detail}`).join("\n")}

## Frequently Asked Questions
${pil.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`;
    }
  } else if (originalPath === "/projects") {
    title = "19 Verified Mutual Aid Campaigns";
    body = `# ${title}

${projects.map((p) => `- **[#${p.project_number}: ${p.name}](/projects/${p.id})** | ${p.geography} | Raised: ${Number(p.raised_bdt || 0).toLocaleString()} BDT | Spent: ${Number(p.spent_bdt || 0).toLocaleString()} BDT`).join("\n")}`;
  } else if (originalPath.startsWith("/projects/")) {
    const id = originalPath.split("/")[2];
    const project = getProjectById(id);
    if (project) {
      title = `Campaign #${project.project_number}: ${project.name}`;
      const breakdown = project.expense_breakdown
        ? Object.entries(project.expense_breakdown)
            .map(([k, v]) => `- **${k.replace(/_/g, " ")}**: ${v}`)
            .join("\n")
        : "- 100% direct procurement with 0 BDT administrative deduction.";

      body = `# ${title}

- **Geography**: ${project.geography}
- **Timeline**: ${project.date_range}
- **Status**: ${project.status}
- **Raised**: ${Number(project.raised_bdt || 0).toLocaleString()} BDT
- **Spent**: ${Number(project.spent_bdt || 0).toLocaleString()} BDT

## Outcome & Field Summary
${project.outcome || project.need || "Verified direct distribution."}

## Expense Breakdown
${breakdown}`;
    }
  } else if (originalPath === "/blog") {
    const blogs = getBlogs();
    title = `Research & Field Studies (${blogs.length} Articles)`;
    body = `# ${title}

${blogs.map((b) => `- **[${b.title}](/blog/${b.slug})** (${b.clusterLabel}): ${b.directAnswer}`).join("\n")}`;
  } else if (originalPath.startsWith("/blog/")) {
    const slug = originalPath.split("/")[2];
    const b = getBlogBySlug(slug);
    if (b) {
      title = b.title;
      body = `# ${b.title}

> **Executive Answer**: ${b.directAnswer}

- **Author**: ${b.author} (${b.authorRole})
- **Published**: ${b.publishedAt} | **Updated**: ${b.updatedAt}
- **Cluster**: ${b.clusterLabel}

${b.content}

## Frequently Asked Questions
${b.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`;
    }
  } else if (originalPath === "/news") {
    const news = getNews();
    title = `Foundation Newsroom (${news.length} Releases)`;
    body = `# ${title}

${news.map((n) => `- **[${n.title}](/news/${n.slug})** (${n.publishedAt} • ${n.category}): ${n.directSummary}`).join("\n")}`;
  } else if (originalPath.startsWith("/news/")) {
    const slug = originalPath.split("/")[2];
    const n = getNewsBySlug(slug);
    if (n) {
      title = n.title;
      body = `# ${n.title}

**${n.dateline}** (${n.publishedAt}): ${n.directSummary}

${n.content}

## Dispatch Q&A
${n.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`;
    }
  } else if (originalPath === "/updates") {
    title = "Operational Field Updates";
    body = `# ${title}

${updates.map((u) => `- **[${u.title}](/updates/${u.slug})** (${u.date} • ${u.category}): ${u.excerpt}`).join("\n")}`;
  } else if (originalPath.startsWith("/updates/")) {
    const slug = originalPath.split("/")[2];
    const u = updates.find((x) => x.slug === slug);
    if (u) {
      title = u.title;
      body = `# ${u.title}

- **Date**: ${u.date} | **Author**: ${u.author} | **Category**: ${u.category}

${u.content}`;
    }
  } else if (originalPath === "/dashboard" || originalPath === "/annual-report") {
    title = `Audited Financial Ledger (${originalPath})`;
    body = `# ${title}

- **Total Raised**: ${Number(stats.total_raised || 791976).toLocaleString()} BDT
- **Direct Disbursed**: ${Number(stats.total_spent || 704236).toLocaleString()} BDT
- **Administrative Overhead**: 0 BDT (0%)

| # | Campaign | Geography | Raised (BDT) | Spent (BDT) |
| :--- | :--- | :--- | :--- | :--- |
${projects.map((p) => `| P${p.project_number} | [${p.name}](/projects/${p.id}) | ${p.geography} | ${Number(p.raised_bdt || 0).toLocaleString()} | ${Number(p.spent_bdt || 0).toLocaleString()} |`).join("\n")}`;
  } else if (originalPath === "/zakat") {
    title = "100% Direct Zakat Stewardship & Calculator";
    body = `# ${title}

We Do Charity segregates Zakat pools and distributes 100% via direct recipient ownership (Tamlik) of food rations, clothing, shelter materials, or stipends to verified Fuqara and Masakin households in Bangladesh. Co-founders waive all collector allowances and absorb all MFS/hosting costs privately.`;
  } else if (originalPath === "/apply" || originalPath === "/apply/micro-grants") {
    title = "Community Aid Nomination & Micro-Grant Tracks";
    body = `# ${title}

Eligible non-clinical micro-grant tracks (3,500 to 48,000 BDT):
1. **Classroom Lighting, Acoustics & Library Micro-Grant** (3,500 to 15,000 BDT)
2. **Emergency Merit Enrollment Bridge Grant** (8,000 to 18,000 BDT; 48-72h review)
3. **Enclosed Sanitary Latrine & Porch Stabilization Grant** (20,000 to 30,000 BDT)
4. **Complete Rural Shelter Reconstruction Grant** (35,000 to 48,000 BDT)`;
  } else if (originalPath === "/faq") {
    title = "Frequently Asked Questions";
    body = `# ${title}

- **0% Overhead**: Founders pay hosting, bKash/Nagad cash-out fees, and field travel out of pocket.
- **Verification Window**: Manual mobile banking transfers are cross-checked against wallet statements within 2 to 12 hours.
- **Dignity Charter**: Protective aliases and zero close-up facial photography of widows and children.
- **Non-Clinical Scope**: Effective January 2026, funds go strictly to verifiable housing, WASH, seasonal food/thermal aid, and academic fees.`;
  } else if (originalPath === "/volunteer") {
    title = "Volunteer & Campus Chapters Network";
    body = `# ${title}

Unpaid regional verifiers, seasonal ration packers, and campus batch coordinators operate across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka.`;
  } else if (originalPath === "/contact") {
    title = "Contact Co-Founder Desk";
    body = `# ${title}

- **Operations HQ**: West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh
- **Email**: ilias@wedocharity.com
- **Helpline**: +880-1726-021267
- **Google Business Profile**: https://www.google.com/maps?cid=36110182563957955`;
  } else if (originalPath === "/gallery") {
    title = "Field Media Archive";
    body = `# ${title}

320+ real WebP field photographs and 36 Cloudflare R2 video dispatches across 19 verified campaigns, alongside official YouTube dispatches at https://www.youtube.com/@wedocharitywork.`;
  } else if (originalPath === "/privacy" || originalPath === "/terms" || originalPath === "/refund") {
    title = `Governance & Legal Policy (${originalPath})`;
    body = `# ${title}

We Do Charity Foundation protects donor privacy, enforces beneficiary alias protections, deploys 100% of donations directly to field goods, and honors 48-hour duplicate transfer claims via ilias@wedocharity.com.`;
  }

  if (!body) {
    body = `# We Do Charity Foundation (${originalPath})

Explore the full directory at https://wedocharity.com/llms.txt or https://wedocharity.com/sitemap.html.`;
  }

  return new Response(withFrontmatter(title, originalPath, body), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

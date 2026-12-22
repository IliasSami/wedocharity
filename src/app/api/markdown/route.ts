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
import {
  LOCALE_MAP,
  getCanonicalUrl,
  isFullyLocalizedBasePath,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";
import {
  getLocalizedPillar,
  getLocalizedProject,
  getSiteDictionary,
} from "@/lib/i18n/dictionaries";

function withFrontmatter(
  title: string,
  canonicalUrl: string,
  locale: LocaleCode,
  body: string
): string {
  const safeTitle = title.replace(/"/g, "'").replace(/—/g, "-");
  return `---
type: WebPageMarkdownMirror
title: "${safeTitle}"
url: "${canonicalUrl}"
inLanguage: "${LOCALE_MAP[locale].htmlLang}"
organization: "We Do Charity Foundation"
entity_id: "https://wedocharity.com/#organization"
overhead_policy: "0% administrative deduction (100% direct)"
---

${body.trim()}
`;
}

export async function GET(request: NextRequest) {
  let rawPath =
    request.nextUrl.searchParams.get("originalPath") ||
    (request.nextUrl.pathname !== "/api/markdown" ? request.nextUrl.pathname : "/");
  rawPath = rawPath.replace(/[\x00-\x1f\x7f"<>\\]/g, "").trim();
  if (!rawPath.startsWith("/")) rawPath = `/${rawPath}`;
  rawPath = rawPath.replace(/\.md$/i, "");
  if (rawPath === "/index" || rawPath === "") rawPath = "/";
  if (/^\/(bn|ar|es|fr|zh|hi|pt)\/index$/i.test(rawPath)) {
    rawPath = "/" + rawPath.split("/")[1];
  }

  const { locale, basePath } = stripLocaleFromPath(rawPath);
  const segments = basePath.split("/").filter(Boolean);
  const dict = getSiteDictionary(locale);
  const config = getConfig();
  const stats = getGlobalStats();
  const rawProjects = getProjects();
  const projects = rawProjects.map((p) => getLocalizedProject(p, locale));
  const rawPillars = getPillars();
  const pillars = rawPillars.map((p) => getLocalizedPillar(p, locale));
  const updates = getUpdates();

  let title = "";
  let body = "";

  if (basePath === "/") {
    title = dict.pages.home.metaTitle;
    body = `# ${dict.pages.home.h1}

> ${dict.pages.home.lead}

## ${dict.pages.home.pillarsTitle}
${pillars.map((p) => `- **[${p.title}](/impact/${p.slug})**: ${p.tagline}`).join("\n")}

## ${dict.pages.projectsHub.h1} (${projects.length})
- **${dict.ui.common.raised}**: ${Number(stats.total_raised || 791976).toLocaleString()} BDT
- **${dict.ui.common.spent}**: ${Number(stats.total_spent || 791976).toLocaleString()} BDT
- **Reserve Balance**: ${Math.max(0, Number(stats.total_raised || 791976) - Number(stats.total_spent || 791976)).toLocaleString()} BDT
- **${dict.ui.common.overhead}**: 0 BDT (0%)

${projects.slice(0, 8).map((p) => `- **[#${p.project_number} ${p.name}](/projects/${p.id})** (${p.geography}): ${p.outcome || p.need}`).join("\n")}

## ${dict.pages.home.faqTitle}
${dict.pages.home.faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`;
  } else if (basePath === "/about") {
    title = dict.pages.about.metaTitle;
    body = `# ${dict.pages.about.h1}

${dict.pages.about.lead}

## ${dict.pages.about.pillarsHeading}
${dict.pages.about.pillars.map((p) => `- **${p.num} ${p.title}**: ${p.body}`).join("\n")}

## ${dict.pages.about.foundersHeading}
${(config.founders || []).map((f: any) => `- **${f.name}** (${f.title}): ${f.description}`).join("\n")}`;
  } else if (basePath === "/about/team") {
    title = dict.pages.team.metaTitle;
    body = `# ${dict.pages.team.h1}

${dict.pages.team.lead}

## ${dict.pages.team.hubsHeading}
${dict.pages.team.hubs.map((h) => `- **${h.district}** (${h.lead}): ${h.scope}`).join("\n")}`;
  } else if (basePath === "/about/partnerships") {
    title = dict.pages.partnerships.metaTitle;
    body = `# ${dict.pages.partnerships.h1}

${dict.pages.partnerships.lead}

## ${dict.pages.partnerships.ctaTitle}
${dict.pages.partnerships.ctaBody}`;
  } else if (basePath === "/about/governance") {
    title = dict.pages.governance.metaTitle;
    body = `# ${dict.pages.governance.h1}

${dict.pages.governance.lead}

${dict.pages.governance.articles
  .map((a) => `## ${a.code}: ${a.title}\n${a.points.map((pt) => `- ${pt}`).join("\n")}`)
  .join("\n\n")}`;
  } else if (basePath === "/impact") {
    title = dict.pages.impactHub.metaTitle;
    body = `# ${dict.pages.impactHub.h1}

${dict.pages.impactHub.lead}

${pillars.map((p) => `## [${p.title}](/impact/${p.slug})\n${p.summary}\n- ${p.evidenceNote}`).join("\n\n")}`;
  } else if (basePath.startsWith("/impact/") && segments.length === 2) {
    const slug = segments[1];
    const rawPillar = getPillarBySlug(slug);
    if (rawPillar) {
      const pil = getLocalizedPillar(rawPillar, locale);
      title = pil.title;
      body = `# ${pil.title}

> ${pil.tagline}

${pil.summary}

## ${pil.challengeTitle}
${pil.challengeBody.join("\n\n")}

## ${pil.approachTitle}
${pil.approachSteps.map((s, i) => `${i + 1}. **${s.title}**: ${s.detail}`).join("\n")}

## FAQ
${pil.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`;
    }
  } else if (basePath === "/projects") {
    title = dict.pages.projectsHub.metaTitle;
    body = `# ${dict.pages.projectsHub.h1}

${dict.pages.projectsHub.lead}

${projects.map((p) => `- **[#${p.project_number}: ${p.name}](/projects/${p.id})** | ${p.geography} | ${dict.ui.common.raised}: ${Number(p.raised_bdt || 0).toLocaleString()} BDT | ${dict.ui.common.spent}: ${Number(p.spent_bdt || 0).toLocaleString()} BDT`).join("\n")}`;
  } else if (basePath.startsWith("/projects/") && segments.length === 2) {
    const id = segments[1];
    const rawProject = getProjectById(id);
    if (rawProject) {
      const project = getLocalizedProject(rawProject, locale);
      title = `#${project.project_number}: ${project.name}`;
      const breakdown = project.expense_breakdown
        ? Object.entries(project.expense_breakdown)
            .map(([k, v]) => `- **${k.replace(/_/g, " ")}**: ${v}`)
            .join("\n")
        : "- 100% direct procurement with 0 BDT administrative deduction.";

      body = `# ${title}

- **Geography**: ${project.geography}
- **Timeline**: ${project.date_range}
- **Status**: ${project.status}
- **${dict.ui.common.raised}**: ${Number(project.raised_bdt || 0).toLocaleString()} BDT
- **${dict.ui.common.spent}**: ${Number(project.spent_bdt || 0).toLocaleString()} BDT

## Summary
${project.outcome || project.need || "Verified direct distribution."}

## Expense Breakdown
${breakdown}`;
    }
  } else if (basePath === "/blog") {
    const blogs = getBlogs();
    title = dict.pages.blogHub.metaTitle;
    body = `# ${dict.pages.blogHub.h1} (${blogs.length})

${dict.pages.blogHub.lead}

${blogs.map((b) => `- **[${b.title}](/blog/${b.slug})** (${b.clusterLabel}): ${b.directAnswer}`).join("\n")}`;
  } else if (basePath.startsWith("/blog/") && segments.length === 2) {
    const slug = segments[1];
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
  } else if (basePath === "/news") {
    const news = getNews();
    title = dict.pages.newsHub.metaTitle;
    body = `# ${dict.pages.newsHub.h1} (${news.length})

${dict.pages.newsHub.lead}

${news.map((n) => `- **[${n.title}](/news/${n.slug})** (${n.publishedAt} • ${n.category}): ${n.directSummary}`).join("\n")}`;
  } else if (basePath.startsWith("/news/") && segments.length === 2) {
    const slug = segments[1];
    const n = getNewsBySlug(slug);
    if (n) {
      title = n.title;
      body = `# ${n.title}

**${n.dateline}** (${n.publishedAt}): ${n.directSummary}

${n.content}

## Dispatch Q&A
${n.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`;
    }
  } else if (basePath === "/updates") {
    title = "Operational Field Updates";
    body = `# ${title}

${updates.map((u) => `- **[${u.title}](/updates/${u.slug})** (${u.date} • ${u.category}): ${u.excerpt}`).join("\n")}`;
  } else if (basePath.startsWith("/updates/") && segments.length === 2) {
    const slug = segments[1];
    const u = updates.find((x) => x.slug === slug);
    if (u) {
      title = u.title;
      body = `# ${u.title}\n\n- **Date**: ${u.date} | **Author**: ${u.author}\n\n${u.content}`;
    }
  } else if (basePath === "/dashboard" || basePath === "/annual-report") {
    title =
      basePath === "/annual-report"
        ? dict.pages.annualReport.metaTitle
        : dict.pages.dashboard.metaTitle;
    body = `# ${basePath === "/annual-report" ? dict.pages.annualReport.h1 : dict.pages.dashboard.h1}

- **${dict.ui.common.raised}**: ${Number(stats.total_raised || 791976).toLocaleString()} BDT
- **${dict.ui.common.spent}**: ${Number(stats.total_spent || 791976).toLocaleString()} BDT
- **Reserve Balance**: ${Math.max(0, Number(stats.total_raised || 791976) - Number(stats.total_spent || 791976)).toLocaleString()} BDT
- **${dict.ui.common.overhead}**: 0 BDT (0%)

| # | Campaign | Geography | Raised (BDT) | Spent (BDT) |
| :--- | :--- | :--- | :--- | :--- |
${projects.map((p) => `| P${p.project_number} | [${p.name}](/projects/${p.id}) | ${p.geography} | ${Number(p.raised_bdt || 0).toLocaleString()} | ${Number(p.spent_bdt || 0).toLocaleString()} |`).join("\n")}`;
  } else if (basePath === "/donate") {
    title = dict.pages.donate.metaTitle;
    const wallets = config.payment || {};
    body = `# ${dict.pages.donate.h1}

${dict.pages.donate.lead}

## Official Zero-Overhead Channels
- **bKash**: ${wallets.bkash || "01726-021267"}
- **Nagad**: ${wallets.nagad || "01726-021267"}
- **Upay**: ${wallets.upay || "01726-021267"}
- **Bank**: City Bank Ltd., Rokeya Sarani Branch (Account Name: ${wallets.bank?.accountName || "Ilias Ahmed"}, A/C: ${wallets.bank?.accountNumber || "2304640992001"}, Routing: 225260991, SWIFT: CIBLBDDH)`;
  } else if (basePath === "/zakat") {
    title = dict.pages.zakat.metaTitle;
    body = `# ${dict.pages.zakat.h1}\n\n${dict.pages.zakat.lead}\n\n${dict.pages.zakat.points.map((pt) => `- ${pt}`).join("\n")}`;
  } else if (basePath === "/apply") {
    title = dict.pages.apply.metaTitle;
    body = `# ${dict.pages.apply.h1}\n\n${dict.pages.apply.lead}\n\n## ${dict.pages.apply.eligibleHeading}\n${dict.pages.apply.eligibleItems.map((it) => `- ${it}`).join("\n")}\n\n## ${dict.pages.apply.scopeTitle}\n${dict.pages.apply.scopeBody}`;
  } else if (basePath === "/apply/micro-grants") {
    title = dict.pages.microGrants.metaTitle;
    body = `# ${dict.pages.microGrants.h1}\n\n${dict.pages.microGrants.lead}\n\n${dict.pages.microGrants.tracks.map((tr) => `## ${tr.code}: ${tr.title} (${tr.range})\n${tr.summary}\n- ${tr.benchmark}`).join("\n\n")}`;
  } else if (basePath === "/volunteer") {
    title = dict.pages.volunteer.metaTitle;
    body = `# ${dict.pages.volunteer.h1}\n\n${dict.pages.volunteer.lead}\n\n${dict.pages.volunteer.roles.map((r) => `## ${r.title} (${r.hubs})\n${r.detail}`).join("\n\n")}`;
  } else if (basePath === "/faq") {
    title = dict.pages.faq.metaTitle;
    body = `# ${dict.pages.faq.h1}\n\n${dict.pages.faq.lead}\n\n${dict.pages.faq.groups.map((g) => `## ${g.category}\n${g.items.map((it) => `### ${it.q}\n${it.a}`).join("\n\n")}`).join("\n\n")}`;
  } else if (basePath === "/contact") {
    title = dict.pages.contact.metaTitle;
    body = `# ${dict.pages.contact.h1}\n\n${dict.pages.contact.lead}\n\n- **HQ**: ${dict.ui.footer.address}\n- **Email**: ilias@wedocharity.com\n- **Phone**: +880 1726-021267\n- **Google Business Profile**: https://www.google.com/maps?cid=36110182563957955`;
  } else if (basePath === "/gallery") {
    title = dict.pages.gallery.metaTitle;
    body = `# ${dict.pages.gallery.h1}\n\n${dict.pages.gallery.lead}\n\n- **Official YouTube HD Archive**: https://www.youtube.com/@wedocharitywork`;
  } else if (basePath === "/atlas") {
    title = dict.pages.atlas.metaTitle;
    body = `# ${dict.pages.atlas.h1}\n\n${dict.pages.atlas.lead}\n\n- **Machine-Readable Graph JSON**: https://wedocharity.com/api/knowledge-graph`;
  } else if (basePath === "/sitemap.html") {
    title = dict.pages.sitemapHtml.metaTitle;
    body = `# ${dict.pages.sitemapHtml.h1}\n\n${dict.pages.sitemapHtml.lead}\n\n- **XML Sitemap Index**: https://wedocharity.com/sitemap.xml`;
  } else if (basePath === "/privacy") {
    title = dict.pages.privacy.metaTitle;
    body = `# ${dict.pages.privacy.h1}\n\n${dict.pages.privacy.sections.map((s) => `## ${s.title}\n${s.body}`).join("\n\n")}`;
  } else if (basePath === "/terms") {
    title = dict.pages.terms.metaTitle;
    body = `# ${dict.pages.terms.h1}\n\n${dict.pages.terms.sections.map((s) => `## ${s.title}\n${s.body}`).join("\n\n")}`;
  } else if (basePath === "/refund") {
    title = dict.pages.refund.metaTitle;
    body = `# ${dict.pages.refund.h1}\n\n${dict.pages.refund.sections.map((s) => `## ${s.title}\n${s.body}`).join("\n\n")}`;
  }

  if (!body) {
    return new Response(`# 404 Not Found\n\nNo public document exists at \`${rawPath}\`.\n`, {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  const effectiveLocale: LocaleCode = isFullyLocalizedBasePath(basePath) ? locale : "en";
  const canonicalUrl = getCanonicalUrl(basePath, effectiveLocale);
  const markdown = withFrontmatter(title, canonicalUrl, effectiveLocale, body);
  const tokenCount = Math.max(1, Math.ceil(Buffer.byteLength(markdown, "utf8") / 4));

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "X-Markdown-Tokens": String(tokenCount),
      "Content-Signal": "search=yes, ai-input=yes, ai-train=no",
      "X-Robots-Tag": "noindex",
      Link: `<${canonicalUrl}>; rel="canonical"`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

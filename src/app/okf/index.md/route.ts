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

  const md = `---
okf_version: "0.1"
type: KnowledgeCatalogIndex
title: "We Do Charity Foundation - Open Knowledge Format (OKF v0.1) Bundle"
description: "Cross-linked agent-readable concept bundle covering ${pillars.length} impact pillars, ${projects.length} audited campaigns, ${blogs.length} empirical field studies, and ${news.length} newsroom dispatches in Bangladesh."
resource: "https://wedocharity.com/"
tags: [mutual-aid, bangladesh, zakat, transparency, zero-overhead, wash, housing, education]
timestamp: "2026-12-23"
---

# We Do Charity Foundation - Open Knowledge Format Bundle

> ${config.mission}

- **Entity URI**: \`https://wedocharity.com/#organization\`
- **Headquarters**: West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh (GBP CID \`36110182563957955\`)
- **Total Raised / Disbursed**: ${Number(stats.total_raised || 791976).toLocaleString()} BDT raised / ${Number(stats.total_spent || 791976).toLocaleString()} BDT disbursed / 0 BDT held in reserve across ${projects.length} campaigns (0% overhead)
- **Root Markdown Mirror**: [index.md](https://wedocharity.com/index.md)
- **International Editions**: [English](https://wedocharity.com/) | [বাংলা](https://wedocharity.com/bn) | [العربية](https://wedocharity.com/ar) | [Español](https://wedocharity.com/es) | [Français](https://wedocharity.com/fr) | [简体中文](https://wedocharity.com/zh) | [हिन्दी](https://wedocharity.com/hi) | [Português](https://wedocharity.com/pt)

## Impact Pillar Concepts (${pillars.length})
${pillars.map((p) => `- [${p.title}](https://wedocharity.com/impact/${p.slug}.md) - ${p.tagline}`).join("\n")}

## Audited Campaign Ledgers (${projects.length})
${projects.map((p) => `- [Campaign #${p.project_number}: ${p.name.replace(/—/g, "-")}](https://wedocharity.com/projects/${p.id}.md) - ${p.geography} (${Number(p.raised_bdt) > 0 ? `${Number(p.raised_bdt).toLocaleString()} BDT raised` : `${Number(p.spent_bdt || 0).toLocaleString()} BDT disbursed from reserve`})`).join("\n")}

## Official Newsroom Dispatches (${news.length})
${news.map((n) => `- [${n.title}](https://wedocharity.com/news/${n.slug}.md) (${n.publishedAt})`).join("\n")}

## Empirical Field Studies (${blogs.length})
${blogs.map((b) => `- [${b.title}](https://wedocharity.com/blog/${b.slug}.md) (${b.clusterLabel})`).join("\n")}
`;

  const tokens = Math.ceil(Buffer.byteLength(md, "utf8") / 4);
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": "search=yes, ai-input=yes, ai-train=no",
      "X-Markdown-Tokens": String(tokens),
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

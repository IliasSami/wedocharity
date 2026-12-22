import {
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getPillars,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";
import type { RawAtlasSeedNode } from "@/components/spatial/SpatialAtlasStudio";

export const CANONICAL_DOMAIN = "https://wedocharity.com";

export interface KnowledgeGraphEdge {
  source: string;
  target: string;
  predicate:
    | "OPERATES_IN"
    | "FOUNDED_BY"
    | "HAS_PILLAR"
    | "FUNDS_CAMPAIGN"
    | "ANALYZED_BY_ARTICLE"
    | "ANNOUNCED_IN_NEWS"
    | "BELONGS_TO_PILLAR"
    | "SIBLING_CLUSTER_LINK";
}

export function getRelatedContentForProject(projectId: string) {
  const pillars = getPillars().filter((p) => p.projectIds.includes(projectId));
  const blogs = getBlogs().filter((b) => b.relatedProjectIds.includes(projectId));
  const news = getNews().filter((n) => n.relatedProjectIds.includes(projectId));
  return { pillars, blogs, news };
}

export function getRelatedContentForPillar(pillarSlug: string) {
  const pillar = getPillars().find((p) => p.slug === pillarSlug);
  const allProjects = getProjects();
  const projects = pillar
    ? allProjects.filter((pr) => pillar.projectIds.includes(pr.id))
    : [];
  const blogs = getBlogs().filter((b) => b.pillarSlug === pillarSlug);
  const news = getNews().filter((n) => n.pillarSlug === pillarSlug);
  return { pillar, projects, blogs, news };
}

export function getRelatedContentForBlog(slug: string) {
  const article = getBlogs().find((b) => b.slug === slug);
  if (!article) return null;

  const pillar = getPillars().find((p) => p.slug === article.pillarSlug);
  const allProjects = getProjects();
  const projects = allProjects.filter((p) => article.relatedProjectIds.includes(p.id));

  const allBlogs = getBlogs();
  const explicitSiblings = allBlogs.filter(
    (b) => b.slug !== slug && article.relatedBlogSlugs.includes(b.slug)
  );
  const clusterSiblings = allBlogs.filter(
    (b) =>
      b.slug !== slug &&
      b.cluster === article.cluster &&
      !explicitSiblings.some((ex) => ex.slug === b.slug)
  );
  const relatedBlogs = [...explicitSiblings, ...clusterSiblings].slice(0, 4);

  const allNews = getNews();
  const relatedNews = allNews
    .filter(
      (n) =>
        article.relatedNewsSlugs.includes(n.slug) ||
        n.pillarSlug === article.pillarSlug
    )
    .slice(0, 3);

  return { article, pillar, projects, relatedBlogs, relatedNews };
}

export function getRelatedContentForNews(slug: string) {
  const item = getNews().find((n) => n.slug === slug);
  if (!item) return null;

  const pillar = getPillars().find((p) => p.slug === item.pillarSlug);
  const projects = getProjects().filter((p) => item.relatedProjectIds.includes(p.id));
  const blogs = getBlogs()
    .filter(
      (b) =>
        item.relatedBlogSlugs.includes(b.slug) || b.pillarSlug === item.pillarSlug
    )
    .slice(0, 4);
  const moreNews = getNews()
    .filter((n) => n.slug !== slug)
    .slice(0, 3);

  return { item, pillar, projects, blogs, moreNews };
}

export function buildAtlasSeeds(): RawAtlasSeedNode[] {
  const stats = getGlobalStats();
  const pillars = getPillars();
  const projects = getProjects();
  const blogs = getBlogs();
  const news = getNews();

  const seeds: RawAtlasSeedNode[] = [
    {
      key: "org:wdc",
      parentKey: null,
      title: "We Do Charity Foundation",
      kind: "root",
      url: "/",
      subtitle: `100% Direct Mutual Aid Collective • ৳${(stats.total_raised || 791976).toLocaleString()} BDT Raised & Disbursed Across ${projects.length} Verified Campaigns`,
      metricLabel: "FOUNDATION ROOT",
      amountBdt: stats.total_raised || 791976,
    },
    {
      key: "hub:governance",
      parentKey: "org:wdc",
      title: "Governance, Audit & Team",
      kind: "hub",
      url: "/about",
      subtitle: "Co-founders, 100% donation charter, beneficiary dignity policy, and annual audit reports.",
      metricLabel: "GOVERNANCE",
    },
    {
      key: "page:team",
      parentKey: "hub:governance",
      title: "Our Team & Co-Founders",
      kind: "page",
      url: "/about/team",
      subtitle: "Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin, and Imtiaz Ahmed Dipto.",
      metricLabel: "LEADERSHIP",
    },
    {
      key: "page:partnerships",
      parentKey: "hub:governance",
      title: "Partnerships & Alumni Batches",
      kind: "page",
      url: "/about/partnerships",
      subtitle: "SSC 2020 batch collaborations and community institutional networks.",
      metricLabel: "PARTNERSHIPS",
    },
    {
      key: "page:charter",
      parentKey: "hub:governance",
      title: "Governance & Dignity Charter",
      kind: "page",
      url: "/about/governance",
      subtitle: "Zero administrative deduction and strict beneficiary privacy standards.",
      metricLabel: "CHARTER",
    },
    {
      key: "page:annual-report",
      parentKey: "hub:governance",
      title: "Annual Audit Report (2024–2026)",
      kind: "page",
      url: "/annual-report",
      subtitle: "Full multi-year campaign ledger and Zakat reconciliation.",
      metricLabel: "AUDIT REPORT",
      amountBdt: stats.total_spent || 791976,
    },
    {
      key: "page:zakat",
      parentKey: "hub:governance",
      title: "Zakat Distribution Policy",
      kind: "page",
      url: "/zakat",
      subtitle: "100% direct Zakat eligibility verification and calculator.",
      metricLabel: "ZAKAT",
    },
    {
      key: "page:apply",
      parentKey: "hub:governance",
      title: "Community Aid & Micro-Grants",
      kind: "page",
      url: "/apply/micro-grants",
      subtitle: "Nominate vulnerable rural households or community study halls.",
      metricLabel: "MICRO-GRANTS",
    },
    {
      key: "hub:newsroom",
      parentKey: "org:wdc",
      title: "Foundation Newsroom & Dispatches",
      kind: "hub",
      url: "/news",
      subtitle: `${news.length} official foundation press releases, audit notices, and campaign milestones.`,
      metricLabel: "NEWSROOM",
    },
  ];

  // Add all 6 Impact Pillars
  const projectAssigned = new Set<string>();

  for (let i = 0; i < pillars.length; i++) {
    const pil = pillars[i];
    seeds.push({
      key: `pillar:${pil.slug}`,
      parentKey: "org:wdc",
      title: pil.shortTitle,
      kind: "pillar",
      url: `/impact/${pil.slug}`,
      subtitle: pil.summary,
      metricLabel: "IMPACT PILLAR",
    });

    // Attach primary projects to their first matching pillar in the tree
    for (let j = 0; j < pil.projectIds.length; j++) {
      const pid = pil.projectIds[j];
      if (projectAssigned.has(pid)) continue;
      const proj = projects.find((p) => p.id === pid);
      if (proj) {
        projectAssigned.add(pid);
        seeds.push({
          key: `project:${proj.id}`,
          parentKey: `pillar:${pil.slug}`,
          title: `#${proj.project_number} ${proj.name}`,
          kind: "project",
          url: `/projects/${proj.id}`,
          subtitle: `${proj.geography} • ${proj.outcome || proj.need || "Verified campaign"}`,
          metricLabel: `PROJECT #${proj.project_number}`,
          amountBdt: Number(proj.raised_bdt) || 0,
        });
      }
    }
  }

  // Ensure any remaining project is attached
  for (let i = 0; i < projects.length; i++) {
    const proj = projects[i];
    if (!projectAssigned.has(proj.id)) {
      projectAssigned.add(proj.id);
      seeds.push({
        key: `project:${proj.id}`,
        parentKey: `pillar:${pillars[0]?.slug || "org:wdc"}`,
        title: `#${proj.project_number} ${proj.name}`,
        kind: "project",
        url: `/projects/${proj.id}`,
        subtitle: `${proj.geography} • ${proj.outcome || proj.need || "Verified campaign"}`,
        metricLabel: `PROJECT #${proj.project_number}`,
        amountBdt: Number(proj.raised_bdt) || 0,
      });
    }
  }

  // Attach all 60+ Research Blogs under either their primary project node or their parent pillar
  for (let i = 0; i < blogs.length; i++) {
    const b = blogs[i];
    const primaryProj = b.relatedProjectIds[0];
    const parentKey =
      primaryProj && projectAssigned.has(primaryProj)
        ? `project:${primaryProj}`
        : `pillar:${b.pillarSlug}`;

    seeds.push({
      key: `blog:${b.slug}`,
      parentKey,
      title: b.title,
      kind: "blog",
      url: `/blog/${b.slug}`,
      subtitle: `${b.clusterLabel} • ${b.directAnswer}`,
      metricLabel: "RESEARCH BLOG",
    });
  }

  // Attach all 10+ News Dispatches under Newsroom hub
  for (let i = 0; i < news.length; i++) {
    const n = news[i];
    seeds.push({
      key: `news:${n.slug}`,
      parentKey: "hub:newsroom",
      title: n.title,
      kind: "news",
      url: `/news/${n.slug}`,
      subtitle: `${n.publishedAt} • ${n.directSummary}`,
      metricLabel: n.category.toUpperCase(),
    });
  }

  return seeds;
}

export function buildKnowledgeGraphPayload() {
  const config = getConfig();
  const stats = getGlobalStats();
  const pillars = getPillars();
  const projects = getProjects();
  const blogs = getBlogs();
  const news = getNews();
  const updates = getUpdates();

  const edges: KnowledgeGraphEdge[] = [];

  for (const pil of pillars) {
    edges.push({
      source: `${CANONICAL_DOMAIN}/#organization`,
      target: `${CANONICAL_DOMAIN}/impact/${pil.slug}#pillar`,
      predicate: "HAS_PILLAR",
    });
    for (const pid of pil.projectIds) {
      edges.push({
        source: `${CANONICAL_DOMAIN}/impact/${pil.slug}#pillar`,
        target: `${CANONICAL_DOMAIN}/projects/${pid}#event`,
        predicate: "FUNDS_CAMPAIGN",
      });
    }
  }

  for (const b of blogs) {
    edges.push({
      source: `${CANONICAL_DOMAIN}/blog/${b.slug}#article`,
      target: `${CANONICAL_DOMAIN}/impact/${b.pillarSlug}#pillar`,
      predicate: "BELONGS_TO_PILLAR",
    });
    for (const pid of b.relatedProjectIds) {
      edges.push({
        source: `${CANONICAL_DOMAIN}/projects/${pid}#event`,
        target: `${CANONICAL_DOMAIN}/blog/${b.slug}#article`,
        predicate: "ANALYZED_BY_ARTICLE",
      });
    }
    for (const sib of b.relatedBlogSlugs) {
      edges.push({
        source: `${CANONICAL_DOMAIN}/blog/${b.slug}#article`,
        target: `${CANONICAL_DOMAIN}/blog/${sib}#article`,
        predicate: "SIBLING_CLUSTER_LINK",
      });
    }
  }

  for (const n of news) {
    edges.push({
      source: `${CANONICAL_DOMAIN}/news/${n.slug}#newsarticle`,
      target: `${CANONICAL_DOMAIN}/impact/${n.pillarSlug}#pillar`,
      predicate: "BELONGS_TO_PILLAR",
    });
    for (const pid of n.relatedProjectIds) {
      edges.push({
        source: `${CANONICAL_DOMAIN}/projects/${pid}#event`,
        target: `${CANONICAL_DOMAIN}/news/${n.slug}#newsarticle`,
        predicate: "ANNOUNCED_IN_NEWS",
      });
    }
  }

  return {
    version: "2.0.0",
    generatedAt: "2026-12-19T00:00:00Z",
    organization: {
      "@id": `${CANONICAL_DOMAIN}/#organization`,
      name: config.organizationName || "We Do Charity Foundation",
      url: CANONICAL_DOMAIN,
      foundingDate: "2024-10",
      overheadRate: 0,
      stats,
    },
    counts: {
      pillars: pillars.length,
      projects: projects.length,
      blogs: blogs.length,
      news: news.length,
      updates: updates.length,
      edges: edges.length,
    },
    pillars: pillars.map((p) => ({
      "@id": `${CANONICAL_DOMAIN}/impact/${p.slug}#pillar`,
      slug: p.slug,
      title: p.title,
      url: `${CANONICAL_DOMAIN}/impact/${p.slug}`,
      primaryKeyword: p.primaryKeyword,
      projectIds: p.projectIds,
    })),
    projects: projects.map((p) => ({
      "@id": `${CANONICAL_DOMAIN}/projects/${p.id}#event`,
      id: p.id,
      projectNumber: p.project_number,
      name: p.name,
      geography: p.geography,
      raisedBdt: p.raised_bdt,
      spentBdt: p.spent_bdt,
      url: `${CANONICAL_DOMAIN}/projects/${p.id}`,
    })),
    blogs: blogs.map((b) => ({
      "@id": `${CANONICAL_DOMAIN}/blog/${b.slug}#article`,
      slug: b.slug,
      title: b.title,
      cluster: b.cluster,
      pillarSlug: b.pillarSlug,
      primaryKeyword: b.primaryKeyword,
      url: `${CANONICAL_DOMAIN}/blog/${b.slug}`,
      relatedProjectIds: b.relatedProjectIds,
    })),
    news: news.map((n) => ({
      "@id": `${CANONICAL_DOMAIN}/news/${n.slug}#newsarticle`,
      slug: n.slug,
      title: n.title,
      category: n.category,
      publishedAt: n.publishedAt,
      url: `${CANONICAL_DOMAIN}/news/${n.slug}`,
      relatedProjectIds: n.relatedProjectIds,
    })),
    edges,
  };
}

import { MetadataRoute } from "next";
import {
  getBlogs,
  getNews,
  getPillars,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";

const LATEST_SNAPSHOT = new Date("2026-04-12T00:00:00.000Z");

function safeDate(raw?: string): Date {
  if (!raw) return new Date("2024-10-01T00:00:00.000Z");
  const isoMatches = raw.match(/\b(202\d-\d{2}-\d{2})\b/g);
  if (isoMatches && isoMatches.length > 0) {
    const lastIso = isoMatches[isoMatches.length - 1];
    const d = new Date(`${lastIso}T00:00:00.000Z`);
    if (!isNaN(d.getTime())) return d;
  }
  const ymMatches = raw.match(/\b(202\d-\d{2})\b/g);
  if (ymMatches && ymMatches.length > 0) {
    const lastYm = ymMatches[ymMatches.length - 1];
    const d = new Date(`${lastYm}-01T00:00:00.000Z`);
    if (!isNaN(d.getTime())) return d;
  }
  if (raw.includes("2024")) return new Date("2024-09-30T00:00:00.000Z");
  return LATEST_SNAPSHOT;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wedocharity.com";

  const staticPaths = [
    "",
    "/about",
    "/about/team",
    "/about/partnerships",
    "/about/governance",
    "/impact",
    "/annual-report",
    "/projects",
    "/dashboard",
    "/donate",
    "/zakat",
    "/apply",
    "/apply/micro-grants",
    "/volunteer",
    "/atlas",
    "/blog",
    "/news",
    "/updates",
    "/gallery",
    "/faq",
    "/contact",
    "/sitemap.html",
    "/privacy",
    "/terms",
    "/refund",
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LATEST_SNAPSHOT,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/impact") || route === "/donate" ? 0.9 : 0.8,
  }));

  const pillarRoutes: MetadataRoute.Sitemap = getPillars().map((p) => ({
    url: `${baseUrl}/impact/${p.slug}`,
    lastModified: LATEST_SNAPSHOT,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: safeDate(project.date_range),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getBlogs().map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: safeDate(b.updatedAt || b.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const newsRoutes: MetadataRoute.Sitemap = getNews().map((n) => ({
    url: `${baseUrl}/news/${n.slug}`,
    lastModified: safeDate(n.updatedAt || n.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const updateRoutes: MetadataRoute.Sitemap = getUpdates().map((u) => ({
    url: `${baseUrl}/updates/${u.slug}`,
    lastModified: safeDate(u.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...pillarRoutes,
    ...projectRoutes,
    ...newsRoutes,
    ...blogRoutes,
    ...updateRoutes,
  ];
}

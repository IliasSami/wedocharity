import fs from "fs";
import path from "path";
import type { Project } from "@/types/project";
import type { Update } from "@/types/update";
import type { BlogArticle, NewsItem, ImpactPillar } from "@/types/content";

const isProd = process.env.NODE_ENV === "production";

let cachedProjects: Project[] | null = null;
let cachedBlogs: BlogArticle[] | null = null;
let cachedNews: NewsItem[] | null = null;
let cachedUpdates: Update[] | null = null;
let cachedPillars: ImpactPillar[] | null = null;
let cachedConfig: Record<string, any> | null = null;
let cachedStats: {
  total_raised: number;
  total_spent: number;
  lives_impacted: number;
  completed_projects: number;
} | null = null;

function readJsonDir<T>(subDir: string): T[] {
  const dir = path.join(process.cwd(), "content", subDir);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  const items: T[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      items.push(JSON.parse(raw) as T);
    } catch (err) {
      console.error(`Failed parsing content/${subDir}/${file}:`, err);
    }
  }
  return items;
}

export function invalidateContentCache() {
  cachedProjects = null;
  cachedBlogs = null;
  cachedNews = null;
  cachedUpdates = null;
  cachedPillars = null;
  cachedConfig = null;
  cachedStats = null;
}

export function getProjects(): Project[] {
  if (isProd && cachedProjects) return cachedProjects;
  const projects = readJsonDir<Project>("projects").sort(
    (a, b) => (Number(b.project_number) || 0) - (Number(a.project_number) || 0)
  );
  if (isProd) cachedProjects = projects;
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}

export function getBlogs(): BlogArticle[] {
  if (isProd && cachedBlogs) return cachedBlogs;
  const blogs = readJsonDir<BlogArticle>("blogs").sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  if (isProd) cachedBlogs = blogs;
  return blogs;
}

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return getBlogs().find((b) => b.slug === slug);
}

export function getNews(): NewsItem[] {
  if (isProd && cachedNews) return cachedNews;
  const news = readJsonDir<NewsItem>("news").sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  if (isProd) cachedNews = news;
  return news;
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return getNews().find((n) => n.slug === slug);
}

export function getUpdates(): Update[] {
  if (isProd && cachedUpdates) return cachedUpdates;
  const updates = readJsonDir<Update>("updates").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  if (isProd) cachedUpdates = updates;
  return updates;
}

export function getPillars(): ImpactPillar[] {
  if (isProd && cachedPillars) return cachedPillars;
  const pillarsPath = path.join(process.cwd(), "content", "pillars.json");
  if (!fs.existsSync(pillarsPath)) return [];
  try {
    const pillars = JSON.parse(
      fs.readFileSync(pillarsPath, "utf8")
    ) as ImpactPillar[];
    if (isProd) cachedPillars = pillars;
    return pillars;
  } catch (err) {
    console.error("Failed reading content/pillars.json:", err);
    return [];
  }
}

export function getPillarBySlug(slug: string): ImpactPillar | undefined {
  return getPillars().find((p) => p.slug === slug);
}

export function getConfig(): Record<string, any> {
  if (isProd && cachedConfig) return cachedConfig;
  const configPath = path.join(process.cwd(), "content", "config.json");
  if (!fs.existsSync(configPath)) return {};
  const cfg = JSON.parse(fs.readFileSync(configPath, "utf8"));
  if (isProd) cachedConfig = cfg;
  return cfg;
}

export function getGlobalStats() {
  if (isProd && cachedStats) return cachedStats;
  const statsPath = path.join(process.cwd(), "content", "global-stats.json");
  if (!fs.existsSync(statsPath)) {
    return {
      total_raised: 0,
      total_spent: 0,
      lives_impacted: 0,
      completed_projects: 0,
    };
  }
  const stats = JSON.parse(fs.readFileSync(statsPath, "utf8"));
  if (isProd) cachedStats = stats;
  return stats;
}

export function getTranslations() {
  const config = getConfig();
  const en: Record<string, any> = {
    nav: config.nav_en,
    footer: config.footer_en,
    legal: config.legal_en,
    donate: config.donate_en,
    pages: {},
  };
  const bn: Record<string, any> = {
    nav: config.nav_bn,
    footer: config.footer_bn,
    legal: config.legal_bn,
    donate: config.donate_bn,
    pages: {},
  };

  const pagesDir = path.join(process.cwd(), "content", "pages");
  if (fs.existsSync(pagesDir)) {
    const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith(".json"));
    for (const file of files) {
      const pageKey = file.replace(".json", "");
      const pageData = JSON.parse(
        fs.readFileSync(path.join(pagesDir, file), "utf8")
      );
      en.pages[pageKey] = pageData.en;
      bn.pages[pageKey] = pageData.bn;
    }
  }

  return { en, bn };
}

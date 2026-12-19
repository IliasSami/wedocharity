import { getBlogs, getNews } from "@/lib/contentParser";
import { buildSitemapIndexXml, xmlResponse } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const blogs = getBlogs();
  const news = getNews();
  const latestBlog = blogs[0]?.updatedAt || blogs[0]?.publishedAt || "2026-04-12";
  const latestNews = news[0]?.updatedAt || news[0]?.publishedAt || "2026-04-12";

  const xml = buildSitemapIndexXml([
    { loc: "https://wedocharity.com/sitemap-pages.xml", lastmod: "2026-04-15" },
    { loc: "https://wedocharity.com/sitemap-pillars.xml", lastmod: "2026-04-15" },
    { loc: "https://wedocharity.com/sitemap-projects.xml", lastmod: "2026-04-15" },
    { loc: "https://wedocharity.com/sitemap-blog.xml", lastmod: latestBlog },
    { loc: "https://wedocharity.com/sitemap-news.xml", lastmod: latestNews },
    { loc: "https://wedocharity.com/sitemap-i18n.xml", lastmod: "2026-04-15" },
  ]);

  return xmlResponse(xml);
}

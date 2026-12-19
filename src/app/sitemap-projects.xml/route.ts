import { getProjects } from "@/lib/contentParser";
import { getVideosForProject } from "@/lib/entityNetwork";
import { getCanonicalUrl, getHreflangAlternates } from "@/lib/i18n/config";
import { buildUrlsetXml, xmlResponse, type SitemapUrlEntry } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const projects = getProjects();

  const entries: SitemapUrlEntry[] = projects.map((pr) => {
    const bp = `/projects/${pr.id}`;
    const altMap = getHreflangAlternates(bp);
    const photos = (pr.images || []).filter((img) => !/\.(mp4|mov)$/i.test(img));
    const ytVids = getVideosForProject(pr.id).slice(0, 2);

    return {
      loc: getCanonicalUrl(bp, "en"),
      lastmod: "2026-04-15",
      alternates: Object.entries(altMap).map(([hreflang, href]) => ({ hreflang, href })),
      images: [`/projects/${pr.id}/opengraph-image`, ...photos],
      videos: ytVids.map((v) => ({
        thumbnailLoc: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
        title: v.title,
        description: v.summary,
        playerLoc: `https://www.youtube-nocookie.com/embed/${v.videoId}`,
        publicationDate: v.publishedAt,
      })),
    };
  });

  return xmlResponse(buildUrlsetXml(entries));
}

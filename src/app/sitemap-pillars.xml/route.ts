import { getPillars } from "@/lib/contentParser";
import { getVideosForPillar } from "@/lib/entityNetwork";
import { getCanonicalUrl, getHreflangAlternates } from "@/lib/i18n/config";
import { buildUrlsetXml, xmlResponse, type SitemapUrlEntry } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const pillars = getPillars();

  const entries: SitemapUrlEntry[] = pillars.map((p) => {
    const bp = `/impact/${p.slug}`;
    const altMap = getHreflangAlternates(bp);
    const vids = getVideosForPillar(p.slug).slice(0, 2);

    return {
      loc: getCanonicalUrl(bp, "en"),
      lastmod: "2026-04-15",
      alternates: Object.entries(altMap).map(([hreflang, href]) => ({ hreflang, href })),
      images: [p.heroImage, `/impact/${p.slug}/opengraph-image`].filter(Boolean),
      videos: vids.map((v) => ({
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

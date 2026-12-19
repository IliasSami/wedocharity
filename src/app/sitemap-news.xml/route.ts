import { getNews, getUpdates } from "@/lib/contentParser";
import { getPrimaryVideoForContent } from "@/lib/entityNetwork";
import { buildUrlsetXml, xmlResponse, type SitemapUrlEntry } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const news = getNews();
  const updates = getUpdates();

  const entries: SitemapUrlEntry[] = [
    ...news.map((n) => {
      const loc = `https://wedocharity.com/news/${n.slug}`;
      const vid = getPrimaryVideoForContent(n.pillarSlug, n.relatedProjectIds, n.slug);
      return {
        loc,
        lastmod: n.updatedAt || n.publishedAt || "2026-04-12",
        alternates: [
          { hreflang: "en", href: loc },
          { hreflang: "x-default", href: loc },
        ],
        images: [
          `/news/${n.slug}/opengraph-image`,
          n.heroImage,
          ...(n.galleryImages || []),
        ].filter(Boolean),
        videos: vid
          ? [
              {
                thumbnailLoc: `https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`,
                title: vid.title,
                description: vid.summary,
                playerLoc: `https://www.youtube-nocookie.com/embed/${vid.videoId}`,
                publicationDate: vid.publishedAt,
              },
            ]
          : undefined,
      };
    }),
    ...updates.map((u) => {
      const loc = `https://wedocharity.com/updates/${u.slug}`;
      return {
        loc,
        lastmod: u.date || "2026-04-05",
        alternates: [
          { hreflang: "en", href: loc },
          { hreflang: "x-default", href: loc },
        ],
        images: u.images && u.images.length > 0 ? u.images : undefined,
      };
    }),
  ];

  return xmlResponse(buildUrlsetXml(entries));
}

import { getBlogs } from "@/lib/contentParser";
import { getPrimaryVideoForContent } from "@/lib/entityNetwork";
import { buildUrlsetXml, xmlResponse, type SitemapUrlEntry } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const blogs = getBlogs();

  const entries: SitemapUrlEntry[] = blogs.map((b) => {
    const loc = `https://wedocharity.com/blog/${b.slug}`;
    const primaryVid = getPrimaryVideoForContent(b.pillarSlug, b.relatedProjectIds, b.slug);

    return {
      loc,
      lastmod: b.updatedAt || b.publishedAt || "2026-04-12",
      alternates: [
        { hreflang: "en", href: loc },
        { hreflang: "x-default", href: loc },
      ],
      images: [
        `/blog/${b.slug}/opengraph-image`,
        b.heroImage,
        ...(b.galleryImages || []),
      ].filter(Boolean),
      videos: primaryVid
        ? [
            {
              thumbnailLoc: `https://i.ytimg.com/vi/${primaryVid.videoId}/hqdefault.jpg`,
              title: primaryVid.title,
              description: primaryVid.summary,
              playerLoc: `https://www.youtube-nocookie.com/embed/${primaryVid.videoId}`,
              publicationDate: primaryVid.publishedAt,
            },
          ]
        : undefined,
    };
  });

  return xmlResponse(buildUrlsetXml(entries));
}

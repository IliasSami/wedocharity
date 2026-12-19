import { getConfig } from "@/lib/contentParser";
import { OFFICIAL_YOUTUBE_VIDEOS } from "@/lib/entityNetwork";
import {
  STATIC_LOCALIZED_BASE_PATHS,
  getCanonicalUrl,
  getHreflangAlternates,
} from "@/lib/i18n/config";
import {
  buildUrlsetXml,
  xmlResponse,
  type SitemapUrlEntry,
} from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

function mapAlternates(basePath: string) {
  const map = getHreflangAlternates(basePath);
  return Object.entries(map).map(([hreflang, href]) => ({ hreflang, href }));
}

export async function GET() {
  const config = getConfig();
  const founderImgs: string[] = (config.founders || [])
    .map((f: any) => f.image)
    .filter(Boolean);

  const staticDates: Record<string, string> = {
    "/": "2026-04-15",
    "/about": "2026-04-10",
    "/about/team": "2026-04-10",
    "/about/partnerships": "2026-04-08",
    "/about/governance": "2026-04-08",
    "/impact": "2026-04-12",
    "/projects": "2026-04-14",
    "/annual-report": "2026-04-15",
    "/dashboard": "2026-04-15",
    "/donate": "2026-04-14",
    "/zakat": "2026-04-11",
    "/apply": "2026-04-09",
    "/apply/micro-grants": "2026-04-09",
    "/volunteer": "2026-04-07",
    "/faq": "2026-04-11",
    "/contact": "2026-04-06",
    "/gallery": "2026-04-13",
    "/blog": "2026-04-15",
    "/news": "2026-04-15",
    "/atlas": "2026-04-14",
    "/privacy": "2026-03-20",
    "/terms": "2026-03-20",
    "/refund": "2026-03-20",
    "/sitemap.html": "2026-04-15",
  };

  const heroVid = OFFICIAL_YOUTUBE_VIDEOS[0];
  const entries: SitemapUrlEntry[] = STATIC_LOCALIZED_BASE_PATHS.map((bp) => ({
    loc: getCanonicalUrl(bp, "en"),
    lastmod: staticDates[bp] || "2026-04-12",
    alternates: mapAlternates(bp),
    images:
      bp === "/"
        ? ["/wedocharity_og_cover_branded.jpg", "/projects/project-18/122233984802572098.webp"]
        : bp === "/about/team"
        ? founderImgs
        : undefined,
    videos:
      bp === "/"
        ? [
            {
              thumbnailLoc: `https://i.ytimg.com/vi/${heroVid.videoId}/hqdefault.jpg`,
              title: heroVid.title,
              description: heroVid.summary,
              playerLoc: `https://www.youtube-nocookie.com/embed/${heroVid.videoId}`,
              publicationDate: heroVid.publishedAt,
            },
          ]
        : undefined,
  }));

  entries.push({
    loc: "https://wedocharity.com/updates",
    lastmod: "2026-04-05",
    alternates: [
      { hreflang: "en", href: "https://wedocharity.com/updates" },
      { hreflang: "x-default", href: "https://wedocharity.com/updates" },
    ],
  });

  return xmlResponse(buildUrlsetXml(entries));
}

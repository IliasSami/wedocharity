export interface SitemapAlternate {
  hreflang: string;
  href: string;
}

export interface SitemapVideo {
  thumbnailLoc: string;
  title: string;
  description: string;
  playerLoc?: string;
  contentLoc?: string;
  publicationDate?: string;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  alternates?: SitemapAlternate[];
  images?: string[];
  videos?: SitemapVideo[];
}

export function escapeXml(raw: string): string {
  return String(raw || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function toAbsoluteSiteAsset(src: string): string {
  if (!src) return "https://wedocharity.com/wedocharity_og_cover_branded.jpg";
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `https://wedocharity.com${src.startsWith("/") ? src : `/${src}`}`;
}

export function buildSitemapIndexXml(
  sitemaps: Array<{ loc: string; lastmod: string }>
): string {
  const items = sitemaps
    .map(
      (s) => `  <sitemap>
    <loc>${escapeXml(s.loc)}</loc>
    <lastmod>${escapeXml(s.lastmod)}</lastmod>
  </sitemap>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

export function buildUrlsetXml(entries: SitemapUrlEntry[]): string {
  const hasXhtml = entries.some((e) => e.alternates && e.alternates.length > 0);
  const hasImages = entries.some((e) => e.images && e.images.length > 0);
  const hasVideos = entries.some((e) => e.videos && e.videos.length > 0);

  const namespaces = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    hasXhtml ? 'xmlns:xhtml="http://www.w3.org/1999/xhtml"' : "",
    hasImages ? 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : "",
    hasVideos ? 'xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"' : "",
  ]
    .filter(Boolean)
    .join("\n        ");

  const body = entries
    .map((entry) => {
      const altXml = (entry.alternates || [])
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(
              alt.hreflang
            )}" href="${escapeXml(alt.href)}" />`
        )
        .join("\n");

      const imgXml = Array.from(new Set(entry.images || []))
        .slice(0, 50)
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXml(toAbsoluteSiteAsset(img))}</image:loc>
    </image:image>`
        )
        .join("\n");

      const vidXml = (entry.videos || [])
        .slice(0, 5)
        .map((v) => {
          const locLine = v.playerLoc
            ? `      <video:player_loc>${escapeXml(v.playerLoc)}</video:player_loc>`
            : v.contentLoc
            ? `      <video:content_loc>${escapeXml(v.contentLoc)}</video:content_loc>`
            : "";
          const pubLine = v.publicationDate
            ? `\n      <video:publication_date>${escapeXml(v.publicationDate)}</video:publication_date>`
            : "";
          return `    <video:video>
      <video:thumbnail_loc>${escapeXml(toAbsoluteSiteAsset(v.thumbnailLoc))}</video:thumbnail_loc>
      <video:title>${escapeXml(v.title)}</video:title>
      <video:description>${escapeXml(v.description.slice(0, 2000))}</video:description>
${locLine}${pubLine}
    </video:video>`;
        })
        .join("\n");

      const parts = [
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
        altXml,
        imgXml,
        vidXml,
      ].filter(Boolean);

      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset ${namespaces}>
${body}
</urlset>
`;
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

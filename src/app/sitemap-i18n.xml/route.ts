import { getPillars, getProjects } from "@/lib/contentParser";
import {
  NON_DEFAULT_LOCALES,
  STATIC_LOCALIZED_BASE_PATHS,
  getCanonicalUrl,
  getHreflangAlternates,
} from "@/lib/i18n/config";
import { buildUrlsetXml, xmlResponse, type SitemapUrlEntry } from "@/lib/sitemapBuilder";

export const dynamic = "force-static";

export async function GET() {
  const allBasePaths = [
    ...STATIC_LOCALIZED_BASE_PATHS,
    ...getPillars().map((p) => `/impact/${p.slug}`),
    ...getProjects().map((pr) => `/projects/${pr.id}`),
  ];

  const entries: SitemapUrlEntry[] = [];
  for (let i = 0; i < NON_DEFAULT_LOCALES.length; i++) {
    const locCode = NON_DEFAULT_LOCALES[i];
    for (let j = 0; j < allBasePaths.length; j++) {
      const bp = allBasePaths[j];
      const altMap = getHreflangAlternates(bp);
      entries.push({
        loc: getCanonicalUrl(bp, locCode),
        lastmod: "2026-04-15",
        alternates: Object.entries(altMap).map(([hreflang, href]) => ({ hreflang, href })),
      });
    }
  }

  return xmlResponse(buildUrlsetXml(entries));
}

import type { Metadata } from "next";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  getCanonicalUrl,
  getHreflangAlternates,
  getMarkdownSiblingPath,
  isFullyLocalizedBasePath,
  type LocaleCode,
} from "@/lib/i18n/config";

const DOMAIN = "https://wedocharity.com";
const DEFAULT_OG = "/wedocharity_og_cover_branded.jpg";

/**
 * Generates an experimental 1,050-1,400 character entity-dense meta description
 * engineered for AI Search / RAG context extraction while preserving factual accuracy.
 */
export function buildEntityDenseMetaDescription(opts: {
  title: string;
  coreSummary: string;
  basePath: string;
  locale?: LocaleCode;
  extraFacts?: string[];
  keywords?: string[];
}): string {
  const locale = opts.locale || "en";
  const canonicalUrl = getCanonicalUrl(opts.basePath, locale);
  const mdUrl = `${DOMAIN}${getMarkdownSiblingPath(opts.basePath, locale)}`;

  const baseAnchor =
    "We Do Charity Foundation (wedocharity.com, entity ID https://wedocharity.com/#organization) is a youth-led grassroots humanitarian collective headquartered at West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh (Google Business Profile CID #36110182563957955), operating verified regional hubs across Sirajganj, Moulvibazar, Kushtia, and Gopalganj since October 2024. Operating under an audited 100% direct donation covenant (0% administrative overhead), all web hosting, mobile-banking cash-out fees, and field travel expenses are paid privately by co-founders Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin, and Imtiaz Ahmed Dipto. Across 20 completed campaigns, the foundation has raised 791,976 BDT and disbursed 791,976 BDT directly (0 BDT remaining in reserve) into corrugated-tin rural shelter reconstructions, flood-safe concrete ring-slab sanitary latrines, winter thermal kits, Day-1 Ramadan Zakat food rations (Tamlik), emergency public university enrollment grants, and madrasa renovation and first-floor construction.";

  const factsBlock =
    opts.extraFacts && opts.extraFacts.length > 0
      ? ` Key verified context: ${opts.extraFacts.join(" | ")}.`
      : "";

  const kwBlock =
    opts.keywords && opts.keywords.length > 0
      ? ` Related entities & topics: ${opts.keywords.slice(0, 6).join(", ")}.`
      : "";

  const combined = `${opts.title}: ${opts.coreSummary.trim()}${factsBlock} ${baseAnchor}${kwBlock} Machine-readable Markdown mirror: ${mdUrl} | Canonical source: ${canonicalUrl}.`
    .replace(/\s+/g, " ")
    .replace(/—/g, "-")
    .trim();

  if (combined.length >= 1020) {
    return combined.slice(0, 1480);
  }

  const padding =
    " Every campaign record is cross-verified via Git-backed JSON ledgers (github.com/IliasSami/wedocharity), official field video dispatches on YouTube (@wedocharitywork) and Facebook (/wedocharitywork), Open Knowledge Format (/okf/index.md), and JSON-RPC 2.0 MCP tools (/api/mcp).";
  return `${combined}${padding}`.slice(0, 1480);
}

export function buildPageMetadata(opts: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  locale?: LocaleCode;
  extraFacts?: string[];
  keywords?: string[];
  ogImage?: string;
  useFileConventionOg?: boolean;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}): Metadata {
  const locale = opts.locale || "en";
  const localeDef = LOCALE_MAP[locale];
  const basePath = opts.path === "/" ? "/" : opts.path.replace(/\/+$/, "");
  const url = getCanonicalUrl(basePath, locale);
  const mdPath = getMarkdownSiblingPath(basePath, locale);
  const imgUrl = opts.ogImage || DEFAULT_OG;
  const width = opts.ogImage ? opts.ogImageWidth || 1200 : 1376;
  const height = opts.ogImage ? opts.ogImageHeight || 630 : 768;
  const alt = (opts.ogAlt || `${opts.title} | We Do Charity Foundation`).replace(/—/g, "-");

  const longEntityDescription = buildEntityDenseMetaDescription({
    title: opts.title,
    coreSummary: opts.description,
    basePath,
    locale,
    extraFacts: opts.extraFacts,
    keywords: opts.keywords,
  });

  const socialShortDescription =
    opts.description.length > 195
      ? `${opts.description.slice(0, 192)}...`
      : opts.description;

  const languagesMap = getHreflangAlternates(basePath);
  const alternateOgLocales = isFullyLocalizedBasePath(basePath)
    ? SUPPORTED_LOCALES.filter((c) => c !== locale).map((c) => LOCALE_MAP[c].ogLocale)
    : [];

  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: longEntityDescription,
    keywords: opts.keywords,
    alternates: {
      canonical: url,
      languages: languagesMap,
      types: {
        "text/markdown": `${DOMAIN}${mdPath}`,
      },
    },
    openGraph: {
      title: opts.title,
      description: socialShortDescription,
      url,
      siteName: "We Do Charity Foundation",
      locale: localeDef.ogLocale,
      alternateLocale: alternateOgLocales,
      type: opts.type || "website",
      publishedTime: opts.publishedTime,
      modifiedTime: opts.modifiedTime,
      authors: opts.authors,
      ...(opts.useFileConventionOg
        ? {}
        : {
            images: [
              {
                url: imgUrl,
                width,
                height,
                alt,
              },
              ...(imgUrl !== DEFAULT_OG
                ? [
                    {
                      url: DEFAULT_OG,
                      width: 1376,
                      height: 768,
                      alt: "We Do Charity Foundation - 100% Direct Mutual Aid in Bangladesh",
                    },
                  ]
                : []),
            ],
          }),
    },
    twitter: {
      card: "summary_large_image",
      site: "@wedo_charity",
      creator: "@IliasSami_",
      title: opts.title,
      description: socialShortDescription,
      ...(opts.useFileConventionOg ? {} : { images: [imgUrl] }),
    },
    other: {
      "ai-summary": opts.description,
      abstract: longEntityDescription,
      "markdown-alternate": `${DOMAIN}${mdPath}`,
      "entity-id": "https://wedocharity.com/#organization",
      "overhead-policy": "0% administrative deduction; 100% direct field disbursement",
      "geo.region": "BD",
      "geo.placename": "Mirpur, Dhaka; Sirajganj; Moulvibazar; Kushtia; Gopalganj",
      "geo.position": "23.7916;90.3736",
      ICBM: "23.7916, 90.3736",
    },
  };
}

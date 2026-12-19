import type { Metadata } from "next";

const DOMAIN = "https://wedocharity.com";
const DEFAULT_OG = "/wedocharity_og_cover_branded.jpg";

export function buildPageMetadata(opts: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}): Metadata {
  const url = `${DOMAIN}${opts.path === "/" ? "" : opts.path}`;
  const imgUrl = opts.ogImage || DEFAULT_OG;
  const width = opts.ogImage ? opts.ogImageWidth || 1200 : 1376;
  const height = opts.ogImage ? opts.ogImageHeight || 630 : 768;
  const alt = opts.ogAlt || `${opts.title} | We Do Charity Foundation`;

  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: {
      canonical: url,
      types: {
        "text/markdown": `${DOMAIN}/api/markdown?originalPath=${encodeURIComponent(opts.path)}`,
      },
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: "We Do Charity Foundation",
      locale: "en_US",
      type: opts.type || "website",
      publishedTime: opts.publishedTime,
      modifiedTime: opts.modifiedTime,
      authors: opts.authors,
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
                alt: "We Do Charity Foundation 100% Direct Mutual Aid",
              },
            ]
          : []),
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@wedo_charity",
      creator: "@IliasSami_",
      title: opts.title,
      description: opts.description,
      images: [imgUrl],
    },
    other: {
      "geo.region": "BD",
      "geo.placename": "Mirpur, Dhaka; Sirajganj; Moulvibazar; Kushtia; Gopalganj",
      "geo.position": "23.7916;90.3736",
      ICBM: "23.7916, 90.3736",
    },
  };
}

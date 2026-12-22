import { getConfig, getProjects, getPillars, getGlobalStats } from "@/lib/contentParser";
import { Project } from "@/types/project";
import { BlogArticle, ImpactPillar, NewsItem } from "@/types/content";
import { LOCALE_MAP, localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getSiteDictionary, getLocalizedPillar, getLocalizedProject } from "@/lib/i18n/dictionaries";
import {
  OFFICIAL_ENTITY_PROFILES,
  OFFICIAL_YOUTUBE_VIDEOS,
  getPrimaryVideoForContent,
  getVideosForPillar,
  getVideosForProject,
  getYoutubeEmbedUrl,
  getYoutubeThumbnailUrl,
  getYoutubeWatchUrl,
  type OfficialYoutubeVideo,
} from "@/lib/entityNetwork";

const DOMAIN = "https://wedocharity.com";

function toIsoWithTz(dateStr: string | undefined): string {
  const clean = (dateStr || "2026-04-12").trim();
  if (clean.includes("T")) return clean;
  return `${clean}T00:00:00+06:00`;
}

function parseDates(dateRange: string | undefined): { startDate: string; endDate: string } {
  const defaultStart = "2024-10-01";
  const defaultEnd = "2026-04-01";
  if (!dateRange) return { startDate: defaultStart, endDate: defaultEnd };

  const tokens = dateRange.match(/\b202\d-\d{2}(?:-\d{2})?\b/g);
  if (tokens && tokens.length > 0) {
    const expandStart = (tok: string) => (tok.length === 7 ? `${tok}-01` : tok);
    const expandEnd = (tok: string) => (tok.length === 7 ? `${tok}-28` : tok);
    return {
      startDate: expandStart(tokens[0]),
      endDate: expandEnd(tokens[tokens.length - 1]),
    };
  }

  if (dateRange.toLowerCase().includes("pre-october") && dateRange.includes("2024")) {
    return { startDate: "2024-04-01", endDate: "2024-04-15" };
  }

  const years = dateRange.match(/\b(202\d)\b/g);
  if (years && years.length > 0) {
    const startYear = years[0];
    const endYear = years[years.length - 1];
    return {
      startDate: `${startYear}-01-01`,
      endDate: `${endYear}-12-31`,
    };
  }
  return { startDate: defaultStart, endDate: defaultEnd };
}

function toAbsoluteUrl(pathOrUrl: string | undefined): string {
  if (!pathOrUrl) return `${DOMAIN}/wedocharity_og_cover_branded.jpg`;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  return `${DOMAIN}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

function resolveAuthorRef(authorName: string | undefined) {
  const low = (authorName || "").toLowerCase();
  if (low.includes("ilias") || low.includes("sami")) {
    return { "@id": `${DOMAIN}/#person-ilias-ahmed` };
  }
  if (low.includes("rabby") || low.includes("rabbi")) {
    return { "@id": `${DOMAIN}/#person-rabbi-miah` };
  }
  if (low.includes("mahin") || low.includes("mutasim")) {
    return { "@id": `${DOMAIN}/#person-mutasim-billah` };
  }
  if (low.includes("dipto") || low.includes("imtiaz")) {
    return { "@id": `${DOMAIN}/#person-imtiaz-ahmed` };
  }
  return { "@id": `${DOMAIN}/#organization` };
}

function buildVideoNode(video: OfficialYoutubeVideo) {
  return {
    "@type": "VideoObject",
    "@id": `${DOMAIN}/#yt-video-${video.videoId}`,
    name: video.title,
    description: video.summary,
    uploadDate: `${video.publishedAt}T12:00:00+06:00`,
    thumbnailUrl: [getYoutubeThumbnailUrl(video.videoId)],
    contentUrl: getYoutubeWatchUrl(video.videoId, video.kind),
    embedUrl: getYoutubeEmbedUrl(video.videoId),
    publisher: { "@id": `${DOMAIN}/#organization` },
    inLanguage: ["en", "bn"],
  };
}

export function getCoreBlock() {
  const siteData = getConfig();
  const pillars = getPillars();

  const orgNode = {
    "@type": "NGO",
    "@id": `${DOMAIN}/#organization`,
    name: siteData.organizationName || "We Do Charity Foundation",
    alternateName: ["We Do Charity", "WeDoCharity", "We Do Charity Foundation"],
    url: `${DOMAIN}/`,
    logo: { "@id": `${DOMAIN}/#logo` },
    image: [
      { "@id": `${DOMAIN}/#logo` },
      `${DOMAIN}/brand/wedocharity-cover-dark.png`,
      `${DOMAIN}/wedocharity_og_cover_branded.jpg`,
    ],
    description: siteData.mission,
    foundingDate: "2024-10",
    nonprofitStatus: "Nonprofit",
    slogan: "Charity does not decrease wealth.",
    telephone: siteData.contact?.phone || OFFICIAL_ENTITY_PROFILES.hqPhone,
    email: OFFICIAL_ENTITY_PROFILES.hqEmail,
    hasMap: OFFICIAL_ENTITY_PROFILES.gbpCidUrl,
    publishingPrinciples: `${DOMAIN}/about/governance`,
    ethicsPolicy: `${DOMAIN}/about/governance`,
    actionableFeedbackPolicy: `${DOMAIN}/contact`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteData.contact?.phone || OFFICIAL_ENTITY_PROFILES.hqPhone,
      email: OFFICIAL_ENTITY_PROFILES.hqEmail,
      contactType: "donor and community support",
      areaServed: "BD",
      availableLanguage: ["en", "bn", "ar", "es", "fr", "zh-Hans", "hi", "pt"],
    },
    knowsAbout: [
      ...pillars.map((p) => p.title),
      "100% Direct Donation Mutual Aid",
      "Zero-Overhead Non-Profit Governance",
      "Zakat Distribution in Bangladesh",
      "Rural Sanitary Latrine Construction",
      "Climate-Resilient Homestead Reconstruction",
    ],
    sameAs: Array.from(
      new Set(
        [
          OFFICIAL_ENTITY_PROFILES.facebookPage,
          OFFICIAL_ENTITY_PROFILES.youtubeHandle,
          OFFICIAL_ENTITY_PROFILES.youtubeChannelUrl,
          OFFICIAL_ENTITY_PROFILES.gbpCidUrl,
          OFFICIAL_ENTITY_PROFILES.linkedinCompany,
          OFFICIAL_ENTITY_PROFILES.twitterProfile,
          OFFICIAL_ENTITY_PROFILES.githubLedgerRepo,
          siteData.socials?.facebook,
          siteData.socials?.linkedin,
          siteData.socials?.twitter,
        ].filter(Boolean)
      )
    ),
    address: {
      "@type": "PostalAddress",
      streetAddress: "West Shewrapara, Mirpur 271",
      addressLocality: "Dhaka",
      postalCode: "1216",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.7916,
      longitude: 90.3736,
    },
    areaServed: [
      { "@id": `${DOMAIN}/#place-sirajganj` },
      { "@id": `${DOMAIN}/#place-moulvibazar` },
      { "@id": `${DOMAIN}/#place-kushtia` },
      { "@id": `${DOMAIN}/#place-gopalganj` },
      { "@id": `${DOMAIN}/#place-dhaka` },
    ],
    founder: (siteData.founders || []).map((f: any) => ({
      "@id": `${DOMAIN}/#person-${f.id}`,
    })),
    potentialAction: {
      "@type": "DonateAction",
      "@id": `${DOMAIN}/#donate-action`,
      name: "Contribute 100% Directly to We Do Charity",
      recipient: { "@id": `${DOMAIN}/#organization` },
      target: `${DOMAIN}/donate`,
    },
  };

  const logoNode = {
    "@type": "ImageObject",
    "@id": `${DOMAIN}/#logo`,
    url: `${DOMAIN}/brand/wedocharity-logo-light.png`,
    contentUrl: `${DOMAIN}/brand/wedocharity-logo-light.png`,
    width: 500,
    height: 500,
    caption: "We Do Charity Foundation Official Wordmark",
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${DOMAIN}/#website`,
    url: `${DOMAIN}/`,
    name: "We Do Charity Foundation",
    publisher: { "@id": `${DOMAIN}/#organization` },
    inLanguage: ["en", "bn", "ar", "es", "fr", "zh-Hans", "hi", "pt"],
  };

  const founderNodes = (siteData.founders || []).map((f: any) => {
    const extraSameAs =
      f.id === "ilias-ahmed"
        ? ["https://iliassami.com", "https://iliassami.com/about", "https://github.com/IliasSami"]
        : [];
    return {
      "@type": "Person",
      "@id": `${DOMAIN}/#person-${f.id}`,
      name: f.name,
      alternateName: f.id === "ilias-ahmed" ? "Ilias Sami" : undefined,
      jobTitle: f.title,
      image: toAbsoluteUrl(f.image),
      description: f.description,
      url: f.id === "ilias-ahmed" ? "https://iliassami.com/about" : `${DOMAIN}/about/team`,
      sameAs: Array.from(new Set([...Object.values(f.socials || {}), ...extraSameAs].filter(Boolean))),
      worksFor: { "@id": `${DOMAIN}/#organization` },
    };
  });

  const placeNodes = [
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-sirajganj`,
      name: "Sirajganj District, Rajshahi Division, Bangladesh",
      address: { "@type": "PostalAddress", addressLocality: "Sirajganj", addressRegion: "Rajshahi Division", addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: 24.4534, longitude: 89.7007 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-moulvibazar`,
      name: "Moulvibazar District, Sylhet Division, Bangladesh",
      address: { "@type": "PostalAddress", addressLocality: "Moulvibazar", addressRegion: "Sylhet Division", addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: 24.4829, longitude: 91.7774 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-kushtia`,
      name: "Kushtia District, Khulna Division, Bangladesh",
      address: { "@type": "PostalAddress", addressLocality: "Kushtia", addressRegion: "Khulna Division", addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: 23.9013, longitude: 89.1204 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-gopalganj`,
      name: "Gopalganj District, Dhaka Division, Bangladesh",
      address: { "@type": "PostalAddress", addressLocality: "Gopalganj", addressRegion: "Dhaka Division", addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: 23.0051, longitude: 89.8266 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-dhaka`,
      name: "Mirpur, Dhaka, Bangladesh",
      hasMap: OFFICIAL_ENTITY_PROFILES.gbpCidUrl,
      address: { "@type": "PostalAddress", streetAddress: "West Shewrapara, Mirpur 271", addressLocality: "Dhaka", postalCode: "1216", addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: 23.7916, longitude: 90.3736 },
    },
  ];

  return [orgNode, logoNode, websiteNode, ...founderNodes, ...placeNodes];
}

function makeBreadcrumbs(pagePath: string, trail: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}${pagePath}#breadcrumb`,
    itemListElement: trail.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${DOMAIN}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function getHomeSchema(locale: LocaleCode = "en") {
  const core = getCoreBlock();
  const dict = getSiteDictionary(locale);
  const pillars = getPillars().map((p) => getLocalizedPillar(p, locale));
  const featuredVideos = OFFICIAL_YOUTUBE_VIDEOS.slice(0, 3).map(buildVideoNode);
  const localPath = localizeHref("/", locale);
  const pageUrl = localPath === "/" ? `${DOMAIN}/` : `${DOMAIN}${localPath}`;
  const webpage = {
    "@type": "WebPage",
    "@id": `${pageUrl === `${DOMAIN}/` ? DOMAIN : pageUrl}/#webpage`.replace("//#", "/#"),
    url: pageUrl,
    name: dict.pages.home.metaTitle,
    description: dict.pages.home.lead,
    inLanguage: LOCALE_MAP[locale].htmlLang,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/#organization` },
    primaryImageOfPage: { "@id": `${DOMAIN}/#logo` },
    video: featuredVideos.map((v) => ({ "@id": v["@id"] })),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1"],
    },
  };
  const pillarCatalog = {
    "@type": "ItemList",
    "@id": `${pageUrl === `${DOMAIN}/` ? DOMAIN : pageUrl}#impact-pillars`,
    name: dict.pages.home.pillarsTitle,
    numberOfItems: pillars.length,
    itemListElement: pillars.map((p, idx) => {
      const pHref = localizeHref(`/impact/${p.slug}`, locale);
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "WebPage",
          "@id": `${DOMAIN}${pHref}#webpage`,
          name: p.title,
          url: `${DOMAIN}${pHref}`,
        },
      };
    }),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [...core, webpage, pillarCatalog, ...featuredVideos],
  };
}

export function getAboutSchema(locale: LocaleCode = "en") {
  const core = getCoreBlock();
  const dict = getSiteDictionary(locale);
  const localPath = localizeHref("/about", locale);
  const homePath = localizeHref("/", locale);
  const webpage = {
    "@type": "AboutPage",
    "@id": `${DOMAIN}${localPath}#webpage`,
    url: `${DOMAIN}${localPath}`,
    name: dict.pages.about.metaTitle,
    description: dict.pages.about.lead,
    inLanguage: LOCALE_MAP[locale].htmlLang,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/#organization` },
    mainEntity: { "@id": `${DOMAIN}/#organization` },
    breadcrumb: { "@id": `${DOMAIN}${localPath}#breadcrumb` },
  };
  const breadcrumb = makeBreadcrumbs(localPath, [
    { name: dict.ui.brandName, path: homePath },
    { name: dict.ui.nav.about, path: localPath },
  ]);
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getGenericWebPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  locale?: LocaleCode;
  inLanguage?: string;
  pageType?: "WebPage" | "CollectionPage" | "ProfilePage" | "ContactPage" | "AboutPage";
  trail: Array<{ name: string; path: string }>;
  extraNodes?: Record<string, unknown>[];
}) {
  const core = getCoreBlock();
  const locale = opts.locale || "en";
  const localPath = localizeHref(opts.path, locale);
  const pType = opts.pageType || "WebPage";
  const webpage = {
    "@type": pType,
    "@id": `${DOMAIN}${localPath}#webpage`,
    url: `${DOMAIN}${localPath}`,
    name: opts.title,
    description: opts.description,
    inLanguage: opts.inLanguage || LOCALE_MAP[locale].htmlLang,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/#organization` },
    ...(pType === "ProfilePage" || pType === "AboutPage"
      ? { mainEntity: { "@id": `${DOMAIN}/#organization` } }
      : {}),
    breadcrumb: { "@id": `${DOMAIN}${localPath}#breadcrumb` },
  };
  const localizedTrail = opts.trail.map((t) => ({
    name: t.name,
    path: localizeHref(t.path, locale),
  }));
  const breadcrumb = makeBreadcrumbs(localPath, localizedTrail);
  return {
    "@context": "https://schema.org",
    "@graph": [...core, webpage, breadcrumb, ...(opts.extraNodes || [])],
  };
}

export function getPillarSchema(pillar: ImpactPillar, locale: LocaleCode = "en") {
  const locPillar = getLocalizedPillar(pillar, locale);
  const basePath = `/impact/${pillar.slug}`;
  const localPath = localizeHref(basePath, locale);
  const videos = getVideosForPillar(pillar.slug).slice(0, 2).map(buildVideoNode);
  return getGenericWebPageSchema({
    path: basePath,
    locale,
    title: `${locPillar.title} | We Do Charity`,
    description: locPillar.summary,
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Impact", path: "/impact" },
      { name: locPillar.shortTitle, path: basePath },
    ],
    extraNodes: [
      {
        "@type": "Service",
        "@id": `${DOMAIN}${localPath}#pillar`,
        name: locPillar.title,
        description: locPillar.summary,
        inLanguage: LOCALE_MAP[locale].htmlLang,
        provider: { "@id": `${DOMAIN}/#organization` },
        areaServed: { "@type": "Country", name: "Bangladesh" },
        url: `${DOMAIN}${localPath}`,
        subjectOf: pillar.projectIds.map((pid) => ({
          "@id": `${DOMAIN}/projects/${pid}#event`,
        })),
      },
      ...videos,
    ],
  });
}

export function getAnnualReportSchema(locale: LocaleCode = "en") {
  const stats = getGlobalStats();
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/annual-report",
    locale,
    title: dict.pages.annualReport.metaTitle,
    description: dict.pages.annualReport.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.annualReport.h1, path: "/annual-report" },
    ],
    extraNodes: [
      {
        "@type": "Dataset",
        "@id": `${DOMAIN}/annual-report#dataset`,
        name: "We Do Charity Foundation Audited Campaign Ledger (2024-2026)",
        description: `Complete financial dataset covering ${stats.completed_projects || 20} mutual aid campaigns (${stats.total_raised || 791976} BDT raised, ${stats.total_spent || 791976} BDT disbursed, 0 BDT reserve, 0 BDT administrative deductions).`,
        url: `${DOMAIN}/annual-report`,
        creator: { "@id": `${DOMAIN}/#organization` },
        license: "https://creativecommons.org/licenses/by/4.0/",
        temporalCoverage: "2024-10/2026-12",
        spatialCoverage: { "@type": "Place", name: "Bangladesh" },
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${DOMAIN}/api/knowledge-graph`,
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/markdown",
            contentUrl: `${DOMAIN}/llms-full.txt`,
          },
        ],
      },
    ],
  });
}

export function getDashboardSchema(locale: LocaleCode = "en") {
  const stats = getGlobalStats();
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/dashboard",
    locale,
    title: dict.pages.dashboard.metaTitle,
    description: dict.pages.dashboard.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.dashboard.h1, path: "/dashboard" },
    ],
    extraNodes: [
      {
        "@type": "Dataset",
        "@id": `${DOMAIN}/dashboard#ledger-dataset`,
        name: "We Do Charity Live Financial Transparency Ledger",
        description: `Live reconciliation across ${stats.completed_projects || 20} verified mutual aid campaigns (${stats.total_raised || 791976} BDT raised, ${stats.total_spent || 791976} BDT disbursed, 0 BDT reserve, 0% overhead).`,
        url: `${DOMAIN}/dashboard`,
        creator: { "@id": `${DOMAIN}/#organization` },
        license: "https://creativecommons.org/licenses/by/4.0/",
      },
    ],
  });
}

export function getAtlasSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/atlas",
    locale,
    title: dict.pages.atlas.metaTitle,
    description: dict.pages.atlas.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.atlas.h1, path: "/atlas" },
    ],
    extraNodes: [
      {
        "@type": "WebApplication",
        "@id": `${DOMAIN}/atlas#app`,
        name: "We Do Charity Spatial Impact & Knowledge Atlas",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        url: `${DOMAIN}/atlas`,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: { "@id": `${DOMAIN}/#organization` },
      },
    ],
  });
}

export function getBlogPostingSchema(article: BlogArticle) {
  const core = getCoreBlock();
  const path = `/blog/${article.slug}`;
  const imageUrl = toAbsoluteUrl(article.heroImage);
  const matchedVideo = getPrimaryVideoForContent(
    article.pillarSlug,
    article.relatedProjectIds,
    article.slug
  );
  const videoNode = buildVideoNode(matchedVideo);

  const primaryImageNode = {
    "@type": "ImageObject",
    "@id": `${DOMAIN}${path}#primaryimage`,
    url: imageUrl,
    contentUrl: imageUrl,
    caption: article.heroAlt,
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}${path}#webpage`,
    url: `${DOMAIN}${path}`,
    name: article.title,
    description: article.excerpt,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    primaryImageOfPage: { "@id": `${DOMAIN}${path}#primaryimage` },
    breadcrumb: { "@id": `${DOMAIN}${path}#breadcrumb` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "section[aria-label='Executive summary'] p"],
    },
  };

  const wordCount = article.content ? article.content.split(/\s+/).length : undefined;

  const blogNode = {
    "@type": "BlogPosting",
    "@id": `${DOMAIN}${path}#article`,
    mainEntityOfPage: { "@id": `${DOMAIN}${path}#webpage` },
    isPartOf: [
      { "@id": `${DOMAIN}/#website` },
      { "@id": `${DOMAIN}/impact/${article.pillarSlug}#webpage` },
    ],
    headline: article.title,
    alternativeHeadline: article.subtitle,
    description: article.excerpt,
    abstract: article.directAnswer,
    datePublished: toIsoWithTz(article.publishedAt),
    dateModified: toIsoWithTz(article.updatedAt || article.publishedAt),
    wordCount,
    author: resolveAuthorRef(article.author),
    publisher: { "@id": `${DOMAIN}/#organization` },
    image: [{ "@id": `${DOMAIN}${path}#primaryimage` }],
    video: { "@id": videoNode["@id"] },
    articleSection: article.clusterLabel,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
    about: [
      { "@id": `${DOMAIN}/impact/${article.pillarSlug}#pillar` },
      ...article.relatedProjectIds.map((pid) => ({
        "@id": `${DOMAIN}/projects/${pid}#event`,
      })),
    ],
    mentions: [
      ...article.relatedBlogSlugs.map((bs) => ({
        "@type": "BlogPosting",
        "@id": `${DOMAIN}/blog/${bs}#article`,
        url: `${DOMAIN}/blog/${bs}`,
      })),
      ...article.relatedNewsSlugs.map((ns) => ({
        "@type": "NewsArticle",
        "@id": `${DOMAIN}/news/${ns}#newsarticle`,
        url: `${DOMAIN}/news/${ns}`,
      })),
    ],
    citation: (article.citations || []).map((c) => ({
      "@type": "CreativeWork",
      name: c.title,
      publisher: { "@type": "Organization", name: c.publisher },
      datePublished: c.year,
      ...(c.url ? { url: c.url } : {}),
    })),
    inLanguage: "en",
  };

  const breadcrumb = makeBreadcrumbs(path, [
    { name: "Home", path: "/" },
    { name: "Research Hub", path: "/blog" },
    { name: article.clusterLabel, path: `/impact/${article.pillarSlug}` },
    { name: article.title, path },
  ]);

  return {
    "@context": "https://schema.org",
    "@graph": [...core, primaryImageNode, webpage, blogNode, videoNode, breadcrumb],
  };
}

export function getNewsArticleSchema(item: NewsItem) {
  const core = getCoreBlock();
  const path = `/news/${item.slug}`;
  const imageUrl = toAbsoluteUrl(item.heroImage);
  const matchedVideo = getPrimaryVideoForContent(
    item.pillarSlug,
    item.relatedProjectIds,
    item.slug
  );
  const videoNode = buildVideoNode(matchedVideo);

  const primaryImageNode = {
    "@type": "ImageObject",
    "@id": `${DOMAIN}${path}#primaryimage`,
    url: imageUrl,
    contentUrl: imageUrl,
    caption: item.heroAlt,
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}${path}#webpage`,
    url: `${DOMAIN}${path}`,
    name: item.title,
    description: item.excerpt,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    primaryImageOfPage: { "@id": `${DOMAIN}${path}#primaryimage` },
    breadcrumb: { "@id": `${DOMAIN}${path}#breadcrumb` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "section[aria-label='Dispatch summary'] p"],
    },
  };

  const newsNode = {
    "@type": "NewsArticle",
    "@id": `${DOMAIN}${path}#newsarticle`,
    mainEntityOfPage: { "@id": `${DOMAIN}${path}#webpage` },
    isPartOf: [
      { "@id": `${DOMAIN}/#website` },
      { "@id": `${DOMAIN}/impact/${item.pillarSlug}#webpage` },
    ],
    headline: item.title,
    alternativeHeadline: item.subtitle,
    description: item.excerpt,
    abstract: item.directSummary,
    datePublished: toIsoWithTz(item.publishedAt),
    dateModified: toIsoWithTz(item.updatedAt || item.publishedAt),
    dateline: item.dateline,
    author: resolveAuthorRef(item.author),
    publisher: { "@id": `${DOMAIN}/#organization` },
    image: [{ "@id": `${DOMAIN}${path}#primaryimage` }],
    video: { "@id": videoNode["@id"] },
    articleSection: item.category,
    keywords: [item.primaryKeyword, ...item.secondaryKeywords].join(", "),
    about: [
      { "@id": `${DOMAIN}/impact/${item.pillarSlug}#pillar` },
      ...item.relatedProjectIds.map((pid) => ({
        "@id": `${DOMAIN}/projects/${pid}#event`,
      })),
    ],
    mentions: item.relatedBlogSlugs.map((bs) => ({
      "@type": "BlogPosting",
      "@id": `${DOMAIN}/blog/${bs}#article`,
      url: `${DOMAIN}/blog/${bs}`,
    })),
    inLanguage: "en",
  };

  const breadcrumb = makeBreadcrumbs(path, [
    { name: "Home", path: "/" },
    { name: "Newsroom", path: "/news" },
    { name: item.title, path },
  ]);

  return {
    "@context": "https://schema.org",
    "@graph": [...core, primaryImageNode, webpage, newsNode, videoNode, breadcrumb],
  };
}

export function getContactSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/contact",
    locale,
    title: dict.pages.contact.metaTitle,
    description: dict.pages.contact.lead,
    pageType: "ContactPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.contact.h1, path: "/contact" },
    ],
  });
}

function getProjectsItemList(projects: Project[], locale: LocaleCode = "en") {
  const listPath = localizeHref("/projects", locale);
  return {
    "@type": "ItemList",
    "@id": `${DOMAIN}${listPath}#list`,
    name: "Verified Mutual Aid Campaigns by We Do Charity",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => {
      const pHref = localizeHref(`/projects/${p.id}`, locale);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "WebPage",
          "@id": `${DOMAIN}${pHref}#webpage`,
          name: p.name,
          url: `${DOMAIN}${pHref}`,
        },
      };
    }),
  };
}

export function getProjectsListSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  return getGenericWebPageSchema({
    path: "/projects",
    locale,
    title: dict.pages.projectsHub.metaTitle,
    description: dict.pages.projectsHub.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.projects, path: "/projects" },
    ],
    extraNodes: [getProjectsItemList(projects, locale)],
  });
}

export function getProjectDetailSchema(project: Project, locale: LocaleCode = "en") {
  const core = getCoreBlock();
  const locProj = getLocalizedProject(project, locale);
  const basePath = `/projects/${project.id}`;
  const path = localizeHref(basePath, locale);
  const { startDate, endDate } = parseDates(project.date_range);
  const photo = project.images?.find((img) => !/\.(mp4|mov)$/i.test(img)) || project.images?.[0];
  const imageUrl = toAbsoluteUrl(photo);
  const videos = getVideosForProject(project.id).slice(0, 1).map(buildVideoNode);

  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}${path}#webpage`,
    url: `${DOMAIN}${path}`,
    name: `${locProj.name} | We Do Charity`,
    description: locProj.outcome || locProj.need,
    inLanguage: LOCALE_MAP[locale].htmlLang,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/projects/${project.id}#event` },
    breadcrumb: { "@id": `${DOMAIN}${path}#breadcrumb` },
  };

  const breadcrumb = makeBreadcrumbs(path, [
    { name: "Home", path: localizeHref("/", locale) },
    { name: "Projects", path: localizeHref("/projects", locale) },
    { name: locProj.name, path },
  ]);

  const geoLower = (project.geography || "").toLowerCase();
  const isPalestine = geoLower.includes("gaza") || geoLower.includes("palestine");
  const placeIdRef = geoLower.includes("sirajganj")
    ? `${DOMAIN}/#place-sirajganj`
    : geoLower.includes("moulvibazar")
      ? `${DOMAIN}/#place-moulvibazar`
      : geoLower.includes("kushtia")
        ? `${DOMAIN}/#place-kushtia`
        : geoLower.includes("gopalganj")
          ? `${DOMAIN}/#place-gopalganj`
          : undefined;
  const isOngoing = String(project.status || "").toUpperCase().includes("ONGOING") && !String(project.status || "").toUpperCase().includes("COMPLETED");

  const eventNode = {
    "@type": "Event",
    "@id": `${DOMAIN}/projects/${project.id}#event`,
    name: locProj.name,
    description: locProj.outcome || locProj.need || "Verified direct-aid campaign in Bangladesh.",
    inLanguage: LOCALE_MAP[locale].htmlLang,
    startDate,
    endDate,
    image: [imageUrl],
    ...(videos[0] ? { subjectOf: { "@id": videos[0]["@id"] } } : {}),
    eventStatus: isOngoing
      ? "https://schema.org/EventScheduled"
      : "https://schema.org/EventCompleted",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
      url: `${DOMAIN}${path}`,
      validFrom: startDate,
    },
    location: placeIdRef
      ? { "@id": placeIdRef }
      : {
          "@type": "Place",
          name: locProj.geography,
          address: {
            "@type": "PostalAddress",
            addressRegion: locProj.geography,
            addressCountry: isPalestine ? "PS" : "BD",
          },
        },
    organizer: { "@id": `${DOMAIN}/#organization` },
    funder: { "@id": `${DOMAIN}/#organization` },
    url: `${DOMAIN}${path}`,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [...core, webpage, breadcrumb, eventNode, ...videos],
  };
}

export function getGallerySchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  const videoNodes = OFFICIAL_YOUTUBE_VIDEOS.slice(0, 6).map(buildVideoNode);
  return getGenericWebPageSchema({
    path: "/gallery",
    locale,
    title: dict.pages.gallery.metaTitle,
    description: dict.pages.gallery.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.gallery.h1, path: "/gallery" },
    ],
    extraNodes: videoNodes,
  });
}

export function getDonateSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  const localDonate = localizeHref("/donate", locale);
  return getGenericWebPageSchema({
    path: "/donate",
    locale,
    title: dict.pages.donate.metaTitle,
    description: dict.pages.donate.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.donate, path: "/donate" },
    ],
    extraNodes: [
      {
        "@type": "DonateAction",
        "@id": `${DOMAIN}${localDonate}#action`,
        recipient: { "@id": `${DOMAIN}/#organization` },
        target: `${DOMAIN}${localDonate}`,
      },
    ],
  });
}

export function getPrivacySchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/privacy",
    locale,
    title: dict.pages.privacy.metaTitle,
    description: dict.pages.privacy.sections[0]?.body || "Privacy Policy",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.privacy.h1, path: "/privacy" },
    ],
  });
}

export function getTermsSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/terms",
    locale,
    title: dict.pages.terms.metaTitle,
    description: dict.pages.terms.sections[0]?.body || "Terms of Service",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.terms.h1, path: "/terms" },
    ],
  });
}

export function getRefundSchema(locale: LocaleCode = "en") {
  const dict = getSiteDictionary(locale);
  return getGenericWebPageSchema({
    path: "/refund",
    locale,
    title: dict.pages.refund.metaTitle,
    description: dict.pages.refund.sections[0]?.body || "Refund Policy",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.refund.h1, path: "/refund" },
    ],
  });
}

export function getStructuredDataSchema() {
  const core = getCoreBlock();
  const projects = getProjects();
  return { "@context": "https://schema.org", "@graph": [...core, getProjectsItemList(projects)] };
}

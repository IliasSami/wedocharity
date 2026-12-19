import { getConfig, getProjects, getPillars, getGlobalStats } from "@/lib/contentParser";
import { Project } from "@/types/project";
import { BlogArticle, ImpactPillar, NewsItem } from "@/types/content";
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
    image: { "@id": `${DOMAIN}/#logo` },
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
      availableLanguage: ["en", "bn"],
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
    url: `${DOMAIN}/wedocharity_og_cover_branded.jpg`,
    contentUrl: `${DOMAIN}/wedocharity_og_cover_branded.jpg`,
    width: 1376,
    height: 768,
    caption: "We Do Charity Foundation — 100% Direct Mutual Aid in Bangladesh",
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${DOMAIN}/#website`,
    url: `${DOMAIN}/`,
    name: "We Do Charity Foundation",
    publisher: { "@id": `${DOMAIN}/#organization` },
    inLanguage: ["en", "bn"],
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
      geo: { "@type": "GeoCoordinates", latitude: 24.4534, longitude: 89.7007 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-moulvibazar`,
      name: "Moulvibazar District, Sylhet Division, Bangladesh",
      geo: { "@type": "GeoCoordinates", latitude: 24.4829, longitude: 91.7774 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-kushtia`,
      name: "Kushtia District, Khulna Division, Bangladesh",
      geo: { "@type": "GeoCoordinates", latitude: 23.9013, longitude: 89.1204 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-gopalganj`,
      name: "Gopalganj District, Dhaka Division, Bangladesh",
      geo: { "@type": "GeoCoordinates", latitude: 23.0051, longitude: 89.8266 },
    },
    {
      "@type": "Place",
      "@id": `${DOMAIN}/#place-dhaka`,
      name: "Mirpur, Dhaka, Bangladesh",
      hasMap: OFFICIAL_ENTITY_PROFILES.gbpCidUrl,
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

export function getHomeSchema() {
  const core = getCoreBlock();
  const pillars = getPillars();
  const featuredVideos = OFFICIAL_YOUTUBE_VIDEOS.slice(0, 3).map(buildVideoNode);
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/#webpage`,
    url: `${DOMAIN}/`,
    name: "We Do Charity Foundation | 100% Transparent Direct Aid in Bangladesh",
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
    "@id": `${DOMAIN}/#impact-pillars`,
    name: "We Do Charity Impact Focus Areas",
    numberOfItems: pillars.length,
    itemListElement: pillars.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "WebPage",
        "@id": `${DOMAIN}/impact/${p.slug}#webpage`,
        name: p.title,
        url: `${DOMAIN}/impact/${p.slug}`,
      },
    })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [...core, webpage, pillarCatalog, ...featuredVideos],
  };
}

export function getAboutSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "AboutPage",
    "@id": `${DOMAIN}/about#webpage`,
    url: `${DOMAIN}/about`,
    name: "About We Do Charity Foundation",
    description:
      "Origin, 100% direct donation policy, regional hubs, and co-founding leadership of We Do Charity Foundation in Bangladesh.",
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/#organization` },
    mainEntity: { "@id": `${DOMAIN}/#organization` },
    breadcrumb: { "@id": `${DOMAIN}/about#breadcrumb` },
  };
  const breadcrumb = makeBreadcrumbs("/about", [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getGenericWebPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  pageType?: "WebPage" | "CollectionPage" | "ProfilePage" | "ContactPage" | "AboutPage";
  trail: Array<{ name: string; path: string }>;
  extraNodes?: Record<string, unknown>[];
}) {
  const core = getCoreBlock();
  const pType = opts.pageType || "WebPage";
  const webpage = {
    "@type": pType,
    "@id": `${DOMAIN}${opts.path}#webpage`,
    url: `${DOMAIN}${opts.path}`,
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}/#organization` },
    ...(pType === "ProfilePage" || pType === "AboutPage"
      ? { mainEntity: { "@id": `${DOMAIN}/#organization` } }
      : {}),
    breadcrumb: { "@id": `${DOMAIN}${opts.path}#breadcrumb` },
  };
  const breadcrumb = makeBreadcrumbs(opts.path, opts.trail);
  return {
    "@context": "https://schema.org",
    "@graph": [...core, webpage, breadcrumb, ...(opts.extraNodes || [])],
  };
}

export function getPillarSchema(pillar: ImpactPillar) {
  const path = `/impact/${pillar.slug}`;
  const videos = getVideosForPillar(pillar.slug).slice(0, 2).map(buildVideoNode);
  return getGenericWebPageSchema({
    path,
    title: `${pillar.title} | We Do Charity`,
    description: pillar.summary,
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Our Impact", path: "/impact" },
      { name: pillar.shortTitle, path },
    ],
    extraNodes: [
      {
        "@type": "Service",
        "@id": `${DOMAIN}${path}#pillar`,
        name: pillar.title,
        description: pillar.summary,
        provider: { "@id": `${DOMAIN}/#organization` },
        areaServed: { "@type": "Country", name: "Bangladesh" },
        url: `${DOMAIN}${path}`,
        subjectOf: pillar.projectIds.map((pid) => ({
          "@id": `${DOMAIN}/projects/${pid}#event`,
        })),
      },
      ...videos,
    ],
  });
}

export function getAnnualReportSchema() {
  const stats = getGlobalStats();
  return getGenericWebPageSchema({
    path: "/annual-report",
    title: "Annual Impact & Financial Audit Report (2024–2026) | We Do Charity",
    description:
      "Audited campaign-by-campaign financial ledger of We Do Charity Foundation across 19 humanitarian and educational projects in Bangladesh.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Annual Report", path: "/annual-report" },
    ],
    extraNodes: [
      {
        "@type": "Dataset",
        "@id": `${DOMAIN}/annual-report#dataset`,
        name: "We Do Charity Foundation Audited Campaign Ledger (2024–2026)",
        description: `Complete financial dataset covering ${stats.completed_projects || 19} mutual aid campaigns (${stats.total_raised || 791976} BDT raised, ${stats.total_spent || 704236} BDT disbursed, 0 BDT administrative deductions).`,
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

export function getDashboardSchema() {
  const stats = getGlobalStats();
  return getGenericWebPageSchema({
    path: "/dashboard",
    title: "Live Transparency Ledger Dashboard | We Do Charity",
    description:
      "Public campaign-by-campaign ledger reconciling every Taka raised, disbursed, and held in earmarked Zakat reserves.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Transparency Dashboard", path: "/dashboard" },
    ],
    extraNodes: [
      {
        "@type": "Dataset",
        "@id": `${DOMAIN}/dashboard#ledger-dataset`,
        name: "We Do Charity Live Financial Transparency Ledger",
        description: `Live reconciliation across ${stats.completed_projects || 19} verified mutual aid campaigns (${stats.total_raised || 791976} BDT raised, 0% overhead).`,
        url: `${DOMAIN}/dashboard`,
        creator: { "@id": `${DOMAIN}/#organization` },
        license: "https://creativecommons.org/licenses/by/4.0/",
      },
    ],
  });
}

export function getAtlasSchema() {
  return getGenericWebPageSchema({
    path: "/atlas",
    title: "3D Spatial Impact & Knowledge Graph Atlas | We Do Charity",
    description:
      "Interactive 3D WebGL archipelago, constellation knowledge graph, and virtualized audit ledger of We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "3D Spatial Atlas", path: "/atlas" },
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

export function getContactSchema() {
  return getGenericWebPageSchema({
    path: "/contact",
    title: "Contact Us | We Do Charity",
    description: "Direct contact details, Google Business Profile location, and Mirpur, Dhaka operations center for We Do Charity Foundation.",
    pageType: "ContactPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  });
}

function getProjectsItemList(projects: Project[]) {
  return {
    "@type": "ItemList",
    "@id": `${DOMAIN}/projects#list`,
    name: "Verified Mutual Aid Campaigns by We Do Charity",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebPage",
        "@id": `${DOMAIN}/projects/${p.id}#webpage`,
        name: p.name,
        url: `${DOMAIN}/projects/${p.id}`,
      },
    })),
  };
}

export function getProjectsListSchema() {
  const projects = getProjects();
  return getGenericWebPageSchema({
    path: "/projects",
    title: "19 Verified Charity Projects | We Do Charity",
    description: "Audited campaign-by-campaign portfolio of We Do Charity Foundation across Bangladesh.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
    extraNodes: [getProjectsItemList(projects)],
  });
}

export function getProjectDetailSchema(project: Project) {
  const core = getCoreBlock();
  const path = `/projects/${project.id}`;
  const { startDate, endDate } = parseDates(project.date_range);
  const photo = project.images?.find((img) => !/\.(mp4|mov)$/i.test(img)) || project.images?.[0];
  const imageUrl = toAbsoluteUrl(photo);
  const videos = getVideosForProject(project.id).slice(0, 1).map(buildVideoNode);

  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}${path}#webpage`,
    url: `${DOMAIN}${path}`,
    name: `${project.name} | We Do Charity`,
    isPartOf: { "@id": `${DOMAIN}/#website` },
    about: { "@id": `${DOMAIN}${path}#event` },
    breadcrumb: { "@id": `${DOMAIN}${path}#breadcrumb` },
  };

  const breadcrumb = makeBreadcrumbs(path, [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.name, path },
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
    "@id": `${DOMAIN}${path}#event`,
    name: project.name,
    description: project.outcome || project.need || "Verified direct-aid campaign in Bangladesh.",
    startDate,
    endDate,
    image: [imageUrl],
    ...(videos[0] ? { subjectOf: { "@id": videos[0]["@id"] } } : {}),
    eventStatus: isOngoing
      ? "https://schema.org/EventScheduled"
      : "https://schema.org/EventCompleted",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    location: placeIdRef
      ? { "@id": placeIdRef }
      : {
          "@type": "Place",
          name: project.geography,
          address: {
            "@type": "PostalAddress",
            addressRegion: project.geography,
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

export function getGallerySchema() {
  const videoNodes = OFFICIAL_YOUTUBE_VIDEOS.slice(0, 6).map(buildVideoNode);
  return getGenericWebPageSchema({
    path: "/gallery",
    title: "Verified Field Media Archive | We Do Charity",
    description: "Real field photography, Cloudflare R2 footage, and official YouTube dispatches from 19 mutual aid projects across Bangladesh.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ],
    extraNodes: videoNodes,
  });
}

export function getDonateSchema() {
  return getGenericWebPageSchema({
    path: "/donate",
    title: "Donate or Give Zakat (100% Direct Policy) | We Do Charity",
    description: "Zero-overhead donation portal supporting bKash, Nagad, Upay, and bank transfers.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Donate", path: "/donate" },
    ],
    extraNodes: [
      {
        "@type": "DonateAction",
        "@id": `${DOMAIN}/donate#action`,
        recipient: { "@id": `${DOMAIN}/#organization` },
        target: `${DOMAIN}/donate`,
      },
    ],
  });
}

export function getPrivacySchema() {
  return getGenericWebPageSchema({
    path: "/privacy",
    title: "Privacy Policy | We Do Charity",
    description: "Donor data protection and beneficiary privacy safeguards at We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
  });
}

export function getTermsSchema() {
  return getGenericWebPageSchema({
    path: "/terms",
    title: "Terms of Service | We Do Charity",
    description: "Operating terms and audit governance of We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Terms of Service", path: "/terms" },
    ],
  });
}

export function getRefundSchema() {
  return getGenericWebPageSchema({
    path: "/refund",
    title: "Return & Refund Policy | We Do Charity",
    description: "Mistaken transfer and duplicate donation refund procedures at We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Refund Policy", path: "/refund" },
    ],
  });
}

export function getStructuredDataSchema() {
  const core = getCoreBlock();
  const projects = getProjects();
  return { "@context": "https://schema.org", "@graph": [...core, getProjectsItemList(projects)] };
}

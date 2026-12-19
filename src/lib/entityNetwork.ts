export interface OfficialYoutubeVideo {
  videoId: string;
  title: string;
  publishedAt: string;
  kind: "video" | "short";
  summary: string;
  projectIds: string[];
  pillarSlugs: string[];
  geography: string;
}

export const OFFICIAL_ENTITY_PROFILES = {
  website: "https://wedocharity.com",
  youtubeHandle: "https://www.youtube.com/@wedocharitywork",
  youtubeChannelUrl: "https://www.youtube.com/channel/UCb1L3m86jQb4gFVqMzSIOmQ",
  youtubeChannelId: "UCb1L3m86jQb4gFVqMzSIOmQ",
  facebookPage: "https://www.facebook.com/wedocharitywork/",
  gbpCidUrl: "https://www.google.com/maps?cid=36110182563957955",
  gbpEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747160.1251429403!2d87.70380692293791!3d23.484402043545963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ab067ecba0839b%3A0x804a050c7fccc3!2sWe%20Do%20Charity!5e0!3m2!1sen!2sbd!4v1783933512255!5m2!1sen!2sbd",
  linkedinCompany: "https://www.linkedin.com/company/wedocharity",
  twitterProfile: "https://x.com/wedo_charity/",
  githubLedgerRepo: "https://github.com/IliasSami/wedocharity",
  hqAddress: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
  hqPhone: "+880-1726-021267",
  hqEmail: "ilias@wedocharity.com",
} as const;

export const OFFICIAL_YOUTUBE_VIDEOS: OfficialYoutubeVideo[] = [
  {
    videoId: "i2pdoSLGYPA",
    title: "What's Inside We Do Charity's 2026 Ramadan Family Package",
    publishedAt: "2026-02-18",
    kind: "short",
    summary:
      "Item-by-item field breakdown of Campaign #18 Day-1 Ramadan Zakat family rations prepared for Sirajganj households.",
    projectIds: [
      "project-ramadan-2026",
      "orphan-iftar-eid-gifts-ssc-2020-batch-collaboration",
    ],
    pillarSlugs: ["economic-empowerment-mutual-aid", "health-sanitation-wellbeing"],
    geography: "Sirajganj",
  },
  {
    videoId: "FyekWgvL3uA",
    title: "Rechargeable LED Study Lighting Installed for Rural Madrasa Students",
    publishedAt: "2025-06-02",
    kind: "video",
    summary:
      "Field installation of 4 rechargeable backup LED bulbs (4-5 hours outage runtime) solving evening load-shedding in Campaign #14.",
    projectIds: [
      "madrasa-led-lights-eid-ul-adha-children",
      "madrasa-loudspeaker-for-hifz",
      "sirajganj-family-madrasa-eid-packages",
      "madrasa-second-support-kushtia",
    ],
    pillarSlugs: ["community-development-education", "education-access-opportunity"],
    geography: "Sirajganj",
  },
  {
    videoId: "J4cxNPh83fM",
    title: "Project Mira: Accessible Sanitation & Monthly Food Support in Sirajganj",
    publishedAt: "2025-04-27",
    kind: "video",
    summary:
      "On-site assessment and sanitary latrine + fan + recurring food stipend intervention for Mira (~70), an elderly resident with physical and speech disabilities.",
    projectIds: ["project-mira", "mr-benjamin-s-family-eye-surgery"],
    pillarSlugs: ["health-sanitation-wellbeing", "equity-dignity-women"],
    geography: "Sirajganj",
  },
  {
    videoId: "e8ZDwBDloAc",
    title: "Tara Banu's Pond-Bank Home Stabilization & Sanitary Toilet Completed",
    publishedAt: "2025-04-16",
    kind: "video",
    summary:
      "Completion walkthrough of cement posts, sandbag erosion retention, floor sealing, and enclosed sanitary toilet built for an elderly widow near Moulvibazar.",
    projectIds: [
      "tara-banu-house-repair-sanitary-toilet",
      "rahela-chachi-house-construction",
      "reshna-begum-backyard-renovation",
    ],
    pillarSlugs: ["climate-resilience-housing", "health-sanitation-wellbeing"],
    geography: "Moulvibazar",
  },
  {
    videoId: "G7Zp7Fk-btU",
    title: "Redirecting Wholesale Iftar Savings Into Tara Banu's Shelter & Latrine",
    publishedAt: "2025-03-16",
    kind: "video",
    summary:
      "Field documentation showing how ৳8,000 saved via wholesale Ramadan procurement seeded permanent sanitation and erosion protection.",
    projectIds: ["tara-banu-house-repair-sanitary-toilet", "project-ramadan-2025"],
    pillarSlugs: ["health-sanitation-wellbeing", "climate-resilience-housing"],
    geography: "Moulvibazar",
  },
  {
    videoId: "toSHtL6BI7s",
    title: "Rural Shelter Assessment: Rebuilding Broken Corrugated-Tin Homes",
    publishedAt: "2025-03-11",
    kind: "video",
    summary:
      "Grassroots structural inspection of collapsing rural dwellings and monsoon shelter vulnerability across low-income Bangladeshi households.",
    projectIds: [
      "reshna-begum-backyard-renovation",
      "rahela-chachi-house-construction",
      "project-winter-2025",
      "project-winter-2024",
    ],
    pillarSlugs: ["climate-resilience-housing"],
    geography: "Moulvibazar & Sirajganj",
  },
  {
    videoId: "h_rvyDmjtwA",
    title: "Supporting a Bereaved Mill Driver's Household After Breadwinner Loss",
    publishedAt: "2025-03-03",
    kind: "video",
    summary:
      "Campaign #9 verification and multi-month sustenance initiation for a widow, elderly mother, and young daughter following cancer bereavement.",
    projectIds: ["mill-driver-family-annual-support", "project-ramadan-2026"],
    pillarSlugs: ["equity-dignity-women", "economic-empowerment-mutual-aid"],
    geography: "Bangladesh",
  },
  {
    videoId: "0A1n644ss2Y",
    title: "Project Ramadan 2025: 100% Direct Zakat & Sadaqah Dispatch Overview",
    publishedAt: "2025-02-28",
    kind: "video",
    summary:
      "Launch brief for Campaign #10 (৳204,509 raised) covering Sadaqah Iftar rations, 33 tailored madrasa Eid sets, and zero-overhead verification.",
    projectIds: ["project-ramadan-2025", "palestine-solidarity-fund"],
    pillarSlugs: ["economic-empowerment-mutual-aid"],
    geography: "Sirajganj & Moulvibazar",
  },
  {
    videoId: "shbQ0rYcCOs",
    title: "Sirajganj Madrasa Bookshelf, Bedding & Student Feast Brief",
    publishedAt: "2025-01-15",
    kind: "short",
    summary:
      "Campaign #8 field summary replacing damaged Quran storage shelves, providing teacher bedding, and hosting a resident meal in Sirajganj.",
    projectIds: [
      "sirajganj-madrasa-bookshelf-bedding-feast",
      "omar-faruk-university-enrollment",
      "sirajganj-family-madrasa-eid-packages",
    ],
    pillarSlugs: ["community-development-education", "education-access-opportunity"],
    geography: "Sirajganj",
  },
  {
    videoId: "W2IUlsqocTU",
    title: "Dukhuni Aunty: Full-Year Rural Household Support Funded in 72 Hours",
    publishedAt: "2024-10-29",
    kind: "video",
    summary:
      "Campaign #3 closed immediately upon reaching its ৳24,000 target to fund 12 months of living expenses for a caregiver mother living on ~৳1,200/month.",
    projectIds: ["dukhuni-aunty-annual-support"],
    pillarSlugs: ["equity-dignity-women"],
    geography: "Rural Bangladesh",
  },
];

export function getYoutubeWatchUrl(videoId: string, kind: "video" | "short" = "video"): string {
  return kind === "short"
    ? `https://www.youtube.com/shorts/${videoId}`
    : `https://www.youtube.com/watch?v=${videoId}`;
}

export function getYoutubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function getYoutubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getVideosForProject(projectId: string): OfficialYoutubeVideo[] {
  const exact = OFFICIAL_YOUTUBE_VIDEOS.filter((v) => v.projectIds.includes(projectId));
  if (exact.length > 0) return exact;
  return [OFFICIAL_YOUTUBE_VIDEOS[0]];
}

export function getVideosForPillar(pillarSlug: string): OfficialYoutubeVideo[] {
  const matched = OFFICIAL_YOUTUBE_VIDEOS.filter((v) => v.pillarSlugs.includes(pillarSlug));
  return matched.length > 0 ? matched : OFFICIAL_YOUTUBE_VIDEOS.slice(0, 2);
}

export function getPrimaryVideoForContent(
  pillarSlug: string,
  relatedProjectIds: string[],
  seedKey = ""
): OfficialYoutubeVideo {
  for (let i = 0; i < relatedProjectIds.length; i++) {
    const pid = relatedProjectIds[i];
    const byProj = OFFICIAL_YOUTUBE_VIDEOS.find((v) => v.projectIds[0] === pid);
    if (byProj) return byProj;
  }
  const pool = getVideosForPillar(pillarSlug);
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

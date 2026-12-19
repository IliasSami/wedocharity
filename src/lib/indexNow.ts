import { getBlogs, getNews, getPillars, getProjects, getUpdates } from "@/lib/contentParser";
import {
  STATIC_LOCALIZED_BASE_PATHS,
  SUPPORTED_LOCALES,
  getCanonicalUrl,
} from "@/lib/i18n/config";

export const INDEXNOW_KEY = "1dc4424835fb42b98eb48eec5cc7299a";
export const INDEXNOW_HOST = "wedocharity.com";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;

export interface IndexNowResult {
  endpoint: string;
  status: number;
  ok: boolean;
  submittedCount: number;
  error?: string;
}

/**
 * Submits one or more canonical wedocharity.com URLs to IndexNow (api.indexnow.org + www.bing.com/indexnow).
 * Feeds Bing Webmaster Tools, Microsoft Copilot, Yandex, Seznam, Naver, and Yep instant indexing.
 */
export async function submitUrlsToIndexNow(urls: string[]): Promise<IndexNowResult[]> {
  const cleanUrls = Array.from(
    new Set(
      urls
        .map((u) => u.trim())
        .filter((u) => u.startsWith(`https://${INDEXNOW_HOST}`))
    )
  ).slice(0, 10000);

  if (cleanUrls.length === 0) {
    return [];
  }

  const payload = JSON.stringify({
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: cleanUrls,
  });

  const endpoints = [
    "https://api.indexnow.org/IndexNow",
    "https://www.bing.com/indexnow",
  ];

  const results: IndexNowResult[] = [];
  for (let i = 0; i < endpoints.length; i++) {
    const endpoint = endpoints[i];
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: payload,
      });
      results.push({
        endpoint,
        status: res.status,
        ok: res.status === 200 || res.status === 202,
        submittedCount: cleanUrls.length,
      });
    } catch (err) {
      results.push({
        endpoint,
        status: 0,
        ok: false,
        submittedCount: cleanUrls.length,
        error: err instanceof Error ? err.message : "Network error",
      });
    }
  }

  return results;
}

export function getAllCanonicalSiteUrls(): string[] {
  const DOMAIN = `https://${INDEXNOW_HOST}`;
  const urls = new Set<string>();

  const localizedBasePaths = [
    ...STATIC_LOCALIZED_BASE_PATHS,
    ...getPillars().map((p) => `/impact/${p.slug}`),
    ...getProjects().map((p) => `/projects/${p.id}`),
  ];

  for (let i = 0; i < localizedBasePaths.length; i++) {
    const bp = localizedBasePaths[i];
    for (let j = 0; j < SUPPORTED_LOCALES.length; j++) {
      urls.add(getCanonicalUrl(bp, SUPPORTED_LOCALES[j]));
    }
  }

  for (const b of getBlogs()) {
    urls.add(`${DOMAIN}/blog/${b.slug}`);
  }
  for (const n of getNews()) {
    urls.add(`${DOMAIN}/news/${n.slug}`);
  }
  for (const u of getUpdates()) {
    urls.add(`${DOMAIN}/updates/${u.slug}`);
  }
  urls.add(`${DOMAIN}/updates`);

  return Array.from(urls);
}

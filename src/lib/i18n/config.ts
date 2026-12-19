export const SUPPORTED_LOCALES = ["en", "bn", "ar", "es", "fr", "zh", "hi", "pt"] as const;
export type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

export const NON_DEFAULT_LOCALES: Exclude<LocaleCode, "en">[] = [
  "bn",
  "ar",
  "es",
  "fr",
  "zh",
  "hi",
  "pt",
];

export interface LocaleDefinition {
  code: LocaleCode;
  nativeLabel: string;
  englishLabel: string;
  hreflang: string;
  htmlLang: string;
  ogLocale: string;
  dir: "ltr" | "rtl";
  prefix: string;
}

export const LOCALE_MAP: Record<LocaleCode, LocaleDefinition> = {
  en: {
    code: "en",
    nativeLabel: "English",
    englishLabel: "English",
    hreflang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    dir: "ltr",
    prefix: "",
  },
  bn: {
    code: "bn",
    nativeLabel: "বাংলা",
    englishLabel: "Bengali",
    hreflang: "bn",
    htmlLang: "bn",
    ogLocale: "bn_BD",
    dir: "ltr",
    prefix: "/bn",
  },
  ar: {
    code: "ar",
    nativeLabel: "العربية",
    englishLabel: "Arabic",
    hreflang: "ar",
    htmlLang: "ar",
    ogLocale: "ar_SA",
    dir: "rtl",
    prefix: "/ar",
  },
  es: {
    code: "es",
    nativeLabel: "Español",
    englishLabel: "Spanish",
    hreflang: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    dir: "ltr",
    prefix: "/es",
  },
  fr: {
    code: "fr",
    nativeLabel: "Français",
    englishLabel: "French",
    hreflang: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    dir: "ltr",
    prefix: "/fr",
  },
  zh: {
    code: "zh",
    nativeLabel: "简体中文",
    englishLabel: "Chinese (Simplified)",
    hreflang: "zh-Hans",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    dir: "ltr",
    prefix: "/zh",
  },
  hi: {
    code: "hi",
    nativeLabel: "हिन्दी",
    englishLabel: "Hindi",
    hreflang: "hi",
    htmlLang: "hi",
    ogLocale: "hi_IN",
    dir: "ltr",
    prefix: "/hi",
  },
  pt: {
    code: "pt",
    nativeLabel: "Português",
    englishLabel: "Portuguese",
    hreflang: "pt",
    htmlLang: "pt",
    ogLocale: "pt_BR",
    dir: "ltr",
    prefix: "/pt",
  },
};

export function isValidLocale(val: string | undefined | null): val is LocaleCode {
  return Boolean(val && (SUPPORTED_LOCALES as readonly string[]).includes(val));
}

export function isNonDefaultLocale(
  val: string | undefined | null
): val is Exclude<LocaleCode, "en"> {
  return Boolean(val && (NON_DEFAULT_LOCALES as readonly string[]).includes(val));
}

/**
 * Strips any leading locale segment (e.g. "/bn/about" -> "/about", "/bn" -> "/")
 */
export function stripLocaleFromPath(pathname: string): {
  locale: LocaleCode;
  basePath: string;
} {
  const clean = pathname.split("?")[0].split("#")[0] || "/";
  const parts = clean.split("/").filter(Boolean);
  if (parts.length > 0 && isNonDefaultLocale(parts[0])) {
    const locale = parts[0];
    const rest = "/" + parts.slice(1).join("/");
    return { locale, basePath: rest === "/" ? "/" : rest.replace(/\/+$/, "") };
  }
  return {
    locale: "en",
    basePath: clean === "/" ? "/" : clean.replace(/\/+$/, ""),
  };
}

export const STATIC_LOCALIZED_BASE_PATHS: readonly string[] = [
  "/",
  "/about",
  "/about/team",
  "/about/partnerships",
  "/about/governance",
  "/impact",
  "/projects",
  "/annual-report",
  "/dashboard",
  "/donate",
  "/zakat",
  "/apply",
  "/apply/micro-grants",
  "/volunteer",
  "/faq",
  "/contact",
  "/gallery",
  "/blog",
  "/news",
  "/atlas",
  "/privacy",
  "/terms",
  "/refund",
  "/sitemap.html",
];

/**
 * Checks whether a basePath has full 8-language SSR parity (static pages + all 6 pillars + all 19 projects).
 * Deep English primary research studies (/blog/[slug], /news/[slug], /updates/[slug]) stay strictly canonical in English
 * so no hreflang tag ever points to a non-existent or partially translated URL.
 */
export function isFullyLocalizedBasePath(basePath: string): boolean {
  const normalized = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");
  if (STATIC_LOCALIZED_BASE_PATHS.includes(normalized)) return true;
  if (/^\/impact\/[^/]+$/.test(normalized)) return true;
  if (/^\/projects\/[^/]+$/.test(normalized)) return true;
  return false;
}

/**
 * Builds a locale-prefixed internal href. If the target basePath is English-only (e.g., /blog/my-study),
 * returns the canonical English path directly so users never hit a 404.
 */
export function localizeHref(href: string, locale: LocaleCode): string {
  if (!href || !href.startsWith("/")) return href;
  if (
    href.startsWith("/api/") ||
    href.startsWith("/.well-known/") ||
    href.startsWith("/llms") ||
    href.startsWith("/okf") ||
    href.endsWith(".md") ||
    href.endsWith(".xml") ||
    href.endsWith(".txt") ||
    href.endsWith(".json")
  ) {
    return href;
  }

  const [pathPart, hashOrQuery] = href.split(/(?=[?#])/);
  const { basePath } = stripLocaleFromPath(pathPart || "/");
  const suffix = hashOrQuery || "";

  if (locale === "en" || !isFullyLocalizedBasePath(basePath)) {
    return `${basePath}${suffix}`;
  }

  const prefix = LOCALE_MAP[locale].prefix;
  return basePath === "/" ? `${prefix}${suffix}` : `${prefix}${basePath}${suffix}`;
}

/**
 * Resolves the best destination URL when a user clicks a language switcher link.
 * For fully localized routes, returns the exact translated route.
 * For English-only deep articles (/blog/[slug], /news/[slug], /updates/[slug]),
 * routes non-English selections to that language's parent hub (/bn/blog, /ar/news, etc.)
 * rather than looping back to the unlocalized English article URL.
 */
export function getLanguageSwitchTarget(
  basePath: string,
  targetLocale: LocaleCode
): string {
  const normalized = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");
  if (isFullyLocalizedBasePath(normalized)) {
    return localizeHref(normalized, targetLocale);
  }
  if (targetLocale === "en") {
    return normalized;
  }
  if (normalized.startsWith("/blog/")) {
    return localizeHref("/blog", targetLocale);
  }
  if (
    normalized.startsWith("/news/") ||
    normalized === "/updates" ||
    normalized.startsWith("/updates/")
  ) {
    return localizeHref("/news", targetLocale);
  }
  return localizeHref("/", targetLocale);
}

/**
 * Builds the canonical absolute URL for a (basePath, locale) pair.
 */
export function getCanonicalUrl(basePath: string, locale: LocaleCode = "en"): string {
  const DOMAIN = "https://wedocharity.com";
  const path = localizeHref(basePath, locale);
  return path === "/" ? DOMAIN : `${DOMAIN}${path}`;
}

/**
 * Builds the sibling .md URL for a (basePath, locale) pair (e.g., "/" -> "/index.md", "/bn" -> "/bn/index.md", "/about" -> "/about.md").
 */
export function getMarkdownSiblingPath(basePath: string, locale: LocaleCode = "en"): string {
  const localized = localizeHref(basePath, locale);
  if (localized === "/") return "/index.md";
  if (isNonDefaultLocale(localized.replace(/^\//, ""))) {
    return `${localized}/index.md`;
  }
  return `${localized}.md`;
}

/**
 * Returns the full reciprocal hreflang map (including self-reference + x-default) for Next.js Metadata alternates.languages.
 */
export function getHreflangAlternates(basePath: string): Record<string, string> {
  const DOMAIN = "https://wedocharity.com";
  const normalized = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");
  const enUrl = normalized === "/" ? DOMAIN : `${DOMAIN}${normalized}`;

  if (!isFullyLocalizedBasePath(normalized)) {
    return {
      en: enUrl,
      "x-default": enUrl,
    };
  }

  const map: Record<string, string> = {
    "x-default": enUrl,
  };
  for (let i = 0; i < SUPPORTED_LOCALES.length; i++) {
    const code = SUPPORTED_LOCALES[i];
    const def = LOCALE_MAP[code];
    map[def.hreflang] = getCanonicalUrl(normalized, code);
  }
  return map;
}

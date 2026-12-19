import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Hind_Siliguri } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiKnowledgeActionDock from "@/components/interactive/AiKnowledgeActionDock";
import WdcConciergeChatbot, {
  type ChatbotArticleSeed,
  type ChatbotProjectSeed,
} from "@/components/interactive/WdcConciergeChatbot";
import WebMcpTools from "@/components/agentic/WebMcpTools";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  getTranslations,
  getConfig,
  getProjects,
  getPillars,
  getBlogs,
  getNews,
} from "@/lib/contentParser";
import {
  LOCALE_MAP,
  localizeHref,
  type LocaleCode,
} from "@/lib/i18n/config";
import {
  getLocalizedPillar,
  getLocalizedProject,
  getSiteDictionary,
} from "@/lib/i18n/dictionaries";
import type { SearchableEntity } from "@/components/ui/SpotlightCommandModal";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const baseRootMetadata: Metadata = {
  metadataBase: new URL("https://wedocharity.com"),
  title: {
    default: "We Do Charity Foundation | 100% Direct Mutual Aid in Bangladesh",
    template: "%s | We Do Charity",
  },
  authors: [
    { name: "Ilias Sami", url: "https://iliassami.com/about" },
    { name: "We Do Charity Foundation", url: "https://wedocharity.com/about" },
  ],
  publisher: "We Do Charity Foundation",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    siteName: "We Do Charity Foundation",
    images: [
      {
        url: "/wedocharity_og_cover_branded.jpg",
        width: 1376,
        height: 768,
        alt: "We Do Charity Foundation Impact Ledger",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@wedo_charity",
    creator: "@IliasSami_",
    images: ["/wedocharity_og_cover_branded.jpg"],
  },
};

function buildSpotlightSearchIndex(locale: LocaleCode): SearchableEntity[] {
  const dict = getSiteDictionary(locale);
  const p = dict.pages;

  const staticPages: SearchableEntity[] = [
    { id: "home", title: p.home.metaTitle, subtitle: p.home.proofLine, url: localizeHref("/", locale), kind: "Page" },
    { id: "about", title: p.about.h1, subtitle: p.about.eyebrow, url: localizeHref("/about", locale), kind: "Page" },
    { id: "team", title: p.team.h1, subtitle: p.team.metaTitle, url: localizeHref("/about/team", locale), kind: "Page" },
    { id: "partnerships", title: p.partnerships.h1, subtitle: p.partnerships.metaTitle, url: localizeHref("/about/partnerships", locale), kind: "Page" },
    { id: "governance", title: p.governance.h1, subtitle: p.governance.metaTitle, url: localizeHref("/about/governance", locale), kind: "Page" },
    { id: "impact", title: p.impactHub.h1, subtitle: p.impactHub.metaTitle, url: localizeHref("/impact", locale), kind: "Page" },
    { id: "annual-report", title: p.annualReport.h1, subtitle: p.annualReport.metaTitle, url: localizeHref("/annual-report", locale), kind: "Page" },
    { id: "dashboard", title: p.dashboard.h1, subtitle: p.dashboard.metaTitle, url: localizeHref("/dashboard", locale), kind: "Page" },
    { id: "donate", title: p.donate.h1, subtitle: p.donate.metaTitle, url: localizeHref("/donate", locale), kind: "Page" },
    { id: "zakat", title: p.zakat.h1, subtitle: p.zakat.metaTitle, url: localizeHref("/zakat", locale), kind: "Page" },
    { id: "apply", title: p.apply.h1, subtitle: p.apply.metaTitle, url: localizeHref("/apply", locale), kind: "Page" },
    { id: "micro-grants", title: p.microGrants.h1, subtitle: p.microGrants.metaTitle, url: localizeHref("/apply/micro-grants", locale), kind: "Page" },
    { id: "volunteer", title: p.volunteer.h1, subtitle: p.volunteer.metaTitle, url: localizeHref("/volunteer", locale), kind: "Page" },
    { id: "atlas", title: p.atlas.h1, subtitle: p.atlas.metaTitle, url: localizeHref("/atlas", locale), kind: "Page" },
    { id: "faq", title: p.faq.h1, subtitle: p.faq.metaTitle, url: localizeHref("/faq", locale), kind: "Page" },
    { id: "gallery", title: p.gallery.h1, subtitle: p.gallery.metaTitle, url: localizeHref("/gallery", locale), kind: "Page" },
    { id: "contact", title: p.contact.h1, subtitle: p.contact.metaTitle, url: localizeHref("/contact", locale), kind: "Page" },
  ];

  const pillars = getPillars().map((raw) => {
    const pil = getLocalizedPillar(raw, locale);
    return {
      id: pil.slug,
      title: pil.title,
      subtitle: pil.tagline,
      url: localizeHref(`/impact/${pil.slug}`, locale),
      kind: "Pillar" as const,
    };
  });

  const projects = getProjects().map((raw) => {
    const pr = getLocalizedProject(raw, locale);
    return {
      id: pr.id,
      title: `#${pr.project_number} ${pr.name}`,
      subtitle: `${pr.geography} • ৳${(Number(pr.raised_bdt) || 0).toLocaleString()} BDT`,
      url: localizeHref(`/projects/${pr.id}`, locale),
      kind: "Project" as const,
    };
  });

  const blogs = getBlogs().map((b) => ({
    id: b.slug,
    title: b.title,
    subtitle: `${b.clusterLabel} • ${b.primaryKeyword}`,
    url: `/blog/${b.slug}`,
    kind: "Blog" as const,
  }));

  const news = getNews().map((n) => ({
    id: n.slug,
    title: n.title,
    subtitle: `${n.category} • ${n.publishedAt}`,
    url: `/news/${n.slug}`,
    kind: "News" as const,
  }));

  return [...staticPages, ...pillars, ...projects, ...news, ...blogs];
}

const ZERO_FOUC_INIT_SCRIPT = `(function(){try{var r=document.documentElement;var t=localStorage.getItem('wdc_theme');var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var mode=(t==='dark'||t==='light')?t:(m?'dark':'light');r.setAttribute('data-theme',mode);if(mode==='dark')r.classList.add('dark');else r.classList.remove('dark');var a=localStorage.getItem('wdc_a11y_prefs_v1');if(a){var p=JSON.parse(a);if(p.fontScale&&p.fontScale!=='normal')r.dataset.fontScale=p.fontScale;if(p.highContrast)r.dataset.highContrast='true';if(p.readableSpacing)r.dataset.readableSpacing='true';if(p.reduceMotion)r.dataset.reduceMotion='true';if(p.highlightLinks)r.dataset.highlightLinks='true';}}catch(e){}})();`;

const SPECULATION_RULES_JSON = JSON.stringify({
  prerender: [
    {
      where: {
        and: [
          { href_matches: "/*" },
          { not: { href_matches: "/api/*" } },
          { not: { href_matches: "/admin*" } },
          { not: { href_matches: "/*.md" } },
          { not: { href_matches: "/*.xml" } },
          { not: { selector_matches: "[rel~=nofollow]" } },
        ],
      },
      eagerness: "moderate",
    },
  ],
  prefetch: [
    {
      where: {
        and: [
          { href_matches: "/*" },
          { not: { href_matches: "/api/*" } },
          { not: { href_matches: "/admin*" } },
        ],
      },
      eagerness: "moderate",
    },
  ],
});

export default function SiteShell({
  locale = "en",
  children,
}: {
  locale?: LocaleCode;
  children: React.ReactNode;
}) {
  const localeDef = LOCALE_MAP[locale];
  const dict = getSiteDictionary(locale);
  const legacyTranslations = getTranslations();
  const config = getConfig();
  const searchIndex = buildSpotlightSearchIndex(locale);

  const chatbotProjects: ChatbotProjectSeed[] = getProjects().map((raw) => {
    const p = getLocalizedProject(raw, locale);
    return {
      id: p.id,
      number: p.project_number,
      name: p.name,
      geography: p.geography,
      raisedBdt: Number(p.raised_bdt) || 0,
      spentBdt: Number(p.spent_bdt || p.raised_bdt) || 0,
      outcome: p.outcome || p.need || "",
      category: String((p as any).category || ""),
    };
  });

  const chatbotArticles: ChatbotArticleSeed[] = [
    ...getPillars().map((raw) => {
      const pil = getLocalizedPillar(raw, locale);
      return {
        slug: pil.slug,
        title: pil.title,
        kind: "pillar" as const,
        summary: pil.summary,
        url: `/impact/${pil.slug}`,
        keywords: `${pil.primaryKeyword} ${pil.secondaryKeywords.join(" ")}`,
      };
    }),
    ...getBlogs().map((b) => ({
      slug: b.slug,
      title: b.title,
      kind: "blog" as const,
      summary: b.excerpt,
      url: `/blog/${b.slug}`,
      keywords: `${b.primaryKeyword} ${b.secondaryKeywords.join(" ")} ${b.clusterLabel}`,
    })),
    ...getNews().map((n) => ({
      slug: n.slug,
      title: n.title,
      kind: "news" as const,
      summary: n.excerpt,
      url: `/news/${n.slug}`,
      keywords: `${n.primaryKeyword} ${n.secondaryKeywords.join(" ")} ${n.category}`,
    })),
  ];

  return (
    <html
      lang={localeDef.htmlLang}
      dir={localeDef.dir}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${hindSiliguri.variable} scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ZERO_FOUC_INIT_SCRIPT }} />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: SPECULATION_RULES_JSON }}
        />
      </head>
      <body
        className={`min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)] transition-colors duration-300 ${
          locale === "bn" ? "font-[family-name:var(--font-bengali),sans-serif]" : "font-sans"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent-emerald-fill)] focus:text-white button-sm"
        >
          {dict.ui.skipToMain}
        </a>
        <ThemeProvider>
          <LanguageProvider dictionary={legacyTranslations} initialLocale={locale}>
            <Navbar locale={locale} ui={dict.ui} searchIndex={searchIndex} />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <AiKnowledgeActionDock locale={locale} strings={dict.ui.aiBar} />
            <Footer config={config} locale={locale} ui={dict.ui} />
            <WdcConciergeChatbot
              key={locale}
              locale={locale}
              strings={dict.ui.chatbot}
              projects={chatbotProjects}
              articles={chatbotArticles}
              wallets={{
                bkash: "01726021267",
                nagad: "01726021267",
                upay: "01726021267",
                bankName: "City Bank Ltd.",
                accountName: "Ilias Ahmed",
                accountNumber: "2304640992001",
                branch: "Rokeya Sarani Branch (Routing: 225260991)",
              }}
            />
            <WebMcpTools />
            <Analytics />
            <SpeedInsights />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

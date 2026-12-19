import type { Metadata } from "next";
import { Geist, Geist_Mono, Hind_Siliguri } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
import type { SearchableEntity } from "@/components/ui/SpotlightCommandModal";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://wedocharity.com"),
  title: {
    default: "We Do Charity Foundation | 100% Transparent Direct Aid in Bangladesh",
    template: "%s | We Do Charity",
  },
  description:
    "Youth-led mutual aid foundation in Bangladesh operating under an audited 100% direct donation policy for rural housing, sanitary latrines, winter relief, Zakat food rations, and student scholarships.",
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
    title: "We Do Charity Foundation | 100% Direct Mutual Aid",
    description:
      "Every single Taka reaches verified rural households and community schools across Bangladesh with zero administrative overhead.",
    siteName: "We Do Charity Foundation",
    images: [
      {
        url: "/wedocharity_og_cover_branded.jpg",
        width: 1376,
        height: 768,
        alt: "We Do Charity Foundation Impact Ledger",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@wedo_charity",
    creator: "@IliasSami_",
    title: "We Do Charity Foundation",
    description: "100% direct mutual aid in Bangladesh with public campaign-by-campaign ledger verification.",
    images: [
      {
        url: "/wedocharity_og_cover_branded.jpg",
        width: 1376,
        height: 768,
        alt: "We Do Charity Foundation",
      },
    ],
  },
};

function buildSpotlightSearchIndex(): SearchableEntity[] {
  const staticPages: SearchableEntity[] = [
    { id: "home", title: "Home — We Do Charity Foundation", subtitle: "100% direct mutual aid platform", url: "/", kind: "Page" },
    { id: "about", title: "About We Do Charity", subtitle: "Origin, mission & 3 core pillars", url: "/about", kind: "Page" },
    { id: "team", title: "Our Team & Regional Leadership", subtitle: "Co-founders & field coordinators", url: "/about/team", kind: "Page" },
    { id: "partnerships", title: "Partnerships & Alumni Collaborations", subtitle: "SSC batch & community partnerships", url: "/about/partnerships", kind: "Page" },
    { id: "governance", title: "Governance & Beneficiary Dignity Charter", subtitle: "Zero overhead & ethical photography", url: "/about/governance", kind: "Page" },
    { id: "impact", title: "Our Impact Overview", subtitle: "6 focus areas across Bangladesh", url: "/impact", kind: "Page" },
    { id: "annual-report", title: "Annual Audit & Impact Report (2024–2026)", subtitle: "Full BDT campaign reconciliation", url: "/annual-report", kind: "Page" },
    { id: "dashboard", title: "Live Transparency Ledger Dashboard", subtitle: "Verified raised & spent accounting", url: "/dashboard", kind: "Page" },
    { id: "donate", title: "Donate or Fulfill Zakat (0% Overhead)", subtitle: "bKash, Nagad, Upay & bank transfer", url: "/donate", kind: "Page" },
    { id: "zakat", title: "Zakat Distribution Policy & Calculator", subtitle: "100% direct Zakat eligibility", url: "/zakat", kind: "Page" },
    { id: "apply", title: "Apply / Nominate a Household for Aid", subtitle: "Community referral & eligibility", url: "/apply", kind: "Page" },
    { id: "micro-grants", title: "Education, WASH & Shelter Micro-Grants", subtitle: "Targeted rural micro-grant tracks", url: "/apply/micro-grants", kind: "Page" },
    { id: "volunteer", title: "Volunteer & Campus Chapters", subtitle: "Join district verification teams", url: "/volunteer", kind: "Page" },
    { id: "atlas", title: "3D Spatial Knowledge & Impact Atlas", subtitle: "Interactive WebGL & graph explorer", url: "/atlas", kind: "Page" },
    { id: "faq", title: "Frequently Asked Questions", subtitle: "Donor, Zakat, audit & referral FAQ", url: "/faq", kind: "Page" },
    { id: "gallery", title: "Verified Field Media Gallery", subtitle: "320+ real field photos & R2 videos", url: "/gallery", kind: "Page" },
    { id: "contact", title: "Contact Co-Founders", subtitle: "Mirpur, Dhaka HQ & direct email", url: "/contact", kind: "Page" },
  ];

  const pillars = getPillars().map((p) => ({
    id: p.slug,
    title: p.title,
    subtitle: p.tagline,
    url: `/impact/${p.slug}`,
    kind: "Pillar" as const,
  }));

  const projects = getProjects().map((p) => ({
    id: p.id,
    title: `#${p.project_number} ${p.name}`,
    subtitle: `${p.geography} • ৳${(Number(p.raised_bdt) || 0).toLocaleString()} BDT`,
    url: `/projects/${p.id}`,
    kind: "Project" as const,
  }));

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dictionary = getTranslations();
  const config = getConfig();
  const searchIndex = buildSpotlightSearchIndex();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${hindSiliguri.variable} scroll-smooth antialiased`}
    >
      <body className="font-sans min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent-emerald)] focus:text-white button-sm"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <LanguageProvider dictionary={dictionary}>
            <Navbar searchIndex={searchIndex} />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer config={config} />
            <Analytics />
            <SpeedInsights />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

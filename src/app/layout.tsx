import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wedocharity.com"),
  title: {
    default: "We Do Charity - 100% Transparent Mutual Aid",
    template: "%s | We Do Charity",
  },
  description: "A youth-led, non-profit organization in Bangladesh focused on transparent, community-empowered philanthropy and sustainable aid with a strict zero-overhead policy.",
  authors: [{ name: "We Do Charity Team", url: "https://wedocharity.com/about" }],
  publisher: "We Do Charity",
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
    title: "We Do Charity",
    description: "Charity does not decrease wealth. 100% donation policy directly to beneficiaries.",
    siteName: "We Do Charity",
    images: [
      {
        url: "/wedocharity_og_cover_branded.jpg",
        width: 500,
        height: 500,
        alt: "We Do Charity Impact",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@wedo_charity",
    creator: "@wedo_charity",
    title: "We Do Charity",
    description: "Charity does not decrease wealth. 100% donation policy directly to beneficiaries.",
    images: [
      {
        url: "/wedocharity_og_cover_branded.jpg",
        width: 500,
        height: 500,
        alt: "We Do Charity Impact",
      },
    ],
  },
};

import { getTranslations, getConfig } from "@/lib/contentParser";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dictionary = getTranslations();
  const config = getConfig();

  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-sans min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300`}>
        <LanguageProvider dictionary={dictionary}>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer config={config} />
          <Analytics />
          <SpeedInsights />
        </LanguageProvider>
      </body>
    </html>
  );
}

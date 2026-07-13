import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "We Do Charity",
  description: "A youth-led, non-profit organization in Bangladesh focused on transparent, community-empowered philanthropy and sustainable aid. Zero Overhead.",
  openGraph: {
    title: "We Do Charity",
    description: "Charity does not decrease wealth. 100% donation policy directly to beneficiaries.",
    url: "https://wedocharity.com",
    siteName: "We Do Charity",
    images: [
      {
        url: "https://wedocharity.com/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png",
        width: 500,
        height: 500,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
        <LanguageProvider>
          <SchemaOrg />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

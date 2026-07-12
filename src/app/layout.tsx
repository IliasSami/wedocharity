import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SchemaOrg from "@/components/seo/SchemaOrg";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "We Do Charity Foundation",
  description: "A youth-led, non-profit organization in Bangladesh focused on Islamic-inspired philanthropy, community empowerment, and sustainable aid. Zero Overhead.",
  openGraph: {
    title: "We Do Charity Foundation",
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
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
        <SchemaOrg />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Sparkles, Heart } from "lucide-react";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer({ config }: { config?: any }) {
  const { t, translateObject } = useLanguage();
  const data = translateObject(config);

  return (
    <footer className="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/">
              <WordmarkLogo />
            </Link>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-md">
              {data.mission}
            </p>
            <div className="mt-6 flex space-x-4">
              <a href={data.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white rounded">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.543 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href={data.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white rounded">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href={data.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white rounded">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-4">
              {t("footer.quickLinks", "Quick Links")}
            </h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.home", "Home")}</Link></li>
              <li><Link href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.about", "About Us")}</Link></li>
              <li><Link href="/projects" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.projects", "Completed Projects")}</Link></li>
              <li><Link href="/gallery" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.gallery", "Media Gallery")}</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.contact", "Contact Us")}</Link></li>
              <li><Link href="/dashboard" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("nav.dashboard", "Transparency Dashboard")}</Link></li>
              <li><Link href="/sitemap.html" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("footer.sitemap", "HTML Sitemap")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm tracking-wider uppercase mb-4">
              {t("footer.legal", "Legal")}
            </h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("footer.privacy", "Privacy Policy")}</Link></li>
              <li><Link href="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("footer.terms", "Terms of Service")}</Link></li>
              <li><Link href="/refund" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">{t("footer.refund", "Return & Refund Policy")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {data.organizationName}. {t("footer.allRightsReserved", "All rights reserved.")}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 md:mt-0 font-medium italic">
            &ldquo;{data.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}

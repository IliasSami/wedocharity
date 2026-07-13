"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

interface NavigatorWithContext extends Navigator {
  modelContext?: {
    provideContext: (config: unknown) => void;
  };
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (typeof window !== "undefined" && "modelContext" in navigator) {
      try {
        (navigator as NavigatorWithContext).modelContext?.provideContext({
          tools: [
            {
              name: "get_transparency_report",
              description: "Fetch We Do Charity's live financial transparency ledger.",
              inputSchema: { type: "object", properties: {} },
              execute: async () => {
                const res = await fetch("/api/markdown?originalPath=/dashboard");
                return { content: await res.text() };
              }
            }
          ]
        });
      } catch (err) {
        console.error("WebMCP registration error:", err);
      }
    }
  }, []);

  const links = [
    { name: t("nav.home", "Home"), href: "/" },
    { name: t("nav.about", "About Us"), href: "/about" },
    { name: t("nav.projects", "Projects"), href: "/projects" },
    { name: t("nav.gallery", "Gallery"), href: "/gallery" },
    { name: t("nav.dashboard", "Dashboard"), href: "/dashboard" },
    { name: t("nav.contact", "Contact Us"), href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 glass">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white rounded" aria-label={t("nav.home", "Home")}>
              <WordmarkLogo />
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-baseline space-x-8">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Link
                href="/donate"
                className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white dark:focus:ring-offset-black"
              >
                {t("nav.donate", "Donate Now")}
              </Link>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-black hover:bg-gray-100 dark:hover:text-white dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black dark:focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass border-b border-gray-200 dark:border-gray-800 overflow-hidden" 
            id="mobile-menu"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/donate"
                className="bg-black text-white dark:bg-white dark:text-black block px-3 py-2 rounded-md text-base font-bold text-center mt-4 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white dark:focus:ring-offset-black"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.donate", "Donate Now")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

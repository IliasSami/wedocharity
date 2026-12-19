"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import { ArrowUpRight } from "lucide-react";

export default function Footer({ config }: { config: any }) {
  const pathname = usePathname();

  if (pathname === "/atlas") {
    return null;
  }

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-primary)]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--border-subtle)]">
          {/* Brand & Zero-Overhead Mandate */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <WordmarkLogo />
            </Link>
            <p className="body-6 text-[var(--ink-secondary)] max-w-sm">
              Youth-led mutual aid foundation in Bangladesh operating under an audited 100% direct donation policy across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka since October 2024.
            </p>
            <div className="space-y-1 caption-2 text-[var(--ink-secondary)]">
              <p>West Shewrapara, Mirpur 271, Dhaka 1216, BD</p>
              <p className="font-mono">+880 1726-021267 • ilias@wedocharity.com</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              {config?.socials?.youtube && (
                <a
                  href={config.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  YouTube <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.facebook && (
                <a
                  href={config.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  Facebook <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.gbp && (
                <a
                  href={config.socials.gbp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  Google Maps HQ <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.linkedin && (
                <a
                  href={config.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.twitter && (
                <a
                  href={config.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  X <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Column 1: Foundation & Governance */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Foundation
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              <li><Link href="/about" className="hover:text-[var(--ink-primary)]">About Us</Link></li>
              <li><Link href="/about/team" className="hover:text-[var(--ink-primary)]">Our Team</Link></li>
              <li><Link href="/about/partnerships" className="hover:text-[var(--ink-primary)]">Partnerships</Link></li>
              <li><Link href="/about/governance" className="hover:text-[var(--ink-primary)]">Governance Charter</Link></li>
              <li><Link href="/annual-report" className="hover:text-[var(--ink-primary)]">Annual Report</Link></li>
              <li><Link href="/dashboard" className="hover:text-[var(--ink-primary)]">Audit Ledger</Link></li>
            </ul>
          </div>

          {/* Column 2: Impact Pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Impact Pillars
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              <li><Link href="/impact" className="hover:text-[var(--ink-primary)]">All Impact Areas</Link></li>
              <li><Link href="/impact/community-development-education" className="hover:text-[var(--ink-primary)]">Community &amp; Madrasas</Link></li>
              <li><Link href="/impact/education-access-opportunity" className="hover:text-[var(--ink-primary)]">Education Access</Link></li>
              <li><Link href="/impact/climate-resilience-housing" className="hover:text-[var(--ink-primary)]">Climate &amp; Safe Housing</Link></li>
              <li><Link href="/impact/health-sanitation-wellbeing" className="hover:text-[var(--ink-primary)]">Sanitation &amp; WASH</Link></li>
              <li><Link href="/impact/equity-dignity-women" className="hover:text-[var(--ink-primary)]">Widows &amp; Household Dignity</Link></li>
              <li><Link href="/impact/economic-empowerment-mutual-aid" className="hover:text-[var(--ink-primary)]">Food Security &amp; Zakat</Link></li>
            </ul>
          </div>

          {/* Column 3: Participate & Knowledge */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Knowledge &amp; Action
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              <li><Link href="/projects" className="hover:text-[var(--ink-primary)]">19 Verified Projects</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--ink-primary)]">Research Blog (60+)</Link></li>
              <li><Link href="/news" className="hover:text-[var(--ink-primary)]">Newsroom &amp; Press</Link></li>
              <li><Link href="/atlas" className="hover:text-[var(--ink-primary)]">3D Spatial Knowledge Atlas</Link></li>
              <li><Link href="/apply" className="hover:text-[var(--ink-primary)]">Apply / Nominate Family</Link></li>
              <li><Link href="/apply/micro-grants" className="hover:text-[var(--ink-primary)]">Community Micro-Grants</Link></li>
              <li><Link href="/zakat" className="hover:text-[var(--ink-primary)]">Zakat Policy</Link></li>
              <li><Link href="/volunteer" className="hover:text-[var(--ink-primary)]">Volunteer Network</Link></li>
              <li><Link href="/faq" className="hover:text-[var(--ink-primary)]">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--ink-primary)]">Contact Desk</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 caption-4 text-[var(--ink-tertiary)]">
          <p>© {new Date().getFullYear()} We Do Charity Foundation. 100% Direct Donation Policy.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--ink-primary)]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--ink-primary)]">Terms of Service</Link>
            <Link href="/refund" className="hover:text-[var(--ink-primary)]">Refund Policy</Link>
            <Link href="/sitemap.html" className="hover:text-[var(--ink-primary)]">HTML Sitemap</Link>
            <Link href="/llms.txt" className="hover:text-[var(--ink-primary)] font-mono">llms.txt</Link>
            <Link href="/api/knowledge-graph" className="hover:text-[var(--ink-primary)] font-mono">Knowledge Graph JSON</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

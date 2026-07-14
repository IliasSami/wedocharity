import Link from "next/link";
import { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";

export const metadata: Metadata = {
  title: "HTML Sitemap | We Do Charity",
  description: "Navigate all pages and humanitarian projects on the We Do Charity website.",
  alternates: {
    canonical: "https://wedocharity.com/sitemap.html"
  }
};

export default function SitemapPage() {
  const projects = getProjects();
  const sections = [
    {
      title: "Main Pages",
      links: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Completed Projects", href: "/projects" },
        { name: "Donate", href: "/donate" },
        { name: "Media Gallery", href: "/gallery" },
        { name: "Contact Us", href: "/contact" },
        { name: "Transparency Dashboard", href: "/dashboard" },
      ]
    },

    {
      title: "Completed Projects",
      links: projects.map(p => ({
        name: p.name,
        href: `/projects/${p.id}`
      }))
    },

    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Return & Refund Policy", href: "/refund" },
      ]
    },

    {
      title: "Founders",
      links: [
        { name: "Admin Audit Console", href: "/admin" },
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-12">
        Site Map
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {sections.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold mb-6 border-b border-gray-200 dark:border-gray-800 pb-2">
              {section.title}
            </h2>
            <ul className="space-y-4">
              {section.links.map((link, linkIdx) => (
                <li key={linkIdx}>
                  <Link href={link.href} className="text-lg text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

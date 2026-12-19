import { Metadata } from "next";
import { getBlogs, getPillars } from "@/lib/contentParser";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import BlogHubClient from "./BlogHubClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Research, Field Studies & Philanthropy Insights",
  description:
    "Explore 60+ data-backed field studies, rural infrastructure cost benchmarks, Zakat distribution analyses, and WASH/housing research from We Do Charity Foundation in Bangladesh.",
  path: "/blog",
  keywords: [
    "bangladesh philanthropy research blog",
    "rural wash housing zakat field studies",
    "zero overhead charity cost benchmarks",
  ],
});

export default function BlogIndexPage() {
  const blogs = getBlogs();
  const pillars = getPillars();

  const schema = getGenericWebPageSchema({
    path: "/blog",
    title: "Research, Field Studies & Philanthropy Insights | We Do Charity",
    description:
      "Data-backed research corpus covering zero-overhead philanthropy, rural housing, sanitation, Zakat economics, and community education across Bangladesh.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Research Blog", path: "/blog" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Evidence-Based Grassroots Philanthropy
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Research &amp; Field Insights
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              In-depth field reports, BDT procurement benchmarks, and empirical studies connecting national development indicators with verified grassroots interventions across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka.
            </p>
          </div>

          <BlogHubClient blogs={blogs} pillars={pillars} />
        </div>
      </div>
    </>
  );
}

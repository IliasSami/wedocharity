import { getUpdates } from "@/lib/contentParser";
import { Metadata } from "next";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import UpdatesClient from "./UpdatesClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Field Updates & Governance Reports",
  description:
    "Read verified field reports, seasonal wrap-ups, and governance notes from We Do Charity Foundation across Bangladesh.",
  path: "/updates",
  keywords: [
    "we do charity field updates",
    "bangladesh charity seasonal reports",
    "100 percent donation governance notes",
  ],
});

export default function UpdatesPage() {
  const allUpdates = getUpdates();
  const schema = getGenericWebPageSchema({
    path: "/updates",
    title: "Field Updates & Governance Reports | We Do Charity",
    description:
      "Operational field notes and governance updates from We Do Charity Foundation.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Updates", path: "/updates" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <UpdatesClient updates={allUpdates} />
    </>
  );
}

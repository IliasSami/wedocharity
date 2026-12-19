import { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import { getDonateSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import DonateClient from "./DonateClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Donate or Give Zakat | 100% Direct Mutual Aid",
  description:
    "Make a zero-overhead donation to We Do Charity via bKash, Nagad, Upay, or bank transfer. 100% of every Taka funds verified housing, WASH, Zakat rations, and education in Bangladesh.",
  path: "/donate",
  keywords: [
    "donate charity bangladesh bkash nagad",
    "100 percent donation policy ngo",
    "give zakat bangladesh online",
  ],
});

export default function DonatePage() {
  const projects = getProjects();
  const donateSchema = getDonateSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donateSchema) }}
      />
      <DonateClient projects={projects} />
    </>
  );
}

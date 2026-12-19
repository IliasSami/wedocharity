import { getPillars, getPillarBySlug } from "@/lib/contentParser";
import { OG_SIZE, renderBrandedOgCard } from "@/lib/ogCardRenderer";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return getPillars().map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);

  return renderBrandedOgCard({
    eyebrow: pillar ? pillar.eyebrow : "Impact Focus Pillar",
    title: pillar ? pillar.title : "We Do Charity Impact Pillar",
    subtitle: pillar ? pillar.tagline : "Audited grassroots mutual aid across Bangladesh.",
    badgeLeft: pillar ? `${pillar.projectIds.length} Verified Campaigns` : "Bangladesh Operations",
    badgeRight: "Zero Administrative Deduction",
  });
}

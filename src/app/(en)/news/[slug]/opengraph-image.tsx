import { getNews, getNewsBySlug } from "@/lib/contentParser";
import { OG_SIZE, renderBrandedOgCard } from "@/lib/ogCardRenderer";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);

  return renderBrandedOgCard({
    eyebrow: item ? `${item.category} • ${item.dateline}` : "Foundation Newsroom",
    title: item ? item.title : "We Do Charity Official Dispatch",
    subtitle: item ? item.directSummary : "Official campaign audits and governance releases.",
    badgeLeft: item ? `${item.publishedAt} • ${item.location}` : "Mirpur, Dhaka",
    badgeRight: "Audited 100% Direct Disbursement",
  });
}

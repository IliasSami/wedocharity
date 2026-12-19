import { getBlogs, getBlogBySlug } from "@/lib/contentParser";
import { OG_SIZE, renderBrandedOgCard } from "@/lib/ogCardRenderer";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return getBlogs().map((b) => ({ slug: b.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  return renderBrandedOgCard({
    eyebrow: article ? `${article.clusterLabel} • ${article.geography}` : "Field Research Study",
    title: article ? article.title : "We Do Charity Research Hub",
    subtitle: article ? article.directAnswer : "Data-backed humanitarian engineering & audit studies.",
    badgeLeft: article ? `Author: ${article.author}` : "We Do Charity Foundation",
    badgeRight: "Verified Open JSON Ledger • 0% Admin Fee",
  });
}

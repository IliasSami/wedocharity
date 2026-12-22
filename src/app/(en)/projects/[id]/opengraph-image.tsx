import { getProjects } from "@/lib/contentParser";
import { OG_SIZE, renderBrandedOgCard } from "@/lib/ogCardRenderer";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return getProjects().map((p) => ({ id: p.id }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjects().find((p) => p.id === id);

  return renderBrandedOgCard({
    eyebrow: project
      ? `Campaign #${project.project_number} • ${project.geography}`
      : "Verified Campaign Audit",
    title: project ? project.name : "We Do Charity Campaign",
    subtitle:
      project?.outcome ||
      project?.need ||
      "100% direct grassroots mutual aid campaign verified on the ground in Bangladesh.",
    badgeLeft: project
      ? Number(project.raised_bdt) > 0
        ? `Raised: ৳${(Number(project.raised_bdt) || 0).toLocaleString()} BDT`
        : `Disbursed: ৳${(Number(project.spent_bdt) || 0).toLocaleString()} BDT (Reserve)`
      : "Open Ledger",
    badgeRight: `Status: ${project?.status || "VERIFIED"}`,
  });
}

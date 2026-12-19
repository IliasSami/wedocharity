import { Metadata } from "next";
import { getProjects, getGlobalStats } from "@/lib/contentParser";
import { getDashboardSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Live Transparency Ledger Dashboard",
  description:
    "Track every Taka donated across 19 verified campaigns. Inspect live audit ledgers, BDT disbursements, and earmarked Zakat reserves in Bangladesh at 0% overhead.",
  path: "/dashboard",
  keywords: [
    "we do charity transparency dashboard",
    "open ngo financial ledger bangladesh",
    "100 percent donation audit trail",
    "verified charity spending sirajganj moulvibazar",
  ],
});

export default function DashboardPage() {
  const projects = getProjects();
  const globalStats = getGlobalStats();
  const schema = getDashboardSchema();

  const formattedProjects = projects.map((p: any) => ({
    id: p.id,
    project_number: p.project_number,
    name: p.name,
    date_range: p.date_range,
    raised_bdt: Number(p.raised_bdt) || 0,
    spent_bdt: Number(p.spent_bdt) || 0,
    status: p.status,
    geography: p.geography,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <DashboardClient
        initialProjects={formattedProjects}
        initialRaised={globalStats.total_raised}
        initialSpent={globalStats.total_spent}
      />
    </>
  );
}

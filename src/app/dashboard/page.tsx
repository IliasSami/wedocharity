import { Metadata } from "next";
import { projects } from "@/data/siteData";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Transparency Ledger | We Do Charity",
  description: "Track our fundraising, project disbursements, and direct impact with complete transparency. 100% of donations go directly to materials.",
};

export default function DashboardPage() {
  // Convert project properties to match expected types in DashboardClient
  const formattedProjects = projects.map(p => ({
    id: p.id,
    project_number: p.project_number,
    name: p.name,
    date_range: p.date_range,
    raised_bdt: Number(p.raised_bdt) || 0,
    spent_bdt: Number(p.spent_bdt) || 0,
    status: p.status,
    geography: p.geography
  }));

  return <DashboardClient initialProjects={formattedProjects} />;
}

import { Metadata } from "next";
import { projects } from "@/data/siteData";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Transparency Ledger & Financial Dashboard | We Do Charity",
  description: "Track We Do Charity's fundraising, project disbursements, and direct impact with 100% financial transparency. Review our verified audit ledger and zero-overhead policy.",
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

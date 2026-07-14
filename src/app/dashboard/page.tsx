import { Metadata } from "next";
import { projects } from "@/data/siteData";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Transparency Ledger & Financial Dashboard",
  description: "Track We Do Charity's fundraising, project disbursements, and direct impact with 100% financial transparency. Review our verified audit ledger and zero-overhead policy.",
  alternates: {
    canonical: "https://wedocharity.com/dashboard"
  },
  openGraph: {
    title: "Transparency Ledger & Financial Dashboard",
    description: "Track We Do Charity's fundraising, project disbursements, and direct impact with 100% financial transparency. Review our verified audit ledger and zero-overhead policy.",
    url: "https://wedocharity.com/dashboard",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Transparency Ledger & Financial Dashboard",
    description: "Track We Do Charity's fundraising, project disbursements, and direct impact with 100% financial transparency. Review our verified audit ledger and zero-overhead policy.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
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

  const initialRaised = formattedProjects.reduce((sum, p) => sum + p.raised_bdt, 0);
  const initialSpent = formattedProjects.reduce((sum, p) => sum + p.spent_bdt, 0);

  return <DashboardClient initialProjects={formattedProjects} initialRaised={initialRaised} initialSpent={initialSpent} />;
}

import { Metadata } from "next";
import { getProjects, getGlobalStats } from "@/lib/contentParser";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Live Transparency Dashboard | We Do Charity",
  description: "Track every Taka donated. View live audit ledgers and financial breakdowns for all mutual aid projects in Bangladesh.",
  alternates: {
    canonical: "https://wedocharity.com/dashboard"
  },
  openGraph: {
    title: "Live Transparency Dashboard",
    description: "Real-time financial audit and impact tracking for We Do Charity's mutual aid efforts in Bangladesh. 100% transparent.",
    url: "https://wedocharity.com/dashboard",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Dashboard" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Transparency Dashboard",
    description: "Real-time financial audit and impact tracking for We Do Charity's mutual aid efforts in Bangladesh. 100% transparent.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function DashboardPage() {
  const projects = getProjects();
  const globalStats = getGlobalStats();

  const formattedProjects = projects.map((p: any) => ({
    id: p.id,
    project_number: p.project_number,
    name: p.name,
    date_range: p.date_range,
    raised_bdt: Number(p.raised_bdt) || 0,
    spent_bdt: Number(p.spent_bdt) || 0,
    status: p.status,
    geography: p.geography
  }));

  return <DashboardClient 
    initialProjects={formattedProjects} 
    initialRaised={globalStats.total_raised} 
    initialSpent={globalStats.total_spent} 
  />;
}

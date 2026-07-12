import { NextRequest } from "next/server";
import { projects } from "@/data/siteData";

export async function GET(request: NextRequest) {
  const originalPath = request.nextUrl.searchParams.get("originalPath") || "/";

  let markdown = "";

  if (originalPath === "/" || originalPath === "") {
    const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
    markdown = `# We Do Charity - Mutual Aid & Transparency Collective

A youth-led non-profit organization in Bangladesh pioneering 100% transparent, zero-overhead philanthropy since 2024.

## Key Facts & Figures
- **Total Campaigns Completed**: ${projects.length}
- **Total Funds Raised & Spent**: ${totalRaised.toLocaleString()} BDT
- **Operating Deductions**: 0 BDT (100% efficiency)
- **Primary Locations**: Sirajganj, Moulvibazar, Kushtia, Dhaka

## Our Core Pillars
1. **Sharing Wealth**: Providing financial support, home repairs, and sanitary facilities to vulnerable families.
2. **Sharing Knowledge**: Supporting student development, Madrasa study halls, and lights/PA systems for classrooms.
3. **Sharing Networks**: Mobilizing classmate batch collaborations and grassroots volunteer circles.

## Featured Projects
${projects.slice(0, 5).map(p => `- **[${p.name}](/projects/${p.id})** (${p.date_range}): ${p.outcome || p.need}`).join("\n")}

---
**Contact**: +880 1726-021267 | West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh
`;
  } else if (originalPath === "/about") {
    const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
    markdown = `# About We Do Charity

We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.

## Tagline
> "Charity does not decrease wealth."

## Operating Principles
- **100% Donation Policy**: Zero administration costs or transactional overhead are deducted from donations.
- **Dignity & Privacy**: Recipient names are masked using aliases, and close-ups of vulnerable beneficiaries (widows, young children) are never published.
- **No Medical Cases Policy (Post-Jan 2026)**: Shifted entirely to sustainable housing, sanitation, and education.

## Core Impact
To date, We Do Charity has completed ${projects.length} projects, raising and deploying over ${totalRaised.toLocaleString()} BDT to support orphans, widows, students, and refugees.
`;
  } else if (originalPath === "/team") {
    markdown = `# Our Team - We Do Charity

Founded by four co-founders leveraging digital networks and search engine expertise to amplify grassroots mutual aid across Bangladesh.

## Co-Founders
- **Ilias Ahmed**: Lead Organizer & SEO Consultant
- **Rabbi Miah**: Operations Lead, Moulvibazar
- **Mutasim Billah Mahin**: Sirajganj Digital Marketing & Field Coordinator
- **Imtiaz Ahmed Dipto**: Content Strategy Lead
`;
  } else if (originalPath === "/projects" || originalPath.startsWith("/projects/")) {
    const projectId = originalPath.split("/")[2];
    const project = projects.find(p => p.id === projectId);

    if (project) {
      markdown = `# ${project.name}

- **Date Range**: ${project.date_range}
- **Geography**: ${project.geography}
- **Status**: ${project.status}
- **Funds Raised**: ${Number(project.raised_bdt).toLocaleString()} BDT
- **Funds Spent**: ${Number(project.spent_bdt).toLocaleString()} BDT

## The Story & Outcomes
${project.outcome || project.need || "Providing vital community aid in Bangladesh."}

### Financial Transparency
All funds raised were fully utilized for materials and local labor with 0 BDT deducted:
${project.expense_breakdown ? Object.entries(project.expense_breakdown).map(([item, cost]) => `- **${item.replace(/_/g, " ")}**: ${cost.toLocaleString()} BDT`).join("\n") : "- No itemized ledger available."}
`;
    } else {
      markdown = `# Completed Projects Catalog

We Do Charity has executed ${projects.length} distinct mutual aid initiatives since 2024.

## Projects List
${projects.map(p => `- **[P${p.project_number}: ${p.name}](/projects/${p.id})** (${p.status}) - Raised: ${Number(p.raised_bdt).toLocaleString()} BDT`).join("\n")}
`;
    }
  } else if (originalPath === "/dashboard") {
    const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
    markdown = `# Transparency & Financial Ledger

We Do Charity is dedicated to absolute auditability. Zero administrative overhead.

## Aggregate Financials
- **Total Collections**: ${totalRaised.toLocaleString()} BDT
- **Total Disbursements**: ${totalRaised.toLocaleString()} BDT
- **Overhead Cost**: 0 BDT (100% donation efficiency)

## Campaign Ledger
| ID | Campaign | Geography | Raised (BDT) | Spent (BDT) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
${projects.map(p => `| P${p.project_number} | [${p.name}](/projects/${p.id}) | ${p.geography} | ${Number(p.raised_bdt).toLocaleString()} | ${Number(p.spent_bdt).toLocaleString()} | ${p.status} |`).join("\n")}
`;
  } else {
    markdown = `# We Do Charity

Requested path: ${originalPath}
`;
  }

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "x-markdown-tokens": "2048",
    },
  });
}

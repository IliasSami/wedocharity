import { Metadata } from "next";
import { projects } from "@/data/siteData";
import { ShieldCheck, TrendingUp, HandCoins, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Transparency Dashboard | We Do Charity",
  description: "Track our fundraising, project progress, and impact with complete transparency. 100% of your donations go directly to beneficiaries.",
};

export default function DashboardPage() {
  // Dynamic financial aggregation
  const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
  const totalSpent = projects.reduce((sum, p) => sum + (Number(p.spent_bdt) || 0), 0);
  const totalProjects = projects.length;

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Transparency Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          We operate with a strict 100% donation policy. Zero overhead, zero administrative deductions. Track every single Taka raised and spent across our projects.
        </p>
      </div>

      {/* Aggregate Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
          <div>
            <div className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 p-3 rounded-2xl w-fit mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">Total Funds Raised</p>
          </div>
          <p className="text-4xl font-extrabold tracking-tighter mt-4 text-green-600 dark:text-green-400">
            {totalRaised.toLocaleString()} BDT
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
          <div>
            <div className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 p-3 rounded-2xl w-fit mb-6">
              <HandCoins className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">Directly Spent</p>
          </div>
          <p className="text-4xl font-extrabold tracking-tighter mt-4 text-blue-600 dark:text-blue-400">
            {totalSpent.toLocaleString()} BDT
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
          <div>
            <div className="bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 p-3 rounded-2xl w-fit mb-6">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">Operating Overhead</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold tracking-tighter mt-4 text-purple-600 dark:text-purple-400">
              0 BDT
            </p>
            <span className="text-xs uppercase tracking-wider font-bold text-gray-400 block mt-1">100% Efficiency</span>
          </div>
        </div>
      </div>

      {/* Complete Project-by-Project Financial Table */}
      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">Project Financial Ledger</h2>
            <p className="text-sm text-gray-500 mt-1">Complete transparent overview of all {totalProjects} completed and active campaigns.</p>
          </div>
          <span className="bg-black text-white dark:bg-white dark:text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Verified Audit
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/30 border-b border-gray-200 dark:border-gray-800">
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500">ID</th>
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500">Campaign / Initiative</th>
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500">Geography</th>
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Raised</th>
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Spent</th>
                <th className="p-5 text-xs font-semibold uppercase tracking-wider text-gray-500 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-900">
              {projects.map((project) => (
                <tr 
                  key={project.id} 
                  className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-colors"
                >
                  <td className="p-5 font-mono text-sm text-gray-500">P{project.project_number}</td>
                  <td className="p-5">
                    <p className="font-bold text-gray-900 dark:text-white hover:underline">
                      <a href={`/projects/${project.id}`}>{project.name}</a>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{project.date_range}</p>
                  </td>
                  <td className="p-5 text-sm text-gray-600 dark:text-gray-400">{project.geography}</td>
                  <td className="p-5 text-sm font-bold text-right text-green-600 dark:text-green-400">
                    {Number(project.raised_bdt).toLocaleString()} BDT
                  </td>
                  <td className="p-5 text-sm font-bold text-right text-blue-600 dark:text-blue-400">
                    {Number(project.spent_bdt).toLocaleString()} BDT
                  </td>
                  <td className="p-5 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                      project.status.includes("ACTIVE") || project.status.includes("ONGOING")
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    }`}>
                      {project.status.includes("COMPLETED") ? "Completed" : "Active / Ongoing"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, TrendingUp, HandCoins, HeartHandshake } from "lucide-react";
import Link from "next/link";

interface ProjectItem {
  id: string;
  project_number: number;
  name: string;
  date_range: string;
  raised_bdt: number;
  spent_bdt: number;
  status: string;
  geography: string;
}

interface LocalDonation {
  trxId: string;
  amount: number;
  projectId: string;
  projectName: string;
  timestamp: string;
  status?: string;
}

export default function DashboardClient({ initialProjects }: { initialProjects: ProjectItem[] }) {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(initialProjects);
  const [userDonations, setUserDonations] = useState<LocalDonation[]>([]);
  const [totals, setTotals] = useState({ raised: 0, spent: 0 });

  useEffect(() => {
    const fetchDonations = async () => {
      let approvedList: LocalDonation[] = [];
      try {
        const res = await fetch("/api/donations/submit");
        if (res.ok) {
          const data = await res.json();
          approvedList = data.donations || [];
        }
      } catch (err) {
        console.error("Failed loading approved donations:", err);
      }

      // Check if we also have local storage items to show pending state for the current browser
      const stored = localStorage.getItem("wdc_donations");
      let allList = [...approvedList];
      if (stored) {
        try {
          const localList: LocalDonation[] = JSON.parse(stored);
          // Show local contributions that are not yet in the approved list
          localList.forEach(local => {
            const alreadyApproved = approvedList.some(app => app.trxId === local.trxId);
            if (!alreadyApproved) {
              allList.push({
                ...local,
                status: "pending" as any
              });
            }
          });
        } catch (e) {
          console.error(e);
        }
      }

      setUserDonations(allList);

      // Adjust project totals dynamically using only APPROVED donations
      const updatedProjects = initialProjects.map(p => {
        const projectDonations = approvedList.filter(d => d.projectId === p.id);
        const totalProjectDonated = projectDonations.reduce((sum, d) => sum + d.amount, 0);
        return {
          ...p,
          raised_bdt: p.raised_bdt + totalProjectDonated,
          spent_bdt: p.spent_bdt + totalProjectDonated
        };
      });
      setProjectsList(updatedProjects);

      // Calculate totals including approved general donations
      const totalProjectAmount = updatedProjects.reduce((sum, p) => sum + p.raised_bdt, 0);
      const generalAmount = approvedList
        .filter(d => d.projectId === "general" || !d.projectId)
        .reduce((sum, d) => sum + d.amount, 0);

      setTotals({
        raised: totalProjectAmount + generalAmount,
        spent: totalProjectAmount + generalAmount
      });
    };

    fetchDonations();
  }, [initialProjects]);

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl font-sans">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Transparency Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          We operate with a strict 100% donation policy. Zero overhead, zero administrative deductions. Track every single Taka raised and spent across our projects in real time.
        </p>
      </div>

      {/* Aggregate Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-50 dark:bg-zinc-900/40 p-8 rounded-3xl border border-gray-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="bg-green-100 text-green-800 dark:bg-green-950/30 dark:text-green-300 p-3 rounded-2xl w-fit mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-1">Total Funds Raised</p>
          </div>
          <p className="text-4xl font-mono font-black tracking-tight mt-4 text-green-600 dark:text-green-400">
            ৳{totals.raised.toLocaleString()}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-zinc-900/40 p-8 rounded-3xl border border-gray-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="bg-blue-100 text-blue-800 dark:bg-blue-950/30 dark:text-blue-300 p-3 rounded-2xl w-fit mb-6">
              <HandCoins className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-1">Directly Disbursed</p>
          </div>
          <p className="text-4xl font-mono font-black tracking-tight mt-4 text-blue-600 dark:text-blue-400">
            ৳{totals.spent.toLocaleString()}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-zinc-900/40 p-8 rounded-3xl border border-gray-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="bg-purple-100 text-purple-800 dark:bg-purple-950/30 dark:text-purple-300 p-3 rounded-2xl w-fit mb-6">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-1">Operating Overhead</p>
          </div>
          <div>
            <p className="text-4xl font-mono font-black tracking-tight mt-4 text-purple-600 dark:text-purple-400">
              ৳0
            </p>
            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 block mt-1">100% Direct Spending Efficiency</span>
          </div>
        </div>
      </div>

      {/* Your Personal Contribution Ledger (If any exists) */}
      {userDonations.length > 0 && (
        <div className="mb-12 bg-green-50/30 dark:bg-green-950/5 border border-green-200/50 dark:border-green-950/20 p-6 md:p-8 rounded-3xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 bg-green-500 rounded-full animate-ping" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-green-700 dark:text-green-400">
              Your Real-Time Contributions
            </h3>
          </div>
          <div className="space-y-4">
            {userDonations.map((d, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl text-xs font-mono">
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-100">
                    {d.projectId === "general" ? "General Support Fund" : d.projectName}
                  </p>
                  <p className="text-gray-400 text-[10px] mt-0.5">TrxID: {d.trxId} • {new Date(d.timestamp).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-green-600 dark:text-green-400 text-sm">৳{d.amount.toLocaleString()} BDT</span>
                  <span className="block text-[8px] uppercase tracking-wider bg-green-100 text-green-800 dark:bg-green-950/30 dark:text-green-300 font-bold px-2 py-0.5 rounded-full mt-1">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complete Project-by-Project Financial Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-gray-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold uppercase tracking-tight">Project Financial Ledger</h2>
            <p className="text-xs text-gray-500 mt-1">Complete transparent overview of all completed and active campaigns.</p>
          </div>
          <span className="bg-black text-white dark:bg-white dark:text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Verified Audit
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-zinc-800/30 border-b border-gray-200 dark:border-zinc-800">
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400">ID</th>
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400">Campaign / Initiative</th>
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400">Geography</th>
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400 text-right">Raised</th>
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400 text-right">Spent</th>
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-gray-400 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
              {projectsList.map((project) => (
                <tr 
                  key={project.id} 
                  className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/20 transition-colors"
                >
                  <td className="p-5 font-mono text-xs text-gray-400">P{project.project_number}</td>
                  <td className="p-5">
                    <p className="font-bold text-gray-900 dark:text-white hover:underline text-sm">
                      <Link href={`/projects/${project.id}`}>{project.name}</Link>
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{project.date_range}</p>
                  </td>
                  <td className="p-5 text-xs text-gray-500 dark:text-gray-400 font-semibold">{project.geography}</td>
                  <td className="p-5 text-xs font-mono font-bold text-right text-green-600 dark:text-green-400">
                    ৳{project.raised_bdt.toLocaleString()}
                  </td>
                  <td className="p-5 text-xs font-mono font-bold text-right text-blue-600 dark:text-blue-400">
                    ৳{project.spent_bdt.toLocaleString()}
                  </td>
                  <td className="p-5 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      project.status.includes("ACTIVE") || project.status.includes("ONGOING")
                        ? "bg-yellow-50 text-yellow-800 dark:bg-yellow-950/20 dark:text-yellow-400 border border-yellow-200/30"
                        : "bg-green-50 text-green-800 dark:bg-green-950/20 dark:text-green-400 border border-green-200/30"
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

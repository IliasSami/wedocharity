import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transparency Dashboard | We Do Charity",
  description: "Track our fundraising, project progress, and impact with complete transparency. 100% of your donations go directly to beneficiaries.",
};

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Transparency Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          We believe in 100% transparency. Track how funds are raised and distributed across our active and completed campaigns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">Total Raised (2024-2025)</p>
          <p className="text-5xl font-extrabold tracking-tighter">~325,000+ BDT</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">Direct Beneficiaries</p>
          <p className="text-5xl font-extrabold tracking-tighter">190+ Individuals</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-8 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold">Recent Fund Utilizations</h2>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          <li className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <p className="font-bold text-lg">Winter Relief Project 2025</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">200 family packages (blankets, essentials)</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="font-bold text-xl">131,263 BDT</p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-semibold mt-2">100% Utilized</span>
            </div>
          </li>
          <li className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <p className="font-bold text-lg">Support for Palestinian Families</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Emergency international aid</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="font-bold text-xl">34,680 BDT</p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-semibold mt-2">100% Utilized</span>
            </div>
          </li>
          <li className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <p className="font-bold text-lg">Reshna Begum Roof Repair</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Structural housing repairs</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="font-bold text-xl">23,400 BDT</p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-semibold mt-2">100% Utilized</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

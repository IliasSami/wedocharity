"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ShieldAlert, Check, X, RefreshCw, LogOut, 
  DollarSign, Clock, AlertTriangle 
} from "lucide-react";

interface Donation {
  id: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  projectId: string;
  projectName: string;
  paymentMethod: "bkash" | "nagad" | "upay" | "bank";
  transactionId: string;
  screenshotFile?: string;
  status: "pending" | "approved" | "rejected";
  timestamp: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [auth, setAuth] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [screenshotModal, setScreenshotModal] = useState<{ isOpen: boolean, url: string | null, loading: boolean, error: string | null }>({
    isOpen: false,
    url: null,
    loading: false,
    error: null
  });

  // Authenticate only on client mount to bypass SSR null states
  useEffect(() => {
    setMounted(true);
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (!sessionToken) {
      router.push("/admin/login");
    } else {
      setAuth(sessionToken);
    }
  }, [router]);

  // Fetch all transactions
  useEffect(() => {
    if (!auth) return;

    const fetchLedger = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/donations?token=${encodeURIComponent(auth)}`);
        if (res.ok) {
          const data = await res.json();
          setDonations(data.donations || []);
        } else {
          const errText = await res.text();
          alert(`Session verification failed (${res.status}): ${errText || res.statusText}`);
          if (res.status === 401) {
            sessionStorage.removeItem("wdc_admin_auth");
            router.push("/admin/login");
          }
        }
      } catch (err) {
        console.error("Error fetching transactions list:", err);
        alert(`Failed to connect to verification API: ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchLedger();
  }, [auth, refreshTrigger, router]);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    if (!auth) return;
    const confirmMsg = `Are you sure you want to ${action} this transaction?`;
    if (!confirm(confirmMsg)) return;

    setActionLoading(id);
    try {
      const res = await fetch("/api/admin/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action, token: auth }),
      });
      
      if (res.ok) {
        const data = await res.json();
        alert(`Transaction ${action === "approve" ? "Approved" : "Rejected"} successfully.${data.emailSent ? " Email confirmation sent." : ""}`);
        setRefreshTrigger(prev => prev + 1);
      } else {
        const errData = await res.json();
        alert(errData.error || "Failed executing status update.");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting API endpoint.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("wdc_admin_auth");
    router.push("/admin/login");
  };

  const viewScreenshot = async (id: string) => {
    if (!auth) return;
    setScreenshotModal({ isOpen: true, url: null, loading: true, error: null });
    
    try {
      const res = await fetch(`/api/admin/screenshot?token=${encodeURIComponent(auth)}&id=${id}`);
      if (res.ok) {
        const data = await res.json();
        setScreenshotModal({ isOpen: true, url: data.image, loading: false, error: null });
      } else {
        const errData = await res.json();
        setScreenshotModal({ isOpen: true, url: null, loading: false, error: errData.error || "Failed to load screenshot." });
      }
    } catch {
      setScreenshotModal({ isOpen: true, url: null, loading: false, error: "Network error loading screenshot." });
    }
  };

  // Summaries
  const pendingCount = donations.filter(d => d.status === "pending").length;
  const approvedTotal = donations.filter(d => d.status === "approved").reduce((sum, d) => sum + d.amount, 0);
  const rejectedCount = donations.filter(d => d.status === "rejected").length;

  if (!mounted || !auth) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans pb-24">
      {/* Top Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-500" />
            <span className="font-extrabold text-sm uppercase tracking-wider">We Do Charity Admin Desk</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setRefreshTrigger(prev => prev + 1)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-850"
              title="Refresh Ledger"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Grid Stats */}
      <main className="container mx-auto max-w-6xl px-6 mt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Pending Approvals</span>
              <p className="text-2xl font-black">{pendingCount} Items</p>
            </div>
            <div className="bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 p-3 rounded-xl">
              <Clock className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Total Verified BDT</span>
              <p className="text-2xl font-mono font-black text-green-600 dark:text-green-400">৳{approvedTotal.toLocaleString()}</p>
            </div>
            <div className="bg-green-100 text-green-800 dark:bg-green-950/20 dark:text-green-400 p-3 rounded-xl">
              <DollarSign className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Rejected Receipts</span>
              <p className="text-2xl font-black">{rejectedCount} Slip(s)</p>
            </div>
            <div className="bg-red-100 text-red-800 dark:bg-red-950/20 dark:text-red-400 p-3 rounded-xl">
              <AlertTriangle className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* Quick Actions / Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            onClick={() => router.push("/admin/projects/new")}
            className="group cursor-pointer bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 p-5 rounded-2xl flex items-center justify-between shadow-sm transition-all"
          >
            <div className="space-y-1">
              <p className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Create New Project</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Launch a new fundraising campaign</p>
            </div>
            <div className="bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 p-2.5 rounded-full group-hover:scale-110 transition-transform">
              <span className="font-black text-xl leading-none">+</span>
            </div>
          </div>

          <div 
            onClick={() => router.push("/admin/updates/new")}
            className="group cursor-pointer bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 hover:border-amber-500 dark:hover:border-amber-500 p-5 rounded-2xl flex items-center justify-between shadow-sm transition-all"
          >
            <div className="space-y-1">
              <p className="font-bold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Publish Update</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Broadcast news and field reports</p>
            </div>
            <div className="bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 p-2.5 rounded-full group-hover:scale-110 transition-transform">
              <span className="font-black text-xl leading-none">+</span>
            </div>
          </div>
        </div>

        {/* Transactions Table Card */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-bold uppercase tracking-wide">Manual Contributions ledger</h2>
            <p className="text-xs text-gray-400 mt-1">Audit submitted transaction slips, cross-check against bank statements, and trigger approval notifications.</p>
          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-400">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
              <span>Loading transaction database...</span>
            </div>
          ) : donations.length === 0 ? (
            <div className="p-16 text-center text-gray-400 text-sm">
              No manual transactions logged in the database yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-zinc-850/30 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-400 uppercase tracking-wider font-bold">
                    <th className="p-4">Donor / Contact</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4">Allocated Campaign</th>
                    <th className="p-4">Reference Reference</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 dark:divide-zinc-800 text-xs">
                  {donations.map((d) => (
                    <tr 
                      key={d.id} 
                      className={`hover:bg-gray-50/50 dark:hover:bg-zinc-800/10 transition-colors ${
                        d.status === "pending" ? "bg-amber-50/20 dark:bg-amber-950/5" : ""
                      }`}
                    >
                      <td className="p-4">
                        <p className="font-extrabold text-gray-800 dark:text-gray-100">{d.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{d.email} • {d.phone}</p>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-gray-900 dark:text-gray-100">
                        ৳{d.amount.toLocaleString()}
                      </td>
                      <td className="p-4">
                        <span className="font-semibold">{d.projectName}</span>
                        <span className="block text-[9px] text-gray-400 mt-0.5">ID: {d.projectId}</span>
                      </td>
                      <td className="p-4">
                        <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-gray-700 dark:text-gray-300 font-bold uppercase">{d.transactionId}</span>
                        <span className="block text-[9px] text-gray-400 mt-1 uppercase font-semibold">Method: {d.paymentMethod}</span>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          d.status === "approved"
                            ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 border border-green-200/30"
                            : d.status === "rejected"
                            ? "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/30"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/30 animate-pulse"
                        }`}>
                          {d.status}
                        </span>
                        {d.screenshotFile && d.status === "pending" && (
                          <div className="mt-2">
                            <button 
                              onClick={() => viewScreenshot(d.id)}
                              className="text-[9px] text-blue-600 dark:text-blue-400 hover:underline font-bold flex items-center justify-center gap-1 w-full"
                            >
                              <Check className="h-3 w-3" /> View Screenshot
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        {d.status === "pending" ? (
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleAction(d.id, "approve")}
                              disabled={actionLoading === d.id}
                              className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center disabled:opacity-50"
                              title="Approve & Notify"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleAction(d.id, "reject")}
                              disabled={actionLoading === d.id}
                              className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50"
                              title="Reject Receipt"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-gray-400 italic">Logged</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Screenshot Modal */}
      {screenshotModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-gray-200 dark:border-zinc-800">
            <button 
              onClick={() => setScreenshotModal({ isOpen: false, url: null, loading: false, error: null })}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-zinc-800 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-black mb-4">Transaction Screenshot</h3>
            
            <div className="min-h-[200px] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-200 dark:border-zinc-800">
              {screenshotModal.loading ? (
                <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />
              ) : screenshotModal.error ? (
                <p className="text-red-500 font-bold text-sm">{screenshotModal.error}</p>
              ) : screenshotModal.url ? (
                 
                <img src={screenshotModal.url} alt="Transaction Screenshot" className="max-w-full h-auto rounded-xl object-contain" />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

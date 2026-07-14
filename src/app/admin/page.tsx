"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ShieldAlert, Check, X, RefreshCw, LogOut, 
  DollarSign, Clock, AlertTriangle, FileText, 
  Megaphone, Settings, Edit, Trash2, Key, 
  FileCode, Layers, Server, UserCheck, ShieldAlert as ShieldAlertIcon, Plus
} from "lucide-react";
import Link from "next/link";
import { startRegistration } from "@simplewebauthn/browser";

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

interface Project {
  id: string;
  project_number: number;
  name: string;
  status: string;
  target_bdt: number;
  raised_bdt: number;
  spent_bdt: number;
}

interface Update {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
}

interface StaticPage {
  key: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [auth, setAuth] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"donations" | "projects" | "updates" | "pages" | "settings">("donations");
  
  // Data State
  const [donations, setDonations] = useState<Donation[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [pages, setPages] = useState<StaticPage[]>([]);
  
  // Statuses
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  
  // Vercel & Passkey Settings State
  const [vercelStatus, setVercelStatus] = useState<any>(null);
  const [statusPolling, setStatusPolling] = useState(false);
  const [passkeyLoading, setPasskeyLoading] = useState(false);
  const [passkeySuccess, setPasskeySuccess] = useState<string | null>(null);
  const [passkeyError, setPasskeyError] = useState<string | null>(null);

  const [screenshotModal, setScreenshotModal] = useState<{ isOpen: boolean, url: string | null, loading: boolean, error: string | null }>({
    isOpen: false,
    url: null,
    loading: false,
    error: null
  });

  // Client-side authentication check
  useEffect(() => {
    setMounted(true);
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (!sessionToken) {
      router.push("/admin/login");
    } else {
      setAuth(sessionToken);
    }
  }, [router]);

  // Fetch all CMS content and donations
  useEffect(() => {
    if (!auth) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch donations
        const donRes = await fetch(`/api/admin/donations?token=${encodeURIComponent(auth)}`);
        if (donRes.ok) {
          const donData = await donRes.json();
          setDonations(donData.donations || []);
        } else if (donRes.status === 401) {
          sessionStorage.removeItem("wdc_admin_auth");
          router.push("/admin/login");
          return;
        }

        // Fetch CMS contents (projects, updates, pages)
        const contentRes = await fetch(`/api/admin/content?token=${encodeURIComponent(auth)}`);
        if (contentRes.ok) {
          const contentData = await contentRes.json();
          setProjects(contentData.projects || []);
          setUpdates(contentData.updates || []);
          setPages(contentData.pages || []);
        }
      } catch (err) {
        console.error("Error loading administrative data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [auth, refreshTrigger, router]);

  // Poll Vercel & Config Status
  useEffect(() => {
    if (!auth) return;

    const pollStatus = async () => {
      setStatusPolling(true);
      try {
        const res = await fetch(`/api/admin/status?token=${encodeURIComponent(auth)}`);
        if (res.ok) {
          const statusData = await res.json();
          setVercelStatus(statusData);
        }
      } catch (err) {
        console.error("Error retrieving status config:", err);
      } finally {
        setStatusPolling(false);
      }
    };

    pollStatus();
    const interval = setInterval(pollStatus, 15000);
    return () => clearInterval(interval);
  }, [auth]);

  const handleLogout = () => {
    sessionStorage.removeItem("wdc_admin_auth");
    router.push("/admin/login");
  };

  // Donations ledger approvals
  const handleDonationAction = async (id: string, action: "approve" | "reject") => {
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

  // Delete project
  const handleDeleteProject = async (id: string) => {
    if (!auth) return;
    if (!confirm("Are you sure you want to permanently delete this project? This will rebuild global statistics.")) return;

    setActionLoading(id);
    const githubToken = localStorage.getItem("wdc_github_token") || "";
    try {
      const res = await fetch("/api/admin/projects/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, token: auth, githubToken }),
      });

      if (res.ok) {
        alert("Project deleted successfully.");
        setRefreshTrigger(prev => prev + 1);
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete project.");
      }
    } catch (err) {
      console.error("Delete project network error:", err);
      alert("Network error deleting project.");
    } finally {
      setActionLoading(null);
    }
  };

  // Delete update blog
  const handleDeleteUpdate = async (slug: string) => {
    if (!auth) return;
    if (!confirm("Are you sure you want to delete this update update?")) return;

    setActionLoading(slug);
    const githubToken = localStorage.getItem("wdc_github_token") || "";
    try {
      const res = await fetch("/api/admin/updates/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, token: auth, githubToken }),
      });

      if (res.ok) {
        alert("Update deleted successfully.");
        setRefreshTrigger(prev => prev + 1);
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete update.");
      }
    } catch (err) {
      console.error("Delete update network error:", err);
      alert("Network error deleting update.");
    } finally {
      setActionLoading(null);
    }
  };

  // Passkey enrollment on device
  const handleRegisterPasskey = async () => {
    if (!auth) return;
    setPasskeyLoading(true);
    setPasskeySuccess(null);
    setPasskeyError(null);

    const githubToken = localStorage.getItem("wdc_github_token") || "";

    try {
      // 1. Get options from server
      const res = await fetch(`/api/admin/passkey/register/options?token=${encodeURIComponent(auth)}`);
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to fetch passkey options.");
      }
      
      const options = await res.json();

      // 2. Browser starts authenticator enrollment
      const credential = await startRegistration({
        optionsJSON: options
      });

      // 3. Verify assertion on server
      const verifyRes = await fetch("/api/admin/passkey/register/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credential,
          token: auth,
          githubToken
        })
      });

      if (verifyRes.ok) {
        setPasskeySuccess("Passkey enrolled successfully! You can now authenticate with TouchID/FaceID.");
      } else {
        const verifyData = await verifyRes.json();
        throw new Error(verifyData.error || "Server validation failed.");
      }
    } catch (err: any) {
      console.error("Passkey registration error:", err);
      setPasskeyError(err.message || "Failed to register passkey. Verify device capabilities.");
    } finally {
      setPasskeyLoading(false);
    }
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

  // Stats summaries
  const pendingCount = donations.filter(d => d.status === "pending").length;
  const approvedTotal = donations.filter(d => d.status === "approved").reduce((sum, d) => sum + d.amount, 0);
  const rejectedCount = donations.filter(d => d.status === "rejected").length;

  if (!mounted || !auth) {
    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-zinc-100 font-sans pb-24 transition-colors duration-200">
      {/* Top Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-500 animate-pulse" />
            <span className="font-extrabold text-sm uppercase tracking-wider">We Do Charity Admin Desk</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setRefreshTrigger(prev => prev + 1)}
              disabled={loading}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-red-100 dark:hover:bg-red-950/40 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Grid Stats */}
      <main className="container mx-auto max-w-6xl px-6 mt-10 space-y-8">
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

        {/* Tab Selection Navigation */}
        <div className="border-b border-gray-200 dark:border-zinc-800 flex overflow-x-auto gap-4 pt-2">
          <button
            onClick={() => setActiveTab("donations")}
            className={`pb-3 px-1 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "donations"
                ? "border-black dark:border-white text-black dark:text-white"
                : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
            }`}
          >
            <DollarSign className="h-4 w-4" /> Donations
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`pb-3 px-1 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "projects"
                ? "border-black dark:border-white text-black dark:text-white"
                : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
            }`}
          >
            <Layers className="h-4 w-4" /> Projects
          </button>
          <button
            onClick={() => setActiveTab("updates")}
            className={`pb-3 px-1 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "updates"
                ? "border-black dark:border-white text-black dark:text-white"
                : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
            }`}
          >
            <Megaphone className="h-4 w-4" /> Field Updates
          </button>
          <button
            onClick={() => setActiveTab("pages")}
            className={`pb-3 px-1 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "pages"
                ? "border-black dark:border-white text-black dark:text-white"
                : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
            }`}
          >
            <FileCode className="h-4 w-4" /> Page Content
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`pb-3 px-1 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "settings"
                ? "border-black dark:border-white text-black dark:text-white"
                : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
            }`}
          >
            <Settings className="h-4 w-4" /> Settings & Security
          </button>
        </div>

        {/* Tab 1: Donations (Contributions ledger approval list) */}
        {activeTab === "donations" && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-200">
            <div className="p-6 border-b border-gray-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold uppercase tracking-wide">Manual Contributions ledger</h2>
                <p className="text-xs text-gray-400 mt-1">Audit submitted transaction slips, cross-check against bank statements, and trigger approval notifications.</p>
              </div>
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
                    <tr className="bg-gray-50/50 dark:bg-zinc-850/30 border-b border-gray-200 dark:border-zinc-800 text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="p-4">Donor / Contact</th>
                      <th className="p-4 text-right">Amount</th>
                      <th className="p-4">Allocated Campaign</th>
                      <th className="p-4">Reference</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-xs">
                    {donations.map((d) => (
                      <tr 
                        key={d.id} 
                        className={`hover:bg-gray-50/30 dark:hover:bg-zinc-800/10 transition-colors ${
                          d.status === "pending" ? "bg-amber-50/10 dark:bg-amber-950/5" : ""
                        }`}
                      >
                        <td className="p-4">
                          <p className="font-bold text-gray-800 dark:text-gray-100">{d.name}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">{d.email} • {d.phone}</p>
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-gray-900 dark:text-gray-100">
                          ৳{d.amount.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span className="font-semibold">{d.projectName}</span>
                          <span className="block text-[9px] text-gray-400 mt-0.5 text-zinc-500">ID: {d.projectId}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-mono bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300 font-bold uppercase">{d.transactionId}</span>
                          <span className="block text-[9px] text-gray-400 mt-1 uppercase font-semibold text-zinc-500">Method: {d.paymentMethod}</span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                            d.status === "approved"
                              ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 border border-green-200/20"
                              : d.status === "rejected"
                              ? "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/20"
                              : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/20 animate-pulse"
                          }`}>
                            {d.status}
                          </span>
                          {d.screenshotFile && d.status === "pending" && (
                            <div className="mt-1.5">
                              <button 
                                onClick={() => viewScreenshot(d.id)}
                                className="text-[9px] text-blue-600 dark:text-blue-400 hover:underline font-bold flex items-center justify-center gap-1 w-full"
                              >
                                View Receipt
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          {d.status === "pending" ? (
                            <div className="flex gap-2 justify-end">
                              <button
                                onClick={() => handleDonationAction(d.id, "approve")}
                                disabled={actionLoading === d.id}
                                className="bg-green-600 text-white p-1.5 rounded-lg hover:bg-green-750 transition-colors flex items-center justify-center disabled:opacity-50"
                                title="Approve"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDonationAction(d.id, "reject")}
                                disabled={actionLoading === d.id}
                                className="bg-red-600 text-white p-1.5 rounded-lg hover:bg-red-750 transition-colors flex items-center justify-center disabled:opacity-50"
                                title="Reject"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-gray-400 italic">Settled</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Projects */}
        {activeTab === "projects" && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-200">
            <div className="p-6 border-b border-gray-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold uppercase tracking-wide">Fundraising Campaigns</h2>
                <p className="text-xs text-gray-400 mt-1">Manage active project targets, raised funding totals, and distribution expenditures.</p>
              </div>
              <button 
                onClick={() => router.push("/admin/projects/new")}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-150 text-white dark:text-black py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 self-start sm:self-center transition-colors"
              >
                <Plus className="h-3.5 w-3.5" /> Create Project
              </button>
            </div>

            {loading ? (
              <div className="p-16 text-center text-gray-400">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
                <span>Loading projects...</span>
              </div>
            ) : projects.length === 0 ? (
              <div className="p-16 text-center text-gray-400 text-sm">
                No fundraising campaigns configured yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/50 dark:bg-zinc-850/30 border-b border-gray-200 dark:border-zinc-800 text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="p-4">Project ID</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Target</th>
                      <th className="p-4 text-right">Raised</th>
                      <th className="p-4 text-right">Spent</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-xs">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/30 dark:hover:bg-zinc-800/10 transition-colors">
                        <td className="p-4 font-mono font-bold text-gray-500">#{p.project_number}</td>
                        <td className="p-4">
                          <span className="font-bold text-gray-800 dark:text-gray-200">{p.name}</span>
                          <span className="block text-[9px] text-gray-400 font-mono mt-0.5">{p.id}</span>
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                            p.status === "COMPLETED" || p.status === "Completed"
                              ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 border border-green-200/20"
                              : p.status === "ACTIVE" || p.status === "Active"
                              ? "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-200/20 animate-pulse"
                              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-300/30"
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 text-right font-mono font-semibold">৳{p.target_bdt.toLocaleString()}</td>
                        <td className="p-4 text-right font-mono font-semibold text-green-600 dark:text-green-400">৳{(p.raised_bdt || 0).toLocaleString()}</td>
                        <td className="p-4 text-right font-mono font-semibold text-amber-600 dark:text-amber-400">৳{(p.spent_bdt || 0).toLocaleString()}</td>
                        <td className="p-4 text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => router.push(`/admin/projects/${p.id}`)}
                              className="p-1.5 rounded-lg bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 transition-colors"
                              title="Edit Project"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(p.id)}
                              disabled={actionLoading === p.id}
                              className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/45 text-red-650 dark:text-red-400 transition-colors disabled:opacity-50"
                              title="Delete Project"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Field Updates */}
        {activeTab === "updates" && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-200">
            <div className="p-6 border-b border-gray-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold uppercase tracking-wide">Field blog updates</h2>
                <p className="text-xs text-gray-400 mt-1">Publish operational milestones, photos, and project verification results.</p>
              </div>
              <button 
                onClick={() => router.push("/admin/updates/new")}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-150 text-white dark:text-black py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 self-start sm:self-center transition-colors"
              >
                <Plus className="h-3.5 w-3.5" /> Publish Update
              </button>
            </div>

            {loading ? (
              <div className="p-16 text-center text-gray-400">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
                <span>Loading updates...</span>
              </div>
            ) : updates.length === 0 ? (
              <div className="p-16 text-center text-gray-400 text-sm">
                No updates published yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/50 dark:bg-zinc-850/30 border-b border-gray-200 dark:border-zinc-800 text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="p-4">Date</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Title</th>
                      <th className="p-4 font-mono">Slug</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-xs">
                    {updates.map((u) => (
                      <tr key={u.id || u.slug} className="hover:bg-gray-50/30 dark:hover:bg-zinc-800/10 transition-colors">
                        <td className="p-4 text-gray-500 whitespace-nowrap font-mono">{u.date}</td>
                        <td className="p-4">
                          <span className="font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/20 border border-purple-200/20 px-2 py-0.5 rounded text-[9px] font-bold uppercase">
                            {u.category}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-gray-800 dark:text-gray-250">{u.title}</td>
                        <td className="p-4 text-zinc-500 font-mono text-[10px]">{u.slug}</td>
                        <td className="p-4 text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => router.push(`/admin/updates/${u.slug}`)}
                              className="p-1.5 rounded-lg bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 transition-colors"
                              title="Edit Update"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUpdate(u.slug)}
                              disabled={actionLoading === u.slug}
                              className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/45 text-red-650 dark:text-red-400 transition-colors disabled:opacity-50"
                              title="Delete Update"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Page Content */}
        {activeTab === "pages" && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-200">
            <div className="p-6 border-b border-gray-200 dark:border-zinc-800">
              <h2 className="text-base font-bold uppercase tracking-wide">Static configuration pages</h2>
              <p className="text-xs text-gray-400 mt-1">Configure layout copy, titles, images, and translations for primary routes.</p>
            </div>

            {loading ? (
              <div className="p-16 text-center text-gray-400">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
                <span>Loading static content pages...</span>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-zinc-800">
                {pages.map((pg) => (
                  <div key={pg.key} className="p-5 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-zinc-800/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-xl text-gray-500 dark:text-gray-400 font-bold font-mono text-xs">
                        JSON
                      </div>
                      <div>
                        <h3 className="font-bold text-sm uppercase tracking-wide text-gray-800 dark:text-gray-150">
                          {pg.key} Config
                        </h3>
                        <p className="text-[10px] text-gray-450 font-mono text-zinc-500 mt-0.5">content/pages/{pg.key}.json</p>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push(`/admin/pages/${pg.key}`)}
                      className="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 py-1.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors border border-gray-200 dark:border-zinc-700"
                    >
                      <Edit className="h-3 w-3" /> Edit Config
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Settings & Security */}
        {activeTab === "settings" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Auto Config Status */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-zinc-800 pb-4 mb-6">
                <Server className="h-5 w-5 text-gray-400" />
                <h2 className="text-base font-bold uppercase tracking-wider">CMS Environment Status</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">GitHub PAT Status</p>
                    <p className="text-sm font-bold">
                      {vercelStatus?.githubConfigured ? (
                        <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
                          <Check className="h-4 w-4" /> Configured (Server Variables)
                        </span>
                      ) : (
                        <span className="text-amber-500 flex items-center gap-1">
                          <AlertTriangle className="h-4 w-4" /> Fallback Mode Required
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Vercel Auto-Config</p>
                    <p className="text-sm font-bold">
                      {vercelStatus?.vercelConfigured ? (
                        <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
                          <Check className="h-4 w-4" /> Connected ({vercelStatus.vercelStatus})
                        </span>
                      ) : (
                        <span className="text-zinc-500 flex items-center gap-1">
                          Local Dev Server
                        </span>
                      )}
                    </p>
                  </div>
                  {statusPolling && (
                    <RefreshCw className="h-4 w-4 animate-spin text-zinc-400" />
                  )}
                </div>
              </div>
            </div>

            {/* Passkeys Configuration */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-zinc-800 pb-4 mb-6">
                <Key className="h-5 w-5 text-gray-400" />
                <h2 className="text-base font-bold uppercase tracking-wider">Passkeys & Security</h2>
              </div>
              
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                Configure cryptographic Passkeys (TouchID / FaceID) on your current device. Once configured, you can log into the Admin Desk securely with single-tap biometric confirmation without needing email verification codes.
              </p>

              {passkeySuccess && (
                <div className="p-4 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 text-xs font-bold rounded-xl border border-green-200/25 mb-6 flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  {passkeySuccess}
                </div>
              )}

              {passkeyError && (
                <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 text-xs font-bold rounded-xl border border-red-200/25 mb-6 flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  {passkeyError}
                </div>
              )}

              <button
                onClick={handleRegisterPasskey}
                disabled={passkeyLoading}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-150 text-white dark:text-black py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {passkeyLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Enrolling Device...
                  </>
                ) : (
                  <>
                    <UserCheck className="h-4 w-4" /> Register Passkey on this device
                  </>
                )}
              </button>
            </div>
          </div>
        )}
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

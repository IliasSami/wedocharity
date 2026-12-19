"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Check,
  X,
  RefreshCw,
  LogOut,
  DollarSign,
  Clock,
  AlertTriangle,
  Megaphone,
  Settings,
  Edit,
  Trash2,
  Key,
  FileCode,
  Layers,
  Server,
  UserCheck,
  Plus,
  BookOpen,
  Newspaper,
  Inbox,
  ExternalLink,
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
  paymentMethod: string;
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

interface BlogSummary {
  id: string;
  slug: string;
  title: string;
  clusterLabel: string;
  publishedAt: string;
  readingTimeMinutes: number;
}

interface NewsSummary {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
}

interface InquiryItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface AidNominationItem {
  id: string;
  applicantName: string;
  applicantRole: string;
  phone: string;
  district: string;
  villageOrUnion: string;
  track: string;
  estimatedNeedBdt: number;
  householdSummary: string;
  createdAt: string;
}

interface StaticPage {
  key: string;
}

type AdminTab =
  | "donations"
  | "projects"
  | "blogs"
  | "news"
  | "updates"
  | "inbox"
  | "pages"
  | "settings";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [auth, setAuth] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("donations");

  const [donations, setDonations] = useState<Donation[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [blogs, setBlogs] = useState<BlogSummary[]>([]);
  const [news, setNews] = useState<NewsSummary[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [nominations, setNominations] = useState<AidNominationItem[]>([]);
  const [pages, setPages] = useState<StaticPage[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [vercelStatus, setVercelStatus] = useState<any>(null);
  const [passkeyLoading, setPasskeyLoading] = useState(false);
  const [passkeySuccess, setPasskeySuccess] = useState<string | null>(null);
  const [passkeyError, setPasskeyError] = useState<string | null>(null);

  const [screenshotModal, setScreenshotModal] = useState<{
    isOpen: boolean;
    url: string | null;
    loading: boolean;
    error: string | null;
  }>({
    isOpen: false,
    url: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    setMounted(true);
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (!sessionToken) {
      router.push("/admin/login");
    } else {
      setAuth(sessionToken);
    }
  }, [router]);

  // Single on-mount / manual-refresh data load (no background setInterval polling to preserve Vercel free-tier quota)
  useEffect(() => {
    if (!auth) return;

    const fetchData = async () => {
      setLoading(true);
      const headers = { Authorization: `Bearer ${auth}` };
      try {
        const [donRes, contentRes, statusRes] = await Promise.all([
          fetch(`/api/admin/donations?token=${encodeURIComponent(auth)}`, { headers }),
          fetch(`/api/admin/content?token=${encodeURIComponent(auth)}`, { headers }),
          fetch(`/api/admin/status?token=${encodeURIComponent(auth)}`, { headers }),
        ]);

        if (donRes.status === 401 || contentRes.status === 401) {
          sessionStorage.removeItem("wdc_admin_auth");
          router.push("/admin/login");
          return;
        }

        if (donRes.ok) {
          const donData = await donRes.json();
          setDonations(donData.donations || []);
        }

        if (contentRes.ok) {
          const contentData = await contentRes.json();
          setProjects(contentData.projects || []);
          setUpdates(contentData.updates || []);
          setBlogs(contentData.blogs || []);
          setNews(contentData.news || []);
          setInquiries(contentData.inquiries || []);
          setNominations(contentData.aidNominations || []);
          setPages(contentData.pages || []);
        }

        if (statusRes.ok) {
          setVercelStatus(await statusRes.json());
        }
      } catch (err) {
        console.error("Error loading administrative data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [auth, refreshTrigger, router]);

  const handleLogout = async () => {
    sessionStorage.removeItem("wdc_admin_auth");
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // ignore
    }
    router.push("/admin/login");
  };

  const handleDonationAction = async (id: string, action: "approve" | "reject") => {
    if (!auth) return;
    setActionLoading(id);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth}`,
        },
        body: JSON.stringify({ id, action, token: auth }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setBanner({
          type: "ok",
          text: `Transaction ${action === "approve" ? "approved" : "declined"}.${
            data.emailSent ? " Donor receipt sent." : ""
          }`,
        });
        setRefreshTrigger((prev) => prev + 1);
      } else {
        setBanner({ type: "err", text: data.error || "Failed updating transaction status." });
      }
    } catch {
      setBanner({ type: "err", text: "Network error contacting approval endpoint." });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!auth) return;
    setActionLoading(id);
    setBanner(null);
    const githubToken = localStorage.getItem("wdc_github_token") || "";
    try {
      const res = await fetch("/api/admin/projects/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth}`,
        },
        body: JSON.stringify({ id, token: auth, githubToken }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setBanner({ type: "ok", text: `Deleted project ${id} and updated ledger.` });
        setRefreshTrigger((prev) => prev + 1);
      } else {
        setBanner({ type: "err", text: data.error || "Failed deleting project." });
      }
    } catch {
      setBanner({ type: "err", text: "Network error deleting project." });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUpdate = async (slug: string) => {
    if (!auth) return;
    setActionLoading(slug);
    setBanner(null);
    const githubToken = localStorage.getItem("wdc_github_token") || "";
    try {
      const res = await fetch("/api/admin/updates/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth}`,
        },
        body: JSON.stringify({ slug, token: auth, githubToken }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setBanner({ type: "ok", text: `Deleted update ${slug}.` });
        setRefreshTrigger((prev) => prev + 1);
      } else {
        setBanner({ type: "err", text: data.error || "Failed deleting update." });
      }
    } catch {
      setBanner({ type: "err", text: "Network error deleting update." });
    } finally {
      setActionLoading(null);
    }
  };

  const handleRegisterPasskey = async () => {
    if (!auth) return;
    setPasskeyLoading(true);
    setPasskeySuccess(null);
    setPasskeyError(null);

    const githubToken = localStorage.getItem("wdc_github_token") || "";

    try {
      const res = await fetch(
        `/api/admin/passkey/register/options?token=${encodeURIComponent(auth)}`,
        { headers: { Authorization: `Bearer ${auth}` } }
      );
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to fetch passkey options.");
      }

      const options = await res.json();
      const credential = await startRegistration({ optionsJSON: options });

      const verifyRes = await fetch("/api/admin/passkey/register/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth}`,
        },
        body: JSON.stringify({
          credential,
          token: auth,
          githubToken,
        }),
      });

      if (verifyRes.ok) {
        setPasskeySuccess("Passkey enrolled on this device.");
      } else {
        const verifyData = await verifyRes.json().catch(() => ({}));
        throw new Error(verifyData.error || "Server validation failed.");
      }
    } catch (err: any) {
      setPasskeyError(err.message || "Failed to register passkey.");
    } finally {
      setPasskeyLoading(false);
    }
  };

  const viewScreenshot = async (id: string) => {
    if (!auth) return;
    setScreenshotModal({ isOpen: true, url: null, loading: true, error: null });

    try {
      const res = await fetch(
        `/api/admin/screenshot?token=${encodeURIComponent(auth)}&id=${encodeURIComponent(id)}`,
        { headers: { Authorization: `Bearer ${auth}` } }
      );
      if (res.ok) {
        const data = await res.json();
        setScreenshotModal({ isOpen: true, url: data.image, loading: false, error: null });
      } else {
        const errData = await res.json().catch(() => ({}));
        setScreenshotModal({
          isOpen: true,
          url: null,
          loading: false,
          error: errData.error || "Failed to load screenshot.",
        });
      }
    } catch {
      setScreenshotModal({
        isOpen: true,
        url: null,
        loading: false,
        error: "Network error loading screenshot.",
      });
    }
  };

  const pendingCount = donations.filter((d) => d.status === "pending").length;
  const approvedTotal = donations
    .filter((d) => d.status === "approved")
    .reduce((sum, d) => sum + d.amount, 0);

  if (!mounted || !auth) {
    return (
      <div className="min-h-screen bg-[var(--surface-canvas)] flex items-center justify-center">
        <RefreshCw className="h-6 w-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: any; count?: number }> = [
    { id: "donations", label: "Donations", icon: DollarSign, count: pendingCount || undefined },
    { id: "projects", label: "Projects", icon: Layers, count: projects.length },
    { id: "blogs", label: "Research Blogs", icon: BookOpen, count: blogs.length },
    { id: "news", label: "Newsroom", icon: Newspaper, count: news.length },
    { id: "updates", label: "Field Updates", icon: Megaphone, count: updates.length },
    {
      id: "inbox",
      label: "Inbox & Aid",
      icon: Inbox,
      count: inquiries.length + nominations.length || undefined,
    },
    { id: "pages", label: "Page Configs", icon: FileCode, count: pages.length },
    { id: "settings", label: "Security", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] pb-24 pt-24">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">We Do Charity Admin Desk</h1>
              <p className="text-xs text-[var(--ink-secondary)]">
                Authenticated as ilias@wedocharity.com • Zero idle background polling
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRefreshTrigger((prev) => prev + 1)}
              disabled={loading}
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>

        {banner && (
          <div
            className={`p-4 rounded-xl text-sm font-medium flex items-center justify-between border ${
              banner.type === "ok"
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20"
                : "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/20"
            }`}
          >
            <span>{banner.text}</span>
            <button onClick={() => setBanner(null)} aria-label="Dismiss notification">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 rounded-2xl">
            <span className="text-xs text-[var(--ink-secondary)]">Pending Slips</span>
            <p className="text-2xl font-semibold font-mono mt-1">{pendingCount}</p>
          </div>
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 rounded-2xl">
            <span className="text-xs text-[var(--ink-secondary)]">Verified Online Slips</span>
            <p className="text-2xl font-semibold font-mono text-emerald-600 mt-1">
              ৳{approvedTotal.toLocaleString()}
            </p>
          </div>
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 rounded-2xl">
            <span className="text-xs text-[var(--ink-secondary)]">Published Campaigns</span>
            <p className="text-2xl font-semibold font-mono mt-1">{projects.length}</p>
          </div>
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 rounded-2xl">
            <span className="text-xs text-[var(--ink-secondary)]">Knowledge Corpus</span>
            <p className="text-2xl font-semibold font-mono mt-1">
              {blogs.length} Blogs • {news.length} News
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-2 p-1.5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-2 transition-all ${
                  active
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
                {typeof t.count === "number" && (
                  <span className="font-mono text-[11px] opacity-75">({t.count})</span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === "donations" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)]">
              <h2 className="text-base font-semibold">Manual Contributions Ledger</h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                Verify submitted transaction references against wallet and bank statements before publishing receipts.
              </p>
            </div>
            {loading ? (
              <div className="p-16 text-center text-sm text-[var(--ink-secondary)]">
                Loading transaction database...
              </div>
            ) : donations.length === 0 ? (
              <div className="p-16 text-center text-sm text-[var(--ink-secondary)]">
                No manual contribution slips queued right now.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-xs text-[var(--ink-secondary)]">
                      <th className="p-4 font-medium">Donor</th>
                      <th className="p-4 font-medium text-right">Amount</th>
                      <th className="p-4 font-medium">Campaign</th>
                      <th className="p-4 font-medium">Reference</th>
                      <th className="p-4 font-medium text-center">Status</th>
                      <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                    {donations.map((d) => (
                      <tr key={d.id}>
                        <td className="p-4">
                          <p className="font-semibold">{d.name}</p>
                          <p className="text-[var(--ink-secondary)] mt-0.5">
                            {d.email} • {d.phone}
                          </p>
                        </td>
                        <td className="p-4 text-right font-mono font-semibold">
                          ৳{d.amount.toLocaleString()}
                        </td>
                        <td className="p-4">{d.projectName}</td>
                        <td className="p-4 font-mono">
                          {d.transactionId} ({d.paymentMethod})
                        </td>
                        <td className="p-4 text-center">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-zinc-800">
                            {d.status}
                          </span>
                          {d.screenshotFile && d.status === "pending" && (
                            <button
                              onClick={() => viewScreenshot(d.id)}
                              className="block mx-auto mt-1 text-xs text-emerald-600 underline"
                            >
                              View slip
                            </button>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          {d.status === "pending" ? (
                            <div className="flex gap-2 justify-end">
                              <button
                                onClick={() => handleDonationAction(d.id, "approve")}
                                disabled={actionLoading === d.id}
                                className="bg-emerald-600 text-white px-2.5 py-1.5 rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                                aria-label="Approve transaction"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDonationAction(d.id, "reject")}
                                disabled={actionLoading === d.id}
                                className="bg-red-600 text-white px-2.5 py-1.5 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                aria-label="Decline transaction"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[var(--ink-secondary)]">Settled</span>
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

        {activeTab === "projects" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">Fundraising Campaigns</h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Manage verified project budgets, raised totals, and field expenditures.
                </p>
              </div>
              <button
                onClick={() => router.push("/admin/projects/new")}
                className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 py-2 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" /> New Project
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--ink-secondary)]">
                    <th className="p-4 font-medium">#</th>
                    <th className="p-4 font-medium">Campaign</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-right">Raised</th>
                    <th className="p-4 font-medium text-right">Spent</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 font-mono text-[var(--ink-secondary)]">
                        #{p.project_number}
                      </td>
                      <td className="p-4">
                        <span className="font-semibold">{p.name}</span>
                        <span className="block font-mono text-[11px] text-[var(--ink-secondary)]">
                          {p.id}
                        </span>
                      </td>
                      <td className="p-4">{p.status}</td>
                      <td className="p-4 text-right font-mono text-emerald-600">
                        ৳{(p.raised_bdt || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ৳{(p.spent_bdt || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => router.push(`/admin/projects/${p.id}`)}
                            className="p-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            aria-label={`Edit ${p.name}`}
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            disabled={actionLoading === p.id}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-500/10"
                            aria-label={`Delete ${p.name}`}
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
          </div>
        )}

        {activeTab === "blogs" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">Research & Knowledge Articles ({blogs.length})</h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Data-backed SEO, AEO, and GEO articles interlinked with verified campaigns and pillars.
                </p>
              </div>
              <Link
                href="/blog"
                className="text-xs font-semibold text-emerald-600 flex items-center gap-1"
              >
                Open Public Hub <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] max-h-[560px] overflow-y-auto">
              {blogs.map((b) => (
                <div key={b.slug} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-sm">{b.title}</p>
                    <p className="text-[var(--ink-secondary)] mt-0.5">
                      {b.clusterLabel} • {b.publishedAt} • {b.readingTimeMinutes} min read
                    </p>
                  </div>
                  <Link
                    href={`/blog/${b.slug}`}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] font-medium whitespace-nowrap"
                  >
                    View Article
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "news" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">Foundation Newsroom ({news.length})</h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Official press dispatches, audit releases, and milestone announcements.
                </p>
              </div>
              <Link
                href="/news"
                className="text-xs font-semibold text-emerald-600 flex items-center gap-1"
              >
                Open Newsroom <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {news.map((n) => (
                <div key={n.slug} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-sm">{n.title}</p>
                    <p className="text-[var(--ink-secondary)] mt-0.5">
                      {n.category} • {n.publishedAt}
                    </p>
                  </div>
                  <Link
                    href={`/news/${n.slug}`}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] font-medium whitespace-nowrap"
                  >
                    View Dispatch
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "updates" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">Field Updates</h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Short operational notes published via the Git CMS.
                </p>
              </div>
              <button
                onClick={() => router.push("/admin/updates/new")}
                className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 py-2 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" /> Publish Update
              </button>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] text-xs">
              {updates.map((u) => (
                <div key={u.slug} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{u.title}</p>
                    <p className="text-[var(--ink-secondary)] font-mono mt-0.5">
                      {u.date} • {u.category} • {u.slug}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/admin/updates/${u.slug}`)}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)]"
                      aria-label={`Edit ${u.title}`}
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteUpdate(u.slug)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-500/10"
                      aria-label={`Delete ${u.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "inbox" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-semibold">Aid & Micro-Grant Nominations ({nominations.length})</h2>
              {nominations.length === 0 ? (
                <p className="text-xs text-[var(--ink-secondary)]">No aid nominations submitted in this session.</p>
              ) : (
                <div className="space-y-3">
                  {nominations.map((n) => (
                    <div key={n.id} className="p-4 rounded-xl border border-[var(--border-subtle)] text-xs space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>{n.track}</span>
                        <span className="font-mono text-emerald-600">৳{n.estimatedNeedBdt.toLocaleString()}</span>
                      </div>
                      <p className="text-[var(--ink-secondary)]">
                        {n.applicantName} ({n.applicantRole}) • {n.villageOrUnion}, {n.district} • {n.phone}
                      </p>
                      <p className="pt-1 leading-relaxed">{n.householdSummary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-semibold">Contact Inquiries ({inquiries.length})</h2>
              {inquiries.length === 0 ? (
                <p className="text-xs text-[var(--ink-secondary)]">No contact messages submitted in this session.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-4 rounded-xl border border-[var(--border-subtle)] text-xs space-y-1">
                      <p className="font-semibold">{inq.subject}</p>
                      <p className="text-[var(--ink-secondary)]">
                        {inq.name} • {inq.email}
                      </p>
                      <p className="pt-1 leading-relaxed">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "pages" && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl divide-y divide-[var(--border-subtle)]">
            {pages.map((pg) => (
              <div key={pg.key} className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm capitalize">{pg.key} Configuration</h3>
                  <p className="text-xs font-mono text-[var(--ink-secondary)]">
                    content/pages/{pg.key}.json
                  </p>
                </div>
                <button
                  onClick={() => router.push(`/admin/pages/${pg.key}`)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold flex items-center gap-1.5"
                >
                  <Edit className="h-3.5 w-3.5" /> Edit JSON
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[var(--border-subtle)]">
                <Server className="h-4 w-4 text-[var(--ink-secondary)]" />
                <h2 className="text-base font-semibold">Runtime & Environment Diagnostics</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-[var(--border-subtle)]">
                  <p className="text-[var(--ink-secondary)]">GitHub CMS PAT</p>
                  <p className="font-semibold mt-1">
                    {vercelStatus?.githubConfigured ? "Configured on server" : "Client fallback mode"}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[var(--border-subtle)]">
                  <p className="text-[var(--ink-secondary)]">Resend Email Service</p>
                  <p className="font-semibold mt-1">
                    {vercelStatus?.resendConfigured ? "Configured on server" : "Set RESEND_API_KEY in Vercel"}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[var(--border-subtle)]">
                  <p className="text-[var(--ink-secondary)]">Hosting Mode</p>
                  <p className="font-semibold mt-1">{vercelStatus?.vercelStatus || "Local Development"}</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Key className="h-4 w-4 text-[var(--ink-secondary)]" />
                <h2 className="text-base font-semibold">WebAuthn Passkey Enrollment</h2>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Enroll Touch ID or Face ID on this device for passwordless biometric sign-in to the Admin Desk.
              </p>
              {passkeySuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                  {passkeySuccess}
                </div>
              )}
              {passkeyError && (
                <div className="p-3 rounded-xl bg-red-500/10 text-red-700 dark:text-red-300 text-xs font-medium">
                  {passkeyError}
                </div>
              )}
              <button
                onClick={handleRegisterPasskey}
                disabled={passkeyLoading}
                className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 py-2.5 px-5 rounded-xl text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <UserCheck className="h-4 w-4" />
                {passkeyLoading ? "Enrolling device..." : "Register Passkey on this device"}
              </button>
            </div>
          </div>
        )}
      </div>

      {screenshotModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() =>
                setScreenshotModal({ isOpen: false, url: null, loading: false, error: null })
              }
              className="absolute top-4 right-4 p-2 rounded-full border border-[var(--border-subtle)]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-base font-semibold mb-4">Submitted Payment Receipt</h3>
            <div className="min-h-[200px] flex items-center justify-center rounded-xl border border-[var(--border-subtle)] p-4">
              {screenshotModal.loading ? (
                <RefreshCw className="h-6 w-6 animate-spin text-zinc-400" />
              ) : screenshotModal.error ? (
                <p className="text-red-500 text-xs font-medium">{screenshotModal.error}</p>
              ) : screenshotModal.url ? (
                <img
                  src={screenshotModal.url}
                  alt="Transaction receipt"
                  className="max-w-full h-auto rounded-lg object-contain"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, FileCode, Key, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function PageConfigEditorPage() {
  const router = useRouter();
  const params = useParams();
  const pageKey = params.pageKey as string;

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [githubToken, setGithubToken] = useState("");
  const [hasPAT, setHasPAT] = useState(false);

  // JSON editor state
  const [configText, setConfigText] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  // Check auth and PAT configuration
  useEffect(() => {
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (!sessionToken) {
      router.push("/admin/login");
      return;
    }

    const savedPAT = localStorage.getItem("wdc_github_token") || "";
    setGithubToken(savedPAT);

    const checkConfig = async () => {
      try {
        const res = await fetch(`/api/admin/status?token=${encodeURIComponent(sessionToken)}`);
        if (res.ok) {
          const status = await res.json();
          setHasPAT(status.githubConfigured);
        }
      } catch (err) {
        console.error("Config check error:", err);
      }
    };
    checkConfig();
  }, [router]);

  // Fetch page configuration JSON
  useEffect(() => {
    const fetchPageConfig = async () => {
      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";
      try {
        const res = await fetch(`/api/admin/content?token=${encodeURIComponent(sessionToken)}&type=page&pageKey=${pageKey}`);
        if (!res.ok) {
          throw new Error(`Failed to load page config for ${pageKey}`);
        }
        const data = await res.json();
        setConfigText(JSON.stringify(data, null, 2));
      } catch (err: any) {
        setError(err.message || "An error occurred fetching configuration.");
      } finally {
        setFetching(false);
      }
    };

    fetchPageConfig();
  }, [pageKey]);

  const handleConfigChange = (val: string) => {
    setConfigText(val);
    if (!val.trim()) {
      setJsonError("JSON configuration cannot be empty.");
      return;
    }
    try {
      JSON.parse(val);
      setJsonError(null);
    } catch (e: any) {
      setJsonError(e.message || "Invalid JSON syntax");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (jsonError) {
      setError("Please fix JSON parsing errors before submitting.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    if (githubToken) {
      localStorage.setItem("wdc_github_token", githubToken);
    }

    try {
      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";
      
      const res = await fetch("/api/admin/pages/edit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey,
          config: configText,
          githubToken,
          token: sessionToken,
        }),
      });

      if (!res.ok) {
        const resData = await res.json().catch(() => ({}));
        throw new Error(resData.error || `Server returned status ${res.status}`);
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred saving the page configuration.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans pb-24 text-gray-900 dark:text-zinc-100 transition-colors duration-200">
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
              <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </Link>
            <span className="font-extrabold text-sm uppercase tracking-wider">
              Edit Page Config: {pageKey}
            </span>
          </div>
          <Link
            href="/admin"
            className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-black dark:hover:text-white"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-6 mt-10">
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm p-8">
          <div className="mb-8 border-b border-gray-100 dark:border-zinc-800 pb-6">
            <h1 className="text-2xl font-black mb-2 flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-xl text-purple-600 dark:text-purple-400">
                <FileCode className="h-6 w-6" />
              </div>
              JSON Editor
            </h1>
            <p className="text-xs text-gray-400 mt-2">
              Directly edit the configurations file. We validate your JSON syntax locally in real-time.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-xl text-red-600 dark:text-red-400 text-xs font-bold leading-relaxed">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40 rounded-xl text-green-600 dark:text-green-400 text-xs font-bold">
              ✓ Page configuration saved successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">content/pages/{pageKey}.json</span>
                {jsonError ? (
                  <span className="text-[10px] text-red-500 font-bold">✕ Syntax Error: {jsonError}</span>
                ) : (
                  <span className="text-[10px] text-green-600 dark:text-green-400 font-bold">✓ JSON Syntax Valid</span>
                )}
              </div>
              <textarea
                value={configText}
                onChange={(e) => handleConfigChange(e.target.value)}
                rows={22}
                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono resize-y"
              />
            </div>

            {/* Fallback Token */}
            {!hasPAT && (
              <div className="mt-8 pt-6 border-t border-gray-150 dark:border-zinc-800 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-2">
                  <Key className="h-3.5 w-3.5" /> GitHub Token (PAT fallback)
                </label>
                <input
                  type="password"
                  value={githubToken}
                  onChange={(e) => setGithubToken(e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxx"
                  className="w-full bg-purple-50 dark:bg-purple-950/10 border border-purple-200 dark:border-purple-900/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                <p className="text-[9px] text-gray-400">
                  Provide your PAT token to authorize direct GitHub commits since variables are missing.
                </p>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading || !!jsonError}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs uppercase tracking-wider"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Committing...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Configuration
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

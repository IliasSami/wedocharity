"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, FileText, Key, HelpCircle, Code, RefreshCw } from "lucide-react";
import Link from "next/link";
import { z } from "zod";

// Frontend schemas to validate structured input
const BeneficiaryStorySchema = z.object({
  name_alias: z.string(),
  type: z.string(),
  age_approx: z.number().optional(),
  story: z.string(),
}).catchall(z.unknown());

const SubProjectSchema = z.object({
  target_bdt: z.number().optional(),
  raised_bdt: z.number().optional(),
  spent_bdt: z.number().optional(),
  families_served: z.string().optional(),
  beneficiaries: z.string().optional(),
  package_contents: z.array(z.string()).optional(),
  cost_per_package_bdt: z.number().optional(),
  items_given: z.string().optional(),
  cost_bdt: z.number().optional(),
  need: z.string().optional(),
  solution: z.string().optional(),
  cost_per_unit: z.number().optional(),
}).catchall(z.unknown());

export default function ProjectFormPage() {
  const router = useRouter();
  const params = useParams();
  const idParam = params.id as string;
  const isNew = idParam === "new";

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!isNew);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [githubToken, setGithubToken] = useState("");
  const [hasPAT, setHasPAT] = useState(false);

  // Form inputs
  const [formData, setFormData] = useState({
    id: "",
    project_number: "",
    name: "",
    alias: "",
    status: "Planning",
    target_bdt: "",
    raised_bdt: "0",
    spent_bdt: "0",
    geography: "",
    date_range: "",
    beneficiaries: "",
    beneficiary_count: "",
    need: "",
    outcome: "",
    notes: "",
    cost_per_package_bdt: "",
  });

  const [imageInput, setImageInput] = useState("");
  const [storiesJSON, setStoriesJSON] = useState("[]");
  const [subProjectsJSON, setSubProjectsJSON] = useState("{}");

  // JSON Validation Errors
  const [storiesError, setStoriesError] = useState<string | null>(null);
  const [subProjectsError, setSubProjectsError] = useState<string | null>(null);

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

  // Fetch project details if editing
  useEffect(() => {
    if (isNew) return;

    const fetchProject = async () => {
      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";
      try {
        const res = await fetch(`/api/admin/content?token=${encodeURIComponent(sessionToken)}&type=project&id=${idParam}`);
        if (!res.ok) {
          throw new Error("Failed to load project details.");
        }
        const data = await res.json();

        setFormData({
          id: data.id || "",
          project_number: String(data.project_number || ""),
          name: data.name || "",
          alias: data.alias || "",
          status: data.status || "Planning",
          target_bdt: String(data.target_bdt || ""),
          raised_bdt: String(data.raised_bdt || 0),
          spent_bdt: String(data.spent_bdt || 0),
          geography: data.geography || "",
          date_range: data.date_range || "",
          beneficiaries: data.beneficiaries || "",
          beneficiary_count: String(data.beneficiary_count || ""),
          need: data.need || "",
          outcome: data.outcome || "",
          notes: data.notes || "",
          cost_per_package_bdt: String(data.cost_per_package_bdt || ""),
        });

        setImageInput(Array.isArray(data.images) ? data.images.join(", ") : "");
        setStoriesJSON(data.stories ? JSON.stringify(data.stories, null, 2) : "[]");
        setSubProjectsJSON(data.sub_projects ? JSON.stringify(data.sub_projects, null, 2) : "{}");
      } catch (err: any) {
        setError(err.message || "An error occurred fetching project details");
      } finally {
        setFetching(false);
      }
    };

    fetchProject();
  }, [idParam, isNew]);

  // Handle JSON changes with instant syntax checks
  const handleStoriesChange = (val: string) => {
    setStoriesJSON(val);
    if (!val.trim()) {
      setStoriesError(null);
      return;
    }
    try {
      const parsed = JSON.parse(val);
      if (!Array.isArray(parsed)) {
        setStoriesError("Stories must be an array of objects.");
        return;
      }
      // Schema validation
      for (const item of parsed) {
        BeneficiaryStorySchema.parse(item);
      }
      setStoriesError(null);
    } catch (e: any) {
      setStoriesError(e.message || "Invalid JSON syntax.");
    }
  };

  const handleSubProjectsChange = (val: string) => {
    setSubProjectsJSON(val);
    if (!val.trim()) {
      setSubProjectsError(null);
      return;
    }
    try {
      const parsed = JSON.parse(val);
      if (typeof parsed !== "object" || Array.isArray(parsed)) {
        setSubProjectsError("Sub Projects must be a key-value object map.");
        return;
      }
      // Schema validation
      for (const k of Object.keys(parsed)) {
        SubProjectSchema.parse(parsed[k]);
      }
      setSubProjectsError(null);
    } catch (e: any) {
      setSubProjectsError(e.message || "Invalid JSON syntax.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (storiesError || subProjectsError) {
      setError("Please resolve JSON validation errors before saving.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    // Save GITHUB_TOKEN locally if provided
    if (githubToken) {
      localStorage.setItem("wdc_github_token", githubToken);
    }

    try {
      // Build Project Payload
      const imagesArray = imageInput.split(",").map(i => i.trim()).filter(Boolean);
      
      let storiesVal = [];
      try {
        storiesVal = JSON.parse(storiesJSON);
      } catch {
        throw new Error("Invalid format in Stories JSON");
      }

      let subProjectsVal = {};
      try {
        subProjectsVal = JSON.parse(subProjectsJSON);
      } catch {
        throw new Error("Invalid format in Sub Projects JSON");
      }

      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";

      const projectPayload = {
        id: isNew ? formData.id.trim() : idParam,
        project_number: Number(formData.project_number),
        name: formData.name.trim(),
        alias: formData.alias.trim() || undefined,
        status: formData.status,
        target_bdt: Number(formData.target_bdt),
        raised_bdt: Number(formData.raised_bdt || 0),
        spent_bdt: Number(formData.spent_bdt || 0),
        geography: formData.geography.trim(),
        date_range: formData.date_range.trim(),
        beneficiaries: formData.beneficiaries.trim() || undefined,
        beneficiary_count: formData.beneficiary_count.trim() ? (isNaN(Number(formData.beneficiary_count)) ? formData.beneficiary_count : Number(formData.beneficiary_count)) : undefined,
        need: formData.need.trim() || undefined,
        outcome: formData.outcome.trim() || undefined,
        notes: formData.notes.trim() || undefined,
        cost_per_package_bdt: formData.cost_per_package_bdt ? Number(formData.cost_per_package_bdt) : undefined,
        url: `/projects/${isNew ? formData.id.trim() : idParam}`,
        images: imagesArray,
        stories: storiesVal,
        sub_projects: subProjectsVal,
      };

      const url = isNew ? "/api/admin/projects/create" : "/api/admin/projects/edit";
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({
          projectData: projectPayload,
          githubToken,
          token: sessionToken,
        }),
      });

      if (!res.ok) {
        const resData = await res.json().catch(() => ({}));
        throw new Error(resData.error || `Server returned ${res.status}`);
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Failed to submit project updates.");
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
              {isNew ? "Create New Project" : `Edit Project: ${formData.name}`}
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
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                <FileText className="h-6 w-6" />
              </div>
              Project Specifications
            </h1>
            <p className="text-xs text-gray-450 mt-2">
              Fill in the parameters below. Stories and sub projects are defined dynamically in JSON text blocks.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-xl text-red-650 dark:text-red-400 text-xs font-bold leading-relaxed">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40 rounded-xl text-green-650 dark:text-green-400 text-xs font-bold">
              ✓ Campaign saved successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Primary Identifiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Project JSON ID</label>
                <input
                  type="text"
                  name="id"
                  required
                  disabled={!isNew}
                  value={formData.id}
                  onChange={handleChange}
                  placeholder="e.g. winter-relief-2026"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">Project Number</label>
                <input
                  type="number"
                  name="project_number"
                  required
                  value={formData.project_number}
                  onChange={handleChange}
                  placeholder="e.g. 20"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                  <option value="Planning">Planning</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
            </div>

            {/* Campaign Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Campaign Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Project Winter 2025"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Alias / Sub-title</label>
                <input
                  type="text"
                  name="alias"
                  value={formData.alias}
                  onChange={handleChange}
                  placeholder="e.g. Winter Relief Campaign"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Monetary Values */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Target (BDT)</label>
                <input
                  type="number"
                  name="target_bdt"
                  required
                  value={formData.target_bdt}
                  onChange={handleChange}
                  placeholder="e.g. 100000"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Raised (BDT)</label>
                <input
                  type="number"
                  name="raised_bdt"
                  value={formData.raised_bdt}
                  onChange={handleChange}
                  placeholder="e.g. 75000"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Spent (BDT)</label>
                <input
                  type="number"
                  name="spent_bdt"
                  value={formData.spent_bdt}
                  onChange={handleChange}
                  placeholder="e.g. 50000"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Cost/Pack (BDT)</label>
                <input
                  type="number"
                  name="cost_per_package_bdt"
                  value={formData.cost_per_package_bdt}
                  onChange={handleChange}
                  placeholder="e.g. 450"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>

            {/* Geography, Dates, Beneficiaries */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Geography</label>
                <input
                  type="text"
                  name="geography"
                  required
                  value={formData.geography}
                  onChange={handleChange}
                  placeholder="e.g. Sirajganj"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Date Range</label>
                <input
                  type="text"
                  name="date_range"
                  required
                  value={formData.date_range}
                  onChange={handleChange}
                  placeholder="e.g. Dec 2025 - Jan 2026"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Beneficiary Count</label>
                <input
                  type="text"
                  name="beneficiary_count"
                  value={formData.beneficiary_count}
                  onChange={handleChange}
                  placeholder="e.g. 246"
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Beneficiaries Description</label>
              <input
                type="text"
                name="beneficiaries"
                value={formData.beneficiaries}
                onChange={handleChange}
                placeholder="e.g. 246 low-income families and widows"
                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Need, Outcome, Notes */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Campaign Need & Context</label>
                <textarea
                  name="need"
                  rows={3}
                  value={formData.need}
                  onChange={handleChange}
                  placeholder="Describe why this project was launched..."
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Campaign Outcome</label>
                <textarea
                  name="outcome"
                  rows={3}
                  value={formData.outcome}
                  onChange={handleChange}
                  placeholder="Describe the final outcome..."
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Operational Notes</label>
                <textarea
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter logistics or secondary details..."
                  className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>
            </div>

            {/* Images list */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Image URLs (comma-separated)</label>
              <input
                type="text"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="/updates/image1.jpg, /updates/image2.jpg"
                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
            </div>

            {/* Stories JSON Block */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                  <Code className="h-3.5 w-3.5" /> Beneficiary Stories (JSON Array)
                </label>
                <span className="text-[9px] text-gray-400">Valid structure: Array of objects with name_alias, type, story</span>
              </div>
              <textarea
                value={storiesJSON}
                onChange={(e) => handleStoriesChange(e.target.value)}
                rows={6}
                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
              {storiesError && (
                <p className="text-[10px] text-red-500 font-semibold">⚠️ Verification error: {storiesError}</p>
              )}
            </div>

            {/* Sub Projects JSON Block */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                  <Code className="h-3.5 w-3.5" /> Sub Campaigns (JSON Object Map)
                </label>
                <span className="text-[9px] text-gray-400">Key: value pairs of campaign parameters</span>
              </div>
              <textarea
                value={subProjectsJSON}
                onChange={(e) => handleSubProjectsChange(e.target.value)}
                rows={6}
                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
              {subProjectsError && (
                <p className="text-[10px] text-red-500 font-semibold">⚠️ Verification error: {subProjectsError}</p>
              )}
            </div>

            {/* Fallback PAT input */}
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
                  Since GITHUB_CMS_PAT is not set on the server, you must supply your Personal Access Token to commit modifications.
                </p>
              </div>
            )}

            {/* Submission buttons */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading || !!storiesError || !!subProjectsError}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-150 text-white dark:text-black font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs uppercase tracking-wider"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Rebuilding...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Project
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

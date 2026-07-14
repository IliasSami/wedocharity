"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Megaphone, Key, Type, Link as LinkIcon, Calendar, User, Tag, AlignLeft, RefreshCw } from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  name: string;
}

export default function UpdateFormPage() {
  const router = useRouter();
  const params = useParams();
  const slugParam = params.slug as string;
  const isNew = slugParam === "new";

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!isNew);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const [githubToken, setGithubToken] = useState("");
  const [hasPAT, setHasPAT] = useState(false);
  const [projectsList, setProjectsList] = useState<Project[]>([]);

  // Form State
  const [formData, setFormData] = useState({
    id: "",
    slug: "",
    title: "",
    date: new Date().toISOString().split("T")[0],
    author: "Admin",
    category: "Announcements",
    excerpt: "",
    content: "",
    tagsInput: "",
    projectId: "",
    imagesInput: "",
  });

  // Check auth, PAT, and load projects dropdown list
  useEffect(() => {
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (!sessionToken) {
      router.push("/admin/login");
      return;
    }

    const savedPAT = localStorage.getItem("wdc_github_token") || "";
    setGithubToken(savedPAT);

    const checkConfigAndLoadProjects = async () => {
      try {
        const res = await fetch(`/api/admin/status?token=${encodeURIComponent(sessionToken)}`);
        if (res.ok) {
          const status = await res.json();
          setHasPAT(status.githubConfigured);
        }

        const contentRes = await fetch(`/api/admin/content?token=${encodeURIComponent(sessionToken)}`);
        if (contentRes.ok) {
          const data = await contentRes.json();
          setProjectsList(data.projects || []);
        }
      } catch (err) {
        console.error("Config check error:", err);
      }
    };
    checkConfigAndLoadProjects();
  }, [router]);

  // Fetch update details if editing
  useEffect(() => {
    if (isNew) return;

    const fetchUpdate = async () => {
      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";
      try {
        const res = await fetch(`/api/admin/content?token=${encodeURIComponent(sessionToken)}&type=update&slug=${slugParam}`);
        if (!res.ok) {
          throw new Error("Failed to load update details.");
        }
        const data = await res.json();

        setFormData({
          id: data.id || "",
          slug: data.slug || "",
          title: data.title || "",
          date: data.date || "",
          author: data.author || "Admin",
          category: data.category || "Announcements",
          excerpt: data.excerpt || "",
          content: data.content || "",
          tagsInput: Array.isArray(data.tags) ? data.tags.join(", ") : "",
          projectId: data.projectId || "",
          imagesInput: Array.isArray(data.images) ? data.images.join(", ") : "",
        });
      } catch (err: any) {
        setError(err.message || "An error occurred fetching update details");
      } finally {
        setFetching(false);
      }
    };

    fetchUpdate();
  }, [slugParam, isNew]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      // Auto-generate slug from title if new and slug is clean/matching title
      if (isNew && name === "title" && prev.slug === prev.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")) {
        return {
          ...prev,
          title: value,
          slug: value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
        };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (githubToken) {
      localStorage.setItem("wdc_github_token", githubToken);
    }

    try {
      const sessionToken = sessionStorage.getItem("wdc_admin_auth") || "";
      
      const tagsArray = formData.tagsInput.split(",").map(t => t.trim()).filter(Boolean);
      const imagesArray = formData.imagesInput.split(",").map(i => i.trim()).filter(Boolean);

      // Auto-generate ID for new updates
      const finalId = isNew ? `up-${Date.now()}` : formData.id;
      const finalSlug = isNew ? formData.slug.trim() : slugParam;

      const payload = {
        id: finalId,
        slug: finalSlug,
        title: formData.title.trim(),
        date: formData.date,
        author: formData.author.trim(),
        category: formData.category,
        excerpt: formData.excerpt.trim() || formData.content.substring(0, 120).replace(/[\n\r]+/g, " ") + "...",
        content: formData.content,
        tags: tagsArray.length > 0 ? tagsArray : undefined,
        images: imagesArray.length > 0 ? imagesArray : undefined,
        projectId: formData.projectId || undefined,
      };

      const url = isNew ? "/api/admin/updates/create" : "/api/admin/updates/edit";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          updateData: payload,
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
      setError(err.message || "An unexpected error occurred saving the update.");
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
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans pb-24 text-gray-900 dark:text-zinc-150 transition-colors duration-200">
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-850 transition-colors">
              <ArrowLeft className="h-5 w-5 text-gray-650 dark:text-gray-300" />
            </Link>
            <span className="font-extrabold text-sm uppercase tracking-wider">
              {isNew ? "Publish New Update" : `Edit Update: ${formData.title}`}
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

      <main className="container mx-auto max-w-3xl px-6 mt-10">
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm p-8">
          <div className="mb-8 border-b border-gray-100 dark:border-zinc-800 pb-6">
            <h1 className="text-2xl font-black mb-2 flex items-center gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-xl text-amber-600 dark:text-amber-400">
                <Megaphone className="h-6 w-6" />
              </div>
              Update Parameters
            </h1>
            <p className="text-xs text-gray-450 mt-2">
              Broadcast operational reports and milestones. Supporting full markdown styling.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-xl text-red-650 dark:text-red-400 text-xs font-bold leading-relaxed">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40 rounded-xl text-green-650 dark:text-green-400 text-xs font-bold">
              ✓ Field update published! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <Type className="h-3.5 w-3.5" /> Title
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. First Distribution Complete!"
                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <LinkIcon className="h-3.5 w-3.5" /> Slug (URL identifier)
                </label>
                <input
                  type="text"
                  name="slug"
                  required
                  disabled={!isNew}
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="first-distribution-complete"
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono disabled:opacity-50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5" /> Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                >
                  <option value="Announcements">Announcements</option>
                  <option value="Field Report">Field Report</option>
                  <option value="Financials">Financials</option>
                  <option value="Milestone">Milestone</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> Date Published
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> Author Name
                </label>
                <input
                  type="text"
                  name="author"
                  required
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Admin"
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Link to Campaign (optional)</label>
                <select
                  name="projectId"
                  value={formData.projectId}
                  onChange={handleChange}
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                >
                  <option value="">-- None --</option>
                  {projectsList.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Post Excerpt</label>
              <input
                type="text"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                placeholder="Write a brief single-sentence summary of the update..."
                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <AlignLeft className="h-3.5 w-3.5" /> Content (Markdown supported)
              </label>
              <textarea
                name="content"
                required
                rows={12}
                value={formData.content}
                onChange={handleChange}
                placeholder="Use markdown headers, lists, links, or bold text..."
                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono resize-y"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Tags (comma-separated)</label>
                <input
                  type="text"
                  name="tagsInput"
                  value={formData.tagsInput}
                  onChange={handleChange}
                  placeholder="winter, sirajganj, distribution"
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Image URLs (comma-separated)</label>
                <input
                  type="text"
                  name="imagesInput"
                  value={formData.imagesInput}
                  onChange={handleChange}
                  placeholder="/updates/up1.jpg, /updates/up2.jpg"
                  className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>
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

            {/* Submit */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 text-xs uppercase tracking-wider"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Broadcasting...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Update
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

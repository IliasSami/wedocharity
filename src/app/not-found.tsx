import Link from "next/link";
import { ArrowLeft, Compass, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-lg w-full surface-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <span className="inline-block font-mono caption-3 px-3 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
          HTTP 404 • PAGE NOT FOUND
        </span>
        <h1 className="heading-3 text-[var(--ink-primary)]">
          This route does not exist in our ledger
        </h1>
        <p className="body-6 text-[var(--ink-secondary)]">
          The page you requested may have moved to a canonical slug or does not exist. Explore our verified campaigns, research articles, or 3D Spatial Atlas below.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <Link
            href="/projects"
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] inline-flex items-center justify-center gap-2"
          >
            <Search className="h-4 w-4" /> Browse 19 Projects
          </Link>
          <Link
            href="/atlas"
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full border border-[var(--border-strong)] text-[var(--accent-emerald)] inline-flex items-center justify-center gap-2"
          >
            <Compass className="h-4 w-4" /> 3D Atlas
          </Link>
        </div>
      </div>
    </div>
  );
}

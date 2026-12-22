"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight, Layers, BookOpen, Newspaper, Compass, HeartHandshake } from "lucide-react";

export interface SearchableEntity {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  kind: "Page" | "Pillar" | "Project" | "Blog" | "News";
}

export default function SpotlightCommandModal({
  items,
  isOpen,
  onClose,
}: {
  items: SearchableEntity[];
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const { matches, totalMatches } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { matches: items.slice(0, 18), totalMatches: items.length };
    }
    const found: SearchableEntity[] = [];
    let count = 0;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.kind.toLowerCase().includes(q)
      ) {
        count += 1;
        if (found.length < 40) {
          found.push(it);
        }
      }
    }
    return { matches: found, totalMatches: count };
  }, [items, query]);

  if (!isOpen) return null;

  const iconForKind = (kind: SearchableEntity["kind"]) => {
    switch (kind) {
      case "Project":
        return <HeartHandshake className="h-4 w-4 text-[var(--accent-emerald)]" />;
      case "Pillar":
        return <Layers className="h-4 w-4 text-blue-500" />;
      case "Blog":
        return <BookOpen className="h-4 w-4 text-violet-500" />;
      case "News":
        return <Newspaper className="h-4 w-4 text-amber-500" />;
      default:
        return <Compass className="h-4 w-4 text-[var(--ink-secondary)]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/50 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global foundation spotlight search"
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[var(--surface-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-subtle)]">
          <Search className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0" />
          <input
            ref={inputRef}
            id="wdc-spotlight-search"
            name="query"
            type="search"
            aria-label="Search campaigns, research studies, and audit ledger"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 20 projects, 64 research articles, 13 news dispatches, Zakat, audit ledger..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none"
          />
          <span className="caption-4 font-mono text-[var(--ink-tertiary)] shrink-0">
            {totalMatches} items
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--surface-subtle)] text-[var(--ink-secondary)]"
            aria-label="Close spotlight search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto divide-y divide-[var(--border-subtle)]">
          {matches.length === 0 ? (
            <div className="p-10 text-center">
              <p className="body-5 text-[var(--ink-primary)]">No matching records found</p>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                Try searching for Sirajganj, Ramadan, Zakat, sanitary latrine, winter relief, or annual report.
              </p>
            </div>
          ) : (
            matches.map((item) => (
              <Link
                key={`${item.kind}-${item.id}`}
                href={item.url}
                onClick={onClose}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[var(--surface-subtle)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-8 w-8 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center shrink-0">
                    {iconForKind(item.kind)}
                  </div>
                  <div className="min-w-0">
                    <p className="body-5 text-[var(--ink-primary)] truncate">{item.title}</p>
                    <p className="caption-5 text-[var(--ink-secondary)] truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="caption-4 px-2 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                    {item.kind}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="px-5 py-3 bg-[var(--surface-subtle)] border-t border-[var(--border-subtle)] flex items-center justify-between text-[var(--ink-tertiary)] caption-4">
          <span>Navigate We Do Charity Knowledge Graph</span>
          <Link
            href="/atlas"
            onClick={onClose}
            className="text-[var(--accent-emerald)] hover:underline font-medium"
          >
            Open 3D Spatial Atlas →
          </Link>
        </div>
      </div>
    </div>
  );
}

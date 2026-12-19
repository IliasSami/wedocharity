"use client";

import React, { useEffect, useRef, useState } from "react";
import { Accessibility, Check, RotateCcw, X } from "lucide-react";

export interface A11yStrings {
  buttonLabel: string;
  panelTitle: string;
  fontSize: string;
  normal: string;
  large: string;
  xlarge: string;
  highContrast: string;
  readableSpacing: string;
  reduceMotion: string;
  highlightLinks: string;
  reset: string;
}

const DEFAULT_A11Y: A11yStrings = {
  buttonLabel: "Accessibility",
  panelTitle: "Reading & Accessibility Controls",
  fontSize: "Text Scale",
  normal: "Default",
  large: "Large (112%)",
  xlarge: "Extra Large (125%)",
  highContrast: "High Contrast Ink",
  readableSpacing: "Dyslexia-Friendly Spacing",
  reduceMotion: "Pause Motion & 3D Tilt",
  highlightLinks: "Underline All Links",
  reset: "Reset Preferences",
};

interface A11yState {
  fontScale: "normal" | "large" | "xlarge";
  highContrast: boolean;
  readableSpacing: boolean;
  reduceMotion: boolean;
  highlightLinks: boolean;
}

const INITIAL_STATE: A11yState = {
  fontScale: "normal",
  highContrast: false,
  readableSpacing: false,
  reduceMotion: false,
  highlightLinks: false,
};

const STORAGE_KEY = "wdc_a11y_prefs_v1";

function applyA11yToDom(state: A11yState) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (state.fontScale === "normal") {
    delete root.dataset.fontScale;
  } else {
    root.dataset.fontScale = state.fontScale;
  }
  root.dataset.highContrast = String(state.highContrast);
  root.dataset.readableSpacing = String(state.readableSpacing);
  root.dataset.reduceMotion = String(state.reduceMotion);
  root.dataset.highlightLinks = String(state.highlightLinks);
  if (state.reduceMotion) {
    document.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
      } catch {
        // ignore
      }
    });
  }
}

export default function AccessibilityControls({
  strings = DEFAULT_A11Y,
}: {
  strings?: A11yStrings;
}) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yState>(INITIAL_STATE);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = { ...INITIAL_STATE, ...JSON.parse(raw) } as A11yState;
        setPrefs(parsed);
        applyA11yToDom(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const updatePrefs = (next: A11yState) => {
    setPrefs(next);
    applyA11yToDom(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const hasCustomPrefs =
    prefs.fontScale !== "normal" ||
    prefs.highContrast ||
    prefs.readableSpacing ||
    prefs.reduceMotion ||
    prefs.highlightLinks;

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        aria-label={strings.buttonLabel}
        title={strings.buttonLabel}
        className={`p-2 rounded-full border transition-colors cursor-pointer relative ${
          hasCustomPrefs
            ? "bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald)] text-[var(--accent-emerald)]"
            : "bg-[var(--surface-subtle)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:opacity-80"
        }`}
      >
        <Accessibility className="h-3.5 w-3.5" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={strings.panelTitle}
          className="fixed inset-x-3 top-18 sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2.5 sm:w-80 surface-card rounded-2xl p-4 shadow-2xl z-50 space-y-4"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-subtle)]">
            <span className="title-4 text-[var(--ink-primary)]">{strings.panelTitle}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
              className="p-1 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Font Scale Selector */}
          <div className="space-y-2">
            <span className="caption-4 text-[var(--ink-tertiary)] block">{strings.fontSize}</span>
            <div role="group" aria-label={strings.fontSize} className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "normal", label: strings.normal, aria: strings.normal },
                  { id: "large", label: "112%", aria: strings.large },
                  { id: "xlarge", label: "125%", aria: strings.xlarge },
                ] as const
              ).map((opt) => {
                const active = prefs.fontScale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-label={opt.aria}
                    aria-pressed={active}
                    onClick={() => updatePrefs({ ...prefs, fontScale: opt.id })}
                    className={`py-2 px-2 rounded-xl caption-4 border transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--ink-primary)] text-[var(--surface-card)] border-transparent"
                        : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-1.5">
            {(
              [
                { key: "highContrast", label: strings.highContrast },
                { key: "readableSpacing", label: strings.readableSpacing },
                { key: "reduceMotion", label: strings.reduceMotion },
                { key: "highlightLinks", label: strings.highlightLinks },
              ] as const
            ).map((item) => {
              const active = prefs[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updatePrefs({ ...prefs, [item.key]: !active })}
                  className={`w-full px-3 py-2.5 rounded-xl caption-2 flex items-center justify-between border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald)] text-[var(--ink-primary)] font-medium"
                      : "bg-[var(--surface-subtle)] border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <Check className="h-4 w-4 text-[var(--accent-emerald)]" />}
                </button>
              );
            })}
          </div>

          {hasCustomPrefs && (
            <button
              type="button"
              onClick={() => updatePrefs(INITIAL_STATE)}
              className="w-full py-2 rounded-xl border border-[var(--border-subtle)] caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{strings.reset}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

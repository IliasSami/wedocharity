"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Network } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";

export interface ConstellationNode {
  id: string;
  label: string;
  kind: "Pillar" | "Campaign" | "Study" | "Dispatch" | "External";
  href: string;
  external?: boolean;
}

const KIND_COLORS: Record<ConstellationNode["kind"], string> = {
  Pillar: "#059669",
  Campaign: "#047857",
  Study: "#2563EB",
  Dispatch: "#D97706",
  External: "#7C3AED",
};

export default function MiniKnowledgeGraphFigure({
  centerTitle,
  centerKind = "Current Node",
  nodes,
  locale = "en",
}: {
  centerTitle: string;
  centerKind?: string;
  nodes: ConstellationNode[];
  locale?: LocaleCode;
}) {
  const ms = getUiMicroStrings(locale);
  const capped = nodes.slice(0, 8);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const cx = 340;
  const cy = 165;
  const rx = 225;
  const ry = 112;

  const activeNode = hoveredIdx !== null ? capped[hoveredIdx] : capped[0];

  return (
    <figure className="surface-card rounded-3xl p-5 sm:p-7 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5">
          <span className="caption-4 font-mono uppercase tracking-wider text-[var(--accent-emerald)] inline-flex items-center gap-1.5">
            <Network className="h-3.5 w-3.5" />
            <span>{ms.kgEyebrow}</span>
          </span>
          <h2 className="title-2 text-[var(--ink-primary)]">
            {ms.kgTitle}
          </h2>
        </div>
        <Link
          href={localizeHref("/atlas", locale)}
          className="caption-3 text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1 self-start"
        >
          <span>{ms.openFullAtlas}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* SSR Clickable SVG Constellation */}
      <div className="rounded-2xl bg-[var(--surface-subtle)] p-3 overflow-x-auto" dir="ltr">
        <svg
          role="img"
          aria-label={`Entity Knowledge Graph links for ${centerTitle}`}
          viewBox="0 0 680 330"
          className="w-full h-auto min-w-[460px]"
        >
          {/* Orbit Ring */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeDasharray="4 4"
          />

          {/* Edges */}
          {capped.map((n, idx) => {
            const angle = (idx / Math.max(1, capped.length)) * Math.PI * 2 - Math.PI / 2;
            const nx = Math.round(cx + Math.cos(angle) * rx);
            const ny = Math.round(cy + Math.sin(angle) * ry);
            const isHot = hoveredIdx === idx;
            return (
              <line
                key={`edge-${n.id}`}
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke={isHot ? KIND_COLORS[n.kind] : "currentColor"}
                strokeOpacity={isHot ? 0.85 : 0.18}
                strokeWidth={isHot ? 2 : 1.2}
              />
            );
          })}

          {/* Center Entity Hub */}
          <g>
            <circle cx={cx} cy={cy} r="36" fill="#047857" fillOpacity="0.16" />
            <circle cx={cx} cy={cy} r="24" fill="#047857" />
            <text
              x={cx}
              y={cy - 2}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-geist-mono), monospace"
              fill="#FFFFFF"
              fontWeight="600"
            >
              {centerKind.toUpperCase()}
            </text>
            <text
              x={cx}
              y={cy + 10}
              textAnchor="middle"
              fontSize="8"
              fill="#FFFFFF"
              opacity="0.9"
            >
              ACTIVE
            </text>
          </g>

          {/* Satellite Linked Entities */}
          {capped.map((n, idx) => {
            const angle = (idx / Math.max(1, capped.length)) * Math.PI * 2 - Math.PI / 2;
            const nx = Math.round(cx + Math.cos(angle) * rx);
            const ny = Math.round(cy + Math.sin(angle) * ry);
            const shortLabel = n.label.length > 24 ? `${n.label.slice(0, 23)}…` : n.label;
            const color = KIND_COLORS[n.kind];

            return (
              <a
                key={n.id}
                href={n.href}
                target={n.external ? "_blank" : undefined}
                rel={n.external ? "noopener noreferrer" : undefined}
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                <g style={{ cursor: "pointer" }}>
                  <rect
                    x={nx - 78}
                    y={ny - 18}
                    width="156"
                    height="36"
                    rx="10"
                    fill="var(--surface-card)"
                    stroke={color}
                    strokeOpacity={hoveredIdx === idx ? 0.95 : 0.45}
                    strokeWidth={hoveredIdx === idx ? 1.8 : 1}
                  />
                  <circle cx={nx - 64} cy={ny} r="4.5" fill={color} />
                  <text
                    x={nx - 54}
                    y={ny - 3}
                    fontSize="8.5"
                    fontFamily="var(--font-geist-mono), monospace"
                    fill={color}
                    fontWeight="600"
                  >
                    {n.kind.toUpperCase()}
                  </text>
                  <text
                    x={nx - 54}
                    y={ny + 10}
                    fontSize="10"
                    fill="currentColor"
                    fontWeight="500"
                  >
                    {shortLabel}
                  </text>
                </g>
              </a>
            );
          })}
        </svg>
      </div>

      {activeNode && (
        <figcaption className="flex items-center justify-between gap-3 px-1 caption-3 text-[var(--ink-secondary)]">
          <span>
            Connected {activeNode.kind}:{" "}
            <strong className="text-[var(--ink-primary)]">{activeNode.label}</strong>
          </span>
          <a
            href={activeNode.href}
            target={activeNode.external ? "_blank" : undefined}
            rel={activeNode.external ? "noopener noreferrer" : undefined}
            className="text-[var(--accent-emerald)] hover:underline shrink-0 inline-flex items-center gap-1"
          >
            <span>{ms.inspectNode}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </figcaption>
      )}
    </figure>
  );
}

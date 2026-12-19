import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { Project } from "@/types/project";
import LazyVideo from "@/components/ui/LazyVideo";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface ProjectCardProps {
  project: Project;
  locale?: LocaleCode;
  spentLabel?: string;
  auditLabel?: string;
}

export default function ProjectCard({
  project,
  locale = "en",
  spentLabel = "Field Disbursed",
  auditLabel = "Inspect Audit",
}: ProjectCardProps) {
  const photoAsset =
    project.images?.find((src) => !/\.(mp4|mov)$/i.test(src)) || project.images?.[0];
  const targetHref = localizeHref(`/projects/${project.id}`, locale);
  const cleanName = (project.name || "").replace(/\s*—\s*/g, ": ");

  return (
    <SpatialTiltCard className="h-full min-w-0">
      <article className="group surface-card rounded-3xl p-2 h-full min-w-0 flex flex-col transition-shadow duration-500 hover:shadow-[var(--shadow-floating)]">
        <Link
          href={targetHref}
          className="relative h-52 w-full rounded-2xl bg-[var(--surface-subtle)] overflow-hidden block"
        >
          {photoAsset ? (
            /\.(mp4|mov)$/i.test(photoAsset) ? (
              <LazyVideo
                src={photoAsset}
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            ) : (
              <Image
                src={photoAsset}
                alt={`${cleanName} verified field documentation`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[var(--ink-tertiary)]">
              <ImageIcon className="h-8 w-8 mb-1.5" />
              <span className="caption-4">Verified Record</span>
            </div>
          )}

          <div
            className="absolute top-3 start-3 glass-island rounded-full px-2.5 py-1 caption-4 font-mono text-[var(--ink-primary)]"
            dir="ltr"
          >
            #{project.project_number}
          </div>
          <div
            className="absolute top-3 end-3 glass-island rounded-full px-2.5 py-1 caption-4 text-[var(--accent-emerald)]"
            dir="ltr"
          >
            0% Fee
          </div>
        </Link>

        <div className="p-4 pt-5 flex flex-col flex-grow min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2 text-[var(--ink-tertiary)] caption-4 min-w-0">
            <span className="truncate">{project.geography}</span>
            <span className="truncate max-w-[46%] font-mono text-end" dir="ltr">
              {String(project.date_range || "").split("(")[0].trim()}
            </span>
          </div>

          <h3 className="title-2 text-[var(--ink-primary)] mb-2 line-clamp-2">
            <Link
              href={targetHref}
              className="hover:text-[var(--accent-emerald)] transition-colors"
            >
              {cleanName}
            </Link>
          </h3>

          <p className="body-6 text-[var(--ink-secondary)] mb-5 line-clamp-3">
            {(project.outcome || project.need || "Verified zero-overhead mutual aid campaign across rural Bangladesh.").replace(/\s*—\s*/g, " - ")}
          </p>

          <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <div>
              <span className="caption-5 text-[var(--ink-tertiary)] block">{spentLabel}</span>
              <span className="body-4 font-mono text-[var(--ink-primary)]" dir="ltr">
                ৳{(Number(project.spent_bdt || project.raised_bdt) || 0).toLocaleString()} BDT
              </span>
            </div>

            <Link
              href={targetHref}
              className="inline-flex items-center gap-1 button-sm px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] text-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--surface-card)] transition-colors duration-300 shrink-0"
            >
              <span>{auditLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </SpatialTiltCard>
  );
}

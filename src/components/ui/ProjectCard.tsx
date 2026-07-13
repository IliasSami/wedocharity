import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { Project } from "@/types/project";
import LazyVideo from "@/components/ui/LazyVideo";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div 
      className="group border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-black hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
    >
      <div className="relative h-48 w-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center overflow-hidden">
        {project.images && project.images.length > 0 ? (
          project.images[0].match(/\.(mp4|mov)$/i) ? (
            <LazyVideo
              src={project.images[0]}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <Image
              src={project.images[0]}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )
        ) : (
          <div className="text-gray-400 flex flex-col items-center justify-center opacity-50">
            <ImageIcon className="h-12 w-12 mb-2" />
            <span className="text-xs uppercase font-semibold tracking-wider">No Media</span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            {project.date_range}
          </p>
          {project.geography && (
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 line-clamp-1 max-w-[50%] text-right">
              {project.geography}
            </p>
          )}
        </div>
        <h3 className="text-xl font-bold mb-3 line-clamp-2">{project.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
          {project.outcome || project.need || "Providing essential aid to vulnerable communities."}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-900">
          {project.raised_bdt ? (
            <span className="font-bold text-lg">{project.raised_bdt.toLocaleString()} BDT</span>
          ) : (
            <span className="text-gray-500 text-sm font-semibold uppercase">{project.status}</span>
          )}
          <Link
            href={`/projects/${project.id}`}
            className="flex items-center text-black dark:text-white font-bold hover:underline"
          >
            Read More <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

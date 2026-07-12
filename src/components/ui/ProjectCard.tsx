import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    amount: string;
    location: string;
    date: string;
    image: string | null;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-black transition-all hover:shadow-2xl">
      <div className="relative h-48 w-full bg-gray-100 dark:bg-gray-900">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            No Image Available
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            {project.date}
          </p>
          {project.location !== "N/A" && (
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              {project.location}
            </p>
          )}
        </div>
        <h3 className="text-xl font-bold mb-3 line-clamp-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          {project.amount !== "N/A" ? (
            <span className="font-bold text-lg">{project.amount} Raised</span>
          ) : (
            <span className="text-gray-500">Fully Funded</span>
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

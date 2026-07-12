import { projectsData } from "@/data/siteData";
import ProjectCard from "@/components/ui/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Completed Projects | We Do Charity",
  description: "Browse our 15+ completed humanitarian projects across Bangladesh, including winter relief, educational support, and home repairs.",
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Our Impact
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Since 2024, we have completed over 15 projects focused on poverty alleviation, education, and community empowerment. Explore our past initiatives below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

import { projects } from "@/data/siteData";
import ProjectCard from "@/components/ui/ProjectCard";
import { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { getProjectsListSchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "Completed Projects | We Do Charity",
  description: "Browse our 19 completed humanitarian projects across Bangladesh, including winter relief, educational support, and home repairs.",
};

// Helper to deduce category classes for the CSS filter hack
const getProjectCategories = (p: { name: string }) => {
  const name = p.name.toLowerCase();
  const categories = ["all-projects"];
  if (name.includes("winter")) categories.push("cat-winter");
  if (name.includes("madrasa") || name.includes("school") || name.includes("university") || name.includes("loudspeaker") || name.includes("enrollment") || name.includes("hifz")) {
    categories.push("cat-education");
  }
  if (name.includes("driver") || name.includes("dukhuni") || name.includes("mira") || name.includes("benjamin") || name.includes("palestine")) {
    categories.push("cat-family");
  }
  if (name.includes("repair") || name.includes("house") || name.includes("rahela") || name.includes("reshna") || name.includes("toilet")) {
    categories.push("cat-shelter");
  }
  if (name.includes("ramadan") || name.includes("eid") || name.includes("iftar") || name.includes("adha")) {
    categories.push("cat-ramadan");
  }
  return categories.join(" ");
};

export default function ProjectsPage() {
  const projectsSchema = getProjectsListSchema(projects);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <div className="container mx-auto px-4 py-16">
      
      {/* Policy Notice & Trust Banner */}
      <div className="mb-16 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
        <div className="bg-black text-white p-3 rounded-2xl dark:bg-white dark:text-black">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-2">Our Operating Guidelines & Policy Pivot</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
            We Do Charity is dedicated to radical transparency and efficient operations. We hold a strict **100% donation policy** where zero overhead is deducted—every Taka donated goes directly to materials, food, and verified construction.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 border border-gray-200 dark:border-gray-800 rounded-xl">
              <span className="font-bold text-red-600 dark:text-red-400 block mb-1">🚫 No Medical Fundraising (Post-Jan 2026)</span>
              To protect donor resources and maintain operational focus, We Do Charity officially pivoted away from medical cases in Jan 2026. Pre-existing medical cases (e.g. Project 2) remain archived for transparency.
            </div>
            <div className="p-3 border border-gray-200 dark:border-gray-800 rounded-xl">
              <span className="font-bold text-green-600 dark:text-green-400 block mb-1">👁️ Recipient Dignity & Privacy Policy</span>
              We never publish close-ups of widows, young females, or sensitive cases. Image blur filters and alternative alias naming are strictly enforced to preserve recipient honor.
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Our Impact
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Since 2024, we have completed 19 projects focused on poverty alleviation, education, and community empowerment. Explore our past initiatives below.
        </p>
      </div>

      {/* CSS-Based Interactive Filter Hack (Works 100% with JS disabled) */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Hide radio inputs */
        .filter-radio { display: none; }
        
        /* Default tabs styles */
        .filter-tab {
          cursor: pointer;
          transition: all 0.2s ease;
        }

        /* Filter Logic using sibling selectors */
        #radio-all:checked ~ div label[for="radio-all"] { background: black; color: white; border-color: black; }
        .dark #radio-all:checked ~ div label[for="radio-all"] { background: white; color: black; border-color: white; }

        #radio-winter:checked ~ div label[for="radio-winter"] { background: black; color: white; border-color: black; }
        .dark #radio-winter:checked ~ div label[for="radio-winter"] { background: white; color: black; border-color: white; }

        #radio-education:checked ~ div label[for="radio-education"] { background: black; color: white; border-color: black; }
        .dark #radio-education:checked ~ div label[for="radio-education"] { background: white; color: black; border-color: white; }

        #radio-family:checked ~ div label[for="radio-family"] { background: black; color: white; border-color: black; }
        .dark #radio-family:checked ~ div label[for="radio-family"] { background: white; color: black; border-color: white; }

        #radio-shelter:checked ~ div label[for="radio-shelter"] { background: black; color: white; border-color: black; }
        .dark #radio-shelter:checked ~ div label[for="radio-shelter"] { background: white; color: black; border-color: white; }

        #radio-ramadan:checked ~ div label[for="radio-ramadan"] { background: black; color: white; border-color: black; }
        .dark #radio-ramadan:checked ~ div label[for="radio-ramadan"] { background: white; color: black; border-color: white; }

        /* Hide cards that don't match the selected filter */
        #radio-winter:checked ~ .projects-grid .project-card-wrapper:not(.cat-winter) { display: none; }
        #radio-education:checked ~ .projects-grid .project-card-wrapper:not(.cat-education) { display: none; }
        #radio-family:checked ~ .projects-grid .project-card-wrapper:not(.cat-family) { display: none; }
        #radio-shelter:checked ~ .projects-grid .project-card-wrapper:not(.cat-shelter) { display: none; }
        #radio-ramadan:checked ~ .projects-grid .project-card-wrapper:not(.cat-ramadan) { display: none; }
      `}} />

      {/* Radios inputs for selectors */}
      <input type="radio" name="project-filter" id="radio-all" className="filter-radio" defaultChecked />
      <input type="radio" name="project-filter" id="radio-winter" className="filter-radio" />
      <input type="radio" name="project-filter" id="radio-education" className="filter-radio" />
      <input type="radio" name="project-filter" id="radio-family" className="filter-radio" />
      <input type="radio" name="project-filter" id="radio-shelter" className="filter-radio" />
      <input type="radio" name="project-filter" id="radio-ramadan" className="filter-radio" />

      {/* Tabs Container */}
      <div className="flex flex-wrap gap-3 mb-12">
        <label htmlFor="radio-all" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          All Projects
        </label>
        <label htmlFor="radio-winter" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          Winter Relief
        </label>
        <label htmlFor="radio-education" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          Education & Madrasa
        </label>
        <label htmlFor="radio-family" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          Livelihood & Family
        </label>
        <label htmlFor="radio-shelter" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          Shelter & Sanitation
        </label>
        <label htmlFor="radio-ramadan" className="filter-tab px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:border-black dark:hover:border-white">
          Ramadan & Eid
        </label>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className={`project-card-wrapper ${getProjectCategories(project)}`}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

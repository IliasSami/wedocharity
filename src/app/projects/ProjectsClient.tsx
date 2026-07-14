"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import { ShieldCheck } from "lucide-react";

const getProjectCategories = (p: { name: string }) => {
  const name = p.name.toLowerCase();
  const categories = ["all-projects"];
  if (name.includes("winter")) categories.push("winter");
  if (name.includes("madrasa") || name.includes("school") || name.includes("university") || name.includes("loudspeaker") || name.includes("enrollment") || name.includes("hifz")) {
    categories.push("education");
  }
  if (name.includes("driver") || name.includes("dukhuni") || name.includes("mira") || name.includes("benjamin") || name.includes("palestine")) {
    categories.push("family");
  }
  if (name.includes("repair") || name.includes("house") || name.includes("rahela") || name.includes("reshna") || name.includes("toilet")) {
    categories.push("shelter");
  }
  if (name.includes("ramadan") || name.includes("eid") || name.includes("iftar") || name.includes("adha")) {
    categories.push("ramadan");
  }
  return categories;
};

export default function ProjectsClient({ projects }: { projects: any[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const categoryParam = searchParams.get("category");
  const [activeFilter, setActiveFilter] = useState(categoryParam || "all-projects");

  useEffect(() => {
    if (categoryParam && categoryParam !== activeFilter) {
      setActiveFilter(categoryParam);
    } else if (!categoryParam && activeFilter !== "all-projects") {
      setActiveFilter("all-projects");
    }
  }, [categoryParam]);

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    const params = new URLSearchParams(searchParams.toString());
    if (filterId === "all-projects") {
      params.delete("category");
    } else {
      params.set("category", filterId);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      if (activeFilter === "all-projects") return true;
      const cats = getProjectCategories(p);
      return cats.includes(activeFilter);
    });
  }, [projects, activeFilter]);

  const filters = [
    { id: "all-projects", label: "All Projects" },
    { id: "winter", label: "Winter Relief" },
    { id: "education", label: "Education & Madrasa" },
    { id: "family", label: "Livelihood & Family" },
    { id: "shelter", label: "Shelter & Sanitation" },
    { id: "ramadan", label: "Ramadan & Eid" },
  ];

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
  };

  return (
    <div className="container mx-auto px-4 py-16 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Policy Notice & Trust Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-200 dark:border-zinc-800 rounded-[2rem] p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start shadow-xl relative z-10"
      >
        <div className="bg-black text-white p-4 rounded-2xl dark:bg-white dark:text-black shadow-lg shadow-black/10 dark:shadow-white/10 shrink-0">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <div className="flex-1">
          <div className="text-2xl font-black uppercase tracking-wide mb-3 text-gray-900 dark:text-white">Our Operating Guidelines & Policy Pivot</div>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
            We Do Charity is dedicated to radical transparency and efficient operations. We hold a strict <strong className="text-gray-900 dark:text-gray-200">100% donation policy</strong> where zero overhead is deducted—every Taka donated goes directly to materials, food, and verified construction.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 text-sm">
            <div className="p-5 border border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/10 rounded-2xl shadow-inner">
              <span className="font-bold text-red-600 dark:text-red-400 block mb-2 text-base">🚫 No Medical Fundraising</span>
              <span className="text-gray-600 dark:text-gray-400 leading-relaxed">To protect donor resources and maintain operational focus, We Do Charity officially pivoted away from medical cases in Jan 2026. Pre-existing medical cases remain archived for transparency.</span>
            </div>
            <div className="p-5 border border-green-100 dark:border-green-900/30 bg-green-50/50 dark:bg-green-950/10 rounded-2xl shadow-inner">
              <span className="font-bold text-green-600 dark:text-green-400 block mb-2 text-base">👁️ Recipient Dignity & Privacy</span>
              <span className="text-gray-600 dark:text-gray-400 leading-relaxed">We never publish close-ups of widows, young females, or sensitive cases. Image blur filters and alternative alias naming are strictly enforced to preserve recipient honor.</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl mb-12 relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase text-gray-900 dark:text-white">
          Our Impact
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
          Since 2024, we have completed {projects.length} projects focused on poverty alleviation, education, and community empowerment. Explore our past initiatives below.
        </p>
      </motion.div>

      {/* Filter Tabs Container */}
      <div className="flex flex-wrap gap-3 mb-12 relative z-10">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => handleFilterChange(filter.id)}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm ${
              activeFilter === filter.id
                ? "bg-black text-white dark:bg-white dark:text-black scale-105 shadow-md"
                : "bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 hover:border-black dark:hover:border-white text-gray-700 dark:text-gray-300 hover:scale-105"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="min-h-[500px]">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div 
                layout
                variants={item}
                initial="hidden"
                animate="show"
                exit="exit"
                key={project.id} 
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}

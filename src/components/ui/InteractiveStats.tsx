"use client";

import { useState } from "react";
import { 
  CheckCircle2, BookOpen, Home as HomeIcon, Snowflake, Moon, ArrowRight 
} from "lucide-react";
import Link from "next/link";

interface StatItem {
  label: string;
  value: string;
  description: string;
}

interface CategoryData {
  id: string;
  name: string;
  icon: any;
  tagline: string;
  raised: number;
  spent: number;
  stats: StatItem[];
  achievements: string[];
  featuredProject: {
    name: string;
    id: string;
    description: string;
  };
}

const CATEGORIES: CategoryData[] = [
  {
    id: "winter",
    name: "Winter Relief",
    icon: Snowflake,
    tagline: "Distributing warm clothing & heavy blankets during peak winter seasons.",
    raised: 174463,
    spent: 174463,
    stats: [
      { label: "Total Warm Packages", value: "189 Kits", description: "Food ration + winter clothing packages" },
      { label: "Heavy Blankets", value: "35 units", description: "Distributed to homeless & elderly widows" },
      { label: "Target Regions", value: "Sylhet & Sirajganj", description: "Identified high-need cold areas" }
    ],
    achievements: [
      "100% direct verification of every winter parcel recipient by student teams",
      "Bulk purchase of high-gauge blankets directly from wholesale manufacturers",
      "Zero overhead distribution - delivery cost paid from personal founder budgets"
    ],
    featuredProject: {
      name: "Project Winter 2025",
      id: "project-16",
      description: "Distributed 151 warmth packages in Sirajganj and 50 packages in Sylhet region."
    }
  },
  {
    id: "education",
    name: "Education Support",
    icon: BookOpen,
    tagline: "Empowering children and students through books, tuition, and infrastructure.",
    raised: 60680,
    spent: 61130,
    stats: [
      { label: "Students Sponsored", value: "29 Students", description: "Full tuition, textbooks & clothing support" },
      { label: "Madrasa Facilities", value: "3 Institutions", description: "Bookshelves, beds, loudspeakers & lights" },
      { label: "University Admissions", value: "1 Scholar", description: "Full admission fee & books covered" }
    ],
    achievements: [
      "Secured university enrollment for Omar Faruk, an orphan student from Olidah village",
      "Installed high-efficiency LED lights and loudspeaker setups for Hifz study rooms",
      "Provided full study bookshelf, bedding, and celebratory feast for student dorms"
    ],
    featuredProject: {
      name: "Omar Faruk Enrollment",
      id: "project-4",
      description: "Funded university enrollment fees and books for a promising student facing crisis."
    }
  },
  {
    id: "shelter",
    name: "Shelter & Sanitation",
    icon: HomeIcon,
    tagline: "Building sanitary toilets, concrete floors, and corrugated iron roofs.",
    raised: 114754,
    spent: 115324,
    stats: [
      { label: "Sanitary Toilets", value: "3 Built", description: "Concrete slab double-ring systems" },
      { label: "House Rehabilitations", value: "3 Houses", description: "Structural repairs, tin post installs" },
      { label: "Concrete Foundations", value: "1 Built", description: "Complete house construction near pond" }
    ],
    achievements: [
      "Constructed a dual-ring concrete sanitary toilet for Tara Banu in Moulvibazar",
      "Built concrete slab, wooden support columns, and high-gauge tin roofing for Rahela Chachi",
      "Upgraded Backyard sanitation and concrete flooring for Reshna Begum's home"
    ],
    featuredProject: {
      name: "Rahela Chachi House Construction",
      id: "project-17",
      description: "Built a complete concrete foundation tin house for an elderly widow in Sirajganj."
    }
  },
  {
    id: "ramadan",
    name: "Ramadan & Eid Support",
    icon: Moon,
    tagline: "Feeding families and dressing orphans for Eid celebrations.",
    raised: 346729,
    spent: 256929,
    stats: [
      { label: "Families Fed", value: "12 Families", description: "Month-long Sadaqah food parcels" },
      { label: "Eid Panjabi Outfits", value: "35 Outfits", description: "Custom-tailored sets for orphans & teachers" },
      { label: "Solidarity Funds", value: "৳34,680", description: "Palestine emergency bread aid contribution" }
    ],
    achievements: [
      "Purchased 130 gauge white fabric and hired local tailors for orphan children Panjabis",
      "Carried forward 89,800 BDT surplus from Ramadan 2025 to fund immediate housing support",
      "Partnered with SSC 2020 Batch to organize orphan iftar feasts and distribute Eid gifts"
    ],
    featuredProject: {
      name: "Project Ramadan 2025",
      id: "project-10",
      description: "Raised 204,509 BDT. Covered Iftar packs, tailored clothing for 33 students, and Tara Banu toilet."
    }
  }
];

export default function InteractiveStats() {
  const [activeTab, setActiveTab] = useState("winter");
  
  const currentData = CATEGORIES.find(c => c.id === activeTab) || CATEGORIES[0];
  const IconComponent = currentData.icon;

  return (
    <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-10 shadow-xl max-w-6xl mx-auto">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">Live Impact Metrics</span>
        <h3 className="text-3xl md:text-4xl uppercase tracking-tight">Interactive Impact Dashboard</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Select a category below to explore live ledger summaries, verification logs, and featured case studies.</p>
      </div>

      {/* Tabs list */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8" role="tablist" aria-label="Impact Categories">
        {CATEGORIES.map((cat) => {
          const CatIcon = cat.icon;
          const isActive = cat.id === activeTab;
          return (
              <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              aria-controls="impact-tabpanel"
              id={`tab-${cat.id}`}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white ${
                isActive 
                  ? "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-md scale-[1.02]"
                  : "bg-gray-50/50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`}
            >
              <CatIcon className={`h-5 w-5 ${isActive ? "text-white dark:text-black" : "text-gray-400"}`} aria-hidden="true" />
              <span className="font-bold text-xs uppercase tracking-wider">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab panel content */}
      <div 
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[600px] lg:min-h-[450px]"
        role="tabpanel"
        id="impact-tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {/* Left col: ledger numbers & key achievements (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-gray-50 dark:bg-gray-900/30 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
            <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
              <IconComponent className="h-4 w-4 text-black dark:text-white" aria-hidden="true" /> {currentData.name} Overview
            </h4>
            <p className="text-sm leading-relaxed mb-6 font-medium text-gray-700 dark:text-gray-300">
              {currentData.tagline}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 dark:border-gray-800 pt-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Verified Raised</span>
                <p className="text-2xl md:text-3xl font-black tracking-tight text-black dark:text-white">
                  ৳{currentData.raised.toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Spent in Field</span>
                <p className="text-2xl md:text-3xl font-black tracking-tight text-black dark:text-white">
                  ৳{currentData.spent.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-widest text-gray-400">Verified Impact Highlights</h5>
            <ul className="space-y-3">
              {currentData.achievements.map((ach, idx) => (
                <li key={idx} className="flex gap-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400 items-start">
                  <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right col: key stats and featured project card (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {currentData.stats.map((s, idx) => (
              <div key={idx} className="p-4 border border-gray-200 dark:border-gray-800/60 bg-gray-50/20 dark:bg-gray-900/10 rounded-2xl flex items-center justify-between gap-4 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">
                <div>
                  <h6 className="text-[10px] uppercase tracking-widest text-gray-400">{s.label}</h6>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{s.description}</p>
                </div>
                <span className="font-extrabold text-lg uppercase tracking-tight text-black dark:text-white text-right shrink-0">
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          {/* Featured campaign card */}
          <div className="bg-black text-white dark:bg-white dark:text-black p-6 rounded-2xl flex flex-col justify-between min-h-[160px] shadow-md hover:shadow-lg transition-shadow">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-600 block mb-1">Featured Initiative</span>
              <h5 className="text-lg uppercase tracking-tight leading-snug">{currentData.featuredProject.name}</h5>
              <p className="text-[11px] text-gray-400 dark:text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                {currentData.featuredProject.description}
              </p>
            </div>
            <Link 
              href={`/projects/${currentData.featuredProject.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase mt-6 hover:underline group text-white dark:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white dark:focus:ring-offset-black rounded"
              aria-label={`Verify case outcome for ${currentData.featuredProject.name}`}
            >
              Verify Case outcome <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

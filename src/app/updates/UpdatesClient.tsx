"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { Update } from "@/types/update";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, Tag } from "lucide-react";

export default function UpdatesClient({ updates }: { updates: Update[] }) {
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Announcements":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
      case "Field Report":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300";
      case "Financials":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      case "Milestone":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 relative font-sans">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl mb-12 relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase text-gray-900 dark:text-white">
          Latest Updates
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
          Stay informed about our latest field reports, organizational milestones, and announcements.
        </p>
      </motion.div>

      <motion.div layout className="min-h-[500px]">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
        >
          <AnimatePresence mode="popLayout">
            {updates.map((update) => (
              <motion.div 
                layout
                variants={item}
                initial="hidden"
                animate="show"
                exit="exit"
                key={update.id} 
                className="h-full"
              >
                <Link href={`/updates/${update.slug}`} className="block h-full group">
                  <div className="flex flex-col h-full bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                    
                    {update.images && update.images.length > 0 ? (
                      <div className="relative h-56 w-full overflow-hidden">
                        <Image
                          src={update.images[0]}
                          alt={update.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    ) : (
                      <div className="relative h-48 w-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                        <span className="text-4xl font-black text-gray-300 dark:text-zinc-700 uppercase tracking-widest">Update</span>
                      </div>
                    )}

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${getCategoryColor(update.category)}`}>
                          {update.category}
                        </span>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs font-medium">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(update.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {update.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
                        {update.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                        <div className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                          <User className="w-4 h-4 mr-2 text-gray-400" />
                          {update.author}
                        </div>
                        <span className="text-blue-600 dark:text-blue-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                          Read more &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}

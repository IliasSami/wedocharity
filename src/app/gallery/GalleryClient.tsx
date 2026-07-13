"use client";

import { motion, Variants } from "framer-motion";
import { Camera, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import LazyVideo from "@/components/ui/LazyVideo";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryClient({ allMedia }: { allMedia: { src: string, projectName: string, projectId: string }[] }) {
  const { t, translateObject } = useLanguage();

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const translatedMedia = allMedia.map(m => ({
    ...m,
    projectName: translateObject({ n: m.projectName }).n
  }));

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="container mx-auto max-w-6xl relative z-10"
        >
          <div className="inline-flex items-center justify-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-full mb-6">
            <Camera className="h-10 w-10 text-blue-500" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 flex items-center text-gray-900 dark:text-white">
            {t("pages.gallery.title", "Media Gallery")}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            {t("pages.gallery.description", "Visual transparency is at the core of our operations. Explore thousands of photos and videos from our grassroots efforts.")}
          </p>
        </motion.div>
      </section>

      <section className="py-24 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
          >
            {translatedMedia.map((media, idx) => (
              <motion.div 
                variants={item}
                key={idx} 
                className="break-inside-avoid relative rounded-3xl overflow-hidden bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 group shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                {media.src.match(/\.(mp4|mov)$/i) ? (
                  <LazyVideo src={media.src} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
                ) : (
                  <div className="relative w-full">
                     <Image 
                      src={media.src} 
                      alt={media.projectName} 
                      width={600} 
                      height={450}
                      quality={60} // Aggressive compression for gallery
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      <ImageIcon className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
                
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-white font-black text-sm uppercase tracking-wider">{media.projectName}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

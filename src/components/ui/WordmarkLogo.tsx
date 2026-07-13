"use client";

import { motion } from "framer-motion";

export default function WordmarkLogo() {
  return (
    <motion.div
      className="flex items-center gap-2 cursor-pointer select-none group"
      whileHover="hover"
      initial="initial"
    >
      {/* Dynamic Visual Symbol (Help-Heart line) */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-emerald-500 dark:text-emerald-400 shrink-0"
      >
        <motion.path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            initial: { pathLength: 0.9, fill: "rgba(16, 185, 129, 0)" },
            hover: { 
              pathLength: 1, 
              fill: "rgba(16, 185, 129, 0.15)",
              scale: 1.05,
              transition: { duration: 0.4, ease: "easeOut" }
            }
          }}
        />
        <motion.path
          d="M8 12c1.5 1.5 2.5 0 4 1.5s2.5-0.5 3 1"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          variants={{
            initial: { pathLength: 0.8, opacity: 0.8 },
            hover: { 
              pathLength: 1, 
              opacity: 1,
              transition: { duration: 0.5, ease: "easeInOut" }
            }
          }}
        />
      </svg>

      {/* Typographic Linear Wordmark (Slab Serif display styling) */}
      <span className="text-xl md:text-2xl font-black font-serif tracking-tight text-black dark:text-white transition-all duration-300 group-hover:opacity-85 select-none">
        We Do <span className="bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent">Charity</span>
      </span>
    </motion.div>
  );
}

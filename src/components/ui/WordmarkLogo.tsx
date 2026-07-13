"use client";

import { motion } from "framer-motion";

export default function WordmarkLogo() {
  return (
    <motion.div
      className="flex items-center gap-2.5 cursor-pointer select-none group"
      whileHover="hover"
      initial="initial"
    >
      {/* Logo Mark (Icon) */}
      <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 overflow-hidden transition-colors duration-300">
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          variants={{
            hover: { scale: 1.2 },
          }}
        />

        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black dark:text-white relative z-10"
        >
          {/* Main Heart Ribbon (representing love and empathy) */}
          <motion.path
            d="M12 21C12 21 3 14.5 3 9.5C3 6 5.5 3.5 8.5 3.5C10.5 3.5 11.5 4.5 12 5.5C12.5 4.5 13.5 3.5 15.5 3.5C18.5 3.5 21 6 21 9.5C21 14.5 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              initial: { pathLength: 0.9, rotate: 0 },
              hover: { 
                pathLength: 1, 
                scale: 1.05,
                transition: { duration: 0.4, ease: "easeOut" }
              }
            }}
          />
          {/* Connecting Hand/Verification Wave (representing mutual aid transparency) */}
          <motion.path
            d="M7 10C8.5 11.5 9.5 9 12 11C14.5 13 15.5 10.5 17 12"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              initial: { pathLength: 0.7, opacity: 0.8 },
              hover: { 
                pathLength: 1, 
                opacity: 1,
                x: [0, 1, -1, 0],
                transition: { duration: 0.6, ease: "easeInOut" }
              }
            }}
          />
        </svg>
      </div>

      {/* Typographic Wordmark */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-center gap-1">
          {/* "WE DO" */}
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
            WE DO
          </span>
          {/* Green dot marker */}
          <motion.span 
            className="w-1 h-1 rounded-full bg-emerald-500"
            variants={{
              initial: { scale: 1 },
              hover: { scale: 1.5, transition: { repeat: Infinity, repeatType: "reverse", duration: 0.4 } }
            }}
          />
        </div>
        
        {/* "CHARITY" */}
        <span className="text-base font-black tracking-tight uppercase bg-gradient-to-r from-black via-gray-700 to-black dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:to-teal-500 dark:group-hover:from-emerald-400 dark:group-hover:to-teal-300 transition-all duration-500">
          CHARITY
        </span>
      </div>
    </motion.div>
  );
}

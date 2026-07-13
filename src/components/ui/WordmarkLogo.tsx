"use client";

import { motion } from "framer-motion";

export default function WordmarkLogo() {
  return (
    <motion.div
      className="flex items-center gap-2 cursor-pointer select-none group"
      whileHover="hover"
      initial="initial"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-emerald-600 dark:text-emerald-400 shrink-0"
      >
        <motion.path
          d="M3 14L8.5 22L14 10L19.5 22L25 14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            initial: { pathLength: 1, opacity: 1 },
            hover: { 
              pathLength: 1,
              scale: 1.05,
              opacity: 0.8,
              transition: { duration: 0.3 }
            }
          }}
        />
        <motion.path
          d="M3 14L14 4L25 14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-teal-400 dark:text-teal-300 opacity-60"
          variants={{
            initial: { opacity: 0.6, scale: 1 },
            hover: { 
              opacity: 1,
              scale: 1.05,
              transition: { duration: 0.3 }
            }
          }}
        />
      </svg>
      <span className="text-xl md:text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50 transition-colors duration-300">
        We Do <span className="font-light text-emerald-600 dark:text-emerald-400">Charity</span>
      </span>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";

export default function WordmarkLogo() {
  return (
    <motion.div
      className="flex items-center cursor-pointer select-none group overflow-hidden"
      whileHover="hover"
      initial="initial"
    >
      <motion.span 
        className="text-2xl md:text-3xl font-heading text-black dark:text-white uppercase tracking-wider"
        variants={{
          initial: { scale: 1 },
          hover: { 
            scale: 1.02,
            transition: { duration: 0.2, ease: "easeOut" }
          }
        }}
      >
        We Do Charity
      </motion.span>
    </motion.div>
  );
}

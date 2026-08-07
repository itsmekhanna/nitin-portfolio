"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`
        inline-flex
        h-12
        items-center
        justify-center
        gap-2
        whitespace-nowrap
        rounded-xl
        px-6
        text-sm
        font-semibold
        transition-all
        duration-300
        md:h-14
        md:px-7
        md:text-base

        ${
          variant === "primary"
            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:-translate-y-0.5 hover:shadow-cyan-500/50"
            : "border border-white/10 bg-white/5 text-white hover:border-cyan-400 hover:bg-white/10"
        }
      `}
    >
      {children}

      <ArrowUpRight size={18} />
    </motion.button>
  );
}
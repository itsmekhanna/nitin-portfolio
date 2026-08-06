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
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold transition-all duration-300 ${
        variant === "primary"
          ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30"
          : "border border-white/10 bg-white/5 text-white hover:border-blue-500 hover:bg-white/10"
      }`}
    >
      {children}
      <ArrowUpRight size={18} />
    </motion.button>
  );
}
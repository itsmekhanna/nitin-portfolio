"use client";

import { motion } from "framer-motion";

interface FloatingBadgeProps {
  text: string;
  className?: string;
}

export default function FloatingBadge({
  text,
  className = "",
}: FloatingBadgeProps) {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 3,
        ease: "easeInOut",
      }}
      className={`glass rounded-full px-4 py-2 text-white font-medium shadow-xl ${className}`}
    >
      {text}
    </motion.div>
  );
}
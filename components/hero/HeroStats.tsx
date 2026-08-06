"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "15+", label: "Projects" },
  { number: "500+", label: "DSA Problems" },
  { number: "1+", label: "Years Learning" },
  { number: "100%", label: "Dedication" },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24"
    >
      {stats.map((item) => (
        <div
          key={item.label}
          className="glass rounded-2xl p-6 text-center"
        >
          <h3 className="text-3xl font-black text-blue-400">
            {item.number}
          </h3>

          <p className="mt-2 text-zinc-400">
            {item.label}
          </p>
        </div>
      ))}
    </motion.div>
  );
}
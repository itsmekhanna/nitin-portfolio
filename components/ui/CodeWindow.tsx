"use client";

import { motion } from "framer-motion";

export default function CodeWindow() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="glass rounded-2xl overflow-hidden w-full max-w-md shadow-2xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>

      <pre className="p-6 text-sm leading-8 text-zinc-300 overflow-x-auto">
{`const developer = {
  name: "Nitin Khanna",
  role: "Full Stack Developer",
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "TypeScript"
  ],

  hireable: true
};

console.log("Let's Build 🚀");`}
      </pre>
    </motion.div>
  );
}
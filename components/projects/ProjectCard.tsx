"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

type Props = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
  featured?: boolean;
};

export default function ProjectCard({
  title,
  description,
  image,
  tech,
  github,
  live,
  featured,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.01,
      }}
      transition={{
        duration: 0.35,
      }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 shadow-xl backdrop-blur-2xl transition-all duration-500 hover:border-cyan-400/40 hover:shadow-[0_25px_60px_rgba(34,211,238,.18)]"
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        {featured && (
          <div className="absolute left-5 top-5 z-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-xl">
            ⭐ Featured Project
          </div>
        )}

        <Image
          src={image}
          alt={title}
          width={1200}
          height={700}
          className="h-72 w-full object-cover object-top transition-all duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute bottom-5 left-5 rounded-lg border border-cyan-500/20 bg-black/60 px-4 py-2 backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-cyan-300">
            AI • Full Stack
          </p>
        </div>
      </div>

      {/* Content */}

      <div className="p-8">

        <h3 className="text-2xl font-extrabold leading-tight text-white md:text-3xl">
          {title}
        </h3>

        <p className="mt-4 text-base leading-8 text-zinc-400">
          {description}
        </p>

        {/* Tech */}

        <div className="mt-6 flex flex-wrap gap-3">

          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 transition-colors duration-300 hover:bg-cyan-500/20"
            >
              {item}
            </span>
          ))}
        </div>
                {/* Buttons */}

        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            <FaGithub size={18} />
            GitHub
          </a>

          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-medium text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
          >
            <ExternalLink size={18} />
            Live Demo
          </a>

        </div>

      </div>

    </motion.div>
  );
}
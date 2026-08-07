"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Briefcase,
  MapPin,
  Sparkles,
  BadgeCheck,
} from "lucide-react";

export default function DeveloperCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: 0.7,
        duration: 0.6,
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-3xl shadow-[0_20px_60px_rgba(59,130,246,.18)]"
    >
      {/* Glow */}

      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />

      {/* Header */}

      <div className="relative flex items-center gap-4">

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">

          <Code2 size={28} className="text-white" />

        </div>

        <div className="min-w-0">

          <div className="flex items-center gap-2">

            <h3 className="truncate text-xl font-bold text-white">
              Nitin Khanna
            </h3>

            <BadgeCheck
              size={18}
              className="shrink-0 text-cyan-400"
            />

          </div>

          <p className="truncate text-sm text-zinc-400">
            Full Stack Developer
          </p>

        </div>

      </div>

      {/* Divider */}

      <div className="my-6 h-px bg-white/10" />

      {/* Stats */}

      <div className="space-y-5">

        <div className="flex items-center justify-between gap-4">

          <span className="text-zinc-400">
            Tech Stack
          </span>

          <span className="shrink-0 font-semibold text-white">
            MERN + AI
          </span>

        </div>

        <div className="flex items-center justify-between gap-4">

          <span className="text-zinc-400">
            Projects
          </span>

          <span className="shrink-0 font-semibold text-white">
            15+
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Briefcase
            size={18}
            className="shrink-0 text-green-400"
          />

          <span className="font-medium text-green-400">
            Available for Work
          </span>

        </div>

        <div className="flex items-center gap-3">

          <MapPin
            size={18}
            className="shrink-0 text-cyan-400"
          />

          <span className="text-zinc-300">
            India
          </span>

        </div>

      </div>

      {/* Bottom */}

      <div className="mt-7 flex items-center justify-between gap-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4">

        <div className="min-w-0">

          <p className="text-xs uppercase tracking-widest text-cyan-300">
            Status
          </p>

          <p className="truncate font-semibold text-white">
            Building Modern Web Apps
          </p>

        </div>

        <Sparkles
          size={22}
          className="shrink-0 text-cyan-400"
        />

      </div>

    </motion.div>
  );
}
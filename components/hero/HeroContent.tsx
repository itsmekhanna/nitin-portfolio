"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-8"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[8px] text-blue-400">
          Welcome To My Portfolio
        </p>

        <h1 className="mt-6 text-5xl font-black leading-[1.05] text-white md:text-7xl xl:text-[88px]">
          Ni
          <span className="text-red-500">t</span>
          in
          <br />
          Kha
          <span className="text-red-500">n</span>
          na
        </h1>
      </div>

      <div className="h-14 text-2xl font-bold text-blue-400 md:text-4xl">
        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            2000,
            "MERN Stack Developer",
            2000,
            "React Developer",
            2000,
            "Next.js Developer",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

      <p className="max-w-2xl text-lg leading-9 text-zinc-400">
        I build modern, scalable and high-performance web applications
        using React, Next.js, Node.js, Express and MongoDB.
      </p>

      {/* Buttons */}

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <Button>Hire Me</Button>

        <a href="/resume.pdf" download>
          <Button variant="secondary">
            Download Resume
          </Button>
        </a>
      </div>

      {/* Social Icons */}

      <div className="mt-8 flex items-center gap-5 text-3xl">

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-white/10 p-3 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
        >
          <FaGithub />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-white/10 p-3 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
        >
          <FaLinkedin />
        </a>

      </div>
    </motion.div>
  );
}
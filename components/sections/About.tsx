"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Briefcase,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

const cards = [
  {
    icon: <Code2 size={28} />,
    title: "Full Stack Development",
    desc: "Building scalable web applications using React, Next.js, Node.js, Express and MongoDB.",
  },
  {
    icon: <BrainCircuit size={28} />,
    title: "AI Integration",
    desc: "Creating AI-powered applications using OpenAI APIs, automation and modern AI workflows.",
  },
  {
    icon: <GraduationCap size={28} />,
    title: "Continuous Learning",
    desc: "Always learning new technologies, improving DSA, system design and backend architecture.",
  },
  {
    icon: <Briefcase size={28} />,
    title: "Career Goal",
    desc: "Looking for Software Engineer opportunities where I can build impactful products and grow with a great team.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-width">

        <SectionHeading
          title="About Me"
          subtitle="Who I Am"
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl border border-white/10 p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 md:p-10"
          >
            <h3 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Nitin Khanna
              </span>{" "}
              👋
            </h3>

            <p className="mt-6 text-base leading-8 text-zinc-400">
              I&apos;m a passionate Full Stack Developer focused on building
              modern, scalable and high-performance web applications.
              I enjoy transforming ideas into beautiful digital experiences
              using clean architecture and modern technologies.
            </p>

            <p className="mt-6 text-base leading-8 text-zinc-400">
              Currently I&apos;m exploring AI integration, advanced React,
              Next.js, backend development and creating production-ready
              applications with exceptional user experiences.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5">

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-cyan-400/40">
                <h2 className="text-4xl font-black text-cyan-400">
                  5+
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                  Projects Built
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-cyan-400/40">
                <h2 className="text-4xl font-black text-cyan-400">
                  MERN
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                  Primary Stack
                </p>
              </div>

            </div>

          </motion.div>
                    {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {cards.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
                className="glass flex h-full flex-col rounded-2xl border border-white/10 p-6 shadow-lg transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_15px_35px_rgba(34,211,238,0.15)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  {card.icon}
                </div>

                <h4 className="mt-5 text-xl font-bold leading-snug text-white">
                  {card.title}
                </h4>

                <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, BrainCircuit, Briefcase } from "lucide-react";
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

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-16">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold text-white">
              Hi, I&apos;m <span className="text-blue-400">Nitin Khanna</span> 👋
            </h3>

            <p className="mt-6 text-zinc-400 leading-8">
              I&apos;m a passionate Full Stack Developer focused on building
              modern, scalable and high-performance web applications.
              I enjoy transforming ideas into beautiful digital experiences
              using clean architecture and modern technologies.
            </p>

            <p className="mt-6 text-zinc-400 leading-8">
              Currently I&apos;m exploring AI integration, advanced React,
              Next.js, backend development and creating production-ready
              applications with exceptional user experiences.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">

              <div>
                <h2 className="text-4xl font-black text-blue-400">
                  5+
                </h2>
                <p className="text-zinc-400 mt-2">
                  Projects Built
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-blue-400">
                  MERN
                </h2>
                <p className="text-zinc-400 mt-2">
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
            className="grid sm:grid-cols-2 gap-6"
          >
            {cards.map((card) => (
              <div
                key={card.title}
                className="glass rounded-2xl p-6 hover:border-blue-500/30 transition-all"
              >
                <div className="text-blue-400">
                  {card.icon}
                </div>

                <h4 className="mt-4 text-xl font-bold text-white">
                  {card.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {card.desc}
                </p>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
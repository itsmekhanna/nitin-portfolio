"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Briefcase,
  ArrowRight,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

const timeline = [
  {
    icon: <Code2 size={24} />,
    title: "Full Stack Development",
    period: "2024 - Present",
    color: "from-cyan-500 to-blue-600",
    description:
      "Building production-ready MERN and Next.js applications with modern UI, authentication, REST APIs, scalable architecture and responsive user experiences.",
  },
  {
    icon: <BrainCircuit size={24} />,
    title: "Artificial Intelligence",
    period: "2025 - Present",
    color: "from-purple-500 to-pink-500",
    description:
      "Learning AI integration using OpenAI APIs, prompt engineering, automation workflows and building modern AI-powered SaaS applications.",
  },
  {
    icon: <Briefcase size={24} />,
    title: "Open For Opportunities",
    period: "Current",
    color: "from-green-500 to-emerald-500",
    description:
      "Actively looking for internships and Software Developer roles while building real-world Full Stack and AI products every day.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative section overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[160px]" />

      </div>

      <div className="container-width">

        <SectionHeading
          title="Experience"
          subtitle="My Journey"
        />

        <div className="relative mt-20">

          {/* Timeline */}

          <div className="absolute left-6 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent" />

          <div className="space-y-10">

            {timeline.map((item, index) => (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: -50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  x: 8,
                }}
                className="relative ml-16 rounded-2xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_20px_50px_rgba(34,211,238,.15)]"
              >

                {/* Icon */}

                <div
                  className={`absolute -left-[62px] top-8 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${item.color} text-white shadow-xl`}
                >
                  {item.icon}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-zinc-500">
                      {item.period}
                    </p>

                  </div>

                  <ArrowRight className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
                                    <ArrowRight
                    size={20}
                    className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-1"
                  />

                </div>

                <p className="mt-6 text-base leading-8 text-zinc-400">
                  {item.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
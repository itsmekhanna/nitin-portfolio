"use client";

import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiOpenid,
} from "react-icons/si";

import SectionHeading from "@/components/ui/SectionHeading";

const skills = [
  { name: "React", icon: <FaReact size={45} />, level: "Advanced" },
  { name: "Next.js", icon: <SiNextdotjs size={45} />, level: "Advanced" },
  { name: "Node.js", icon: <FaNodeJs size={45} />, level: "Advanced" },
  { name: "Express", icon: <SiExpress size={45} />, level: "Advanced" },
  { name: "MongoDB", icon: <SiMongodb size={45} />, level: "Advanced" },
  { name: "TypeScript", icon: <SiTypescript size={45} />, level: "Intermediate" },
  { name: "JavaScript", icon: <SiJavascript size={45} />, level: "Advanced" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={45} />, level: "Advanced" },
  { name: "HTML5", icon: <FaHtml5 size={45} />, level: "Advanced" },
  { name: "CSS3", icon: <FaCss3Alt size={45} />, level: "Advanced" },
  { name: "Git", icon: <FaGitAlt size={45} />, level: "Advanced" },
  { name: "GitHub", icon: <FaGithub size={45} />, level: "Advanced" },
  { name: "OpenID", icon: <SiOpenid size={45} />, level: "Learning" },
  { name: "Docker", icon: <FaDocker size={45} />, level: "Learning" },
  { name: "AWS", icon: <FaAws size={45} />, level: "Learning" },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-width">

        <SectionHeading
          title="Skills & Technologies"
          subtitle="Tech Stack"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
                duration: 0.5,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="group glass flex h-full flex-col items-center rounded-2xl border border-white/10 p-6 text-center shadow-lg transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_18px_40px_rgba(34,211,238,.18)]"
            >
                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                {skill.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                {skill.name}
              </h3>

              <span className="mt-5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {skill.level}
              </span>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
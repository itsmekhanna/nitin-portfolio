"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative section overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-1/4 top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[150px]" />

      </div>

      <div className="container-width">

        <SectionHeading
          title="Featured Projects"
          subtitle="Portfolio"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-zinc-400"
        >
          AI-powered SaaS platforms and scalable Full Stack applications
          focused on performance, clean architecture and exceptional user
          experience.
        </motion.p>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
            >
              <ProjectCard {...project} />
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}
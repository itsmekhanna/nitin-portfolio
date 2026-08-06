"use client";

import Tilt from "react-parallax-tilt";
import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Button from "@/components/ui/Button";
import CodeWindow from "@/components/ui/CodeWindow";
import FloatingBadge from "@/components/ui/FloatingBadge";
import GridBackground from "@/components/ui/GrindBackground";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Glow */}
      <FloatingBadge
        text="Full Stack Developer"
        className="absolute top-20 left-10"
      />
      <GridBackground />
      <div className="absolute inset-0 -z-10">

        <div className="absolute left-20 top-32 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" />

        <div className="absolute right-20 bottom-10 h-80 w-80 rounded-full bg-purple-500/20 blur-[140px]" />

      </div>

      <div className="container-width grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[6px] text-blue-400"
          >
            Welcome To My Portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-5xl md:text-7xl font-black text-white leading-tight"
          >
            Ni
            <span className="text-red-500">t</span>
            in{" "}
            Kha
            <span className="text-red-500">n</span>
            na
          </motion.h1>

          <div className="mt-8 text-2xl md:text-4xl font-bold text-blue-400 h-14">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "MERN Developer",
                2000,
                "React Developer",
                2000,
                "Next.js Developer",
                2000,
              ]}
              repeat={Infinity}
              speed={50}
            />
          </div>

          <p className="mt-8 max-w-xl text-zinc-400 text-lg leading-8">
            I build scalable, responsive and high-performance web
            applications using modern technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Button>
              Hire Me
            </Button>

            <Button variant="secondary">
              Download Resume
            </Button>

          </div>

          <div className="flex gap-6 mt-10 text-3xl">

            <FaGithub className="text-zinc-400 hover:text-white cursor-pointer transition" />

            <FaLinkedin className="text-zinc-400 hover:text-blue-500 cursor-pointer transition" />

          </div>

        </div>

        {/* RIGHT */}

<div className="relative flex justify-center">

  <Tilt
    tiltMaxAngleX={12}
    tiltMaxAngleY={12}
    perspective={1200}
    glareEnable={true}
    glareMaxOpacity={0.25}
    scale={1.03}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="relative"
    >
      <div className="absolute -inset-4 rounded-full bg-blue-500/20 blur-3xl"></div>

      <Image
        src="/images/profile.png"
        alt="Profile"
        width={380}
        height={380}
        className="relative rounded-full border-4 border-blue-500 shadow-2xl object-cover"
      />

      <FloatingBadge
        text="⚛ React"
        className="absolute -top-6 -left-8"
      />

      <FloatingBadge
        text="▲ Next.js"
        className="absolute top-12 -right-10"
      />

      <FloatingBadge
        text="🟢 Node.js"
        className="absolute bottom-24 -left-10"
      />

      <FloatingBadge
        text="🍃 MongoDB"
        className="absolute -bottom-4 right-2"
      />
    </motion.div>
  </Tilt>

  <div className="absolute -bottom-10 -left-5 hidden lg:block">
    <CodeWindow />
  </div>

</div>
      </div>
    </section>
  );
}
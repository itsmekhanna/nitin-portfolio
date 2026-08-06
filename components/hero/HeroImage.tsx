"use client";

import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import FloatingBadge from "@/components/ui/FloatingBadge";
import DeveloperCard from "./DeveloperCard";

export default function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{ scale: 1.02 }}
      className="relative flex items-center justify-center"
    >
      <Tilt
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        perspective={1200}
        glareEnable
        glareMaxOpacity={0.15}
        scale={1.02}
      >
        <div className="relative">

          {/* Background Glow */}

          <div className="absolute -inset-12 rounded-full bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30 blur-[100px]" />

          {/* Outer Rotating Ring */}

          <div className="absolute inset-[-15px]">

            <div className="absolute inset-0 animate-spin rounded-full border-t-2 border-cyan-400 border-r-2 border-transparent opacity-90 [animation-duration:10s]" />

            <div className="absolute inset-3 animate-spin rounded-full border-b-2 border-blue-500 border-l-2 border-transparent opacity-70 [animation-duration:15s] [animation-direction:reverse]" />

          </div>

          {/* Pulse Ring */}

          <div className="absolute inset-0 scale-110 rounded-full border border-cyan-500/20 animate-pulse" />

          {/* Profile Image */}

          <Image
            src="/images/profile.jpg"
            alt="Nitin Khanna"
            width={460}
            height={460}
            priority
            className="relative z-10 h-[460px] w-[460px] rounded-full border-[6px] border-cyan-500/40 object-cover object-top shadow-[0_0_100px_rgba(59,130,246,.45)]"
          />

          {/* Floating Badges */}

          <FloatingBadge
            text="⚛ React"
            className="absolute -top-8 -left-12"
          />

          <FloatingBadge
            text="▲ Next.js"
            className="absolute top-10 -right-12"
          />

          <FloatingBadge
            text="🟢 Node.js"
            className="absolute bottom-28 -left-14"
          />

          <FloatingBadge
            text="🍃 MongoDB"
            className="absolute bottom-2 right-0"
          />

        </div>
      </Tilt>

      {/* Developer Card */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.8,
          duration: 0.5,
        }}
        className="absolute -bottom-16 right-[-70px] z-30 hidden xl:block"
      >
        <DeveloperCard />
      </motion.div>

    </motion.div>
  );
}
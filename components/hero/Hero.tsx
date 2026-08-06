"use client";

import GridBackground from "@/components/ui/GrindBackground";
import Aurora from "@/components/effects/Aurora";

import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center"
    >
      {/* Background Effects */}

      <GridBackground />
      <Aurora />

      {/* Extra Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" />

        <div className="absolute right-10 bottom-0 h-96 w-96 rounded-full bg-purple-500/20 blur-[150px]" />
      </div>

      <div className="container-width relative z-10">

        <div className="grid lg:grid-cols-[1.0fr_0.9fr] gap-20 xl:gap-28 items-center">

          <HeroContent />

          <HeroImage />

        </div>

        <HeroStats />

      </div>

    </section>
  );
}
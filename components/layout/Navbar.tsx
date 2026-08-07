"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > 120);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{
        y: showNavbar ? 0 : -120,
        opacity: showNavbar ? 1 : 0,
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071325]/80 backdrop-blur-xl"
    >
      <div className="container-width flex h-20 items-center justify-between">

        {/* Logo */}

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <Link
            href="/"
            className="text-3xl font-black tracking-tight text-white transition hover:text-cyan-400"
          >
            Ni
            <span className="text-red-500">t</span>
            in{" "}
            Kha
            <span className="text-red-500">n</span>
            na
          </Link>
        </motion.div>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-8 lg:flex">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-zinc-300 transition duration-300 hover:text-cyan-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}

        </nav>
                {/* Resume Button */}

        <a
          href="/resume.pdf"
          download
          className="hidden h-11 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/40 lg:inline-flex"
        >
          Resume
        </a>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 top-20 w-full border-b border-white/10 bg-[#071325]/95 backdrop-blur-2xl shadow-2xl lg:hidden"
          >

            <div className="container-width flex flex-col gap-5 py-6">

              {links.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-zinc-300 transition hover:text-cyan-400"
                >
                  {link.name}
                </a>

              ))}

              <a
                href="/resume.pdf"
                download
                className="mt-2 inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 font-semibold text-white transition-all duration-300 hover:shadow-cyan-500/40"
              >
                Download Resume
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </motion.header>
  );
}
"use client";

import { useState } from "react";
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

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-zinc-950/40 backdrop-blur-2xl">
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
            Ni<span className="text-red-500">t</span>in{" "}
            Kha<span className="text-red-500">n</span>na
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

        {/* Resume */}

        <a
          href="/resume.pdf"
          download
          className="hidden rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-cyan-500/40 lg:block"
        >
          Resume
        </a>

        {/* Mobile Menu Button */}

        <button
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-zinc-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-6 p-6">

              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg text-zinc-300 transition hover:text-cyan-400"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/resume.pdf"
                download
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center font-semibold text-white"
              >
                Download Resume
              </a>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 py-12">
      <div className="container-width">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo */}

          <div>

            <Link
              href="/"
              className="text-3xl font-black tracking-tight text-white"
            >
              Ni<span className="text-red-500">t</span>in{" "}
              Kha<span className="text-red-500">n</span>na
            </Link>

            <p className="mt-4 max-w-md text-zinc-400">
              Full Stack Developer building modern, scalable and AI-powered
              web applications.
            </p>

          </div>

          {/* Social */}

          <div className="flex gap-5">

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 p-3 text-zinc-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 p-3 text-zinc-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <FaLinkedin size={22} />
            </a>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-zinc-500">

          <p className="flex items-center justify-center gap-2">
            Made with <FaHeart className="text-red-500" /> by Nitin Khanna
          </p>

          <p className="mt-3 text-sm">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}
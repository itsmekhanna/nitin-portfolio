"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">

      <div className="container-width py-12">

        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">

          {/* Logo */}

          <div className="max-w-md">

            <Link
              href="/"
              className="text-3xl font-black tracking-tight text-white transition-colors duration-300 hover:text-cyan-400"
            >
              Ni<span className="text-red-500">t</span>in{" "}
              Kha<span className="text-red-500">n</span>na
            </Link>

            <p className="mt-5 leading-8 text-zinc-400">
              Full Stack Developer building modern, scalable and
              AI-powered web applications using React, Next.js,
              Node.js and MongoDB.
            </p>

          </div>

          {/* Social */}

          <div className="flex items-center gap-5">

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400"
            >
              <FaLinkedin size={22} />
            </a>

          </div>
                  </div>

        {/* Bottom */}

        <div className="mt-12 border-t border-white/10 pt-8">

          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

            <p className="flex items-center gap-2 text-sm text-zinc-400">
              Made with
              <FaHeart className="text-red-500" />
              by
              <span className="font-semibold text-white">
                Nitin Khanna
              </span>
            </p>

            <p className="text-sm text-zinc-500">
              © {new Date().getFullYear()} All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
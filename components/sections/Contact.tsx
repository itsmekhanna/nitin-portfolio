"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import SectionHeading from "@/components/ui/SectionHeading";

export default function Contact() {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {

        alert("✅ Message Sent Successfully!");

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

      } else {

        alert(data.message);

      }

    } catch {

      alert("Something went wrong.");

    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="section scroll-mt-24"
    >
      <div className="container-width">

        <SectionHeading
          title="Let's Build Something Amazing"
          subtitle="Contact"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">

          {/* Left Card */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass flex flex-col justify-between rounded-2xl border border-white/10 p-8 shadow-lg"
          >

            <div>

              <h3 className="text-3xl font-bold text-white">
                Let&apos;s Work Together 🚀
              </h3>

              <p className="mt-5 leading-8 text-zinc-400">
                Have an exciting project, freelance work or a
                full-time opportunity? Feel free to reach out.
                I&apos;m always open to discussing new ideas.
              </p>

            </div>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-4">

                <Mail className="text-cyan-400" />

                <span className="text-zinc-300">
                  nitinkhanna1119@gmail.com
                </span>

              </div>

              <div className="flex items-center gap-4">

                <Phone className="text-cyan-400" />

                <span className="text-zinc-300">
                  +91 8307412260
                </span>

              </div>

              <div className="flex items-center gap-4">

                <MapPin className="text-cyan-400" />

                <span className="text-zinc-300">
                  India
                </span>

              </div>

            </div>

            <div className="mt-10 flex gap-4">

              <a
                href="https://github.com/itsmekhanna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaLinkedin size={22} />
              </a>

            </div>

          </motion.div>
                    {/* Right Form */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl border border-white/10 p-8 shadow-lg space-y-5"
          >

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-cyan-400 focus:bg-white/10"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-cyan-400 focus:bg-white/10"
            />

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-cyan-400 focus:bg-white/10"
            />

            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              required
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-cyan-400 focus:bg-white/10"
            />

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send size={18} />

              {loading ? "Sending..." : "🚀 Send Message"}
            </button>

          </motion.form>

        </div>

      </div>

    </section>
  );
}
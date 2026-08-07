"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Send } from "lucide-react";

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
    <section id="contact" className="section">

      <div className="container-width">

        <SectionHeading
          title="Let's Build Something Amazing"
          subtitle="Contact"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass flex flex-col justify-center rounded-2xl border border-white/10 p-8 shadow-lg"
          >

            <h3 className="text-3xl font-bold text-white">
              Let&apos;s work together 🚀
            </h3>

            <p className="mt-6 leading-8 text-zinc-400">
              Have an idea, freelance project or full-time opportunity?
              Feel free to contact me. I&apos;ll get back to you as soon as possible.
            </p>

          </motion.div>

          {/* Right */}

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

              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>

      </div>

    </section>
  );
}
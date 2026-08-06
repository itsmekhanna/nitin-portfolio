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

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {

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

          {/* Left Side same rahega */}

          {/* Right */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 space-y-6"
          >

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition focus:border-cyan-500"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition focus:border-cyan-500"
            />

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition focus:border-cyan-500"
            />

            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              required
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition focus:border-cyan-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(34,211,238,.35)] disabled:cursor-not-allowed disabled:opacity-70"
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
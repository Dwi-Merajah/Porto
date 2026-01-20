"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import TypingText from "@/components/TypingText";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* BACKGROUND AMBIENCE */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[460px] h-[460px] bg-white/5 blur-[140px] rounded-full" />
        <div className="absolute top-[65%] left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-white/5 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs tracking-[0.35em] text-gray-500 mb-4">
            WELCOME
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <TypingText
              text="Dwi-Merajah"
              speed={120}
              pause={5000}
            />
          </h1>

          <p className="text-sm md:text-base text-gray-400 mb-6">
            Frontend & Backend Developer · System Builder
          </p>

          <p className="text-gray-300 max-w-xl mx-auto leading-relaxed">
            I design and build digital systems with a strong focus on clarity,
            scalability, and real-world usability — not just visuals.
          </p>
        </motion.div>

        {/* DIVIDER */}
        <div className="my-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* CORE QUESTION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            How confident am I in my skills?
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Confidence doesn’t come from knowing everything — it comes from
            understanding how to learn, adapt, and build systems that last.
          </p>
        </motion.section>

        {/* EXPLANATION POINTS */}
        <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "Problem-Oriented",
              desc: "I focus on solving real problems, not just implementing features.",
            },
            {
              title: "System Thinking",
              desc: "I design applications as systems — structured, scalable, and maintainable.",
            },
            {
              title: "Continuous Growth",
              desc: "I constantly refine my skills through experimentation and real projects.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="
                rounded-2xl
                border border-white/10
                bg-white/5 backdrop-blur
                p-6
                text-center
              "
            >
              <h3 className="font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24 text-center"
        >
          <Link
            href="/about"
            className="
              inline-flex items-center gap-2
              px-10 py-4
              rounded-xl
              bg-white text-black
              font-semibold
              hover:bg-gray-200
              transition
            "
          >
            Learn More About Me →
          </Link>

          <p className="mt-4 text-xs text-gray-500">
            Background, mindset, and journey
          </p>
        </motion.div>
      </div>
    </main>
  );
}
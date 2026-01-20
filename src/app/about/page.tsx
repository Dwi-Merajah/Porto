"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* BACKGROUND AMBIENCE */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-white/5 blur-[160px] rounded-full" />
        <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-[360px] h-[360px] bg-white/5 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-28">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-28"
        >
          <p className="text-xs tracking-[0.35em] text-gray-500 mb-4">
            ABOUT ME
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Building Systems,<br className="hidden md:block" />
            Not Just Interfaces
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            I focus on designing reliable, scalable, and maintainable systems.
            My work goes beyond visuals — it’s about how everything works
            together behind the scenes.
          </p>
        </motion.div>

        {/* STORY + MINDSET */}
        <section className="grid md:grid-cols-2 gap-16 mb-32">
          {/* STORY */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl font-semibold text-center mb-10">
              My Journey
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4">
              I started learning programming independently, driven by curiosity
              and a strong desire to understand how systems actually work.
              Instead of focusing only on UI, I explored how data flows,
              processes interact, and systems scale.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Over time, I built web applications, APIs, bots, and automation
              tools. Each project reinforced one core belief: good software
              must be understandable, maintainable, and resilient.
            </p>
          </motion.div>

          {/* MINDSET */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-xl font-semibold text-center mb-10">
              Mindset & Values
            </h2>

            <ul className="space-y-4 text-gray-400">
              <li>• Think in systems, not isolated features</li>
              <li>• Prefer clarity over clever complexity</li>
              <li>• Optimize for long-term maintainability</li>
              <li>• Build with real usage in mind</li>
              <li>• Continuously refine through practice</li>
            </ul>
          </motion.div>
        </section>

        {/* PRINCIPLES */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-xl font-semibold text-center mb-10">
            Core Principles
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Simplicity",
                desc: "Complex systems should feel simple to use and easy to reason about.",
              },
              {
                title: "Scalability",
                desc: "Software should grow without breaking existing behavior.",
              },
              {
                title: "Reliability",
                desc: "Predictable systems build trust and reduce long-term cost.",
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
                  p-6 text-center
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
          </div>
        </motion.section>

        {/* TIMELINE */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-xl font-semibold mb-10 text-center">
            Learning Timeline
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
{[
  {
    year: "2019",
    text: "Started learning WhatsApp bots, exploring basic message handling and automation concepts.",
  },
  {
    year: "2020",
    text: "Deepened understanding of bot logic, commands, and automation workflows.",
  },
  {
    year: "2021",
    text: "Began building custom WhatsApp bot systems independently with self-written logic.",
  },
  {
    year: "2022",
    text: "Expanded knowledge by learning new programming concepts and experimenting with different tools.",
  },
  {
    year: "2023",
    text: "Started learning basic web development while continuing bot and automation projects.",
  },
  {
    year: "2024",
    text: "Paused active coding to focus on senior high school studies during final academic year.",
  },
  {
    year: "2025",
    text: "Returned to development, rebuilding a simpler and cleaner WhatsApp bot base while learning web technologies more seriously.",
  },
  {
    year: "2026",
    text: "Started building personal websites and focusing on structured, scalable web systems.",
  },
].map((item, i) => (
  <motion.div
    key={item.year}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.08 }}
    className="flex gap-6 items-start"
  >
    <span className="text-sm text-gray-500 w-16">
      {item.year}
    </span>
    <p className="text-gray-400 leading-relaxed">
      {item.text}
    </p>
  </motion.div>
))} 
         </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <Link
            href="/dashboard"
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
            View Dashboard →
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
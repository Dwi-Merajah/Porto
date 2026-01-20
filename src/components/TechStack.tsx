"use client";

import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiLinux,
} from "react-icons/si";

const stack = [
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#3c873a" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "Linux", icon: SiLinux, color: "#fcc624" },
];

export default function TechStack() {
  return (
    <section className="mt-24 text-center">
      <h2
        className="text-2xl font-semibold mb-10"
        style={{ letterSpacing: "2px" }}
      >
        TECH STACK
      </h2>

      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-6 justify-center">
        {stack.map((item, i) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.05,
                duration: 0,
              }}
              whileHover={{
                scale: 1.05,
              }}
              className="
                w-16 h-16
                flex items-center justify-center
                border-2 border-black
                bg-white
                cursor-default
              "
              style={{
                imageRendering: "pixelated",
              }}
            >
              <Icon
                size={26}
                style={{
                  color: item.color,
                  imageRendering: "pixelated",
                }}
                title={item.name}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
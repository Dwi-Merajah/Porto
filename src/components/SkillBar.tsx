"use client";

import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiPython,
  SiMongodb,
} from "react-icons/si";

const ICONS = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss3,
  node: SiNodedotjs,
  python: SiPython,
  mongodb: SiMongodb,
};

type Props = {
  name: string;
  percent: number;
  icon: keyof typeof ICONS;
  color: string;
};

export default function SkillBar({ name, percent, icon, color }: Props) {
  const Icon = ICONS[icon];
  const blocks = Math.round(percent / 10); // 0–10 blok

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.15 }}
      className="
        bg-white
        text-black
        border-2 border-black
        p-3
      "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon size={18} style={{ color }} />
          <span className="uppercase tracking-widest text-sm">
            {name}
          </span>
        </div>
        <span className="text-sm">
          {percent}%
        </span>
      </div>

      {/* PIXEL BAR */}
      <div className="flex gap-1">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: i < blocks ? 1 : 0.2 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="
              w-4 h-3
              border-2 border-black
            "
            style={{
              backgroundColor: i < blocks ? color : "#ffffff",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
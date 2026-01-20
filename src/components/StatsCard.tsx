"use client";

import { motion } from "framer-motion";

type Props = {
  label: string;
  value: string;
  icon?: React.ReactNode;
};

export default function StatsCard({ label, value, icon }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      className="
        bg-white
        text-black
        border-2 border-black
        p-4
        flex items-center gap-3
      "
    >
      {icon && (
        <div
          className="
            w-8 h-8
            flex items-center justify-center
            border-2 border-black
          "
        >
          {icon}
        </div>
      )}

      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-widest">
          {label}
        </span>
        <span className="text-xl">
          {value}
        </span>
      </div>
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";

type Props = {
  name: string;
  description?: string;
  url: string;
  demo?: string;
  index?: number;
};

export default function ProjectCard({
  name,
  description,
  url,
  demo,
  index = 0,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15, delay: index * 0.04 }}
      whileHover={{ y: -4 }}
      className="
        relative
        border-2 border-black
        bg-white text-black
        p-5
        overflow-hidden
      "
    >
      {/* TAG */}
      <div className="mb-3 inline-block px-2 py-1 border-2 border-black text-xs uppercase">
        Open Source
      </div>

      {/* TITLE */}
      <h3 className="text-lg font-bold mb-2 truncate">
        {name}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm mb-4 leading-snug">
        {description || "No description available."}
      </p>

      {/* ACTIONS */}
      <div className="flex gap-4 text-sm uppercase">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            border-2 border-black
            px-3 py-1
            hover:bg-black hover:text-white
            transition
          "
        >
          GitHub
        </a>

        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="
              border-2 border-black
              px-3 py-1
              hover:bg-black hover:text-white
              transition
            "
          >
            Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function ProjectSearch({ projects }: any) {
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p: any) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* SEARCH BOX */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="mb-10"
      >
        <input
          type="text"
          placeholder="SEARCH PROJECTS"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="
            w-full max-w-md
            px-4 py-3
            border-2 border-black
            bg-white text-black
            uppercase
            outline-none
            focus:bg-black focus:text-white
            transition
          "
        />
      </motion.div>

      {/* PROJECT GRID */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filtered.map((p: any) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.15 }}
            >
              <ProjectCard
                index={0}
                name={p.name}
                description={p.description}
                url={p.html_url}
                demo={p.homepage}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="
            mt-8
            px-4 py-3
            border-2 border-black
            bg-white text-black
            inline-block
            uppercase
          "
        >
          NO PROJECT FOUND
        </motion.p>
      )}
    </div>
  );
}
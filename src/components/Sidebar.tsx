"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const menu = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOGGLE BUTTON */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          fixed top-4 right-4 z-50
          w-10 h-10
          border-2 border-black
          bg-white text-black
          flex items-center justify-center
          text-lg
          hover:bg-black hover:text-white
          transition
        "
      >
        ☰
      </button>

      {/* OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black"
          />
        )}
      </AnimatePresence>

      {/* PIXEL MENU BOX */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="
              fixed top-16 right-4 z-50
              w-48
              bg-white text-black
              border-2 border-black
              p-2
            "
          >
            <nav className="flex flex-col gap-1">
              {menu.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-3 py-2
                      border-2 border-black
                      text-sm
                      uppercase
                      hover:bg-black hover:text-white
                      transition
                    "
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
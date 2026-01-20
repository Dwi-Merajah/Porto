"use client";

import { motion } from "framer-motion";
import {
  SiGithub,
  SiGmail,
  SiTelegram,
  SiWhatsapp,
  SiInstagram,
  SiTiktok,
} from "react-icons/si";

const contacts = [
  { name: "Email", href: "mailto:dwimerajah@gmail.com", icon: SiGmail },
  { name: "WhatsApp", href: "https://wa.me/6285133663664", icon: SiWhatsapp },
  { name: "Telegram", href: "https://t.me/dwimerajah", icon: SiTelegram },
  { name: "GitHub", href: "https://github.com/Dwi-Merajah", icon: SiGithub },
  { name: "Instagram", href: "https://instagram.com/mans_sudirta", icon: SiInstagram },
  { name: "TikTok", href: "https://tiktok.com/@dwimerajah", icon: SiTiktok },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.3em] mb-3">CONTACT</p>
          <h1 className="text-4xl mb-4">Let’s Connect</h1>
          <p className="max-w-xl mx-auto">
            Reach out through any platform below. I’m always open to discussions
            and collaborations.
          </p>
        </motion.div>

        <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {contacts.map((item, i) => (
            <ContactCard key={item.name} item={item} index={i} />
          ))}
        </section>
      </div>
    </main>
  );
}

function ContactCard({
  item,
  index,
}: {
  item: { name: string; href: string; icon: any };
  index: number;
}) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileTap={{ scale: 0.98 }}
      className="
        group
        flex items-center gap-4
        border-2 border-black
        p-5
        bg-white
        text-black
        transition
        hover:bg-black hover:text-white
        active:bg-black
      "
    >
      <div
        className="
          w-10 h-10
          flex items-center justify-center
          border-2 border-black
          transition
          group-hover:border-white
        "
      >
        <Icon
          size={20}
          className="
            text-black
            transition
            group-hover:text-white
          "
        />
      </div>

      <div>
        <h3 className="text-base mb-1 tracking-widest">
          {item.name.toUpperCase()}
        </h3>
        <p className="text-sm tracking-widest">
          CLICK HERE →
        </p>
      </div>
    </motion.a>
  );
}
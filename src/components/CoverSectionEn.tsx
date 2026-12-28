"use client";

import { motion } from "framer-motion";
import { config } from "@/config";

export default function CoverSectionEn() {
  const weddingDate = new Date(config.wedding.date);
  const formatted = weddingDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-[-10%] ken-burns" aria-hidden="true">
        <div className="absolute inset-0 bg-paper" />
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-soft text-xl"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 23 + 10) % 100}%`,
              }}
              animate={{ y: [0, -16, 0], rotate: [0, 12, -12, 0] }}
              transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-10 py-12 max-w-sm mx-auto">
        <motion.p
          className="font-display italic text-gold text-xs tracking-[0.4em] mb-8 opacity-70"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          WEDDING INVITATION
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8 border border-line py-8 px-6"
        >
          <h1 className="font-serif text-2xl font-normal tracking-[0.1em] text-ink-bright">
            Baedong-Yeon
            <span className="block text-rose my-2 text-xl">♥</span>
            Susmin Joo
          </h1>
        </motion.div>

        <motion.p
          className="font-display italic text-gold text-base tracking-widest mb-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          {formatted}
        </motion.p>

        <motion.p
          className="text-soft text-sm tracking-wider mb-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
        >
          {config.wedding.time} · {config.wedding.venueName}
        </motion.p>

        <motion.p
          className="text-faint text-xs tracking-wider"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
        >
          {config.wedding.venueAddress}
        </motion.p>
      </div>
    </section>
  );
}

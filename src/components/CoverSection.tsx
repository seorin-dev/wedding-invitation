"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { config } from "@/config";

const PETAL_COLORS = ["#FFB7C5", "#FFCDD2", "#FFFFFF", "#F8BBD9", "#FCE4EC"];

function launchPetals() {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.5 },
    colors: PETAL_COLORS,
    shapes: ["circle"],
    scalar: 1.2,
  });
}

export default function CoverSection() {
  const launched = useRef(false);

  useEffect(() => {
    if (!launched.current) {
      launched.current = true;
      setTimeout(launchPetals, 600);
    }
  }, []);

  const weddingDate = new Date(config.wedding.date);
  const formatted = `${weddingDate.getFullYear()}년 ${weddingDate.getMonth() + 1}월 ${weddingDate.getDate()}일`;

  return (
    <section className="relative min-h-screen bg-accent flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23 + 10) % 100}%`,
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-sm mx-auto">
        <motion.p
          className="text-wedding-text/60 text-sm tracking-widest mb-6 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          WEDDING INVITATION
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-light text-wedding-text tracking-wide">
            {config.groom.name}
            <span className="text-primary mx-3 text-3xl">♥</span>
            {config.bride.name}
          </h1>
        </motion.div>

        <motion.p
          className="text-wedding-text/70 text-lg mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {formatted}
        </motion.p>

        <motion.p
          className="text-wedding-text/60 text-sm mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {config.wedding.time} · {config.wedding.venueName}
        </motion.p>

        <motion.button
          onClick={launchPetals}
          className="bg-primary text-white px-8 py-3 rounded-full text-sm shadow-lg hover:shadow-xl transition-all"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🌸 꽃잎 날리기
        </motion.button>
      </div>
    </section>
  );
}

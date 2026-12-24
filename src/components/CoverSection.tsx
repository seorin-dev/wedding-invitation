"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { config } from "@/config";

const PETAL_COLORS = ["#e7c3cf", "#faf7f1", "#b08d4f", "#f1ece2", "#bd5d7c"];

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
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const launched = useRef(false);

  useEffect(() => {
    if (inView && !launched.current) {
      launched.current = true;
      setTimeout(launchPetals, 600);
    }
  }, [inView]);

  const weddingDate = new Date(config.wedding.date);
  const formatted = `${weddingDate.getFullYear()}년 ${weddingDate.getMonth() + 1}월 ${weddingDate.getDate()}일`;

  return (
    <section ref={ref} className="relative min-h-screen bg-paper flex flex-col items-center justify-center overflow-hidden">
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
          <h1 className="font-serif text-3xl font-normal tracking-[0.14em] text-ink-bright">
            {config.groom.name}
            <span className="text-rose mx-3 text-xl">♥</span>
            {config.bride.name}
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
          className="text-soft text-sm mb-10 tracking-wider"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
        >
          {config.wedding.time} · {config.wedding.venueName}
        </motion.p>

        <motion.button
          onClick={launchPetals}
          className="border border-rose text-rose hover:bg-rose hover:text-white transition-colors px-6 py-2.5 text-sm tracking-widest"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          ✦ 꽃잎 날리기
        </motion.button>
      </div>
    </section>
  );
}

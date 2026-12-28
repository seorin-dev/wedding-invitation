"use client";

import { motion } from "framer-motion";
import { config } from "@/config";

export default function CoverSection() {
  const weddingDate = new Date(config.wedding.date);
  const formatted = `${weddingDate.getFullYear()}년 ${
    weddingDate.getMonth() + 1
  }월 ${weddingDate.getDate()}일`;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Ken Burns 레이어: 배경색 + 장식 요소가 함께 천천히 확대
          inset-[-10%]로 scale(1.1) 시에도 경계가 보이지 않게 여유 확보 */}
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
              transition={{
                duration: 5 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ✦
            </motion.div>
          ))}
        </div>
      </div>

      {/* 포그라운드 콘텐츠 — 스케일 영향 없이 정지 */}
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
          className="text-soft text-sm tracking-wider"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
        >
          {config.wedding.time} · {config.wedding.venueName}
        </motion.p>
      </div>
    </section>
  );
}

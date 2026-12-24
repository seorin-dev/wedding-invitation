"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/config";

export default function BgmButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!config.bgmUrl) return;
    const audio = new Audio(config.bgmUrl);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    setVisible(true);

    return () => {
      audio.pause();
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white shadow-lg border border-primary/30 flex items-center justify-center text-xl"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={playing ? "음악 끄기" : "음악 켜기"}
      >
        {playing ? "🎵" : "🔇"}
      </motion.button>
    </AnimatePresence>
  );
}

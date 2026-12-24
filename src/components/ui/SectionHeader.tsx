"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface Props {
  en: string;
  ko: string;
}

export default function SectionHeader({ en, ko }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className={`text-center py-2 rv ${inView ? "in" : ""}`}>
      <p className="text-xs tracking-[0.4em] text-gold font-display italic">{en}</p>
      <div className="flex items-center gap-3 my-3">
        <div className="flex-1 h-px bg-line" />
        <span className="text-rose-soft text-sm">✦</span>
        <div className="flex-1 h-px bg-line" />
      </div>
      <h2 className="font-serif text-xl tracking-[0.12em] text-ink-bright">{ko}</h2>
    </div>
  );
}

"use client";

import { useMemo } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const PETAL_COUNT = 20;

const SIZES = ["w-1.5 h-1.5", "w-2 h-2", "w-2.5 h-2.5"];
const COLORS = [
  "var(--rose-soft)",
  "var(--gold)",
  "var(--paper-deep)",
  "var(--rose)",
  "var(--line)",
];

interface PetalData {
  left: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  sizeClass: string;
  color: string;
}

export default function PetalBackground() {
  const petals = useMemo<PetalData[]>(() => {
    return Array.from({ length: PETAL_COUNT }, (_, i) => {
      const r = (offset: number) => seededRandom(i * 7 + offset);
      return {
        left: r(0) * 100,
        duration: 8 + r(1) * 10,
        delay: r(2) * 12,
        drift: (r(3) - 0.5) * 2 * 120,
        opacity: 0.3 + r(4) * 0.2,
        sizeClass: SIZES[Math.floor(r(5) * SIZES.length)],
        color: COLORS[Math.floor(r(6) * COLORS.length)],
      };
    });
  }, []);

  return (
    <div id="petal-layer" className="fixed inset-0 pointer-events-none overflow-hidden z-20" aria-hidden="true">
      {petals.map((p, i) => (
        <div
          key={i}
          className={`absolute rounded-full ${p.sizeClass}`}
          style={{
            left: `${p.left}%`,
            top: "-5%",
            backgroundColor: p.color,
            animationName: "petalFall",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            ["--drift" as string]: `${p.drift}px`,
            ["--petal-opacity" as string]: String(p.opacity),
          }}
        />
      ))}
    </div>
  );
}

"use client";

import { useMemo } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const PETAL_COUNT = 20;

const PETAL_COLORS = [
  { top: "#FFF0F3", bottom: "#F8BBD0", isWhite: true  }, // 아주 연분홍 → 연분홍 (흰 대신 살짝 틴트)
  { top: "#FADCE4", bottom: "#F48FB1", isWhite: false },
  { top: "#F8BBD0", bottom: "#EC9EC0", isWhite: false },
  { top: "#FFD9E0", bottom: "#F48FB1", isWhite: false },
  { top: "#F8BBD0", bottom: "#F48FB1", isWhite: false },
  { top: "#FADCE4", bottom: "#EC9EC0", isWhite: false },
];

const PETAL_PATH =
  "M10 1 C 15 7, 18 13, 12 22 C 11 20, 10 20, 10 22 C 10 20, 9 20, 8 22 C 2 13, 5 7, 10 1 Z";

interface PetalData {
  left: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  size: number;
  topColor: string;
  bottomColor: string;
  isWhite: boolean;
  rot: number;
}

export default function PetalBackground() {
  const petals = useMemo<PetalData[]>(() => {
    return Array.from({ length: PETAL_COUNT }, (_, i) => {
      const r = (offset: number) => seededRandom(i * 8 + offset);
      const colorIdx = Math.floor(r(6) * PETAL_COLORS.length);
      const { top, bottom, isWhite } = PETAL_COLORS[colorIdx];
      return {
        left:        r(0) * 100,
        duration:    8 + r(1) * 10,
        delay:       r(2) * 14,
        drift:       (r(3) - 0.5) * 2 * 140,
        opacity:     0.6 + r(4) * 0.3,
        size:        10 + Math.round(r(5) * 12),
        topColor:    top,
        bottomColor: bottom,
        isWhite,
        rot:         180 + Math.floor(r(7) * 3) * 180,
      };
    });
  }, []);

  return (
    <div
      id="petal-layer"
      className="fixed inset-0 pointer-events-none overflow-hidden z-20"
      style={{ contain: "layout paint", isolation: "isolate" } as React.CSSProperties}
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 20 24"
          width={p.size}
          height={Math.round(p.size * 1.2)}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-5%",
            animationName: "petalFall",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            ["--drift" as string]: `${p.drift}px`,
            ["--petal-opacity" as string]: String(p.opacity),
            ["--rot" as string]: `${p.rot}deg`,
          } as React.CSSProperties}
        >
          <defs>
            <linearGradient id={`pg${i}`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%"   stopColor={p.topColor}    stopOpacity="0.75" />
              <stop offset="100%" stopColor={p.bottomColor} stopOpacity="1"    />
            </linearGradient>
          </defs>
          <path
            d={PETAL_PATH}
            fill={`url(#pg${i})`}
            stroke={p.isWhite ? "rgba(220,120,140,0.4)" : "none"}
            strokeWidth={p.isWhite ? "0.5" : "0"}
          />
        </svg>
      ))}
    </div>
  );
}

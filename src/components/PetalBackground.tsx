"use client";

import { useMemo } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const PETAL_COUNT = 20;

// 벚꽃 느낌의 고정 핑크 계열 색상 (테마 무관, 흰 배경에서도 선명)
const PETAL_COLORS = [
  { top: "#FFFFFF", bottom: "#F8BBD0", isWhite: true  }, // 흰 → 연분홍
  { top: "#FADCE4", bottom: "#F48FB1", isWhite: false }, // 연핑크 → 분홍
  { top: "#F8BBD0", bottom: "#EC9EC0", isWhite: false }, // 연분홍 → 로즈
  { top: "#FFD9E0", bottom: "#F48FB1", isWhite: false }, // 살구핑크 → 분홍
  { top: "#F8BBD0", bottom: "#F48FB1", isWhite: false }, // 연분홍 → 분홍
  { top: "#FADCE4", bottom: "#EC9EC0", isWhite: false }, // 연핑크 → 로즈
];

// 벚꽃잎 SVG path — viewBox "0 0 20 24", 끝이 살짝 V자 갈라진 형태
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
  rot: number; // 최종 회전 각도 (deg)
}

export default function PetalBackground() {
  const petals = useMemo<PetalData[]>(() => {
    return Array.from({ length: PETAL_COUNT }, (_, i) => {
      const r = (offset: number) => seededRandom(i * 8 + offset);
      const colorIdx = Math.floor(r(6) * PETAL_COLORS.length);
      const { top, bottom, isWhite } = PETAL_COLORS[colorIdx];
      return {
        left:       r(0) * 100,
        duration:   8 + r(1) * 10,
        delay:      r(2) * 14,
        drift:      (r(3) - 0.5) * 2 * 140,
        opacity:    0.6 + r(4) * 0.3,
        size:       10 + Math.round(r(5) * 12),  // 10–22 px
        topColor:   top,
        bottomColor: bottom,
        isWhite,
        rot:        180 + Math.floor(r(7) * 3) * 180, // 180 | 360 | 540
      };
    });
  }, []);

  return (
    <div
      id="petal-layer"
      className="fixed inset-0 pointer-events-none overflow-hidden z-20"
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
            // 흰 꽃잎은 drop-shadow로 윤곽 확보 (흰 배경/다크 배경 모두)
            filter: p.isWhite
              ? "drop-shadow(0 0 2px rgba(220,120,140,0.55))"
              : undefined,
            ["--drift" as string]: `${p.drift}px`,
            ["--petal-opacity" as string]: String(p.opacity),
            ["--rot" as string]: `${p.rot}deg`,
          }}
        >
          <defs>
            <linearGradient id={`pg${i}`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%"   stopColor={p.topColor}    stopOpacity="0.75" />
              <stop offset="100%" stopColor={p.bottomColor} stopOpacity="1"    />
            </linearGradient>
          </defs>
          <path d={PETAL_PATH} fill={`url(#pg${i})`} />
        </svg>
      ))}
    </div>
  );
}

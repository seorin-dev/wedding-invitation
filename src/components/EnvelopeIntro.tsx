"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { config } from "@/config";

const SESSION_KEY_DEFAULT = "envelope-opened";

// 봉투 치수
const EW = 288;
const EH = 192;
const FLAP_H = 80;
const LETTER_W = 240;
const LETTER_H = 180;
const LETTER_L = (EW - LETTER_W) / 2; // = 24, 가로 중앙 (translateX 없음)

// letterRef가 y=6일 때 편지지 중심 = 화면 중심
// 계산: (vh-EH)/2 + LETTER_H/2 + y = vh/2  →  y = EH/2 - LETTER_H/2 = 96 - 90 = 6
const LETTER_CENTER_Y = EH / 2 - LETTER_H / 2; // = 6

// Web Audio API 종이 바스락 합성
async function synthPaperSound() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const AudioCtx = window.AudioContext ?? (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx() as AudioContext;
    const dur = 0.35;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / ctx.sampleRate;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 20) * 0.25;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hpf = ctx.createBiquadFilter();
    hpf.type = "highpass";
    hpf.frequency.value = 1500;
    src.connect(hpf);
    hpf.connect(ctx.destination);
    src.start();
    src.onended = () => ctx.close();
  } catch {
    // silent
  }
}

async function playPaperSound() {
  if (!config.paperSoundUrl) {
    await synthPaperSound();
    return;
  }
  try {
    const audio = new Audio(config.paperSoundUrl);
    audio.volume = 0.5;
    await audio.play();
  } catch {
    await synthPaperSound();
  }
}

interface Props {
  sessionKey?: string;
  lang?: "ko" | "en";
}

export default function EnvelopeIntro({ sessionKey = SESSION_KEY_DEFAULT, lang = "ko" }: Props) {
  const [visible, setVisible] = useState(false);
  const [showArrow, setShowArrow] = useState(false);

  const startedRef = useRef(false);
  const isDoneRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const pocketRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(sessionKey)) return;
    setVisible(true);
    document.body.style.overflow = "hidden";
  }, [sessionKey]);

  useEffect(() => {
    if (!visible || startedRef.current) return;
    if (!envelopeRef.current) return;
    startedRef.current = true;

    // 초기 상태
    gsap.set(envelopeRef.current, { opacity: 0, scale: 0.9 });
    gsap.set(letterRef.current, { y: 0, opacity: 0, transformOrigin: "center center" });
    gsap.set(flapRef.current, { transformOrigin: "top center" });
    gsap.set(arrowRef.current, { opacity: 0, y: 10 });

    const tl = gsap.timeline();
    tlRef.current = tl;

    // 1. 봉투 등장
    tl.to(envelopeRef.current, {
      opacity: 1, scale: 1, duration: 0.5, ease: "power2.out",
    });

    // 2. 플랩 열림 + 종이 소리
    tl.to(flapRef.current, {
      rotateX: -90, opacity: 0, duration: 0.65, ease: "power2.inOut",
      onStart: () => { playPaperSound(); },
    }, "+=0.4");

    // 3. 편지지 슬라이드업 (봉투에서 솟아오름)
    tl.to(letterRef.current, {
      y: -70, opacity: 1, duration: 0.9, ease: "back.out(1.5)",
    }, "-=0.3");

    // 4. 봉투 몸체만 페이드아웃 (letterRef 제외 — 그대로 이어서 확대)
    tl.to(
      [backRef.current, pocketRef.current, flapRef.current].filter(Boolean),
      { opacity: 0, duration: 0.35, ease: "power1.in" },
      "+=0.3"
    );

    // 5. 같은 letterRef를 이어서 화면 중앙으로 확대
    //    y=LETTER_CENTER_Y(=6)에서 편지지 중심이 뷰포트 중심과 일치
    tl.to(letterRef.current, {
      y: LETTER_CENTER_Y, scale: 1.4, duration: 0.6, ease: "power2.inOut",
    }, "<+0.05");

    // 6. 화살표 등장 + 반복 바운스
    tl.to(arrowRef.current, {
      opacity: 1, y: 0, duration: 0.35,
      onComplete: () => setShowArrow(true),
    }, "+=0.1");
    tl.to(arrowRef.current, {
      y: 8, repeat: -1, yoyo: true, duration: 0.75, ease: "sine.inOut",
    });

    return () => { tl.kill(); };
  }, [visible]);

  // arrow 단계: wheel / touchmove / 키보드로도 종료
  useEffect(() => {
    if (!showArrow) return;
    const dismiss = () => handleDone();
    window.addEventListener("wheel", dismiss, { passive: true, once: true });
    window.addEventListener("touchmove", dismiss, { passive: true, once: true });
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
      window.removeEventListener("keydown", onKey);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showArrow, sessionKey]);

  function handleDone() {
    if (isDoneRef.current) return;
    isDoneRef.current = true;
    tlRef.current?.kill();
    sessionStorage.setItem(sessionKey, "1");
    document.body.style.overflow = "";
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.4,
      onComplete: () => setVisible(false),
    });
  }

  function handleSwipe(e: React.TouchEvent) {
    const startY = e.changedTouches[0].clientY;
    const onEnd = (ev: TouchEvent) => {
      if (Math.abs(ev.changedTouches[0].clientY - startY) > 30) handleDone();
      document.removeEventListener("touchend", onEnd);
    };
    document.addEventListener("touchend", onEnd);
  }

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-paper flex items-center justify-center"
      onTouchStart={handleSwipe}
    >
      {/* ── 봉투 씬 ── */}
      <div
        ref={envelopeRef}
        className="relative"
        style={{ width: EW, height: EH, perspective: "1200px" }}
      >
        {/* 뒷판 */}
        <div
          ref={backRef}
          className="absolute inset-0 bg-card border border-line rounded-sm shadow-lg overflow-hidden"
          style={{ zIndex: 0 }}
        >
          <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${EW} ${EH}`} fill="none">
            <line x1="16"    y1="16"    x2="36"    y2="16"    stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1="16"    y1="16"    x2="16"    y2="36"    stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1={EW-16} y1="16"    x2={EW-36} y2="16"    stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1={EW-16} y1="16"    x2={EW-16} y2="36"    stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1="16"    y1={EH-16} x2="36"    y2={EH-16} stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1="16"    y1={EH-16} x2="16"    y2={EH-36} stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1={EW-16} y1={EH-16} x2={EW-36} y2={EH-16} stroke="var(--rose-soft)" strokeWidth="1"/>
            <line x1={EW-16} y1={EH-16} x2={EW-16} y2={EH-36} stroke="var(--rose-soft)" strokeWidth="1"/>
          </svg>
        </div>

        {/* 편지지 — GSAP: y/scale/opacity만 담당, 가로는 pixel left로 고정 */}
        <div
          ref={letterRef}
          className="absolute bg-paper border border-line shadow-lg text-center"
          style={{
            width: LETTER_W,
            height: LETTER_H,
            left: LETTER_L,
            top: 0,
            zIndex: 10,
            borderRadius: 2,
            padding: "20px 24px",
          }}
        >
          <p className="font-display italic text-gold text-xs tracking-[0.3em] mb-3">— ✦ —</p>
          {lang === "en" ? (
            <>
              <p className="font-serif text-base text-ink-bright tracking-widest leading-relaxed">
                You are<br />cordially invited
              </p>
              <p className="font-display italic text-gold text-sm mt-3">May 1, 2027</p>
            </>
          ) : (
            <>
              <p className="font-serif text-base text-ink-bright tracking-widest leading-relaxed">
                결혼식에<br />초대합니다
              </p>
              <p className="font-display italic text-gold text-sm mt-3">2027년 5월 1일</p>
            </>
          )}
        </div>

        {/* 앞주머니 */}
        <div
          ref={pocketRef}
          className="absolute bg-card border-t border-line"
          style={{
            bottom: 0, left: 0, right: 0,
            height: EH - FLAP_H,
            zIndex: 20,
            borderLeft: "1px solid var(--line)",
            borderRight: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            borderRadius: "0 0 4px 4px",
          }}
        >
          <div className="h-full flex flex-col items-center justify-center">
            <p className="font-display italic text-soft text-xs">To.</p>
            {lang === "en" ? (
              <>
                <p className="font-serif text-ink-bright text-sm tracking-widest mt-1">Our Dear Friend</p>
                <p className="text-soft text-xs mt-2">Baedong-Yeon & Ju Sumin</p>
              </>
            ) : (
              <>
                <p className="font-serif text-ink-bright text-sm tracking-widest mt-1">소중한 당신께</p>
                <p className="text-soft text-xs mt-2">배동연 · 주수민 드림</p>
              </>
            )}
          </div>
        </div>

        {/* 플랩 — 삼각형, GSAP rotateX로 열림 */}
        <div
          ref={flapRef}
          className="absolute bg-card border border-line"
          style={{
            top: 0, left: 0, right: 0,
            height: FLAP_H,
            zIndex: 30,
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            backfaceVisibility: "hidden",
          }}
        >
          <div
            className="absolute rounded-full bg-rose-soft border border-rose/30 flex items-center justify-center"
            style={{ width: 28, height: 28, bottom: 4, left: "50%", transform: "translateX(-50%)" }}
          >
            <span className="text-rose" style={{ fontSize: 12 }}>♡</span>
          </div>
        </div>
      </div>

      {/* ── 화살표 ── */}
      <div
        ref={arrowRef}
        className="absolute bottom-12 cursor-pointer text-soft flex flex-col items-center gap-1"
        style={{ zIndex: 50 }}
        onClick={handleDone}
      >
        <ChevronDown size={32} />
        <span className="text-xs text-faint tracking-widest">{lang === "en" ? "scroll" : "아래로"}</span>
      </div>
    </div>
  );
}

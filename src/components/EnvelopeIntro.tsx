"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type Stage = "back" | "flipping" | "letter-rise" | "zoom" | "arrow" | "done";

const SESSION_KEY = "envelope-opened";

export default function EnvelopeIntro() {
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState<Stage>("back");
  const startedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;
    setVisible(true);
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!visible || startedRef.current) return;
    startedRef.current = true;

    // 타임라인
    const t1 = setTimeout(() => setStage("flipping"),    1500);
    const t2 = setTimeout(() => setStage("letter-rise"), 2500);
    const t3 = setTimeout(() => setStage("zoom"),        3300);
    const t4 = setTimeout(() => setStage("arrow"),       3900);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [visible]);

  function handleDone() {
    setStage("done");
    sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "";
    setTimeout(() => setVisible(false), 500);
  }

  function handleSwipe(e: React.TouchEvent) {
    const startY = e.changedTouches[0].clientY;
    const onEnd = (ev: TouchEvent) => {
      if (ev.changedTouches[0].clientY - startY > 40) handleDone();
      document.removeEventListener("touchend", onEnd);
    };
    document.addEventListener("touchend", onEnd);
  }

  const isFlipped = stage !== "back";
  const letterRisen = stage === "letter-rise" || stage === "zoom" || stage === "arrow";
  const zoomed = stage === "zoom" || stage === "arrow";
  const showArrow = stage === "arrow";

  return (
    <AnimatePresence>
      {visible && stage !== "done" && (
        <motion.div
          key="envelope-intro"
          className="fixed inset-0 z-[100] bg-paper flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onTouchStart={handleSwipe}
        >
          {/* 3D 봉투 씬 */}
          <AnimatePresence>
            {!zoomed && (
              <motion.div
                key="envelope-scene"
                className="envelope-scene relative"
                style={{ width: 288, height: 192 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.3 } }}
              >
                {/* 봉투 카드 (3D 플립) */}
                <div
                  className={`envelope-card w-full h-full relative ${isFlipped ? "flipped" : ""}`}
                >
                  {/* 뒷면 */}
                  <div className="envelope-face envelope-back bg-card border border-line rounded-sm shadow-lg flex items-center justify-center overflow-hidden">
                    {/* V자 플랩 SVG */}
                    <svg
                      className="absolute inset-0 w-full h-full"
                      viewBox="0 0 288 192"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polyline
                        points="0,0 144,110 288,0"
                        stroke="var(--rose-soft)"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <line x1="0" y1="192" x2="144" y2="110" stroke="var(--rose-soft)" strokeWidth="1" />
                      <line x1="288" y1="192" x2="144" y2="110" stroke="var(--rose-soft)" strokeWidth="1" />
                    </svg>
                    {/* 왁스 씰 */}
                    <div className="relative z-10 w-10 h-10 rounded-full bg-rose-soft border border-rose/30 flex items-center justify-center mt-6">
                      <span className="text-rose text-sm">♡</span>
                    </div>
                  </div>

                  {/* 앞면 */}
                  <div className="envelope-face envelope-front bg-card border border-line rounded-sm shadow-lg flex flex-col items-center justify-center overflow-hidden px-6">
                    {/* 대각선 테두리 패턴 */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-10"
                      viewBox="0 0 288 192"
                      preserveAspectRatio="none"
                    >
                      <pattern id="diag" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="12" stroke="var(--rose)" strokeWidth="0.5" />
                      </pattern>
                      <rect width="288" height="192" fill="url(#diag)" />
                    </svg>
                    <p className="font-display italic text-soft text-sm relative z-10">To.</p>
                    <p className="font-serif text-ink-bright text-base tracking-widest mt-1 relative z-10">소중한 당신께</p>
                    <p className="text-soft text-xs mt-4 relative z-10">배동연 · 주수민 드림</p>
                  </div>
                </div>

                {/* 편지지 — letter-rise 단계 */}
                {letterRisen && (
                  <motion.div
                    className="absolute left-1/2 -translate-x-1/2 w-64 bg-paper border border-line shadow-xl rounded-sm px-6 py-8 text-center z-20"
                    style={{ bottom: 0 }}
                    initial={{ y: "100%" }}
                    animate={{ y: "-20%" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-display italic text-gold text-xs tracking-[0.3em] mb-3">— ✦ —</p>
                    <p className="font-serif text-lg text-ink-bright tracking-widest leading-relaxed">
                      결혼식에<br />초대합니다
                    </p>
                    <p className="font-display italic text-gold text-sm mt-3">2027년 5월 1일</p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* 줌인된 편지지 */}
          <AnimatePresence>
            {zoomed && (
              <motion.div
                key="letter-zoom"
                className="absolute inset-0 flex flex-col items-center justify-center px-8"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="bg-paper border border-line shadow-xl rounded-sm px-10 py-12 text-center max-w-xs w-full">
                  <p className="font-display italic text-gold text-xs tracking-[0.3em] mb-6">— ✦ —</p>
                  <p className="font-serif text-2xl text-ink-bright tracking-widest leading-relaxed">
                    결혼식에<br />초대합니다
                  </p>
                  <p className="font-display italic text-gold text-base mt-4">2027년 5월 1일</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 화살표 */}
          <AnimatePresence>
            {showArrow && (
              <motion.div
                key="arrow"
                className="absolute bottom-12 cursor-pointer text-soft flex flex-col items-center gap-1"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{ opacity: { duration: 0.4 }, y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" } }}
                onClick={handleDone}
              >
                <ChevronDown size={32} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type Stage = "back" | "flipping" | "letter-rise" | "zoom" | "arrow" | "done";

const SESSION_KEY = "envelope-opened";

// 타임라인
// 0        : back (봉투 뒷면 대기)
// 1600ms   : flipping 시작 (CSS transition 1s 소요)
// 2800ms   : letter-rise (flip 완료 + 200ms 여유 후)
// 3800ms   : zoom
// 4500ms   : arrow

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

    const t1 = setTimeout(() => setStage("flipping"),    1600);
    const t2 = setTimeout(() => setStage("letter-rise"), 2800);
    const t3 = setTimeout(() => setStage("zoom"),        3800);
    const t4 = setTimeout(() => setStage("arrow"),       4500);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [visible]);

  function handleDone() {
    if (stage === "done") return;
    setStage("done");
    sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "";
    setTimeout(() => setVisible(false), 500);
  }

  // arrow 단계에서 wheel / touchmove / 키보드로도 종료
  useEffect(() => {
    if (stage !== "arrow") return;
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
  }, [stage]);

  function handleSwipe(e: React.TouchEvent) {
    const startY = e.changedTouches[0].clientY;
    const onEnd = (ev: TouchEvent) => {
      if (Math.abs(ev.changedTouches[0].clientY - startY) > 30) handleDone();
      document.removeEventListener("touchend", onEnd);
    };
    document.addEventListener("touchend", onEnd);
  }

  const isFlipped = stage !== "back";
  const letterShown = stage === "letter-rise" || stage === "zoom" || stage === "arrow";
  const zoomed = stage === "zoom" || stage === "arrow";
  const showArrow = stage === "arrow";

  // 편지지 animate 상태를 단계별로 결정
  const letterAnimate = zoomed
    ? { y: 0, scale: 1.5, opacity: 1 }
    : { y: -50, scale: 1, opacity: 1 };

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
          {/* 3D 봉투 씬 — zoom 시작 시 페이드아웃 */}
          <AnimatePresence>
            {!zoomed && (
              <motion.div
                key="envelope-scene"
                className="envelope-scene relative"
                style={{ width: 288, height: 192 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
              >
                <div className={`envelope-card w-full h-full relative ${isFlipped ? "flipped" : ""}`}>
                  {/* 뒷면 */}
                  <div className="envelope-face envelope-back bg-card border border-line rounded-sm shadow-lg flex items-center justify-center overflow-hidden">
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
                    <div className="relative z-10 w-10 h-10 rounded-full bg-rose-soft border border-rose/30 flex items-center justify-center mt-6">
                      <span className="text-rose text-sm">♡</span>
                    </div>
                  </div>

                  {/* 앞면 */}
                  <div className="envelope-face envelope-front bg-card border border-line rounded-sm shadow-lg flex flex-col items-center justify-center overflow-hidden px-6">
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
              </motion.div>
            )}
          </AnimatePresence>

          {/* 편지지 — 가로 정렬은 부모 flex에 위임, Framer Motion은 y/scale만 담당 */}
          <AnimatePresence>
            {letterShown && (
              <div
                key="letter-wrapper"
                className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
              >
                <motion.div
                  className="w-64 pointer-events-auto"
                  initial={{ y: 160, scale: 0.6, opacity: 0 }}
                  animate={letterAnimate}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="bg-paper border border-line shadow-xl rounded-sm px-6 py-8 text-center">
                    <p className="font-display italic text-gold text-xs tracking-[0.3em] mb-3">— ✦ —</p>
                    <p className="font-serif text-lg text-ink-bright tracking-widest leading-relaxed">
                      결혼식에<br />초대합니다
                    </p>
                    <p className="font-display italic text-gold text-sm mt-3">2027년 5월 1일</p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* 화살표 */}
          <AnimatePresence>
            {showArrow && (
              <motion.div
                key="arrow"
                className="absolute bottom-12 cursor-pointer text-soft flex flex-col items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
                }}
                onClick={handleDone}
              >
                <ChevronDown size={32} />
                <span className="text-xs text-faint tracking-widest">아래로</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

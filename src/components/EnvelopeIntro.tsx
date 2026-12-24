"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EnvelopeIntro() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<"envelope" | "opening" | "letter" | "done">("envelope");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const opened = sessionStorage.getItem("wedding-opened");
      if (!opened) {
        setVisible(true);
      }
    }
  }, []);

  function handleOpen() {
    setStep("opening");
    setTimeout(() => setStep("letter"), 800);
  }

  function handleEnter() {
    setStep("done");
    sessionStorage.setItem("wedding-opened", "1");
    setTimeout(() => setVisible(false), 500);
  }

  return (
    <AnimatePresence>
      {visible && step !== "done" && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] bg-accent/90 flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center select-none">
            {/* 봉투 본체 */}
            <motion.div
              className="relative"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* 봉투 */}
              <div className="relative w-72 h-48">
                {/* 봉투 본체 */}
                <div className="absolute inset-0 bg-bg rounded-2xl shadow-2xl overflow-hidden">
                  {/* 봉투 내부 V자 패턴 */}
                  <div
                    className="absolute bottom-0 left-0 w-0 h-0 border-solid"
                    style={{
                      borderWidth: "96px 144px 0 0",
                      borderColor: "transparent #FFB7C5 transparent transparent",
                    }}
                  />
                  <div
                    className="absolute bottom-0 right-0 w-0 h-0 border-solid"
                    style={{
                      borderWidth: "0 144px 96px 0",
                      borderColor: "transparent #FFB7C5 transparent transparent",
                    }}
                  />
                </div>

                {/* 봉투 뚜껑 (열리는 애니메이션) */}
                <motion.div
                  className="absolute top-0 left-0 w-full origin-top"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={
                    step === "opening" || step === "letter"
                      ? { rotateX: -180, opacity: 0 }
                      : { rotateX: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <div
                    className="w-0 h-0 border-solid mx-auto"
                    style={{
                      borderWidth: "96px 144px 0 144px",
                      borderColor: "#FFB7C5 transparent transparent transparent",
                    }}
                  />
                </motion.div>

                {/* 편지지 */}
                <AnimatePresence>
                  {(step === "letter") && (
                    <motion.div
                      className="absolute left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-lg px-6 py-5 w-56 text-center"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: -20, opacity: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <p className="text-primary text-lg mb-1">💌</p>
                      <p className="text-wedding-text text-sm font-medium">배동연 ♥ 주수민</p>
                      <p className="text-wedding-text/60 text-xs mt-1">2027.05.01</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* 버튼 */}
            <div className="mt-16 h-12">
              {step === "envelope" && (
                <motion.button
                  onClick={handleOpen}
                  className="bg-primary text-white px-8 py-3 rounded-full text-sm shadow-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  💌 열어보기
                </motion.button>
              )}
              {step === "letter" && (
                <motion.button
                  onClick={handleEnter}
                  className="bg-wedding-text text-white px-8 py-3 rounded-full text-sm shadow-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  청첩장 보기 →
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

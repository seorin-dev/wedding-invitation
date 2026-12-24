"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function ShareSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [urlCopied, setUrlCopied] = useState(false);

  function copyUrl() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setUrlCopied(true);
      setTimeout(() => setUrlCopied(false), 2000);
    });
  }

  function shareNative() {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: "배동연 ♥ 주수민 결혼합니다",
        text: "2027년 5월 1일, 함께 자리해 주시면 감사하겠습니다.",
        url: window.location.href,
      }).catch(() => {
        // 사용자가 취소한 경우 무시
      });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("링크가 복사되었습니다.");
      });
    }
  }

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="section-wrapper text-center">
        <motion.h2
          className="text-primary text-2xl mb-8 font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          SHARE
        </motion.h2>

        <motion.p
          className="text-wedding-text/60 text-sm mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          소중한 분들에게 청첩장을 전해보세요 🌸
        </motion.p>

        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={copyUrl}
            className="w-full bg-bg border border-primary/30 text-wedding-text py-4 rounded-xl text-sm font-medium transition-all hover:border-primary"
          >
            {urlCopied ? "✅ 링크 복사됨!" : "🔗 링크 복사하기"}
          </button>

          <button
            onClick={shareNative}
            className="w-full bg-primary text-white py-4 rounded-xl text-sm font-medium shadow hover:shadow-md transition-all"
          >
            공유하기 📤
          </button>
        </motion.div>

        <motion.p
          className="text-wedding-text/40 text-xs mt-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          배동연 ♥ 주수민 · 2027.05.01
        </motion.p>
      </div>
    </section>
  );
}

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

  function shareKakao() {
    // TODO: 카카오 SDK 초기화 후 카카오톡 공유 연결
    alert("카카오톡 공유 기능은 카카오 API 키 설정 후 이용 가능합니다.");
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
            onClick={shareKakao}
            className="w-full bg-yellow-400 text-yellow-900 py-4 rounded-xl text-sm font-medium shadow hover:shadow-md transition-all"
          >
            💬 카카오톡으로 공유하기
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

"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { config } from "@/config";

export default function AccountSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState<string | null>(null);

  function copyToClipboard(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          ACCOUNT
        </motion.h2>

        <div className="space-y-5">
          {config.accounts.map((acc, i) => (
            <motion.div
              key={i}
              className="bg-bg rounded-2xl p-5 shadow-sm"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              <p className="text-wedding-text font-medium mb-1">{acc.owner}</p>
              <p className="text-wedding-text/60 text-sm mb-3">
                {acc.bank} {acc.number}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(acc.number, `copy-${i}`)}
                  className="flex-1 bg-primary/10 text-primary rounded-xl py-2 text-sm font-medium transition-all hover:bg-primary/20"
                >
                  {copied === `copy-${i}` ? "✅ 복사됨" : "📋 복사"}
                </button>
                {acc.kakaoPayUrl && (
                  <a
                    href={acc.kakaoPayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-yellow-400 text-yellow-900 rounded-xl py-2 text-sm font-medium text-center transition-all hover:bg-yellow-500"
                  >
                    카카오페이
                  </a>
                )}
                {acc.tossUrl && (
                  <a
                    href={acc.tossUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-500 text-white rounded-xl py-2 text-sm font-medium text-center transition-all hover:bg-blue-600"
                  >
                    토스
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

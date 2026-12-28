"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

// 신랑측/신부측으로 분류
const GROUPS = [
  {
    key: "groom",
    label: "신랑측",
    sub: config.groom.name,
    accounts: config.accounts.filter((a) => a.owner.includes("신랑")),
  },
  {
    key: "bride",
    label: "신부측",
    sub: config.bride.name,
    accounts: config.accounts.filter((a) => a.owner.includes("신부")),
  },
].filter((g) => g.accounts.length > 0);

export default function AccountSection() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  function toggle(key: string) {
    setOpenKey((prev) => (prev === key ? null : key));
  }

  function copyToClipboard(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Account" ko="축의금" />

        <div className="mt-8 space-y-3">
          {GROUPS.map((group, gi) => (
            <RevealWrapper key={group.key} delay={(gi + 1) as 1 | 2}>
              <div className="bg-card border border-line rounded-sm shadow-sm overflow-hidden">
                {/* 아코디언 헤더 */}
                <button
                  onClick={() => toggle(group.key)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-paper-deep transition-colors"
                  aria-expanded={openKey === group.key}
                >
                  <div>
                    <span className="font-serif text-ink-bright tracking-wide">
                      {group.label}
                    </span>
                    <span className="text-soft text-sm ml-2">{group.sub}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: openKey === group.key ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <ChevronDown size={18} className="text-soft" />
                  </motion.div>
                </button>

                {/* 아코디언 콘텐츠 */}
                <AnimatePresence initial={false}>
                  {openKey === group.key && (
                    <motion.div
                      key={group.key}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="border-t border-line px-5 py-4 space-y-5">
                        {group.accounts.map((acc, i) => (
                          <div key={i}>
                            <p className="font-serif text-ink-bright text-sm tracking-wide">
                              {acc.owner}
                            </p>
                            <p className="text-soft text-sm mt-0.5 mb-3 font-mono tracking-wider">
                              {acc.bank} · {acc.number}
                            </p>
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  copyToClipboard(acc.number, `${group.key}-${i}`)
                                }
                                className="flex-1 border border-line text-soft hover:border-rose hover:text-rose transition-colors rounded-sm py-2 text-sm tracking-wider"
                              >
                                {copied === `${group.key}-${i}`
                                  ? "✅ 복사됨"
                                  : "📋 복사"}
                              </button>
                              {acc.kakaoPayUrl && (
                                <a
                                  href={acc.kakaoPayUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 border border-rose text-rose hover:bg-rose hover:text-card transition-colors rounded-sm py-2 text-sm text-center tracking-wider"
                                >
                                  카카오페이
                                </a>
                              )}
                              {acc.tossUrl && (
                                <a
                                  href={acc.tossUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 border border-rose text-rose hover:bg-rose hover:text-card transition-colors rounded-sm py-2 text-sm text-center tracking-wider"
                                >
                                  토스
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

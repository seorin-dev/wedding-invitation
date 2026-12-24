"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const ITEMS = [
  {
    title: "대중교통",
    icon: "🚇",
    content: `지하철: OO선 OO역 O번 출구에서 도보 5분
버스: OO번, OO번 OO정류장 하차`,
  },
  {
    title: "주차 안내",
    icon: "🚗",
    content: `건물 내 주차장 이용 가능 (3시간 무료)
주차권은 1층 안내데스크에서 수령해 주세요.
주차 공간이 협소할 수 있으니 대중교통 이용을 권장합니다.`,
  },
];

function AccordionItem({ title, icon, content }: { title: string; icon: string; content: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-line rounded-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-ink hover:bg-paper-deep transition-colors"
      >
        <span className="font-serif tracking-wide">
          {icon} {title}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 text-sm text-soft whitespace-pre-line leading-relaxed border-t border-line-soft pt-3">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TransportSection() {
  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Transport" ko="교통 안내" />

        <RevealWrapper delay={1} className="mt-8 space-y-3">
          {ITEMS.map((item) => (
            <AccordionItem key={item.title} {...item} />
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}

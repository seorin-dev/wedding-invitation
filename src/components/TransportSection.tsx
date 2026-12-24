"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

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
    <div className="border border-primary/20 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-wedding-text hover:bg-primary/5 transition-colors"
      >
        <span className="font-medium">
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
            <div className="px-5 pb-4 text-sm text-wedding-text/70 whitespace-pre-line leading-relaxed border-t border-primary/10 pt-3">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TransportSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-bg py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          TRANSPORT
        </motion.h2>

        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {ITEMS.map((item) => (
            <AccordionItem key={item.title} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

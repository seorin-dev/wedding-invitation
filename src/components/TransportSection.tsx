"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const ACCORDION_ITEMS = [
  {
    title: "지하철",
    icon: "🚇",
    content: `1호선·2호선 신도림역 1번 출구 → 도보 약 5분
2호선 구로디지털단지역에서도 버스 이용 가능`,
  },
  {
    title: "버스",
    icon: "🚌",
    content: `신도림역 버스환승센터 하차
간선 160, 503, 750 등`,
  },
  {
    title: "자가용 / 주차",
    icon: "🚗",
    content: `호텔 지하주차장 이용 가능
1시간 30분 무료, 이후 1시간당 4,000원
내비게이션: "라마다 신도림 호텔" 검색`,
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
          {/* 셔틀버스 — 항상 열린 상태 */}
          <div className="border border-line rounded-sm overflow-hidden">
            <div className="px-5 py-4 text-ink">
              <span className="font-serif tracking-wide">🚐 호텔 셔틀버스</span>
            </div>
            <div className="px-5 pb-4 text-sm text-soft whitespace-pre-line leading-relaxed border-t border-line-soft pt-3">
              {`신도림역 1번 출구로 나오면 횡단보도 앞에 노란 셔틀버스 대기
1번 출구 나온 방향 그대로 계단을 올라가면 큰 도로가 보이고,
횡단보도 오른쪽에 버스 정차`}
            </div>
          </div>

          {ACCORDION_ITEMS.map((item) => (
            <AccordionItem key={item.title} {...item} />
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}

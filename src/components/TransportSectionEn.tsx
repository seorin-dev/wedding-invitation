"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const ACCORDION_ITEMS = [
  {
    title: "By Subway",
    icon: "🚇",
    content: `Line 1 & Line 2 Sindorim Station, Exit 1 → 5 min walk
Operated by Seoul Metro`,
  },
  {
    title: "By Bus",
    icon: "🚌",
    content: `Get off at Sindorim Station Bus Transfer Center
Bus routes: 160, 503, 750 (and others)`,
  },
  {
    title: "By Car / Parking",
    icon: "🚗",
    content: `Hotel underground parking available
First 90 minutes free, then ₩4,000 per hour
Navigation: search "Ramada Seoul Sindorim"
Address: 11 Sindorim-ro, Guro-gu, Seoul`,
  },
  {
    title: "By Taxi",
    icon: "🚕",
    content: `Tell the driver: "라마다 신도림 호텔" (Ramada Sindorim Hotel)
From Gimpo Airport: approx. 20 min
From Incheon Airport: approx. 60 min`,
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
        <span className="font-serif tracking-wide text-sm">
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

export default function TransportSectionEn() {
  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Directions" ko="Getting There" />

        <RevealWrapper delay={1} className="mt-8 space-y-3">
          {/* Hotel Shuttle Bus — always visible */}
          <div className="border border-line rounded-sm overflow-hidden">
            <div className="px-5 py-4 text-ink">
              <span className="font-serif tracking-wide text-sm">🚐 Hotel Shuttle Bus</span>
            </div>
            <div className="px-5 pb-4 text-sm text-soft whitespace-pre-line leading-relaxed border-t border-line-soft pt-3">
              {`Exit Sindorim Station via Exit 1
Walk straight up the stairs in the same direction — you will see a main road
The yellow shuttle bus is parked to the right of the crosswalk`}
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

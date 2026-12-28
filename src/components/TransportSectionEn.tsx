"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const ITEMS = [
  {
    title: "By Subway",
    icon: "🚇",
    content: `Take Line OO to [Station Name] Station, Exit O.
The venue is a 5-minute walk from the station exit.
Follow signs for [Venue Name] or use the map link above.`,
  },
  {
    title: "By Bus",
    icon: "🚌",
    content: `Bus routes OO, OO, and OO stop at [Stop Name] bus stop.
From the stop, the venue is a 3-minute walk.`,
  },
  {
    title: "By Taxi / Ride Share",
    icon: "🚕",
    content: `Taxis are widely available in Seoul and very affordable.
Apps: Kakao T (카카오T) is the most popular ride-hailing app.
Show the driver the venue name: ${"웨딩홀 이름"} or share your Google Maps destination.`,
  },
  {
    title: "Parking",
    icon: "🚗",
    content: `On-site parking is available (3 hours complimentary).
Collect your parking voucher from the information desk on Floor 1.
Due to limited space, we encourage using public transport where possible.`,
  },
  {
    title: "From the Airport",
    icon: "✈️",
    content: `From Incheon International Airport (ICN):
• AREX Express Train → Seoul Station → Subway/Taxi (~1 hr)
• Airport Bus → City Center (~1–1.5 hrs depending on traffic)

From Gimpo Airport (GMP):
• Line 9 or Gimpo Gold Line → Transfer to destination (~40–50 min)`,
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
          {ITEMS.map((item) => (
            <AccordionItem key={item.title} {...item} />
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}

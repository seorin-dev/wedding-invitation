"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const GUIDE_ITEMS = [
  {
    icon: "🏛️",
    title: "The Ceremony",
    content:
      "Korean wedding ceremonies are typically brief — around 20–30 minutes. The couple exchange vows and bows before family and guests. Photography is warmly welcomed, so feel free to capture the moment.",
  },
  {
    icon: "📸",
    title: "After the Ceremony — What to Expect",
    content:
      "Here is what happens right after the ceremony:\n\n🎊 Ceremony (20–30 min) — The wedding ceremony.\n\n📸 Group Photos (원판사진) — Immediately after the ceremony, group photos are taken in order: family members first, then friends. You will be called by name or group — please stay nearby so you don't miss your turn!\n\n🍽️ Reception Meal — Once photos are done, everyone is invited to the buffet reception. Eat, mingle, and enjoy!",
  },
  {
    icon: "💌",
    title: "Monetary Gifts (축의금)",
    content:
      "In Korea, cash gifts are the custom — no need to bring wrapped presents. A typical amount is around ₩100,000 (approximately $75 USD). Gift envelopes are accepted at the entrance. You can place your gift in a designated envelope at the gift desk (축의금 접수대) near the entrance.",
  },
  {
    icon: "👗",
    title: "Dress Code",
    content:
      "Smart casual or semi-formal attire is appropriate. Please avoid wearing all-white (reserved for the bride) or all-black. Pastels and soft colors are always welcome.",
  },
  {
    icon: "⏰",
    title: "Arrival",
    content:
      "Arriving 15–30 minutes early is appreciated. Korean wedding venues often run ceremonies on a tight schedule. Finding your seat before the ceremony begins helps things run smoothly.",
  },
  {
    icon: "🍽️",
    title: "Dining & Reception",
    content:
      "A buffet meal is typically served right after the ceremony — sometimes even during it in an adjacent hall. Feel free to eat, mingle, and stay as long as you like. It's a joyful, relaxed celebration.",
  },
  {
    icon: "📸",
    title: "Photography",
    content:
      "Taking personal photos is totally fine! Please keep your phone on silent during the ceremony. If there's a professional photographer, feel free to get out of their shot after you've taken yours.",
  },
  {
    icon: "🙏",
    title: "A Few Courtesies",
    content:
      "A warm smile and a bow of the head go a long way in Korean culture. If you meet the parents of the couple, a respectful greeting is appreciated. Don't worry about speaking Korean perfectly — your presence means everything.",
  },
];

function GuideItem({ icon, title, content }: { icon: string; title: string; content: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-line rounded-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-paper-deep transition-colors"
      >
        <span className="font-serif text-ink-bright tracking-wide text-sm">
          {icon} {title}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-soft text-xs"
        >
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
            <div className="px-5 pb-4 pt-3 text-sm text-soft leading-relaxed border-t border-line-soft whitespace-pre-line">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function WeddingGuideSection() {
  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="For International Guests" ko="Korean Wedding Guide" />

        <RevealWrapper delay={1} className="mt-4 mb-8">
          <p className="text-center text-soft text-sm leading-relaxed">
            We are so honored to celebrate with you from afar.
            Here is a quick guide to help you feel at home.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={2} className="space-y-3">
          {GUIDE_ITEMS.map((item) => (
            <GuideItem key={item.title} {...item} />
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { config } from "@/config";

const DEFAULT_PHONE = "010-0000-0000";

function downloadVCard(name: string, phone: string) {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${name}`,
    `TEL;TYPE=CELL:${phone}`,
    `NOTE:배동연 ♥ 주수민 결혼식 2027.05.01`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const contacts = [
    { role: "신랑", name: config.groom.name, phone: config.groom.phone },
    { role: "신부", name: config.bride.name, phone: config.bride.phone },
  ];

  return (
    <section ref={ref} className="bg-bg py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          CONTACT
        </motion.h2>

        <div className="space-y-4">
          {contacts.map((c, i) => {
            const isDefault = c.phone === DEFAULT_PHONE;
            return (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-5 shadow-sm"
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-wedding-text/60 text-xs mb-0.5">{c.role}</p>
                    <p className="text-wedding-text font-medium">{c.name}</p>
                    <p className="text-wedding-text/60 text-sm">{c.phone}</p>
                  </div>
                  <a
                    href={`tel:${c.phone.replace(/-/g, "")}`}
                    className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center shadow hover:shadow-md transition-all text-xl"
                  >
                    📞
                  </a>
                </div>
                <button
                  onClick={() => !isDefault && downloadVCard(c.name, c.phone)}
                  disabled={isDefault}
                  className={`w-full border border-primary/30 rounded-xl py-2 text-sm transition-all ${
                    isDefault
                      ? "opacity-40 cursor-not-allowed text-wedding-text/50"
                      : "text-wedding-text hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  📋 연락처 저장
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

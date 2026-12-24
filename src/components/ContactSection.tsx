"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { config } from "@/config";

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
          {contacts.map((c, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

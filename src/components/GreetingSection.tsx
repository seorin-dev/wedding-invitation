"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { config } from "@/config";

export default function GreetingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const lines = config.greetingMessage.split("\n");

  return (
    <section ref={ref} className="bg-bg py-16">
      <div className="section-wrapper text-center">
        <motion.h2
          className="text-primary text-2xl mb-8 font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          GREETING
        </motion.h2>

        <div className="space-y-3">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className="text-wedding-text text-base leading-relaxed"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="mt-10 text-wedding-text/60 text-sm"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="mb-1">
            {config.groom.father}·{config.groom.mother}의 아들{" "}
            <strong className="text-wedding-text">{config.groom.name}</strong>
          </p>
          <p>
            {config.bride.father}·{config.bride.mother}의 딸{" "}
            <strong className="text-wedding-text">{config.bride.name}</strong>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

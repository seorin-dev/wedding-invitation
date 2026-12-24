"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
}

export default function RevealWrapper({ children, delay = 0, className = "" }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const delayClass = delay > 0 ? `d${delay}` : "";

  return (
    <div
      ref={ref}
      className={`rv ${inView ? "in" : ""} ${delayClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

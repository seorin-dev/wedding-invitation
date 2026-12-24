"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const IMAGES = [
  { src: "/images/placeholder-1.svg", alt: "웨딩 사진 1" },
  { src: "/images/placeholder-2.svg", alt: "웨딩 사진 2" },
  { src: "/images/placeholder-3.svg", alt: "웨딩 사진 3" },
];

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          GALLERY
        </motion.h2>

        <motion.div
          className="relative overflow-hidden rounded-2xl shadow-md"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {IMAGES.map((img, i) => (
              <div key={i} className="min-w-full aspect-[3/2] relative">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 480px) 100vw, 384px"
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrent((c) => (c - 1 + IMAGES.length) % IMAGES.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full w-8 h-8 flex items-center justify-center text-wedding-text shadow"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % IMAGES.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full w-8 h-8 flex items-center justify-center text-wedding-text shadow"
          >
            ›
          </button>
        </motion.div>

        <div className="flex justify-center gap-2 mt-4">
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === current ? "bg-primary w-4" : "bg-primary/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

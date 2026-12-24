"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence, PanInfo } from "framer-motion";
import Image from "next/image";
import { config } from "@/config";

const IMAGES = config.galleryImages.map((src, i) => ({ src, alt: `웨딩 사진 ${i + 1}` }));
const DRAG_THRESHOLD = 50;

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -DRAG_THRESHOLD) {
      setCurrent((c) => (c + 1) % IMAGES.length);
    } else if (info.offset.x > DRAG_THRESHOLD) {
      setCurrent((c) => (c - 1 + IMAGES.length) % IMAGES.length);
    }
  }

  function handleLightboxDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (lightbox === null) return;
    if (info.offset.x < -DRAG_THRESHOLD) {
      setLightbox((c) => ((c ?? 0) + 1) % IMAGES.length);
    } else if (info.offset.x > DRAG_THRESHOLD) {
      setLightbox((c) => ((c ?? 0) - 1 + IMAGES.length) % IMAGES.length);
    }
  }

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
          className="relative overflow-hidden rounded-2xl shadow-md cursor-grab active:cursor-grabbing"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {IMAGES.map((img, i) => (
              <div
                key={i}
                className="min-w-full aspect-[3/2] relative"
                onClick={() => setLightbox(i)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover pointer-events-none"
                  sizes="(max-width: 480px) 100vw, 384px"
                  draggable={false}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="flex justify-center gap-2 mt-4">
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? "bg-primary w-4" : "bg-primary/30 w-2"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 라이트박스 */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/80 text-3xl z-10 p-2"
              onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            >
              ✕
            </button>

            <motion.div
              className="relative w-full max-w-screen-sm aspect-[3/2] cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleLightboxDragEnd}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={IMAGES[lightbox].src}
                alt={IMAGES[lightbox].alt}
                fill
                className="object-contain pointer-events-none"
                sizes="100vw"
                draggable={false}
              />
            </motion.div>

            <div className="absolute bottom-6 flex gap-2">
              {IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className={`h-2 rounded-full transition-all ${
                    i === lightbox ? "bg-white w-4" : "bg-white/40 w-2"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

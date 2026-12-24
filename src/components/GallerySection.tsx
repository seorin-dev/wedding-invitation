"use client";

import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Image from "next/image";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";

const IMAGES = config.galleryImages.map((src, i) => ({ src, alt: `웨딩 사진 ${i + 1}` }));
const DRAG_THRESHOLD = 50;

function openLightbox(index: number, setter: (v: number) => void) {
  setter(index);
  document.body.classList.add("hide-petals");
}

function closeLightbox(setter: (v: null) => void) {
  setter(null);
  document.body.classList.remove("hide-petals");
}

export default function GallerySection() {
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
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Gallery" ko="갤러리" />

        <div className="mt-8 relative overflow-hidden rounded-sm shadow-sm cursor-grab active:cursor-grabbing">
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
                onClick={() => openLightbox(i, setLightbox)}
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
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? "bg-rose w-4" : "bg-line w-2"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-50 bg-paper backdrop-blur-sm flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => closeLightbox(setLightbox)}
          >
            <button
              className="absolute top-4 right-4 text-ink/60 text-3xl z-10 p-2"
              onClick={(e) => { e.stopPropagation(); closeLightbox(setLightbox); }}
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
                  onClick={(e) => { e.stopPropagation(); openLightbox(i, setLightbox); }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === lightbox ? "bg-rose w-4" : "bg-line w-2"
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

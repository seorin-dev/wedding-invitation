"use client";

import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const IMAGES = config.galleryImages.map((src, i) => ({ src, alt: `웨딩 사진 ${i + 1}` }));
const SWIPE_X = 80;
const SWIPE_Y = 100;

function openLightbox(index: number, setter: (n: number) => void) {
  setter(index);
  document.body.classList.add("hide-petals");
  document.body.style.overflow = "hidden";
}

function closeLightbox(setter: (n: null) => void) {
  setter(null);
  document.body.classList.remove("hide-petals");
  document.body.style.overflow = "";
}

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (lightbox === null) return;
    const { x, y } = info.offset;
    if (Math.abs(y) > SWIPE_Y && Math.abs(y) > Math.abs(x)) {
      closeLightbox(setLightbox);
    } else if (x < -SWIPE_X && lightbox < IMAGES.length - 1) {
      setLightbox(lightbox + 1);
    } else if (x > SWIPE_X && lightbox > 0) {
      setLightbox(lightbox - 1);
    }
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Gallery" ko="갤러리" />

        <RevealWrapper delay={1} className="mt-8">
          <div className="grid grid-cols-3 gap-1">
            {IMAGES.map((img, i) => (
              <div
                key={i}
                className="aspect-square relative overflow-hidden cursor-pointer"
                onClick={() => openLightbox(i, setLightbox)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 480px) 33vw, 160px"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            key="lightbox-overlay"
            className="fixed inset-0 z-50 bg-paper backdrop-blur-sm flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* 닫기 */}
            <button
              className="absolute top-4 right-4 z-10 text-soft p-2"
              onClick={() => closeLightbox(setLightbox)}
            >
              <X size={28} />
            </button>

            {/* 위치 표시 */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-xs text-soft tracking-widest z-10">
              {lightbox + 1} / {IMAGES.length}
            </div>

            {/* 드래그 이미지 — key를 index로 주면 사진 전환 시 fade-in */}
            <motion.div
              key={lightbox}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.25}
              onDragEnd={handleDragEnd}
              className="relative w-full max-w-screen-sm aspect-[3/2] cursor-grab active:cursor-grabbing select-none"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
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

            {/* 데스크톱 화살표 */}
            {lightbox > 0 && (
              <button
                className="absolute left-4 text-soft p-2 hidden sm:block"
                onClick={() => setLightbox(lightbox - 1)}
              >
                <ChevronLeft size={32} />
              </button>
            )}
            {lightbox < IMAGES.length - 1 && (
              <button
                className="absolute right-4 text-soft p-2 hidden sm:block"
                onClick={() => setLightbox(lightbox + 1)}
              >
                <ChevronRight size={32} />
              </button>
            )}

            {/* 도트 인디케이터 */}
            <div className="absolute bottom-6 flex gap-2">
              {IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(i)}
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

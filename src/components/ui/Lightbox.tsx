"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface LightboxProps {
  images: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  const currentImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentImage && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#181818]/95 backdrop-blur-md p-4 sm:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-6xl items-center justify-between text-[#FAF9F6]"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#E5DFD7]">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline text-[#6B6661]">•</span>
              <span className="hidden sm:inline text-[#FAF9F6]/80">
                {currentImage.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen image viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF9F6] transition-colors hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-6xl flex-1 items-center justify-center my-4 min-h-0"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-0 sm:left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#181818]/70 text-[#FAF9F6] transition-colors hover:bg-white hover:text-[#181818] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="relative h-full w-full max-w-3xl max-h-[76vh] flex items-center justify-center"
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    sizes="(max-width: 768px) 95vw, 70vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-0 sm:right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#181818]/70 text-[#FAF9F6] transition-colors hover:bg-white hover:text-[#181818] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Caption bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-3xl flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-center sm:text-left border-t border-white/10 pt-4"
          >
            <p className="text-sm text-[#FAF9F6] font-light">
              {currentImage.caption}
            </p>
            <span className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-xs tracking-wide text-[#E5DFD7]/80 shrink-0">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
              {currentImage.location}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

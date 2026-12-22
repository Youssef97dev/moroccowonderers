"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Expand } from "lucide-react";
import {
  GALLERY_MEDIA,
  MEDIA_CATEGORIES,
  type MediaCategory,
} from "@/data/media";
import { Reveal, EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { Lightbox } from "@/components/ui/Lightbox";

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<MediaCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_MEDIA;
    return GALLERY_MEDIA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: GALLERY_MEDIA.length };
    for (const item of GALLERY_MEDIA) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  return (
    <div className="bg-[#FAF9F6] pt-28 pb-24 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Header */}
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
            High Atlas Lookbook · {GALLERY_MEDIA.length} Photographs
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-[#181818] leading-[1.08]">
            Light, stone, and stillness across the Atlas.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#6B6661] font-light">
            Every photograph in our archive was captured along our actual High
            Atlas routes—from pre-dawn headlamps beneath Mount Toubkal to
            terracotta guesthouse terraces and the emerald basin of Lac
            d&apos;Ifni.
          </p>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={0.08} className="mt-10 border-b border-[#E5DFD7] pb-6">
          <div
            role="tablist"
            aria-label="Filter gallery photographs by theme"
            className="flex flex-wrap items-center gap-2"
          >
            {MEDIA_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-[#181818] text-[#FAF9F6]"
                      : "border border-[#E5DFD7] bg-white text-[#6B6661] hover:border-[#181818] hover:text-[#181818]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] ${
                      active ? "text-[#E5DFD7]/80" : "text-[#6B6661]/70"
                    }`}
                  >
                    {counts[category] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Editorial Masonry Grid */}
        <motion.div
          layout
          className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.025, 0.3),
                  ease: EDITORIAL_EASE,
                }}
                className="break-inside-avoid overflow-hidden rounded-2xl border border-[#E5DFD7] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect photograph ${photo.id}: ${photo.caption}`}
                  className="group relative block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#181818]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F3EFEA] ${photo.aspectClass}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ objectPosition: photo.focalPoint }}
                    />

                    <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818]/65 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </div>
                  </div>

                  <figcaption className="flex items-start justify-between gap-3 p-4">
                    <div>
                      <p className="text-xs leading-relaxed text-[#181818]">
                        {photo.caption}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6B6661]">
                        <MapPin className="h-3 w-3" strokeWidth={1.5} />
                        {photo.location}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-medium tracking-[0.16em] text-[#6B6661]/70">
                      {photo.id}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <Reveal className="mt-20 rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA] p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
              Step Into the Frame
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#181818]">
              Ready to experience the High Atlas in person?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#experiences"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD7] bg-white px-6 py-3 text-xs font-medium text-[#181818] hover:border-[#181818] transition-colors"
            >
              Browse 13 Experiences
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#181818] px-6 py-3 text-xs font-medium text-[#FAF9F6] hover:bg-[#2C2A29] transition-colors"
            >
              Plan Your Trip
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </Reveal>
      </div>

      <Lightbox
        images={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

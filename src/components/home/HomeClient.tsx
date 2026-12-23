"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Clock,
  Mountain,
  SlidersHorizontal,
  Sparkles,
  HeartHandshake,
  Route,
  MessageCircle,
  X,
} from "lucide-react";
import {
  TOURS,
  TOUR_CATEGORIES,
  DURATION_BUCKETS,
  DIFFICULTY_LEVELS,
  type TourCategory,
  type DurationBucket,
  type TourDifficulty,
} from "@/data/tours";
import { GALLERY_MEDIA, EDITORIAL_MEDIA, HERO_SLIDES } from "@/data/media";
import { buildWhatsAppUrl } from "@/data/site";
import {
  Reveal,
  HeroSlideshow,
  ParallaxImage,
  EDITORIAL_EASE,
} from "@/components/motion/MotionPrimitives";
import { TourCard } from "@/components/tours/TourCard";
import { Lightbox } from "@/components/ui/Lightbox";

const TRUST_PILLARS = [
  {
    icon: Compass,
    eyebrow: "01 / Expertise",
    title: "Local Atlas Guides",
    description:
      "Every expedition is led by a state-certified Amazigh mountain guide born and raised in the High Atlas—bringing deep route mastery, weather intuition, and quiet safety at altitude.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "02 / Warmth",
    title: "Authentic Berber Hospitality",
    description:
      "From handpicked stone guesthouses in Imlil and Azzaden to home-hosted clay-pot tagines and ceremonial mint tea, we open doors rooted in long-standing village friendships.",
  },
  {
    icon: Route,
    eyebrow: "03 / Rhythm",
    title: "Tailor-Made Pacing",
    description:
      "No rushed convoys or rigid schedules. Whether summiting 4,167m Toubkal or strolling terraced walnut groves with family, every departure adapts calmly to your rhythm.",
  },
] as const;

export function HomeClient() {
  const [selectedCategory, setSelectedCategory] = useState<TourCategory>("All");
  const [selectedDuration, setSelectedDuration] =
    useState<DurationBucket>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "All" | TourDifficulty
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroSlideIndex]);

  const activeHeroSlide = HERO_SLIDES[heroSlideIndex] ?? HERO_SLIDES[0];

  const filteredTours = useMemo(() => {
    return TOURS.filter((tour) => {
      const matchesCategory =
        selectedCategory === "All" ||
        tour.categories.includes(selectedCategory);
      const matchesDuration =
        selectedDuration === "All" || tour.durationBucket === selectedDuration;
      const matchesDifficulty =
        selectedDifficulty === "All" || tour.difficulty === selectedDifficulty;
      return matchesCategory && matchesDuration && matchesDifficulty;
    });
  }, [selectedCategory, selectedDuration, selectedDifficulty]);

  const hasSecondaryFilters =
    selectedDuration !== "All" || selectedDifficulty !== "All";

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("experiences");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedDuration("All");
    setSelectedDifficulty("All");
  };

  const grandAtlasTour = TOURS.find(
    (t) => t.slug === "10-days-grand-atlas-expedition"
  );
  const lacIfniTour = TOURS.find((t) => t.slug === "6-days-toubkal-lac-difni");

  return (
    <>
      {/* 1. FULL-BLEED EDITORIAL HERO (4 AVIF SCENES) */}
      <section className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#181818] pt-28 pb-12 sm:pb-16 lg:pb-20">
        <HeroSlideshow slides={HERO_SLIDES} activeIndex={heroSlideIndex} />

        {/* Soft atmospheric gradient scrim for editorial legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#181818]/50 via-[#181818]/25 to-[#181818]/80" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                className="mb-5 inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF9F6]/85"
              >
                <span className="h-px w-7 bg-[#FAF9F6]/60" />
                Wander with Ismail · High Atlas · Marrakech
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.06] tracking-[-0.02em] text-[#FAF9F6]"
              >
                Where the High Atlas meets{" "}
                <span className="italic font-normal">quiet luxury.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: EDITORIAL_EASE }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#FAF9F6]/85 font-light"
              >
                Private guided ascents of Mount Toubkal, multi-valley Berber
                crossings, and curated day escapes departing seamlessly from
                Marrakech.
              </motion.p>
            </div>

            {/* Minimalist 4-Scene Editorial Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EDITORIAL_EASE }}
              className="flex flex-col items-start lg:items-end gap-3"
            >
              <div className="text-left lg:text-right">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF9F6]/70">
                  {String(heroSlideIndex + 1).padStart(2, "0")} /{" "}
                  {String(HERO_SLIDES.length).padStart(2, "0")} ·{" "}
                  {activeHeroSlide.location}
                </p>
                <p className="mt-0.5 font-serif text-lg italic text-[#FAF9F6]">
                  {activeHeroSlide.label}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Hero landscape scenes"
                className="flex items-center gap-2"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show hero scene ${idx + 1}: ${slide.label}`}
                      onClick={() => setHeroSlideIndex(idx)}
                      className={`group relative h-11 w-16 sm:h-12 sm:w-20 overflow-hidden rounded-xl border transition-all duration-500 cursor-pointer ${
                        isActive
                          ? "border-white ring-1 ring-white/60 opacity-100 scale-100"
                          : "border-white/30 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.label}
                        fill
                        sizes="80px"
                        className="object-cover"
                        style={{ objectPosition: slide.focalPoint }}
                      />
                      {isActive && (
                        <motion.span
                          key={`progress-${slide.id}-${heroSlideIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 6.5, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Floating Pill Search / Filter Bar (Ukio Aesthetic) */}
          <motion.form
            onSubmit={handleHeroSearch}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: EDITORIAL_EASE }}
            aria-label="Filter High Atlas experiences"
            className="mt-10 lg:mt-14 w-full max-w-4xl rounded-2xl lg:rounded-full border border-[#E5DFD7]/90 bg-white p-2.5 sm:p-3"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-center lg:gap-0">
              {/* Category Select */}
              <label className="flex flex-col px-4 py-2 lg:border-r lg:border-[#E5DFD7] cursor-pointer">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B6661]">
                  <Compass className="h-3 w-3" strokeWidth={1.5} />
                  Category
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value as TourCategory)
                  }
                  className="mt-1 bg-transparent text-sm font-medium text-[#181818] focus:outline-none cursor-pointer"
                >
                  {TOUR_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Experiences (14)" : cat}
                    </option>
                  ))}
                </select>
              </label>

              {/* Duration Select */}
              <label className="flex flex-col px-4 py-2 lg:border-r lg:border-[#E5DFD7] cursor-pointer">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B6661]">
                  <Clock className="h-3 w-3" strokeWidth={1.5} />
                  Duration
                </span>
                <select
                  value={selectedDuration}
                  onChange={(e) =>
                    setSelectedDuration(e.target.value as DurationBucket)
                  }
                  className="mt-1 bg-transparent text-sm font-medium text-[#181818] focus:outline-none cursor-pointer"
                >
                  {DURATION_BUCKETS.map((dur) => (
                    <option key={dur} value={dur}>
                      {dur === "All" ? "Any Duration" : dur}
                    </option>
                  ))}
                </select>
              </label>

              {/* Difficulty Select */}
              <label className="flex flex-col px-4 py-2 cursor-pointer">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B6661]">
                  <Mountain className="h-3 w-3" strokeWidth={1.5} />
                  Difficulty
                </span>
                <select
                  value={selectedDifficulty}
                  onChange={(e) =>
                    setSelectedDifficulty(
                      e.target.value as "All" | TourDifficulty
                    )
                  }
                  className="mt-1 bg-transparent text-sm font-medium text-[#181818] focus:outline-none cursor-pointer"
                >
                  {DIFFICULTY_LEVELS.map((diff) => (
                    <option key={diff} value={diff}>
                      {diff === "All" ? "Any Level" : diff}
                    </option>
                  ))}
                </select>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex h-12 sm:col-span-3 lg:col-span-1 items-center justify-center gap-2 rounded-xl lg:rounded-full bg-[#181818] px-7 text-sm font-medium text-[#FAF9F6] transition-colors duration-300 hover:bg-[#2C2A29] cursor-pointer"
              >
                Explore ({filteredTours.length})
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* 2. CURATED TOUR GRID (13 EXPERIENCES) */}
      <section
        id="experiences"
        className="scroll-mt-20 bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
                Curated Collection
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#181818] leading-[1.12]">
                Thirteen journeys across the High Atlas.
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#6B6661] font-light">
              From gentle afternoon mint tea in a Berber home to ten-day alpine
              expeditions linking Mount Toubkal and Lac d&apos;Ifni.
            </p>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal delay={0.08} className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD7] pb-6">
              <div
                role="tablist"
                aria-label="Filter experiences by category"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              >
                {TOUR_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                        active
                          ? "bg-[#181818] text-[#FAF9F6]"
                          : "border border-[#E5DFD7] bg-white text-[#6B6661] hover:border-[#181818] hover:text-[#181818]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs text-[#6B6661]">
                {hasSecondaryFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFEA] px-3.5 py-1.5 text-xs font-medium text-[#181818] hover:bg-[#E5DFD7] transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3 w-3" strokeWidth={1.5} />
                    {selectedDuration !== "All" ? selectedDuration : ""}
                    {selectedDuration !== "All" && selectedDifficulty !== "All"
                      ? " · "
                      : ""}
                    {selectedDifficulty !== "All" ? selectedDifficulty : ""}
                    <X className="h-3 w-3 ml-0.5" strokeWidth={1.5} />
                  </button>
                )}
                <span>
                  Showing{" "}
                  <strong className="font-semibold text-[#181818]">
                    {filteredTours.length}
                  </strong>{" "}
                  of {TOURS.length} experiences
                </span>
              </div>
            </div>
          </Reveal>

          {/* Cards Grid */}
          {filteredTours.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTours.map((tour, index) => (
                <TourCard key={tour.slug} tour={tour} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-[#E5DFD7] bg-white px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#181818]">
                No itineraries match that exact combination.
              </p>
              <p className="mt-2 text-sm text-[#6B6661]">
                Reset the filters to view all {TOURS.length} curated High Atlas
                experiences, or ask us to tailor a bespoke itinerary.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-[#181818] px-6 py-2.5 text-xs font-medium text-[#FAF9F6] hover:bg-[#2C2A29] transition-colors cursor-pointer"
                >
                  View All {TOURS.length} Experiences
                </button>
                <Link
                  href="/contact"
                  className="rounded-full border border-[#E5DFD7] bg-[#FAF9F6] px-6 py-2.5 text-xs font-medium text-[#181818] hover:border-[#181818] transition-colors"
                >
                  Request Custom Trip
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. EDITORIAL SPLIT SECTION — BRAND STORY */}
      <section
        id="about"
        className="scroll-mt-20 bg-[#F3EFEA] border-y border-[#E5DFD7] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
                  The Morocco Wanderers Ethos
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#181818] leading-[1.12]">
                  Mountain mastery rooted in{" "}
                  <span className="italic">Berber hospitality.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1} className="space-y-4">
                <p className="text-base leading-relaxed text-[#6B6661] font-light">
                  Born in the terraced valleys beneath Mount Toubkal, Morocco
                  Wanderers reimagines Moroccan trekking through a calmer, more
                  intentional lens. We pair the quiet elegance of curated
                  European travel with generations of Amazigh mountain craft.
                </p>
                <p className="text-base leading-relaxed text-[#6B6661] font-light">
                  Every detail is thoughtfully orchestrated—private transfers
                  from your Marrakech riad, sun-drenched mountain terraces,
                  freshly prepared meals along remote cols, and certified local
                  guides who know every ridge by heart.
                </p>
              </Reveal>

              {/* Editorial Stats Row */}
              <Reveal delay={0.16}>
                <div className="grid grid-cols-3 gap-6 border-t border-[#E5DFD7] pt-7">
                  <div>
                    <p className="font-serif text-3xl text-[#181818]">4,167m</p>
                    <p className="mt-1 text-xs text-[#6B6661]">
                      Highest Summit
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-[#181818]">14</p>
                    <p className="mt-1 text-xs text-[#6B6661]">
                      Curated Routes
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-[#181818]">100%</p>
                    <p className="mt-1 text-xs text-[#6B6661]">
                      Local Atlas Crew
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.22} className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181818] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2A29]"
                >
                  Plan Your Private Journey
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>

            {/* Overlapping Editorial Photography Composition */}
            <div className="lg:col-span-7">
              <div className="relative grid grid-cols-12 gap-4 sm:gap-6 items-end">
                <Reveal className="col-span-7">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#FAF9F6]">
                    <Image
                      src={EDITORIAL_MEDIA.brandStoryPrimary.src}
                      alt={EDITORIAL_MEDIA.brandStoryPrimary.alt}
                      fill
                      sizes="(max-width: 1024px) 60vw, 35vw"
                      className="object-cover"
                      style={{
                        objectPosition:
                          EDITORIAL_MEDIA.brandStoryPrimary.focalPoint,
                      }}
                    />
                  </div>
                </Reveal>

                <div className="col-span-5 space-y-4 sm:space-y-6">
                  <Reveal delay={0.12}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#FAF9F6]">
                      <Image
                        src={EDITORIAL_MEDIA.brandStorySecondary.src}
                        alt={EDITORIAL_MEDIA.brandStorySecondary.alt}
                        fill
                        sizes="(max-width: 1024px) 40vw, 24vw"
                        className="object-cover"
                        style={{
                          objectPosition:
                            EDITORIAL_MEDIA.brandStorySecondary.focalPoint,
                        }}
                      />
                    </div>
                  </Reveal>

                  <Reveal delay={0.2}>
                    <div className="rounded-2xl border border-[#E5DFD7] bg-white p-5">
                      <p className="font-serif text-lg italic text-[#181818] leading-snug">
                        &ldquo;In the Atlas, hospitality begins long before the
                        summit—with the first glass of wild mountain mint
                        tea.&rdquo;
                      </p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#6B6661]">
                        Imlil & Marrakech Base
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PARALLAX FEATURED EXPEDITION BANNER */}
      <section id="expeditions" className="scroll-mt-20 relative w-full">
        <ParallaxImage
          src={EDITORIAL_MEDIA.parallaxGrandAtlas.src}
          alt={EDITORIAL_MEDIA.parallaxGrandAtlas.alt}
          focalPoint="50% 52%"
          speed={56}
          className="min-h-[640px] lg:min-h-[700px] flex items-center py-20 sm:py-24"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#181818]/85 via-[#181818]/65 to-[#181818]/45" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              {/* Primary Flagship Highlight: 10 Days Grand Atlas Expedition */}
              <Reveal className="lg:col-span-7 text-[#FAF9F6]">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6]">
                  <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                  Signature Multi-Day Crossings
                </span>

                <h2 className="mt-5 font-serif text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#FAF9F6]">
                  Deep into the Grand Atlas &amp;{" "}
                  <span className="italic">Lac d&apos;Ifni.</span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E5DFD7]/85 font-light">
                  Leave the everyday far behind on our two flagship traverses—
                  summiting 4,167m Mount Toubkal before descending to emerald
                  alpine waters and isolated southern Berber valleys.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {grandAtlasTour && (
                    <Link
                      href={`/tours/${grandAtlasTour.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:bg-white"
                    >
                      10 Days Grand Atlas Expedition
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  )}
                  {lacIfniTour && (
                    <Link
                      href={`/tours/${lacIfniTour.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-white hover:text-[#181818]"
                    >
                      6 Days Toubkal to Lac d&apos;Ifni
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              </Reveal>

              {/* Secondary Lac d'Ifni Editorial Preview Card */}
              {lacIfniTour && (
                <Reveal delay={0.14} className="lg:col-span-5">
                  <Link
                    href={`/tours/${lacIfniTour.slug}`}
                    className="group flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch overflow-hidden rounded-2xl border border-white/15 bg-[#181818]/75 backdrop-blur-md transition-colors hover:border-white/30"
                  >
                    <div className="relative h-56 sm:h-auto sm:w-44 lg:h-52 lg:w-full xl:h-auto xl:w-44 shrink-0 overflow-hidden">
                      <Image
                        src={EDITORIAL_MEDIA.parallaxLacIfni.src}
                        alt={EDITORIAL_MEDIA.parallaxLacIfni.alt}
                        fill
                        sizes="(max-width: 1280px) 100vw, 200px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{ objectPosition: "50% 60%" }}
                      />
                    </div>
                    <div className="flex flex-col justify-between p-6 text-[#FAF9F6]">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E5DFD7]/70">
                          {lacIfniTour.durationLabel} · {lacIfniTour.elevation}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl leading-snug">
                          {lacIfniTour.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#E5DFD7]/75 font-light">
                          {lacIfniTour.tagline}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-xs">
                        <span className="font-medium">
                          From €{lacIfniTour.startingPriceEur} / guest
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#E5DFD7] group-hover:text-white">
                          View Traverse
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}
            </div>
          </div>
        </ParallaxImage>
      </section>

      {/* 5. VISUAL LOOKBOOK STRIP (ALL 34 IMAGES PREVIEW) */}
      <section className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
                Field Journal &amp; Photography
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#181818] leading-[1.12]">
                Through the lens of the High Atlas.
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#E5DFD7] bg-white px-5 py-2.5 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              Explore All {GALLERY_MEDIA.length} Photographs
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        {/* Continuous Editorial Lookbook Marquee showcasing all 34 photos */}
        <div className="mt-12 relative">
          <div className="animate-lookbook-marquee gap-5 px-5">
            {[...GALLERY_MEDIA, ...GALLERY_MEDIA].map((photo, idx) => {
              const originalIndex = idx % GALLERY_MEDIA.length;
              const isTall = originalIndex % 2 === 0;
              return (
                <button
                  key={`${photo.id}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`View photograph: ${photo.caption}`}
                  className={`group relative shrink-0 overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA] text-left cursor-pointer ${
                    isTall
                      ? "w-56 sm:w-64 aspect-[3/4]"
                      : "w-64 sm:w-72 aspect-[4/5] self-center"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="288px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ objectPosition: photo.focalPoint }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181818]/75 via-[#181818]/20 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#E5DFD7]">
                      {photo.location}
                    </p>
                    <p className="mt-0.5 text-xs text-white line-clamp-1 font-light">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TRUST / WHY WANDER WITH US */}
      <section className="bg-[#F3EFEA] border-t border-[#E5DFD7] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
              Why Wander With Us
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#181818] leading-[1.12]">
              Crafted with care from Marrakech to 4,167m.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5DFD7] bg-white p-8 lg:p-10">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B6661]">
                          {pillar.eyebrow}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD7] bg-[#FAF9F6] text-[#181818]">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                      </div>

                      <h3 className="mt-7 font-serif text-2xl text-[#181818]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#6B6661] font-light">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Closing Bespoke Inquiry Band */}
          <Reveal delay={0.14} className="mt-16">
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#E5DFD7] bg-[#FAF9F6] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B06C4E]">
                  Bespoke Mountain Concierge
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#181818] leading-tight">
                  Designing a private group or custom Atlas route?
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#6B6661] font-light">
                  Share your dates, pace, and dreams—our Marrakech &amp; Imlil
                  specialists respond personally within hours.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181818] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2A29]"
                >
                  Start Your Inquiry
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Morocco Wanderers, I would love to plan a bespoke High Atlas trek."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD7] bg-white px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mobile Floating Concierge CTA */}
      <div className="fixed bottom-4 inset-x-4 z-30 md:hidden pointer-events-none">
        <div className="pointer-events-auto mx-auto flex max-w-sm items-center justify-between gap-2 rounded-full border border-[#E5DFD7] bg-white/95 backdrop-blur-md p-1.5 pl-4">
          <span className="text-xs font-medium text-[#181818]">
            Private Atlas Expeditions
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#181818] px-4 py-2 text-xs font-medium text-[#FAF9F6]"
          >
            Book a Tour
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <Lightbox
        images={GALLERY_MEDIA}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}

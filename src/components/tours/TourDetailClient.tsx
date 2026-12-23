"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Images,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Mountain,
  Plus,
  Send,
  Users,
  X,
} from "lucide-react";
import type { Tour } from "@/data/tours";
import { getMediaList } from "@/data/media";
import { siteConfig, buildWhatsAppUrl, buildMailtoUrl } from "@/data/site";
import { sendInquiryEmail } from "@/lib/emailjs";
import {
  Reveal,
  EDITORIAL_EASE,
} from "@/components/motion/MotionPrimitives";
import { Lightbox } from "@/components/ui/Lightbox";
import { TourCard } from "@/components/tours/TourCard";

interface TourDetailClientProps {
  tour: Tour;
  relatedTours: Tour[];
}

export function TourDetailClient({
  tour,
  relatedTours,
}: TourDetailClientProps) {
  const gallery = getMediaList(tour.galleryImageIds);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openDays, setOpenDays] = useState<number[]>([1]);

  // Sticky Booking Card state
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [customQuoteMode, setCustomQuoteMode] = useState<boolean>(false);

  // Inline EmailJS Inquiry state
  const [emailFormOpen, setEmailFormOpen] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [guestNotes, setGuestNotes] = useState<string>("");
  const [emailSending, setEmailSending] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  // Gentle tiered group pricing calculation
  const perGuestPrice =
    guests >= 6
      ? Math.round(tour.startingPriceEur * 0.88)
      : guests >= 4
        ? Math.round(tour.startingPriceEur * 0.94)
        : tour.startingPriceEur;
  const totalEstimate = perGuestPrice * guests;

  const inquiryMessage = [
    `Hello Morocco Wanderers,`,
    `I would like to ${customQuoteMode ? "request a custom quote" : "book"} for: ${tour.title} (${tour.durationLabel}).`,
    `Guests: ${guests}`,
    `Preferred Date: ${preferredDate || "Flexible"}`,
    !customQuoteMode
      ? `Estimated Total: €${totalEstimate} (€${perGuestPrice}/guest)`
      : `Request: Tailor-made private quote`,
  ].join("\n");

  const whatsappHref = buildWhatsAppUrl(inquiryMessage);
  const mailtoHref = buildMailtoUrl(
    `Inquiry: ${tour.title} (${guests} guests)`,
    inquiryMessage
  );

  const handleTourEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setEmailSending(true);

    const fullSummary = [
      inquiryMessage,
      `Name: ${guestName.trim()}`,
      `Email: ${guestEmail.trim()}`,
      guestNotes.trim() ? `Notes: ${guestNotes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await sendInquiryEmail({
        from_name: guestName.trim(),
        from_email: guestEmail.trim(),
        experience: `${tour.title} (${tour.durationLabel})`,
        preferred_date: preferredDate || "Flexible",
        guests: String(guests),
        estimated_price: customQuoteMode
          ? "Custom Quote"
          : `€${totalEstimate} (€${perGuestPrice}/guest)`,
        inquiry_type: customQuoteMode
          ? "Custom Tour Quote"
          : "Tour Booking Estimate",
        message: guestNotes.trim(),
        full_summary: fullSummary,
      });
      setEmailSent(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "We could not send your inquiry right now. Please try WhatsApp or direct email.";
      setEmailError(msg);
    } finally {
      setEmailSending(false);
    }
  };

  const badgeStyles =
    tour.badge?.tone === "terracotta" ||
    tour.difficulty === "Challenging" ||
    tour.difficulty === "Expedition"
      ? "bg-[#F5ECE7] text-[#B06C4E]"
      : "bg-[#EFF2EC] text-[#5A634C]";

  return (
    <div className="bg-[#FAF9F6] pt-24 pb-28 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/#experiences"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6B6661] hover:text-[#181818] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Back to All Experiences
          </Link>

          <span className="hidden sm:inline text-xs text-[#6B6661]">
            {tour.primaryCategory} · {tour.departure}
          </span>
        </div>

        {/* ASYMMETRIC MULTI-PHOTO EDITORIAL GALLERY HEADER */}
        <Reveal>
          <div className="relative grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">
            {/* Primary Hero Frame */}
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Open full view of ${gallery[0]?.caption ?? tour.title}`}
              className="group relative md:col-span-7 aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:min-h-[520px] overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA] cursor-pointer"
            >
              {gallery[0] && (
                <Image
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: gallery[0].focalPoint }}
                />
              )}
            </button>

            {/* Right Asymmetric Stack */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-5">
              {gallery.slice(1, 5).map((photo, idx) => {
                const actualIndex = idx + 1;
                const isFirstRight = idx === 0;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(actualIndex)}
                    aria-label={`Open photo: ${photo.caption}`}
                    className={`group relative overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA] cursor-pointer ${
                      isFirstRight
                        ? "col-span-2 aspect-[16/10]"
                        : "aspect-[4/4] sm:aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ objectPosition: photo.focalPoint }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Open Full Lightbox Pill */}
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#E5DFD7] bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:bg-[#181818] hover:text-white cursor-pointer"
            >
              <Images className="h-3.5 w-3.5" strokeWidth={1.5} />
              View All {gallery.length} Photos
            </button>
          </div>
        </Reveal>

        {/* MAIN TWO-COLUMN CONTENT + STICKY BOOKING CARD */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-12">
            {/* Title & Quick Metadata Row */}
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className={`rounded-full px-3.5 py-1 text-[11px] font-medium ${badgeStyles}`}
                >
                  {tour.badge?.label ?? tour.difficulty}
                </span>
                <span className="rounded-full border border-[#E5DFD7] bg-white px-3.5 py-1 text-[11px] font-medium text-[#6B6661]">
                  {tour.primaryCategory}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl text-[#181818] leading-[1.1] tracking-[-0.02em]">
                {tour.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#6B6661] font-light leading-relaxed">
                {tour.tagline}
              </p>

              {/* Quick Metadata Grid */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/70 p-4">
                  <Clock
                    className="h-4 w-4 text-[#6B6661]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6661]">
                    Duration
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#181818]">
                    {tour.durationLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/70 p-4">
                  <Mountain
                    className="h-4 w-4 text-[#6B6661]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6661]">
                    Max Elevation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#181818]">
                    {tour.elevation}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/70 p-4">
                  <Compass
                    className="h-4 w-4 text-[#6B6661]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6661]">
                    Difficulty
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#181818]">
                    {tour.difficulty}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/70 p-4">
                  <Users
                    className="h-4 w-4 text-[#6B6661]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6661]">
                    Format
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#181818]">
                    {tour.groupType}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Editorial Overview & Highlights */}
            <Reveal className="border-t border-[#E5DFD7] pt-10 space-y-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#181818]">
                  Editorial Overview
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#6B6661] font-light">
                  {tour.editorialOverview.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/60 p-6 sm:p-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]">
                  Journey Highlights
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {tour.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#181818]/90 font-light"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5A634C]"
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-6 border-t border-[#E5DFD7] pt-4 text-xs text-[#6B6661]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Departure: <strong className="text-[#181818]">{tour.departure}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Best Season: <strong className="text-[#181818]">{tour.bestSeason}</strong>
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Day-by-Day Expandable Accordion Itinerary */}
            <Reveal className="border-t border-[#E5DFD7] pt-10">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
                    Route Progression
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#181818]">
                    Day-by-Day Itinerary
                  </h2>
                </div>
                {tour.itinerary.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDays(
                        openDays.length === tour.itinerary.length
                          ? [1]
                          : tour.itinerary.map((d) => d.day)
                      )
                    }
                    className="text-xs font-medium text-[#6B6661] underline underline-offset-4 hover:text-[#181818] cursor-pointer"
                  >
                    {openDays.length === tour.itinerary.length
                      ? "Collapse All"
                      : "Expand All"}
                  </button>
                )}
              </div>

              <div className="mt-6 space-y-3">
                {tour.itinerary.map((item) => {
                  const isOpen = openDays.includes(item.day);
                  return (
                    <div
                      key={item.day}
                      className="overflow-hidden rounded-2xl border border-[#E5DFD7] bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(item.day)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                      >
                        <div className="flex items-start sm:items-center gap-4">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EFEA] text-xs font-semibold text-[#181818]">
                            {String(item.day).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="text-sm sm:text-base font-medium text-[#181818]">
                              {item.title}
                            </h3>
                            {(item.elevation || item.walkingTime) && (
                              <p className="mt-1 text-xs text-[#6B6661]">
                                {[item.elevation, item.walkingTime]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#6B6661] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          >
                            <div className="border-t border-[#E5DFD7] px-6 py-5 text-sm leading-relaxed text-[#6B6661] font-light">
                              {item.description}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Included / Not Included */}
            <Reveal className="border-t border-[#E5DFD7] pt-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#181818]">
                What&apos;s Included
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E5DFD7] bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A634C]">
                    Included in Your Expedition
                  </p>
                  <ul className="mt-4 space-y-3">
                    {tour.included.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[#181818]/90 font-light"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5A634C]"
                          strokeWidth={1.5}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]/60 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B6661]">
                    Not Included
                  </p>
                  <ul className="mt-4 space-y-3">
                    {tour.notIncluded.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[#6B6661] font-light"
                      >
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B06C4E]"
                          strokeWidth={1.5}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN — STICKY BOOKING / INQUIRY CARD */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div
              id="booking-card"
              className="scroll-mt-28 lg:sticky lg:top-28 rounded-2xl border border-[#E5DFD7] bg-white p-6 sm:p-7"
            >
              {/* Mode Toggle */}
              <div className="flex rounded-full border border-[#E5DFD7] bg-[#FAF9F6] p-1 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setCustomQuoteMode(false)}
                  className={`flex-1 rounded-full py-2 transition-colors cursor-pointer ${
                    !customQuoteMode
                      ? "bg-[#181818] text-[#FAF9F6]"
                      : "text-[#6B6661] hover:text-[#181818]"
                  }`}
                >
                  Instant Estimate
                </button>
                <button
                  type="button"
                  onClick={() => setCustomQuoteMode(true)}
                  className={`flex-1 rounded-full py-2 transition-colors cursor-pointer ${
                    customQuoteMode
                      ? "bg-[#181818] text-[#FAF9F6]"
                      : "text-[#6B6661] hover:text-[#181818]"
                  }`}
                >
                  Custom Quote
                </button>
              </div>

              {/* Price Header */}
              <div className="mt-6 border-b border-[#E5DFD7] pb-5">
                {!customQuoteMode ? (
                  <>
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6661]">
                          Estimated Total
                        </span>
                        <p className="mt-1 font-serif text-4xl text-[#181818]">
                          €{totalEstimate}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-[#181818]">
                          €{perGuestPrice} / guest
                        </p>
                        <p className="text-[11px] text-[#6B6661]">
                          {guests >= 4
                            ? "Group rate applied"
                            : "Private departure"}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#B06C4E]">
                      Bespoke Concierge
                    </span>
                    <p className="mt-1 font-serif text-2xl text-[#181818]">
                      Request a Custom Quote
                    </p>
                    <p className="mt-1.5 text-xs text-[#6B6661] font-light">
                      Tailor lodge upgrades, luxury bivouacs, private chef
                      menus, or extended Marrakech transfers.
                    </p>
                  </div>
                )}
              </div>

              {/* Date Picker & Guest Counter */}
              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                    Preferred Start Date
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] focus:border-[#181818] focus:outline-none"
                  />
                </label>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                    Number of Travelers
                  </span>
                  <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-2.5">
                    <span className="text-sm font-medium text-[#181818]">
                      {guests} {guests === 1 ? "Guest" : "Guests"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        aria-label="Decrease guests"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DFD7] bg-white text-[#181818] hover:border-[#181818] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(16, g + 1))}
                        aria-label="Increase guests"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DFD7] bg-white text-[#181818] hover:border-[#181818] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="mt-6 space-y-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181818] px-6 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2A29]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Book via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setEmailFormOpen((prev) => !prev);
                    setEmailError(null);
                  }}
                  aria-expanded={emailFormOpen}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E5DFD7] bg-[#FAF9F6] px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818] hover:bg-white cursor-pointer"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  {emailFormOpen ? "Hide Email Form" : "Send Email Inquiry"}
                </button>
              </div>

              {/* Inline EmailJS Inquiry Drawer */}
              <AnimatePresence initial={false}>
                {emailFormOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] p-4">
                      {emailSent ? (
                        <div className="space-y-3 text-center py-2">
                          <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF2EC] text-[#5A634C]">
                            <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                          </div>
                          <p className="font-serif text-lg text-[#181818]">
                            Inquiry Sent
                          </p>
                          <p className="text-xs leading-relaxed text-[#6B6661] font-light">
                            Thank you, {guestName}. We received your request at{" "}
                            {siteConfig.email} and will reply shortly.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setEmailSent(false);
                              setGuestNotes("");
                            }}
                            className="text-xs font-medium text-[#181818] underline underline-offset-4 cursor-pointer"
                          >
                            Send another message
                          </button>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleTourEmailSubmit}
                          className="space-y-3"
                        >
                          <label className="block">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                              Full Name *
                            </span>
                            <input
                              type="text"
                              required
                              value={guestName}
                              onChange={(e) => setGuestName(e.target.value)}
                              placeholder="Your full name"
                              className="mt-1 w-full rounded-lg border border-[#E5DFD7] bg-white px-3.5 py-2.5 text-xs text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none"
                            />
                          </label>

                          <label className="block">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                              Email Address *
                            </span>
                            <input
                              type="email"
                              required
                              value={guestEmail}
                              onChange={(e) => setGuestEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="mt-1 w-full rounded-lg border border-[#E5DFD7] bg-white px-3.5 py-2.5 text-xs text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none"
                            />
                          </label>

                          <label className="block">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                              Notes (Optional)
                            </span>
                            <textarea
                              rows={3}
                              value={guestNotes}
                              onChange={(e) => setGuestNotes(e.target.value)}
                              placeholder="Hotel pickup in Marrakech, pace, or questions..."
                              className="mt-1 w-full rounded-lg border border-[#E5DFD7] bg-white px-3.5 py-2 text-xs text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none resize-y"
                            />
                          </label>

                          {emailError && (
                            <div
                              role="alert"
                              className="flex items-start gap-2 rounded-lg border border-[#B06C4E]/30 bg-[#F5ECE7] p-3 text-[11px] leading-relaxed text-[#7A3F26]"
                            >
                              <AlertCircle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B06C4E]"
                                strokeWidth={1.5}
                              />
                              <div>
                                <p>{emailError}</p>
                                <a
                                  href={mailtoHref}
                                  className="mt-1 inline-block font-medium underline underline-offset-2"
                                >
                                  Open email client instead
                                </a>
                              </div>
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={emailSending}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181818] px-5 py-2.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2A29] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                          >
                            {emailSending ? (
                              <>
                                <Loader2
                                  className="h-3.5 w-3.5 animate-spin"
                                  strokeWidth={1.5}
                                />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                                Send Inquiry
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-5 border-t border-[#E5DFD7] pt-4 text-center">
                <p className="text-xs text-[#6B6661] font-light">
                  No prepayment required to check availability. Need a custom
                  multi-day route?{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-[#181818] underline underline-offset-4"
                  >
                    Contact our concierge
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED EXPERIENCES */}
        <section className="mt-24 border-t border-[#E5DFD7] pt-20">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#181818]">
                Related High Atlas Journeys
              </h2>
            </div>
            <Link
              href="/#experiences"
              className="text-xs font-medium text-[#181818] underline underline-offset-4"
            >
              View All 13 Experiences
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTours.map((rel, idx) => (
              <TourCard key={rel.slug} tour={rel} index={idx} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-[#E5DFD7] bg-[#FAF9F6]/95 backdrop-blur-md px-5 py-3 lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B6661]">
              From
            </p>
            <p className="text-base font-semibold text-[#181818]">
              €{tour.startingPriceEur}{" "}
              <span className="text-xs font-normal text-[#6B6661]">
                / guest
              </span>
            </p>
          </div>
          <a
            href="#booking-card"
            className="rounded-full bg-[#181818] px-6 py-2.5 text-xs font-medium text-[#FAF9F6]"
          >
            Reserve / Inquire
          </a>
        </div>
      </div>

      <Lightbox
        images={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

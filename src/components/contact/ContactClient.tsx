"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { TOURS } from "@/data/tours";
import { EDITORIAL_MEDIA } from "@/data/media";
import { siteConfig, buildWhatsAppUrl, buildMailtoUrl } from "@/data/site";
import { sendInquiryEmail } from "@/lib/emailjs";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState("Bespoke High Atlas Itinerary");
  const [preferredDate, setPreferredDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const formattedMessage = [
    `Hello Morocco Wanderers,`,
    ``,
    `Name: ${name || "Guest"}`,
    `Email: ${email || "Not provided"}`,
    `Interested In: ${experience}`,
    `Preferred Date: ${preferredDate || "Flexible"}`,
    `Travelers: ${guests}`,
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);
  const mailtoUrl = buildMailtoUrl(
    `Trip Inquiry: ${experience} — ${name || "Morocco Wanderers Guest"}`,
    formattedMessage
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSending(true);

    try {
      await sendInquiryEmail({
        from_name: name.trim(),
        from_email: email.trim(),
        experience,
        preferred_date: preferredDate || "Flexible",
        guests,
        estimated_price: "Custom Inquiry",
        inquiry_type: "Contact Page Inquiry",
        message: notes.trim(),
        full_summary: formattedMessage,
      });
      setSubmitted(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "We could not send your message right now. Please try again or reach us via WhatsApp.";
      setErrorMessage(msg);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] pt-28 pb-24 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B6661]">
            Concierge &amp; Bespoke Itineraries
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-[#181818] leading-[1.08]">
            Let&apos;s craft your High Atlas journey.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#6B6661] font-light">
            Whether you are preparing for a private Mount Toubkal summit, a
            slow multi-valley crossing with family, or a single serene day in
            Imlil, our Marrakech &amp; Imlil team replies personally within a
            few hours.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Form Column */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5DFD7] bg-white p-7 sm:p-10">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#181818]">
                      Custom Trip Inquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[#6B6661] font-light">
                      Share your preferred dates and vision—no obligation or
                      upfront deposit required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rossi"
                        className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                      Preferred Experience
                    </span>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] focus:border-[#181818] focus:outline-none"
                    >
                      <option value="Bespoke High Atlas Itinerary">
                        Bespoke Custom High Atlas Itinerary
                      </option>
                      {TOURS.map((tour) => (
                        <option key={tour.slug} value={tour.title}>
                          {tour.title} ({tour.durationLabel})
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

                    <label className="block">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                        Number of Travelers
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] focus:border-[#181818] focus:outline-none"
                      >
                        {[
                          "1 (Solo Private)",
                          "2",
                          "3",
                          "4",
                          "5–6",
                          "7–10",
                          "10+ Private Group",
                        ].map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6661]">
                      Pace, Accommodation &amp; Special Notes
                    </span>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your hiking experience, whether you are staying in Marrakech, dietary preferences, or boutique lodge upgrades..."
                      className="mt-1.5 w-full rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] px-4 py-3 text-sm text-[#181818] placeholder:text-[#6B6661]/50 focus:border-[#181818] focus:outline-none resize-y"
                    />
                  </label>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-[#B06C4E]/30 bg-[#F5ECE7] p-4 text-xs leading-relaxed text-[#7A3F26]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B06C4E]"
                        strokeWidth={1.5}
                      />
                      <div className="space-y-1.5">
                        <p>{errorMessage}</p>
                        <p>
                          You can also{" "}
                          <a
                            href={mailtoUrl}
                            className="font-medium underline underline-offset-4 hover:text-[#181818]"
                          >
                            open your email app
                          </a>{" "}
                          or message us directly on WhatsApp.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#181818] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2A29] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSending ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            strokeWidth={1.5}
                          />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" strokeWidth={1.5} />
                          Send Trip Inquiry
                        </>
                      )}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5DFD7] bg-[#FAF9F6] px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      Send Directly on WhatsApp
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-6 space-y-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF2EC] text-[#5A634C]">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl text-[#181818]">
                      Your trip inquiry has been sent.
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B6661] font-light">
                      Thank you, <strong className="text-[#181818]">{name}</strong>.
                      Your message has been delivered to our Marrakech mountain
                      desk ({siteConfig.email}). We will reply personally within
                      a few hours.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5DFD7] bg-[#FAF9F6] p-5 text-xs leading-relaxed text-[#6B6661] whitespace-pre-line">
                    {formattedMessage}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#181818] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] hover:bg-[#2C2A29] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      Continue on WhatsApp
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setErrorMessage(null);
                      }}
                      className="rounded-full border border-[#E5DFD7] bg-white px-6 py-3.5 text-sm font-medium text-[#181818] hover:border-[#181818] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Column: Concierge Info + Marrakech Base + Editorial Photo */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Quick-Connect Card */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA] p-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B06C4E]">
                  Fastest Response
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#181818]">
                  WhatsApp Mountain Concierge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6661] font-light">
                  Speak directly with our senior High Atlas lead guide in Imlil
                  for trail conditions, snow gear advice, or same-week
                  Marrakech departures.
                </p>
                <p className="mt-3 text-sm font-medium text-[#181818]">
                  {siteConfig.phoneDisplay}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Morocco Wanderers, I would like to ask about High Atlas tours."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#181818] px-6 py-3 text-xs font-medium text-[#FAF9F6] hover:bg-[#2C2A29] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Message on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>

            {/* Marrakech Base Details */}
            <Reveal delay={0.14}>
              <div className="rounded-2xl border border-[#E5DFD7] bg-white p-7 space-y-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]">
                  Marrakech &amp; High Atlas Base
                </h3>

                <div className="space-y-4 text-sm text-[#6B6661] font-light">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#181818]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-medium text-[#181818]">
                        Departure Hubs
                      </p>
                      <p>
                        Private riad pickup across Marrakech Medina, Gueliz, and
                        Palmeraie, or direct trailhead greeting in Imlil (1,740m).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#181818]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-medium text-[#181818]">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={`tel:${siteConfig.phoneHref}`}
                        className="hover:text-[#181818] underline underline-offset-4"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#181818]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-medium text-[#181818]">Direct Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="hover:text-[#181818] underline underline-offset-4"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#181818]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-medium text-[#181818]">
                        Response Hours
                      </p>
                      <p>Daily 08:00 – 21:00 WET (Morocco Time)</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Editorial Photography Card */}
            <Reveal delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5DFD7] bg-[#F3EFEA]">
                <Image
                  src={EDITORIAL_MEDIA.contactHero.src}
                  alt={EDITORIAL_MEDIA.contactHero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: EDITORIAL_MEDIA.contactHero.focalPoint }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181818]/75 to-transparent p-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#E5DFD7]">
                    {EDITORIAL_MEDIA.contactHero.location}
                  </p>
                  <p className="mt-1 text-xs text-white font-light">
                    {EDITORIAL_MEDIA.contactHero.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

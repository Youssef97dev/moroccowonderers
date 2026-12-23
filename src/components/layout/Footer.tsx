import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND_LOGO } from "@/data/media";
import { siteConfig, buildWhatsAppUrl } from "@/data/site";

const EXPEDITION_LINKS = [
  {
    label: "2 Days Mount Toubkal Ascent",
    href: "/tours/2-days-mount-toubkal-ascent",
  },
  {
    label: "3 Days Toubkal via Aguelzim",
    href: "/tours/3-days-toubkal-pass-aguelzim",
  },
  {
    label: "4 Days Ouanoukrim & Toubkal",
    href: "/tours/4-days-ouanoukrim-toubkal",
  },
  {
    label: "6 Days Toubkal to Lac d'Ifni",
    href: "/tours/6-days-toubkal-lac-difni",
  },
  {
    label: "10 Days Grand Atlas Expedition",
    href: "/tours/10-days-grand-atlas-expedition",
  },
];

const DAY_AND_CULTURE_LINKS = [
  { label: "1 Day Imlil Excursion", href: "/tours/1-day-imlil-excursion" },
  { label: "5 Days Berber Valleys Tour", href: "/tours/5-days-berber-valleys-tour" },
  { label: "1 Day Tizi Mzik Pass", href: "/tours/1-day-tizi-mzik-pass" },
  {
    label: "Lunch with a Berber Family",
    href: "/tours/lunch-with-a-berber-family",
  },
];

export function Footer() {
  return (
    <footer className="bg-[#181818] text-[#FAF9F6] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              aria-label="Morocco Wanderers Home"
              className="inline-block"
            >
              <div className="relative h-16 w-28">
                <Image
                  src={BRAND_LOGO.src}
                  alt={BRAND_LOGO.alt}
                  fill
                  sizes="120px"
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#E5DFD7]/75 font-light">
              Private High Atlas trekking, Mount Toubkal summit ascents, and
              authentic Berber hospitality departing from Marrakech and Imlil.
            </p>

            <div className="flex flex-col gap-2.5 pt-2 text-xs text-[#E5DFD7]/80">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#B06C4E]" strokeWidth={1.5} />
                <span>{siteConfig.baseLocation}</span>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#B06C4E]" strokeWidth={1.5} />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#B06C4E]" strokeWidth={1.5} />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Summits & Expeditions */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5DFD7]/55">
              Summits & Expeditions
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#E5DFD7]/80">
              {EXPEDITION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Valleys & Day Escapes */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5DFD7]/55">
              Valleys & Day Escapes
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#E5DFD7]/80">
              {DAY_AND_CULTURE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Concierge */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5DFD7]/55">
              Explore
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#E5DFD7]/80">
              <li>
                <Link
                  href="/#experiences"
                  className="hover:text-white transition-colors"
                >
                  All 13 Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-white transition-colors"
                >
                  Lookbook Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="hover:text-white transition-colors"
                >
                  Our Ethos
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Custom Itinerary
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href={buildWhatsAppUrl(
                  "Hello Morocco Wanderers, I would like to plan a private trek in the High Atlas."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-white hover:text-[#181818] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                WhatsApp
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Locale Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 text-xs text-[#E5DFD7]/55">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}).
            All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#FAF9F6]">EN</span>
            <span className="text-white/20">/</span>
            <span title="French edition coming soon" className="text-[#E5DFD7]/40">
              FR
            </span>
            <span className="text-white/20">/</span>
            <span title="Spanish edition coming soon" className="text-[#E5DFD7]/40">
              ES
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

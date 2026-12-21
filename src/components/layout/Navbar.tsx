"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND_LOGO } from "@/data/media";
import { buildWhatsAppUrl } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const NAV_LINKS = [
  { label: "Experiences", href: "/#experiences" },
  { label: "Expeditions", href: "/#expeditions" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent border-b border-transparent"
            : "bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5DFD7]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Morocco Wanderers Home"
            className="relative flex items-center gap-3 group"
          >
            <div className="relative h-12 w-20 sm:h-13 sm:w-22 shrink-0">
              <Image
                src={BRAND_LOGO.src}
                alt={BRAND_LOGO.alt}
                fill
                priority
                sizes="96px"
                className={`object-contain object-left transition-all duration-500 ${
                  isTransparent ? "brightness-0 invert" : ""
                }`}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                !link.href.startsWith("/#") &&
                (pathname === link.href || pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-medium tracking-[0.02em] transition-colors duration-300 ${
                    isTransparent
                      ? "text-white/90 hover:text-white"
                      : isActive
                        ? "text-[#181818]"
                        : "text-[#6B6661] hover:text-[#181818]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] transition-all duration-300 ${
                isTransparent
                  ? "bg-white text-[#181818] hover:bg-[#FAF9F6]"
                  : "bg-[#181818] text-[#FAF9F6] hover:bg-[#2C2A29]"
              }`}
            >
              Book a Tour
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isTransparent
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-[#E5DFD7] text-[#181818] hover:bg-[#F3EFEA]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#FAF9F6] pt-28 pb-10 px-6 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.35,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-[#E5DFD7] py-4 font-serif text-3xl text-[#181818]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#6B6661]"
                      strokeWidth={1.5}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181818] px-6 py-4 text-sm font-medium text-[#FAF9F6]"
              >
                Book a Private Tour
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Morocco Wanderers, I would like to inquire about a High Atlas expedition."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-full border border-[#E5DFD7] bg-white px-6 py-3.5 text-sm font-medium text-[#181818]"
              >
                WhatsApp Concierge
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

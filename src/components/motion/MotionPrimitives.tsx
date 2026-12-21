"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import type { HeroSlide } from "@/data/media";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Calm editorial scroll-reveal fade & upward translation.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.75,
  yOffset = 24,
  className = "",
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: prefersReduced ? 0.01 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface KenBurnsImageProps {
  src: string;
  alt: string;
  focalPoint?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Very slow, subtle Ken Burns scale zoom (1.0 -> 1.06 over 12s) for full-bleed hero.
 */
export function KenBurnsImage({
  src,
  alt,
  focalPoint = "50% 55%",
  priority = true,
  className = "",
}: KenBurnsImageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={prefersReduced ? { scale: 1 } : { scale: [1, 1.06, 1] }}
      transition={{
        duration: 24,
        times: [0, 0.5, 1],
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute inset-0 will-change-transform ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: focalPoint }}
      />
    </motion.div>
  );
}

interface HeroSlideshowProps {
  slides: HeroSlide[];
  activeIndex: number;
}

/**
 * Editorial crossfading Ken Burns hero slideshow cycling smoothly across multiple scenes.
 */
export function HeroSlideshow({ slides, activeIndex }: HeroSlideshowProps) {
  const prefersReduced = useReducedMotion();
  const current = slides[activeIndex] ?? slides[0];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#181818]">
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.0 }}
          animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.06 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: prefersReduced ? 0.2 : 1.4, ease: "easeInOut" },
            scale: { duration: 12, ease: "linear" },
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: current.focalPoint }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  focalPoint?: string;
  className?: string;
  imageClassName?: string;
  speed?: number;
  children?: React.ReactNode;
}

/**
 * Subtle vertical parallax shift driven by scroll progress for featured editorial bands.
 */
export function ParallaxImage({
  src,
  alt,
  focalPoint = "50% 55%",
  className = "",
  imageClassName = "",
  speed = 48,
  children,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="absolute -inset-y-16 inset-x-0 will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${imageClassName}`}
          style={{ objectPosition: focalPoint }}
        />
      </motion.div>
      {children}
    </div>
  );
}

interface EditorialCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Hairline-bordered editorial card wrapper with calm scroll reveal.
 */
export function EditorialCard({
  children,
  className = "",
  delay = 0,
}: EditorialCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.7,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={`group rounded-2xl border border-[#E5DFD7] bg-white overflow-hidden transition-colors duration-500 hover:border-[#CFC7BC] ${className}`}
    >
      {children}
    </motion.article>
  );
}

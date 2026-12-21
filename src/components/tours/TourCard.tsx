"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Mountain } from "lucide-react";
import type { Tour } from "@/data/tours";
import { getMedia } from "@/data/media";
import { EditorialCard } from "@/components/motion/MotionPrimitives";

interface TourCardProps {
  tour: Tour;
  index?: number;
}

export function TourCard({ tour, index = 0 }: TourCardProps) {
  const cover = getMedia(tour.coverImageId);

  const badgeStyles =
    tour.badge?.tone === "terracotta" ||
    tour.difficulty === "Challenging" ||
    tour.difficulty === "Expedition"
      ? "bg-[#F5ECE7] text-[#B06C4E]"
      : "bg-[#EFF2EC] text-[#5A634C]";

  return (
    <EditorialCard delay={(index % 3) * 0.06} className="flex flex-col h-full">
      <Link
        href={`/tours/${tour.slug}`}
        className="flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#181818]"
      >
        {/* Editorial Portrait Image Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3EFEA]">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ objectPosition: cover.focalPoint }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#181818]/35 to-transparent" />

          {/* Floating Pills */}
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6]/92 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#181818]">
              <Clock className="h-3 w-3 text-[#6B6661]" strokeWidth={1.5} />
              {tour.durationLabel}
            </span>

            {tour.badge && (
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${badgeStyles}`}
              >
                {tour.badge.label}
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-[#6B6661] mb-2.5">
              <span>{tour.primaryCategory}</span>
              <span className="text-[#E5DFD7]">•</span>
              <span className="inline-flex items-center gap-1">
                <Mountain className="h-3 w-3" strokeWidth={1.5} />
                {tour.elevation}
              </span>
            </div>

            <h3 className="font-serif text-[22px] leading-snug text-[#181818] tracking-[-0.015em] group-hover:text-[#2C2A29] transition-colors">
              {tour.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#6B6661] line-clamp-2 font-light">
              {tour.summary}
            </p>
          </div>

          {/* Bottom Hairline Footer */}
          <div className="mt-6 flex items-center justify-between border-t border-[#E5DFD7] pt-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#6B6661]">
                From
              </span>
              <span className="text-base font-semibold text-[#181818]">
                €{tour.startingPriceEur}
              </span>
              <span className="text-xs text-[#6B6661]">/ guest</span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#181818] group-hover:translate-x-0.5 transition-transform">
              {tour.difficulty}
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#6B6661] group-hover:text-[#181818]"
                strokeWidth={1.5}
              />
            </span>
          </div>
        </div>
      </Link>
    </EditorialCard>
  );
}

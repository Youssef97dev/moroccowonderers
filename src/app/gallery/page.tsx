import React from "react";
import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { EDITORIAL_MEDIA } from "@/data/media";

export const metadata: Metadata = {
  title: "Lookbook Gallery — 34 High Atlas & Toubkal Photographs",
  description:
    "Explore our editorial archive of 34 photographs from Mount Toubkal, Lac d'Ifni, Berber valleys, waterfalls, and mountain lodges across the High Atlas.",
  alternates: {
    canonical: "/gallery/",
  },
  openGraph: {
    title: "High Atlas Photography Lookbook | Morocco Wanderers",
    description:
      "34 curated photographs from our High Atlas trekking routes, Mount Toubkal ascents, and Berber villages.",
    images: [
      {
        url: EDITORIAL_MEDIA.galleryHero.src,
        width: EDITORIAL_MEDIA.galleryHero.width,
        height: EDITORIAL_MEDIA.galleryHero.height,
        alt: EDITORIAL_MEDIA.galleryHero.alt,
      },
    ],
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}

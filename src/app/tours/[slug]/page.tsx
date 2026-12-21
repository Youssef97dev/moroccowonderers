import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOURS, getTourBySlug, getRelatedTours } from "@/data/tours";
import { getMedia } from "@/data/media";
import { siteConfig } from "@/data/site";
import { TourDetailClient } from "@/components/tours/TourDetailClient";
import { TouristTripJsonLd } from "@/components/seo/JsonLd";

interface TourPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TOURS.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: TourPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) {
    return {
      title: "Experience Not Found",
    };
  }

  const cover = getMedia(tour.coverImageId);

  return {
    title: `${tour.title} (${tour.durationLabel})`,
    description: `${tour.summary} Departing ${tour.departure}. Elevation up to ${tour.elevation}.`,
    alternates: {
      canonical: `/tours/${tour.slug}/`,
    },
    openGraph: {
      title: `${tour.title} | ${siteConfig.name}`,
      description: tour.summary,
      url: `${siteConfig.url}/tours/${tour.slug}/`,
      images: [
        {
          url: cover.src,
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        },
      ],
    },
  };
}

export default async function TourPage({ params }: TourPageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const relatedTours = getRelatedTours(tour.slug, 3);

  return (
    <>
      <TouristTripJsonLd tour={tour} />
      <TourDetailClient tour={tour} relatedTours={relatedTours} />
    </>
  );
}

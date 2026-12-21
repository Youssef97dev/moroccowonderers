import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Custom High Atlas Trips",
  description:
    "Inquire about private Mount Toubkal ascents, custom High Atlas itineraries, or day trips departing from Marrakech with Morocco Wanderers.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

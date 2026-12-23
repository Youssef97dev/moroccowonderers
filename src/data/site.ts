export type SupportedLocale = "en" | "fr" | "es";

export const siteConfig = {
  name: "Morocco Wanderers",
  legalName: "Morocco Wanderers Expeditions",
  domain: "moroccowanderers.com",
  url: "https://moroccowanderers.com",
  defaultLocale: "en" as SupportedLocale,
  supportedLocales: ["en", "fr", "es"] as SupportedLocale[],
  tagline: "Private High Atlas Expeditions & Berber Hospitality",
  description:
    "Editorial luxury trekking, Mount Toubkal summit ascents, and private Berber valley expeditions departing from Marrakech and Imlil with certified local Atlas guides.",
  email: "moroccowanderers01@gmail.com",
  phoneDisplay: "+212 706-718073",
  phoneHref: "+212706718073",
  whatsappNumber: "212706718073",
  baseLocation: "Marrakech & Imlil Valley, High Atlas, Morocco",
  address: {
    street: "Route d'Imlil, Marrakech-Safi",
    city: "Marrakech",
    region: "Marrakech-Safi",
    postalCode: "42152",
    country: "MA",
  },
  social: {
    instagram: "https://instagram.com/moroccowanderers",
  },
  logo: "/images/logo.png",
  ogImage: "/images/gallery/31.jpg",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

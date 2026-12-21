export type TourCategory =
  | "All"
  | "Multi-Day Treks"
  | "Toubkal Summits"
  | "Day Excursions"
  | "Cultural & Family";

export type TourDifficulty = "Easy" | "Moderate" | "Challenging" | "Expedition";

export type DurationBucket = "All" | "1 Day" | "2–3 Days" | "4–6 Days" | "7+ Days";

export interface ItineraryDay {
  day: number;
  title: string;
  elevation?: string;
  walkingTime?: string;
  description: string;
}

export interface Tour {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  editorialOverview: string[];
  durationLabel: string;
  durationDays: number;
  durationBucket: Exclude<DurationBucket, "All">;
  elevation: string;
  difficulty: TourDifficulty;
  groupType: string;
  departure: string;
  startingPriceEur: number;
  categories: Exclude<TourCategory, "All">[];
  primaryCategory: Exclude<TourCategory, "All">;
  badge?: {
    label: string;
    tone: "terracotta" | "olive";
  };
  featured?: boolean;
  coverImageId: string;
  galleryImageIds: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  notIncluded: string[];
  bestSeason: string;
}

export const TOUR_CATEGORIES: TourCategory[] = [
  "All",
  "Multi-Day Treks",
  "Toubkal Summits",
  "Day Excursions",
  "Cultural & Family",
];

export const DURATION_BUCKETS: DurationBucket[] = [
  "All",
  "1 Day",
  "2–3 Days",
  "4–6 Days",
  "7+ Days",
];

export const DIFFICULTY_LEVELS: ("All" | TourDifficulty)[] = [
  "All",
  "Easy",
  "Moderate",
  "Challenging",
  "Expedition",
];

export const TOURS: Tour[] = [
  {
    slug: "2-days-mount-toubkal-ascent",
    title: "2 Days Mount Toubkal Ascent",
    shortTitle: "Mount Toubkal Ascent",
    tagline: "North Africa's highest peak, approached with alpine poise.",
    summary:
      "The classic two-day summit push via Sidi Chamharouch and Refuge du Toubkal to stand atop 4,167 meters at sunrise.",
    editorialOverview: [
      "Departing Marrakech at first light, this focused two-day expedition brings you from the walnut orchards of Imlil to the roof of North Africa. Accompanied by a certified High Atlas mountain guide and dedicated muleteer support, you ascend steadily through the Mizane Valley to the high stone sanctuary of Refuge du Toubkal (3,207m).",
      "Before dawn on day two, headlamps trace a quiet path beneath star-filled skies up the south cirque. As first rose-gold light washes across the Anti-Atlas and the distant edge of the Sahara, you reach the iconic summit pyramid of Jebel Toubkal at 4,167 meters.",
    ],
    durationLabel: "2 Days / 1 Night",
    durationDays: 2,
    durationBucket: "2–3 Days",
    elevation: "4,167m",
    difficulty: "Challenging",
    groupType: "Private or Small Group",
    departure: "Marrakech or Imlil",
    startingPriceEur: 240,
    categories: ["Toubkal Summits", "Multi-Day Treks"],
    primaryCategory: "Toubkal Summits",
    badge: { label: "Best Seller", tone: "terracotta" },
    featured: true,
    coverImageId: "29",
    galleryImageIds: ["29", "13", "14", "28", "09", "07"],
    highlights: [
      "Summit North Africa's highest peak at 4,167m under first alpine light",
      "Private licensed Atlas guide, mountain chef, and mule baggage support",
      "Freshly prepared three-course Moroccan dinners at 3,207m refuge",
      "Seamless round-trip private transfers from your Marrakech riad",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech to Imlil & Ascent to Refuge du Toubkal",
        elevation: "1,740m → 3,207m",
        walkingTime: "5–6 hours",
        description:
          "Private transfer from Marrakech to Imlil (90 mins). Meet your mountain guide and mule team, then follow the Mizane Valley past Aroumd and the whitewashed shrine of Sidi Chamharouch (2,310m) before climbing steadily to Refuge du Toubkal for mint tea and warm evening hospitality.",
      },
      {
        day: 2,
        title: "Toubkal Summit Push & Descent to Imlil",
        elevation: "3,207m → 4,167m → 1,740m",
        walkingTime: "8–9 hours",
        description:
          "Pre-dawn alpine start along the south cirque scree trail to the Tizi n'Toubkal col and final ridge. Celebrate panoramic views from the 4,167m summit, descend to the refuge for a freshly cooked lunch, and return down-valley to Imlil for your private transfer back to Marrakech.",
      },
    ],
    included: [
      "Private return transfers between Marrakech and Imlil",
      "Certified English/French-speaking High Atlas mountain guide",
      "Mule & muleteer support for main luggage up to the refuge",
      "Private mountain cook & all meals on the trek (full board)",
      "Overnight stay at Refuge du Toubkal (or Les Mouflons)",
      "Purified water, trail snacks, and traditional mint tea",
    ],
    notIncluded: [
      "Personal trekking boots, sleeping bag, and technical winter gear (available to rent)",
      "Travel & mountain rescue insurance",
      "Gratuities for your guide and mule team",
    ],
    bestSeason: "April – November (winter crampon ascents Dec – March)",
  },
  {
    slug: "3-days-toubkal-pass-aguelzim",
    title: "3 Days Toubkal Pass from Aguelzim",
    shortTitle: "Toubkal via Aguelzim",
    tagline: "A refined scenic loop via the Azzaden Valley and 3,560m Aguelzim Pass.",
    summary:
      "Trade the out-and-back trail for a gentler acclimatization loop over Tizi Mzik, Azib Tamsoult, and Tizi n'Aguelzim before summiting Toubkal.",
    editorialOverview: [
      "Designed for trekkers seeking superior acclimatization and broader mountain scenery, this three-day circuit weaves through the red-earth Azzaden Valley before climbing across the dramatic Tizi n'Aguelzim pass (3,560m).",
      "Arriving at Refuge du Toubkal from the west offers sweeping perspectives of the massif rarely seen on standard itineraries, setting you up calmly and strongly for summit morning.",
    ],
    durationLabel: "3 Days / 2 Nights",
    durationDays: 3,
    durationBucket: "2–3 Days",
    elevation: "4,167m",
    difficulty: "Challenging",
    groupType: "Private or Small Group",
    departure: "Marrakech or Imlil",
    startingPriceEur: 345,
    categories: ["Toubkal Summits", "Multi-Day Treks"],
    primaryCategory: "Toubkal Summits",
    badge: { label: "Scenic Circuit", tone: "terracotta" },
    featured: true,
    coverImageId: "07",
    galleryImageIds: ["07", "23", "10", "20", "13", "28"],
    highlights: [
      "Superior altitude acclimatization over two iconic High Atlas passes",
      "Overnight in the secluded Azib Tamsoult mountain lodge (2,250m)",
      "Panoramic crossing of Tizi n'Aguelzim (3,560m) with sweeping summit views",
      "Full summit ascent of Mount Toubkal (4,167m) on Day 3",
    ],
    itinerary: [
      {
        day: 1,
        title: "Imlil to Azib Tamsoult via Tizi Mzik Pass",
        elevation: "1,740m → 2,489m → 2,250m",
        walkingTime: "5–6 hours",
        description:
          "Ascend through fragrant juniper slopes to Tizi Mzik Pass (2,489m) for lunch overlooking the Azzaden Valley. Descend softly past the Ighouliden waterfall to the quiet stone refuge of Azib Tamsoult.",
      },
      {
        day: 2,
        title: "Crossing Tizi n'Aguelzim to Refuge du Toubkal",
        elevation: "2,250m → 3,560m → 3,207m",
        walkingTime: "6–7 hours",
        description:
          "Climb steady switchbacks above the tree line to the high mineral crest of Tizi n'Aguelzim (3,560m), gazing straight across at Toubkal's western flanks before descending into the base camp valley.",
      },
      {
        day: 3,
        title: "Mount Toubkal Summit & Return to Marrakech",
        elevation: "3,207m → 4,167m → 1,740m",
        walkingTime: "8–9 hours",
        description:
          "Sunrise summit push to 4,167m via the south cirque, followed by a relaxed lunch at the refuge and full descent through Sidi Chamharouch to Imlil and transfer to Marrakech.",
      },
    ],
    included: [
      "Private Marrakech–Imlil return transfers",
      "Licensed mountain guide, chef, and mule baggage transport",
      "1 night at Azib Tamsoult Lodge + 1 night at Refuge du Toubkal",
      "All freshly cooked meals, purified water, and mountain tea",
    ],
    notIncluded: [
      "Personal hiking gear & sleeping bag",
      "Travel insurance and personal beverages",
      "Tips for local crew",
    ],
    bestSeason: "May – October",
  },
  {
    slug: "4-days-ouanoukrim-toubkal",
    title: "4 Days Ouanoukrim & Toubkal",
    shortTitle: "Ouanoukrim & Toubkal",
    tagline: "Conquer Morocco's two highest 4,000-meter massifs in one alpine journey.",
    summary:
      "A rewarding twin-peak expedition combining Mount Toubkal (4,167m) with the dramatic twin granite spires of Ouanoukrim — Timesguida (4,089m) and Ras (4,083m).",
    editorialOverview: [
      "For seasoned mountain travelers wanting more than a single summit, pairing Jebel Toubkal with its rugged neighbor Ouanoukrim delivers the finest high-alpine trekking in North Africa.",
      "Across four unhurried days, you ascend through quiet Berber valleys, acclimatize over high cols, scramble lightly up the twin 4,000m summits of Ouanoukrim, and finish atop Mount Toubkal with deep alpine confidence.",
    ],
    durationLabel: "4 Days / 3 Nights",
    durationDays: 4,
    durationBucket: "4–6 Days",
    elevation: "4,167m & 4,089m",
    difficulty: "Expedition",
    groupType: "Private Alpine Trek",
    departure: "Marrakech or Imlil",
    startingPriceEur: 460,
    categories: ["Toubkal Summits", "Multi-Day Treks"],
    primaryCategory: "Toubkal Summits",
    badge: { label: "Twin 4,000m Peaks", tone: "terracotta" },
    coverImageId: "25",
    galleryImageIds: ["25", "29", "24", "14", "09", "23"],
    highlights: [
      "Bag three 4,000m+ peaks: Toubkal, Timesguida, and Ras Ouanoukrim",
      "Unhurried two-night alpine base at Refuge du Toubkal for peak conditioning",
      "Exhilarating hands-on ridge scrambling with an experienced mountain guide",
      "Panoramic views across the Sahara plains and central High Atlas",
    ],
    itinerary: [
      {
        day: 1,
        title: "Imlil to Azib Tamsoult via Tizi Mzik",
        elevation: "1,740m → 2,250m",
        walkingTime: "5 hours",
        description:
          "Begin with an acclimatization traverse over Tizi Mzik into the luminous red cliffs of the Azzaden Valley, spending the night at Azib Tamsoult.",
      },
      {
        day: 2,
        title: "Tizi n'Aguelzim to Refuge du Toubkal",
        elevation: "2,250m → 3,560m → 3,207m",
        walkingTime: "6 hours",
        description:
          "Cross the dramatic 3,560m Aguelzim Pass into the heart of the Toubkal massif and settle into high-altitude camp at 3,207m.",
      },
      {
        day: 3,
        title: "Twin Summits of Ouanoukrim (Timesguida & Ras)",
        elevation: "3,207m → 4,089m → 3,207m",
        walkingTime: "6–7 hours",
        description:
          "Climb to the Tizi n'Ouagane pass and enjoy easy Grade I scrambling to link both Ras (4,083m) and Timesguida (4,089m) before returning to the refuge for rest.",
      },
      {
        day: 4,
        title: "Mount Toubkal Summit & Descent to Marrakech",
        elevation: "3,207m → 4,167m → 1,740m",
        walkingTime: "8–9 hours",
        description:
          "Well-acclimatized sunrise ascent of Mount Toubkal (4,167m), celebratory lunch at base camp, and descent to Imlil for private transfer to Marrakech.",
      },
    ],
    included: [
      "Private Marrakech return transfers",
      "Senior certified High Atlas alpine guide",
      "Muleteers, luggage support, and dedicated trek chef",
      "3 nights mountain lodges/refuges & full-board freshly cooked dining",
    ],
    notIncluded: [
      "Personal mountaineering equipment & sleeping bag",
      "Travel & altitude insurance",
      "Crew gratuities",
    ],
    bestSeason: "May – October",
  },
  {
    slug: "6-days-toubkal-lac-difni",
    title: "6 Days Toubkal to Lac d'Ifni",
    shortTitle: "Toubkal to Lac d'Ifni",
    tagline: "From the 4,167m summit down to the emerald alpine sanctuary of Lake Ifni.",
    summary:
      "Morocco's most poetic high-altitude traverse, uniting the summit of Mount Toubkal with the secluded turquoise waters of Lac d'Ifni.",
    editorialOverview: [
      "Few treks in the Mediterranean world rival the contrast of the Toubkal–Lac d'Ifni circuit. After standing atop North Africa's highest mountain, your trail drops southward toward the sun-warmed desert side of the High Atlas.",
      "Cradled at 2,295 meters beneath towering terracotta peaks, Lac d'Ifni is Morocco's largest natural alpine lake—an unforgettable place to swim in crisp mountain waters and sleep beside starlit stone shores before looping north through remote Berber hamlets.",
    ],
    durationLabel: "6 Days / 5 Nights",
    durationDays: 6,
    durationBucket: "4–6 Days",
    elevation: "4,167m",
    difficulty: "Challenging",
    groupType: "Private Guided Circuit",
    departure: "Marrakech or Imlil",
    startingPriceEur: 690,
    categories: ["Toubkal Summits", "Multi-Day Treks"],
    primaryCategory: "Toubkal Summits",
    badge: { label: "Signature Traverse", tone: "terracotta" },
    featured: true,
    coverImageId: "34",
    galleryImageIds: ["34", "29", "12", "20", "10", "14"],
    highlights: [
      "Summit Mount Toubkal (4,167m) and cross the remote Tizi n'Ouanoums (3,664m)",
      "Lakeside camping & refreshing alpine swim at turquoise Lac d'Ifni (2,295m)",
      "Traverse untouched southern Berber villages of Amsouzart and Tissaldai",
      "Full expedition cook, mules, and curated guesthouse & bivouac comfort",
    ],
    itinerary: [
      {
        day: 1,
        title: "Imlil to Azib Tamsoult via Tizi Mzik",
        elevation: "1,740m → 2,250m",
        walkingTime: "5–6 hours",
        description:
          "Leave Imlil across Tizi Mzik into the juniper-scented Azzaden Valley and rest overnight at Azib Tamsoult.",
      },
      {
        day: 2,
        title: "Tizi n'Aguelzim to Refuge du Toubkal",
        elevation: "2,250m → 3,560m → 3,207m",
        walkingTime: "6 hours",
        description:
          "Ascend the scenic Aguelzim pass for commanding massif panoramas before arriving at Refuge du Toubkal.",
      },
      {
        day: 3,
        title: "Mount Toubkal Summit Day",
        elevation: "3,207m → 4,167m → 3,207m",
        walkingTime: "6 hours",
        description:
          "Early morning summit of Mount Toubkal followed by an unhurried afternoon resting at the refuge.",
      },
      {
        day: 4,
        title: "Tizi n'Ouanoums Pass to Lac d'Ifni",
        elevation: "3,207m → 3,664m → 2,295m",
        walkingTime: "6–7 hours",
        description:
          "Cross the dramatic high saddle of Tizi n'Ouanoums and descend long stone switchbacks to the emerald waters of Lac d'Ifni for a magical lakeside evening.",
      },
      {
        day: 5,
        title: "Lac d'Ifni to Amsouzart & Imhilene Villages",
        elevation: "2,295m → 1,740m",
        walkingTime: "5 hours",
        description:
          "Morning coffee by the lake before strolling past walnut groves and earthen southern Berber villages to a welcoming family gîte.",
      },
      {
        day: 6,
        title: "Tizi n'Likemt or Tizi n'Ouraine Return to Marrakech",
        elevation: "1,740m → Marrakech",
        walkingTime: "4–5 hours",
        description:
          "Final scenic mountain walk through quiet terraced valleys before meeting your private driver for the scenic return drive to Marrakech.",
      },
    ],
    included: [
      "All private ground transfers from and to Marrakech",
      "Certified mountain guide, expedition cook, and mule team",
      "Refuges, boutique village gîtes, and quality lakeside camp setup",
      "Full-board Moroccan cuisine, purified water, and afternoon mint tea",
    ],
    notIncluded: [
      "Personal trekking kit & sleeping bag",
      "Travel insurance",
      "Personal expenses & crew tips",
    ],
    bestSeason: "May – October",
  },
  {
    slug: "5-days-berber-valleys-tour",
    title: "5 Days Berber Valleys Tour",
    shortTitle: "Berber Valleys Tour",
    tagline: "Slow luxury trekking through Azzaden, Imlil, and the timeless Imnane Valley.",
    summary:
      "An immersive five-day village-to-village journey weaving across lush terraced valleys, red-earth kasbahs, and high panoramic cols without extreme altitude.",
    editorialOverview: [
      "Crafted for travelers who love rich cultural rhythm as much as mountain horizons, the 5 Days Berber Valleys Tour traces centuries-old mule paths linking the High Atlas's three most enchanting valleys: Imnane, Imlil, and Azzaden.",
      "Each evening ends on a sun-warmed guesthouse terrace with aromatic tagines, fresh bread baked in clay ovens, and warm Amazigh hospitality beneath quiet mountain skies.",
    ],
    durationLabel: "5 Days / 4 Nights",
    durationDays: 5,
    durationBucket: "4–6 Days",
    elevation: "2,489m",
    difficulty: "Moderate",
    groupType: "Private or Small Group",
    departure: "Marrakech",
    startingPriceEur: 540,
    categories: ["Multi-Day Treks", "Cultural & Family"],
    primaryCategory: "Multi-Day Treks",
    badge: { label: "Cultural Favorite", tone: "olive" },
    featured: true,
    coverImageId: "30",
    galleryImageIds: ["30", "32", "33", "21", "08", "17", "27"],
    highlights: [
      "Link three iconic valleys—Imnane, Imlil, and Azzaden—at an unhurried pace",
      "Handpicked boutique Berber guesthouses with panoramic valley terraces",
      "Walk past ancient walnut groves, irrigation canals, and stone villages",
      "Ideal elevation profile under 2,500m suitable for active travelers and families",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech to Imi Oughlad & Tiziane",
        elevation: "1,400m → 1,750m",
        walkingTime: "4–5 hours",
        description:
          "Transfer from Marrakech into the foothills and cross Tizi n'Tacht (2,000m) for lunch overlooking crimson juniper hills before descending to the tranquil hamlet of Tiziane.",
      },
      {
        day: 2,
        title: "Azzaden Valley to Tizi Oussem",
        elevation: "1,750m → 1,850m",
        walkingTime: "5 hours",
        description:
          "Follow the river through golden poplar groves and ochre mud-brick villages, stopping for mint tea with local artisans before reaching Tizi Oussem.",
      },
      {
        day: 3,
        title: "Tizi Oussem to Imlil via Tizi Mzik Pass",
        elevation: "1,850m → 2,489m → 1,740m",
        walkingTime: "5–6 hours",
        description:
          "Climb through fragrant pine forests to Tizi Mzik Pass for breathtaking views of Toubkal's peaks, then descend to a refined mountain riad in Imlil.",
      },
      {
        day: 4,
        title: "Imlil to Tachdirt in the Imnane Valley",
        elevation: "1,740m → 2,279m → 2,314m",
        walkingTime: "5 hours",
        description:
          "Cross Tizi n'Tamatert pass into the timeless stone amphitheater of the Imnane Valley, home to Morocco's highest permanently inhabited villages.",
      },
      {
        day: 5,
        title: "Imnane Valley Walk & Return to Marrakech",
        elevation: "2,314m → 1,500m",
        walkingTime: "4 hours",
        description:
          "Wander down-valley past terraced apple orchards and Ikkiss village, sharing a farewell mountain lunch before your private drive back to Marrakech.",
      },
    ],
    included: [
      "Private door-to-door Marrakech transfers",
      "Licensed Berber mountain guide & mule luggage transfer",
      "4 nights in curated village guesthouses & boutique lodges",
      "All breakfasts, trail picnics, afternoon mint teas, and home-cooked dinners",
    ],
    notIncluded: [
      "Personal hiking apparel",
      "Travel insurance",
      "Gratuities for guide and muleteer",
    ],
    bestSeason: "Year-round (peak beauty March – June & Sept – Nov)",
  },
  {
    slug: "10-days-grand-atlas-expedition",
    title: "10 Days Grand Atlas Expedition",
    shortTitle: "Grand Atlas Expedition",
    tagline: "The definitive deep-mountain crossing across Morocco's remotest passes and peaks.",
    summary:
      "Our flagship ten-day High Atlas odyssey linking ancient shepherd plateaus, Toubkal (4,167m), Lac d'Ifni, and untouched alpine valleys.",
    editorialOverview: [
      "Reserved for travelers who wish to disappear completely into the grandeur of the High Atlas, the 10 Days Grand Atlas Expedition is a masterwork of Moroccan mountain travel.",
      "Over ten extraordinary days, you traverse from the lush northern foothills across high alpine passes above 3,600 meters, summit Mount Toubkal, rest beside the turquoise waters of Lac d'Ifni, and explore isolated valleys where mountain hospitality has remained unchanged for generations.",
    ],
    durationLabel: "10 Days / 9 Nights",
    durationDays: 10,
    durationBucket: "7+ Days",
    elevation: "4,167m",
    difficulty: "Expedition",
    groupType: "Bespoke Private Expedition",
    departure: "Marrakech",
    startingPriceEur: 1290,
    categories: ["Toubkal Summits", "Multi-Day Treks"],
    primaryCategory: "Multi-Day Treks",
    badge: { label: "Flagship Expedition", tone: "terracotta" },
    featured: true,
    coverImageId: "31",
    galleryImageIds: ["31", "24", "34", "25", "23", "07", "29"],
    highlights: [
      "Complete 360-degree Grand Circuit of the Toubkal Massif & remote passes",
      "Includes Mount Toubkal (4,167m), Lac d'Ifni, and the Oukaïmeden plateau",
      "Dedicated expedition team: senior guide, mountain chef, and mule caravan",
      "Tailor-made pacing with curated boutique lodges and luxury camp nights",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech to Imi Oughlad & Azzaden Foothills",
        elevation: "1,400m → 1,750m",
        walkingTime: "4–5 hours",
        description:
          "Gentle warm-up walk across red-clay ridges into the lower Azzaden Valley with overnight at a panoramic mountain lodge.",
      },
      {
        day: 2,
        title: "Azzaden Valley to Azib Tamsoult",
        elevation: "1,750m → 2,250m",
        walkingTime: "5 hours",
        description:
          "Ascend beside cedar forests and cascading waterfalls to high summer shepherd pastures at Azib Tamsoult.",
      },
      {
        day: 3,
        title: "Tizi n'Aguelzim to Refuge du Toubkal",
        elevation: "2,250m → 3,560m → 3,207m",
        walkingTime: "6 hours",
        description:
          "Spectacular high-altitude traverse over Aguelzim Pass into the heart of the Toubkal massif.",
      },
      {
        day: 4,
        title: "Mount Toubkal Summit (4,167m)",
        elevation: "3,207m → 4,167m → 3,207m",
        walkingTime: "6–7 hours",
        description:
          "Dawn ascent to the highest summit in North Africa with optional ridge exploration and restorative afternoon at base camp.",
      },
      {
        day: 5,
        title: "Tizi n'Ouanoums Pass to Lac d'Ifni",
        elevation: "3,207m → 3,664m → 2,295m",
        walkingTime: "6–7 hours",
        description:
          "Cross the dramatic southern watershed down to the serene alpine lake of Lac d'Ifni.",
      },
      {
        day: 6,
        title: "Rest Morning at Lac d'Ifni & Walk to Amsouzart",
        elevation: "2,295m → 1,740m",
        walkingTime: "3–4 hours",
        description:
          "Slow lakeside morning before strolling down into the lush terraced oasis of Amsouzart.",
      },
      {
        day: 7,
        title: "Amsouzart to Azib Likemt",
        elevation: "1,740m → 2,600m",
        walkingTime: "6 hours",
        description:
          "Venture deep into wild eastern pastures beneath towering ochre rock walls to camp at Azib Likemt.",
      },
      {
        day: 8,
        title: "Tizi n'Likemt (3,555m) to Tachdirt",
        elevation: "2,600m → 3,555m → 2,314m",
        walkingTime: "6–7 hours",
        description:
          "Cross one of the High Atlas's grandest passes with sweeping 360-degree peak views before descending to Tachdirt.",
      },
      {
        day: 9,
        title: "Tachdirt to Oukaïmeden & Tizi n'Eddi",
        elevation: "2,314m → 2,928m → 2,600m",
        walkingTime: "5–6 hours",
        description:
          "Explore prehistoric Berber rock carvings and the wide alpine skies of the Oukaïmeden plateau.",
      },
      {
        day: 10,
        title: "Final Valley Descent & Private Transfer to Marrakech",
        elevation: "2,600m → 1,740m",
        walkingTime: "4 hours",
        description:
          "Descend through quiet pine valleys to a celebratory farewell lunch before returning to Marrakech in private comfort.",
      },
    ],
    included: [
      "Private Marrakech round-trip transfers & expedition logistics",
      "Senior certified Atlas guide, private trek chef, and full mule support",
      "9 nights combining boutique guesthouses, mountain refuges, and full-service camps",
      "All gourmet camp meals, purified drinking water, and daily mint tea rituals",
    ],
    notIncluded: [
      "Personal trekking kit & sleeping bag",
      "Comprehensive travel & high-altitude insurance",
      "Gratuities for your expedition team",
    ],
    bestSeason: "May – October",
  },
  {
    slug: "1-day-imlil-excursion",
    title: "1 Day Imlil Excursion",
    shortTitle: "Imlil Day Excursion",
    tagline: "Walnut groves, village paths, and warm mint tea beneath Toubkal's peaks.",
    summary:
      "An effortless one-day escape from Marrakech into the heart of Imlil for a guided Berber village walk, waterfall visit, and terraced mountain lunch.",
    editorialOverview: [
      "Just ninety minutes from the vibrant medina of Marrakech, the mountain air cools and the peaks of the High Atlas rise dramatically above Imlil.",
      "With your local guide, wander shaded orchard paths past Aroumd village and gentle cascades before settling onto a sunlit Berber terrace for freshly poured mint tea and a slow-cooked seasonal tagine.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "1,950m",
    difficulty: "Easy",
    groupType: "Private Day Trip",
    departure: "Marrakech",
    startingPriceEur: 85,
    categories: ["Day Excursions", "Cultural & Family"],
    primaryCategory: "Day Excursions",
    badge: { label: "Day Trip · Easy", tone: "olive" },
    featured: true,
    coverImageId: "01",
    galleryImageIds: ["01", "03", "18", "30", "15"],
    highlights: [
      "Scenic 90-minute private transfer through Asni and the Moulay Brahim gorge",
      "Gentle 2–3 hour guided walk through Aroumd, orchards, and Imlil waterfall",
      "Traditional mint tea and home-cooked Berber lunch on a panoramic terrace",
      "Fully flexible pacing tailored for couples, photographers, and families",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Imlil Valley Walk → Berber Lunch → Marrakech",
        elevation: "1,740m → 1,950m",
        walkingTime: "2.5–3.5 hours (flexible)",
        description:
          "Morning pickup from your Marrakech hotel or riad. Arrive in Imlil for fresh mint tea, walk gently along shaded walnut paths to the waterfall and historic stone village of Aroumd, savor a relaxed rooftop lunch overlooking Mount Toubkal, and return to Marrakech by late afternoon.",
      },
    ],
    included: [
      "Private air-conditioned round-trip transfer from Marrakech",
      "Licensed local Berber mountain guide",
      "Traditional Berber lunch & mint tea on a scenic terrace",
      "Bottled spring water",
    ],
    notIncluded: [
      "Personal purchases or optional camel ride along the foothills",
      "Gratuities",
    ],
    bestSeason: "Year-round",
  },
  {
    slug: "2-days-azzaden-imnane-villages",
    title: "2 Days Azzaden & Imnane Villages",
    shortTitle: "Azzaden & Imnane",
    tagline: "Two dramatic High Atlas valleys connected by an overnight mountain sanctuary.",
    summary:
      "A rich overnight immersion linking the ochre villages of Azzaden with the dramatic stone amphitheater of the Imnane Valley.",
    editorialOverview: [
      "Ideal for travelers with two days to spare from Marrakech who prefer cultural immersion and dramatic scenery over summit fever.",
      "You traverse between two contrasting High Atlas valleys—from golden poplar streams and red-clay hamlets in Azzaden to the crisp alpine terraces of Imnane—staying overnight in a warm, family-run Berber lodge.",
    ],
    durationLabel: "2 Days / 1 Night",
    durationDays: 2,
    durationBucket: "2–3 Days",
    elevation: "2,489m",
    difficulty: "Moderate",
    groupType: "Private Overnight Trek",
    departure: "Marrakech",
    startingPriceEur: 215,
    categories: ["Multi-Day Treks", "Day Excursions"],
    primaryCategory: "Multi-Day Treks",
    badge: { label: "2-Day Escape", tone: "olive" },
    coverImageId: "32",
    galleryImageIds: ["32", "02", "21", "27", "17", "33"],
    highlights: [
      "Experience two distinct High Atlas valleys in a single curated weekend",
      "Cross scenic Tizi Mzik (2,489m) and Tizi n'Tamatert (2,279m) passes",
      "Overnight stay in an intimate Berber mountain guesthouse with sunset terrace",
      "Mule luggage transfer so you hike light with only a daypack",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech to Imlil & Azzaden Valley Villages",
        elevation: "1,740m → 2,489m → 1,850m",
        walkingTime: "5 hours",
        description:
          "Transfer to Imlil and hike across Tizi Mzik into the red-ochre Azzaden Valley, visiting Tizi Oussem before settling into your mountain lodge for sunset tea and dinner.",
      },
      {
        day: 2,
        title: "Traverse to Imnane Valley & Return to Marrakech",
        elevation: "1,850m → 2,279m → 1,740m",
        walkingTime: "5 hours",
        description:
          "Follow high scenic balconies across to the Imnane Valley and Tamatert village, enjoying a leisurely terrace lunch before your private transfer back to Marrakech.",
      },
    ],
    included: [
      "Private Marrakech return transfers",
      "Certified Berber guide & mule luggage transfer",
      "1 night boutique Berber village guesthouse",
      "All meals, mint tea, and purified drinking water",
    ],
    notIncluded: [
      "Personal trekking equipment",
      "Travel insurance & gratuities",
    ],
    bestSeason: "Year-round",
  },
  {
    slug: "1-day-tizi-mzik-pass",
    title: "1 Day Tizi Mzik Pass",
    shortTitle: "Tizi Mzik Pass",
    tagline: "Sweeping ridge vistas bridging Imlil and the luminous Azzaden Valley.",
    summary:
      "The finest one-day ridge hike in the High Atlas, climbing smoothly to 2,489 meters for panoramic views over two dramatic valleys.",
    editorialOverview: [
      "If you have only one day to hike in the High Atlas and crave a true mountain crest experience, Tizi Mzik Pass is unmatched.",
      "Rising steadily from Imlil through fragrant juniper and walnut groves, the trail opens suddenly at 2,489 meters onto a grand amphitheater of red cliffs, distant snow peaks, and the winding ribbon of the Azzaden Valley below.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "2,489m",
    difficulty: "Moderate",
    groupType: "Private Day Hike",
    departure: "Marrakech or Imlil",
    startingPriceEur: 95,
    categories: ["Day Excursions"],
    primaryCategory: "Day Excursions",
    badge: { label: "Panoramic Hike", tone: "olive" },
    coverImageId: "05",
    galleryImageIds: ["05", "02", "08", "33", "18"],
    highlights: [
      "Reach 2,489m altitude with commanding views of Toubkal and Azzaden",
      "Freshly brewed mint tea and seasonal mountain picnic at the pass",
      "Well-paced 4–5 hour trail ideal for active day hikers",
      "Private round-trip chauffeur service from Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Imlil → Tizi Mzik Pass (2,489m) → Marrakech",
        elevation: "1,740m → 2,489m → 1,740m",
        walkingTime: "4.5–5 hours",
        description:
          "Morning transfer from Marrakech to Imlil. Hike steadily past Mzik village through aromatic juniper slopes to Tizi Mzik Pass for panoramic views and a fresh picnic lunch before descending via scenic forest trails.",
      },
    ],
    included: [
      "Private Marrakech round-trip transfers",
      "Licensed High Atlas mountain guide",
      "Fresh mountain lunch & mint tea",
      "Spring water & trail snacks",
    ],
    notIncluded: [
      "Personal hiking boots and poles",
      "Gratuities",
    ],
    bestSeason: "March – November",
  },
  {
    slug: "1-day-toudja-talamrout",
    title: "1 Day Toudja & Talamrout",
    shortTitle: "Toudja & Talamrout",
    tagline: "Quiet ridges and untouched trails far from the main footpaths.",
    summary:
      "An off-the-beaten-path full-day ridge and valley traverse designed for hikers seeking pure mountain solitude.",
    editorialOverview: [
      "Stepping away from well-trodden routes, the Toudja & Talamrout day hike leads you along airy pastoral ridges where shepherds still tend flocks beneath soaring eagles.",
      "With vast views stretching back toward the Haouz plain and inward toward the 4,000-meter wall of the High Atlas, this route rewards curious travelers with rare stillness.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "2,620m",
    difficulty: "Moderate",
    groupType: "Private Day Hike",
    departure: "Marrakech or Imlil",
    startingPriceEur: 105,
    categories: ["Day Excursions"],
    primaryCategory: "Day Excursions",
    badge: { label: "Hidden Trail", tone: "olive" },
    coverImageId: "19",
    galleryImageIds: ["19", "06", "08", "05", "27"],
    highlights: [
      "Quiet off-the-beaten-path ridge lines with minimal foot traffic",
      "360-degree views of Mount Toubkal, the Kik Plateau, and Berber hamlets",
      "Field-prepared picnic lunch in a tranquil alpine meadow",
      "Led by a local guide born in the surrounding High Atlas valleys",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Toudja Trailhead → Talamrout Ridge → Marrakech",
        elevation: "1,750m → 2,620m → 1,750m",
        walkingTime: "5 hours",
        description:
          "Morning transfer into the High Atlas foothills. Ascend steadily along quiet goat trails to the sweeping ridge of Talamrout, savor a picnic lunch overlooking rolling clouds and peaks, and loop back down through serene Berber villages.",
      },
    ],
    included: [
      "Private return transfers from Marrakech",
      "Licensed Atlas mountain guide",
      "Artisanal mountain picnic lunch & mint tea",
      "Purified water",
    ],
    notIncluded: [
      "Personal hiking gear",
      "Gratuities",
    ],
    bestSeason: "March – November",
  },
  {
    slug: "1-day-chamharouch-pilgrimage-walk",
    title: "1 Day Chamharouch Pilgrimage Walk",
    shortTitle: "Chamharouch Walk",
    tagline: "Follow the historic mountain trail to the whitewashed shrine beneath Toubkal.",
    summary:
      "A soul-stirring day walk tracing the upper Mizane Valley to the storied white boulder shrine of Sidi Chamharouch at 2,310 meters.",
    editorialOverview: [
      "Long before mountaineers arrived in the High Atlas, Moroccan pilgrims walked the winding rocky path from Imlil to Sidi Chamharouch—a dramatic cluster of stone teahouses built around a luminous whitewashed marabout beside a mountain torrent.",
      "This full-day walk captures the spiritual and geological heart of Toubkal National Park, allowing you to experience the famous approach route in a single unhurried day.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "2,310m",
    difficulty: "Moderate",
    groupType: "Private Day Walk",
    departure: "Marrakech or Imlil",
    startingPriceEur: 95,
    categories: ["Day Excursions", "Cultural & Family"],
    primaryCategory: "Day Excursions",
    badge: { label: "Heritage Trail", tone: "olive" },
    coverImageId: "26",
    galleryImageIds: ["26", "22", "09", "01", "18"],
    highlights: [
      "Walk the iconic lower Toubkal trail without an overnight stay",
      "Discover the legends and mountain architecture of Sidi Chamharouch (2,310m)",
      "Pause for freshly squeezed orange juice and mint tea under reed verandas",
      "Dramatic close-up perspectives of Mount Toubkal's towering glacial valleys",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Imlil → Aroumd → Sidi Chamharouch (2,310m)",
        elevation: "1,740m → 2,310m → 1,740m",
        walkingTime: "4.5 hours",
        description:
          "Transfer from Marrakech to Imlil and walk past Aroumd across the stony Mizane riverbed. Climb steadily along mule trails to the whitewashed shrine of Sidi Chamharouch for riverside lunch and mountain tea before a gentle afternoon return.",
      },
    ],
    included: [
      "Private Marrakech round-trip transfers",
      "Certified local cultural & mountain guide",
      "Riverside Berber lunch & mint tea",
      "Spring water",
    ],
    notIncluded: [
      "Personal expenses & gratuities",
    ],
    bestSeason: "Year-round",
  },
  {
    slug: "ourika-valley-escape",
    title: "Ourika Valley Escape",
    shortTitle: "Ourika Valley Escape",
    tagline: "Lush riverbanks, canyon waterfalls, and cool Atlas foothills just outside Marrakech.",
    summary:
      "A restorative day escape following the Ourika River to scenic canyon waterfalls, saffron gardens, and riverside dining in the foothills.",
    editorialOverview: [
      "When Marrakech warms under the midday sun, the lush Ourika Valley offers an immediate sanctuary of rushing alpine water, shaded poplars, and cool red-cliff canyons.",
      "Your private guide leads you away from the busiest viewpoints along quieter footpath climbs to refreshing waterfalls before an unhurried riverside lunch beneath the peaks.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "1,500m",
    difficulty: "Easy",
    groupType: "Private Day Trip",
    departure: "Marrakech",
    startingPriceEur: 80,
    categories: ["Day Excursions", "Cultural & Family"],
    primaryCategory: "Day Excursions",
    badge: { label: "Day Trip · Easy", tone: "olive" },
    coverImageId: "15",
    galleryImageIds: ["15", "16", "01", "33", "12"],
    highlights: [
      "Guided hike to the cool cascading waterfalls of Setti Fatma & Ourika canyons",
      "Optional visit to an organic aromatic & saffron garden in the foothills",
      "Unhurried riverside lunch shaded by weeping willows and poplars",
      "Only 60 minutes from Marrakech—effortless luxury day escape",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Ourika Valley → Canyon Waterfalls → Marrakech",
        elevation: "900m → 1,500m",
        walkingTime: "2–3 hours (relaxed)",
        description:
          "Morning private pickup from Marrakech. Follow the winding Ourika River past Berber hillside villages to Setti Fatma, hike with your local mountain guide to the scenic upper cascades, and unwind over a leisurely riverside lunch before returning to Marrakech.",
      },
    ],
    included: [
      "Private chauffeur-driven transfer from Marrakech",
      "Licensed local mountain guide for the waterfall hike",
      "Riverside traditional lunch & mint tea",
      "Bottled spring water",
    ],
    notIncluded: [
      "Optional garden entry fees & personal purchases",
      "Gratuities",
    ],
    bestSeason: "Year-round",
  },
  {
    slug: "sky-tour-oukaimeden",
    title: "Sky Tour in Oukaïmeden",
    shortTitle: "Oukaïmeden Sky Tour",
    tagline: "Wide alpine horizons, prehistoric carvings, and crisp mountain air at 2,600 meters.",
    summary:
      "Ascend by scenic mountain road to Morocco's highest alpine plateau for crisp ridge walks, Bronze Age petroglyphs, and sweeping sky-high panoramas.",
    editorialOverview: [
      "Perched at 2,600 meters above sea level, the Oukaïmeden plateau feels worlds apart—a luminous high-altitude amphitheater of open skies, crisp air, and ancient rock carvings etched by shepherds over 3,000 years ago.",
      "Our Sky Tour blends a scenic alpine drive with a guided high-plateau walk to panoramic ridgelines overlooking both the Toubkal massif and the far-off plains of Marrakech.",
    ],
    durationLabel: "1 Day (Full Day)",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "2,650m",
    difficulty: "Easy",
    groupType: "Private Scenic Tour",
    departure: "Marrakech",
    startingPriceEur: 110,
    categories: ["Day Excursions"],
    primaryCategory: "Day Excursions",
    badge: { label: "High Plateau", tone: "olive" },
    coverImageId: "11",
    galleryImageIds: ["11", "06", "24", "31", "19"],
    highlights: [
      "Effortless ascent to 2,600m+ alpine scenery with sweeping mountain panoramas",
      "Guided discovery of ancient Bronze Age Berber petroglyphs",
      "Gentle ridge walk tailored to your energy level and photography stops",
      "Warm alpine lunch with unobstructed views of the High Atlas crest",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Oukaïmeden Plateau (2,600m) → Ridge Walk → Marrakech",
        elevation: "2,600m → 2,750m",
        walkingTime: "2–3 hours (flexible)",
        description:
          "Scenic morning drive winding up through the Ourika foothills onto the high alpine plateau of Oukaïmeden. Explore prehistoric rock engravings, stroll across wide panoramic meadows with your guide, enjoy a serene mountain lunch, and descend through golden afternoon light.",
      },
    ],
    included: [
      "Private vehicle & driver from Marrakech",
      "Local High Atlas guide",
      "Mountain lunch & traditional mint tea",
      "Bottled spring water",
    ],
    notIncluded: [
      "Optional seasonal ski/chairlift passes",
      "Gratuities",
    ],
    bestSeason: "Year-round (snowy alpine scenery Jan – March; wildflowers May – June)",
  },
  {
    slug: "lunch-with-a-berber-family",
    title: "Lunch with a Berber Family & Mint Tea",
    shortTitle: "Berber Family Lunch",
    tagline: "Authentic Amazigh warmth, slow-cooked clay-pot tagine, and quiet Atlas views.",
    summary:
      "Step inside a traditional earthen Berber home in the High Atlas foothills for ceremonial mint tea, warm bread baking, and a heartfelt home-hosted lunch.",
    editorialOverview: [
      "True luxury in the High Atlas is measured in human warmth. Far from tourist dining halls, we invite you as an honored guest into the private mountain home of a local Amazigh family we have worked alongside for years.",
      "Begin on a sunlit terrace overlooking terraced walnut orchards with freshly brewed Moroccan mint tea and homemade olive oil, learn the subtle rhythms of mountain hospitality, and share a multi-course lunch cooked slowly over wood embers.",
    ],
    durationLabel: "Half Day / 1 Day",
    durationDays: 1,
    durationBucket: "1 Day",
    elevation: "1,750m",
    difficulty: "Easy",
    groupType: "Private Cultural Experience",
    departure: "Marrakech or Imlil",
    startingPriceEur: 75,
    categories: ["Cultural & Family", "Day Excursions"],
    primaryCategory: "Cultural & Family",
    badge: { label: "Cultural · Easy", tone: "olive" },
    featured: true,
    coverImageId: "21",
    galleryImageIds: ["21", "22", "18", "04", "03", "30"],
    highlights: [
      "Warm, genuine welcome inside a private Berber family home in the Atlas",
      "Ceremonial mint tea pouring, fresh tafarnout flatbread, and seasonal tagine",
      "Optional gentle 45-minute village stroll through orchards and terraced lanes",
      "Thoughtful cultural exchange supporting local mountain families directly",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Atlas Foothills Village → Home-Hosted Lunch & Mint Tea",
        elevation: "1,750m",
        walkingTime: "Optional 45-min village stroll",
        description:
          "Private transfer from Marrakech into the tranquil valleys of the High Atlas. Take a gentle guided stroll through terraced village lanes before being welcomed onto your host family's terrace for mint tea, culinary storytelling, and a deeply memorable homemade Berber lunch.",
      },
    ],
    included: [
      "Private round-trip transfers from Marrakech",
      "English/French-speaking local Berber host & translator",
      "Full homemade multi-course Berber lunch, seasonal fruit, and mint tea ceremony",
      "Optional gentle guided village walk",
    ],
    notIncluded: [
      "Personal purchases",
      "Optional gratuities for the host family",
    ],
    bestSeason: "Year-round",
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return TOURS.find((tour) => tour.slug === slug);
}

export function getRelatedTours(currentSlug: string, limit = 3): Tour[] {
  const current = getTourBySlug(currentSlug);
  if (!current) return TOURS.slice(0, limit);
  const sameCategory = TOURS.filter(
    (t) =>
      t.slug !== currentSlug &&
      t.categories.some((c) => current.categories.includes(c))
  );
  const others = TOURS.filter(
    (t) => t.slug !== currentSlug && !sameCategory.includes(t)
  );
  return [...sameCategory, ...others].slice(0, limit);
}

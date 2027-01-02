import { SITE_URL } from "@/lib/seo";
import { monthHours } from "../../supabase/functions/_shared/specialHours";
import { specialHoursSchema, specialHoursText, upcomingSpecialHours } from "./specialHours";
import { siteToday } from "./twelveDays";

// Ocean Beach keeps its own hours in some months (MONTH_HOURS in the shared file).
// Every page reads OB hours from here, so nothing is typed by hand.
const OB_MONTH = monthHours("ocean-beach", siteToday());
export const obHours = OB_MONTH
  ? {
      full: `${OB_MONTH.month} hours: Tuesday 12pm to 6pm, Wednesday 3pm to 8pm, Thursday to Sunday 12pm to 6pm. Closed Monday.`,
      short: `Tue 12pm-6pm, Wed 3pm-8pm, Thu-Sun 12pm-6pm in ${OB_MONTH.month}`,
      line: `Tue 12pm to 6pm, Wed 3pm to 8pm, Thu to Sun 12pm to 6pm in ${OB_MONTH.month}`,
      wednesday: "currently 3pm to 8pm",
    }
  : {
      full: "Open Wednesday 3pm to 8pm, Thursday to Sunday 12pm to 6pm. Closed Monday and Tuesday.",
      short: "Wed 3pm-8pm, Thu-Sun 12pm-6pm",
      line: "Wed 3pm to 8pm, Thu to Sun 12pm to 6pm",
      wednesday: "currently 3pm to 8pm",
    };

// The three Monday Morning locations you can visit. One source of truth for the
// Find Us hub, the per-location pages (/locations/:slug), and each location's
// own LocalBusiness / Brewery JSON-LD (so each ranks for its own local search).

export interface LocationHours {
  days: string;
  time: string;
  special?: boolean;
}

export interface LocationSchemaHours {
  days: string[];
  opens: string;
  closes: string;
}

export interface OwnedLocation {
  slug: string;
  name: string; // "Pacific Beach" / "Ocean Beach"
  area: string; // neighborhood / city label
  kind: "bottleshop" | "brewery";
  tagline: string;
  intro: string[]; // hero + opening paragraphs
  highlights: string[]; // what they carry / what's on offer
  amenities: string[]; // the vibe + features
  comingSoon: string[];
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  phone: string;
  mapUrl: string;
  hours: LocationHours[] | null; // display list; null = hours TBD
  hoursNote?: string;
  hoursLabel?: string; // "January hours": set = these hours win over Google's regular week
  schemaHours: LocationSchemaHours[] | null;
  schemaType: "Store" | "Brewery";
  image: string;
  metaTitle: string;
  metaDescription: string;
  // Direct "write a Google review" link for this store's Google listing.
  // Format: https://search.google.com/local/writereview?placeid=<PlaceID>
  googleReviewUrl?: string;
  // When a location is temporarily closed, show a closure notice on its page and
  // "Temporarily closed" in place of hours everywhere (footer, About, cards).
  temporarilyClosed?: boolean;
  closureNotice?: string;
  // Optional highlighted callout on the location page (e.g. a local event tie-in)
  // that also links out to a dedicated SEO page.
  spotlight?: {
    eyebrow: string;
    title: string;
    body: string;
    linkLabel: string;
    href: string;
  };
}

export const OWNED_LOCATIONS: OwnedLocation[] = [
  {
    slug: "pacific-beach",
    name: "Pacific Beach",
    area: "Pacific Beach, San Diego",
    kind: "bottleshop",
    tagline: "Our flagship bottle shop and non-alcoholic lounge",
    intro: [
      "Pacific Beach is where Monday Morning started, and it is still the full experience: San Diego's original dedicated non-alcoholic bottle shop, with a proper lounge to hang out in and a tasting bar so you can try before you buy.",
      "Two minutes from the boardwalk on Garnet Ave, with a rare thing in PB, easy parking. Come browse 450+ alcohol-free drinks, post up in the lounge, or catch live music and an event.",
    ],
    highlights: [
      "450+ non-alcoholic beers, wines, spirits, and functional drinks",
      "Tasting bar for NA spirits and functional drinks",
      "Kava Haven slushies and Vibations, our craft alcohol-free cocktails",
    ],
    amenities: [
      "200+ parking spaces",
      "Free wifi",
      "NA lounge with seating for 25",
      "Live music",
      "Events and private bookings",
      "Mixology classes",
      "Tastes of NA spirits and functional drinks",
    ],
    comingSoon: ["Draft beer"],
    streetAddress: "1854 Garnet Ave",
    locality: "San Diego",
    region: "CA",
    postalCode: "92109",
    phone: "(858) 412-3253",
    mapUrl: "https://maps.google.com/?q=1854+Garnet+Ave+San+Diego+CA+92109",
    hours: [
      { days: "Tue - Sat", time: "11 AM - 8 PM" },
      { days: "Sun", time: "11 AM - 6 PM" },
      { days: "Monday", time: "Closed (open by appointment for industry)", special: true },
    ],
    schemaHours: [
      { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "20:00" },
      { days: ["Sunday"], opens: "11:00", closes: "18:00" },
    ],
    schemaType: "Store",
    image: "/images/pacific-beach-location.jpg",
    metaTitle: "Non-Alcoholic Bottle Shop in Pacific Beach | Monday Morning",
    metaDescription:
      "Monday Morning's flagship non-alcoholic bottle shop and lounge in Pacific Beach. 450+ NA beers, wines, spirits and functional drinks, a tasting bar, free wifi, seating for 25, and easy parking. 1854 Garnet Ave.",
    googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJG-eShv4B3IARyUdY1QTXgi4",
  },
  {
    slug: "ocean-beach",
    name: "Ocean Beach",
    area: "Ocean Beach, San Diego",
    kind: "bottleshop",
    tagline: "Beachside bottle shop, one block from the sand",
    intro: [
      "Ocean Beach is our beach shop, one block from the water on Newport Ave. This one leans all the way into the OB energy: chill, barefoot, alcohol-free. We've added a TV and about 10 more seats, so stay a while.",
      "Grab a sunset kava slushie, taste a few NA spirits, and take some cans down to the sand. Drinking differently on the beach, no hangover required.",
    ],
    highlights: [
      "Curated non-alcoholic beer, wine, spirits, and functional drinks",
      "Tasting bar for NA spirits and functional drinks",
      "Sunset kava slushies",
    ],
    amenities: [
      "One block from the beach",
      "TV and seats to hang out in",
      "Sunset kava slushies",
      "On the Wednesday OB Farmers Market strip",
      "Tastes of NA spirits and functional drinks",
      "Beach-day cans to go",
    ],
    comingSoon: ["Draft beer"],
    streetAddress: "4967 Newport Ave",
    locality: "San Diego",
    region: "CA",
    postalCode: "92107",
    phone: "(858) 412-3253",
    mapUrl: "https://maps.google.com/?q=4967+Newport+Ave+San+Diego+CA+92107",
    hoursLabel: OB_MONTH && `${OB_MONTH.month} hours`,
    hours: OB_MONTH
      ? [
          ...OB_MONTH.week.map((w) => ({ days: w.label, time: w.time })),
          { days: "Monday", time: "Closed", special: true },
        ]
      : [
          { days: "Wed", time: "3 PM - 8 PM" },
          { days: "Thu - Sun", time: "12 PM - 6 PM" },
          { days: "Mon - Tue", time: "Closed", special: true },
        ],
    schemaHours: OB_MONTH
      ? OB_MONTH.week.map(({ days, opens, closes }) => ({ days, opens, closes }))
      : [
          { days: ["Wednesday"], opens: "15:00", closes: "20:00" },
          { days: ["Thursday", "Friday", "Saturday", "Sunday"], opens: "12:00", closes: "18:00" },
        ],
    schemaType: "Store",
    image: "/images/ocean-beach-location.jpg",
    metaTitle: "Non-Alcoholic Bottle Shop in Ocean Beach | Monday Morning",
    metaDescription:
      "Monday Morning's beachside non-alcoholic bottle shop in Ocean Beach, one block from the sand. NA beer, wine, spirits, sunset kava slushies, and a tasting bar. 4967 Newport Ave.",
    googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJLVKLXgCr3oAR_wnfKka_ZWA",
    spotlight: {
      eyebrow: "Every Wednesday",
      title: "We're open during the OB Farmers Market",
      body: "Newport Ave goes car-free for the market and we are right in the middle of it, open every Wednesday for kava slushies and NA drinks while you stroll the stalls.",
      linkLabel: "OB Farmers Market guide",
      href: "/ocean-beach-farmers-market",
    },
  },
];

export const getLocation = (slug?: string): OwnedLocation | undefined =>
  OWNED_LOCATIONS.find((l) => l.slug === slug);

export interface CompactHours {
  days: string; // "Tue - Sat" or "Mon"
  time: string; // "11 AM - 8 PM" or "Closed"
  closed: boolean;
}

// Google returns hours one line per day ("Tuesday: 11:00 AM - 8:00 PM"). Tight
// spots like the footer need them grouped ("Tue - Sat  11 AM - 8 PM"), so fold
// consecutive days that share the same hours into a single line.
export function compactHours(weekdayText: string[]): CompactHours[] {
  const parsed = weekdayText
    .map((line) => {
      const i = line.indexOf(":"); // first colon splits day from time
      if (i < 0) return null;
      return { day: line.slice(0, i).trim(), time: line.slice(i + 1).trim() };
    })
    .filter((v): v is { day: string; time: string } => v !== null);

  const groups: { days: string[]; time: string }[] = [];
  for (const { day, time } of parsed) {
    const last = groups[groups.length - 1];
    if (last && last.time === time) last.days.push(day);
    else groups.push({ days: [day], time });
  }

  return groups.map(({ days, time }) => {
    const abbr = (d: string) => d.slice(0, 3);
    return {
      days: days.length === 1 ? abbr(days[0]) : `${abbr(days[0])} - ${abbr(days[days.length - 1])}`,
      time: time.replace(/:00/g, ""), // 11:00 AM -> 11 AM
      closed: /closed/i.test(time),
    };
  });
}

// Plain-language Q&A built only from this location's own data, so it stays true when
// hours or details change. Shown on the location page AND baked into the static HTML
// (scripts/generate-static-pages.mjs) so AI and search crawlers read the same answers.
export function locationFaqs(loc: OwnedLocation): { q: string; a: string }[] {
  const place = `Monday Morning ${loc.name}`;
  const address = `${loc.streetAddress}, ${loc.locality}, ${loc.region} ${loc.postalCode}`;
  const faqs: { q: string; a: string }[] = [
    { q: `Where is ${place}?`, a: `${address}. Call us at ${loc.phone}.` },
  ];
  if (loc.temporarilyClosed) {
    faqs.push({ q: `Is ${place} open?`, a: loc.closureNotice || "It is temporarily closed." });
  } else if (loc.hours) {
    const holiday = upcomingSpecialHours(loc.slug);
    faqs.push({
      q: `What are the hours at ${place}?`,
      a: `${loc.hoursLabel ? `${loc.hoursLabel}. ` : ""}${loc.hours.map((h) => `${h.days}: ${h.time}`).join(". ")}. ${holiday.length ? `Holiday hours: ${specialHoursText(holiday)}.` : "Holiday hours can differ."}`,
    });
  }
  faqs.push({
    q: `Is everything at ${place} non-alcoholic?`,
    a: "Yes. Monday Morning is a dedicated non-alcoholic bottle shop. Everything we sell is non-alcoholic: NA beer, wine, spirits, and functional drinks.",
  });
  if (loc.highlights.some((h) => /tasting bar/i.test(h))) {
    faqs.push({ q: `Can I taste before I buy at ${place}?`, a: "Yes. Staff pour tastes of NA spirits and functional drinks at the tasting bar. Beer is sold by the single can so you can try one before a pack, and NA wine gets its own flight nights." });
  }
  const parking = loc.amenities.find((a) => /parking/i.test(a));
  if (parking) faqs.push({ q: `Is there parking at ${place}?`, a: `Yes: ${parking.charAt(0).toLowerCase()}${parking.slice(1)}.` });
  return faqs;
}

export function locationFaqSchema(loc: OwnedLocation) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: locationFaqs(loc).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function locationSchema(loc: OwnedLocation) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": loc.schemaType,
    name: `Monday Morning Bottle Shop, ${loc.name}`,
    description: loc.metaDescription,
    url: `${SITE_URL}/locations/${loc.slug}`,
    image: loc.image.startsWith("http") ? loc.image : `${SITE_URL}${loc.image}`,
    telephone: loc.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.streetAddress,
      addressLocality: loc.locality,
      addressRegion: loc.region,
      postalCode: loc.postalCode,
      addressCountry: "US",
    },
    parentOrganization: { "@type": "Organization", name: "Monday Morning Bottle Shop", url: SITE_URL },
  };
  if (loc.schemaHours) {
    schema.openingHoursSpecification = [
      ...loc.schemaHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      ...specialHoursSchema(upcomingSpecialHours(loc.slug)),
    ];
  }
  return schema;
}

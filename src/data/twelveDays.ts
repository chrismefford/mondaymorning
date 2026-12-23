// 12 Days of Sober, Dec 15 to 27, 2026 (Zane's plan:
// 06 - Operations & Programs/Events/12 Days of Sober.pdf).
//
// ONE source for everything: the /12-days page, the daily pop-up, the
// announcement bar + menu link, and the static crawler HTML/Event schema
// (scripts/generate-static-pages.mjs loads this file). Edit a day here and
// every surface updates. A day with `soon: true` shows "Announced soon".
// Everything switches off by itself after the last day (San Diego time).

import { BATCHED, isBatchedOpen } from "@/data/batchedVibations";

export type Shop = "pb" | "ob";

export interface SoberDay {
  n: number;
  /** San Diego calendar date, YYYY-MM-DD. */
  date: string;
  /** e.g. "Tue, Dec 15" */
  label: string;
  shops: Shop[];
  /** Replaces the shop line on the card when the shops differ by day. */
  where?: string;
  title: string;
  detail: string;
  /** Extra line, e.g. a time that's still being set. */
  note?: string;
  link?: { href: string; text: string };
  /** Deal not set yet: card and pop-up say "Announced soon". */
  soon?: boolean;
}

export const TWELVE_DAYS = {
  name: "12 Days of Sober",
  path: "/12-days",
  // SEO.tsx appends " | Monday Morning Bottle Shop".
  title: "12 Days of Sober: NA Deals Dec 15 to 27",
  description:
    "12 days of non-alcoholic deals, tastings and classes at Monday Morning in Pacific Beach and Ocean Beach, San Diego. A new deal every day, Dec 15 to 27.",
  start: "2026-12-15",
  end: "2026-12-27",
};

export const SHOP_INFO: Record<Shop, { name: string; short: string; street: string; zip: string; href: string }> = {
  pb: { name: "Pacific Beach", short: "PB", street: "1854 Garnet Ave", zip: "92109", href: "/locations/pacific-beach" },
  ob: { name: "Ocean Beach", short: "OB", street: "4967 Newport Ave", zip: "92107", href: "/locations/ocean-beach" },
};

export const SOBER_DAYS: SoberDay[] = [
  {
    n: 1, date: "2026-12-15", label: "Tue, Dec 15", shops: ["pb"],
    title: "Launch beer: $5 Headliner IPA",
    detail: "Kick things off with Fieldwork Headliner IPA, $5 for a 16 oz pour. Pacific Beach only.",
    link: { href: "/product/fieldwork-headliner-ipa", text: "See the beer" },
  },
  {
    n: 2, date: "2026-12-16", label: "Wed, Dec 16", shops: ["pb", "ob"],
    title: "Lion's Mane 101",
    detail: "Learn what lion's mane is all about, then taste it four ways: three bottles and one can.",
    note: "Class time coming soon.",
  },
  {
    n: 3, date: "2026-12-17", label: "Thu, Dec 17", shops: ["pb", "ob"],
    title: "Free topper on your kava slushy",
    detail: "Get a free Aplos Arise topper on any kava slushy.",
    link: { href: "/product/ceybon-af-bright-af-copy", text: "See Aplos Arise" },
  },
  {
    n: 4, date: "2026-12-18", label: "Fri, Dec 18", shops: ["pb", "ob"],
    title: "Free hot chocolate",
    detail: "Free hot chocolate with any purchase.",
  },
  {
    n: 5, date: "2026-12-19", label: "Sat, Dec 19", shops: ["pb", "ob"],
    title: "Class day",
    detail: "An in-store class. Details announced soon.",
    soon: true,
  },
  {
    n: 6, date: "2026-12-20", label: "Sun, Dec 20", shops: ["pb", "ob"],
    title: "Spirit tasting",
    detail: "Taste three non-alcoholic spirits with a $10 drink.",
  },
  {
    n: 7, date: "2026-12-21", label: "Mon, Dec 21", shops: ["pb"],
    title: "Any 4 Beaglepuss for $12",
    detail: "Mix any 4 Beaglepuss Them Apples ciders and Dark Tohubohu for $12. Pacific Beach is open this Monday.",
    link: { href: "/product/beaglepuss-dark-tohubohu", text: "See Dark Tohubohu" },
  },
  {
    n: 8, date: "2026-12-22", label: "Tue, Dec 22", shops: ["pb", "ob"],
    title: "Kava bottle, half-off slushy",
    detail: "Buy a bottle of kava and get half off a kava slushy.",
  },
  {
    n: 9, date: "2026-12-23", label: "Wed, Dec 23", shops: ["pb", "ob"],
    title: "Free Christmas pour",
    detail: "With any purchase, get a free Christmas kava shot or a Force Majeure Een Vurig Winterbier. One per order.",
  },
  {
    // Ocean Beach gets its batch the day before (Zane 2026-12-21), so only PB is
    // "today" on the 24th; `where` covers both on the card.
    n: 10, date: "2026-12-24", label: "Thu, Dec 24", shops: ["pb"],
    where: "OB Wednesday, PB Thursday",
    title: "Fresh batched cocktails",
    // Only while online orders are open (src/data/batchedVibations.ts).
    get note() { return isBatchedOpen() ? "Want to order ahead? You can do that online." : undefined; },
    link: { href: BATCHED.path, text: "See the menu" },
    detail: "Made fresh. Just stop by: Ocean Beach on Wed, Dec 23, 3 to 8 PM, or Pacific Beach on Thu, Dec 24, 9 AM to 2 PM.",
  },
  {
    n: 11, date: "2026-12-26", label: "Sat, Dec 26", shops: ["pb", "ob"],
    title: "The day after Christmas",
    detail: "Announced soon.",
    soon: true,
  },
  {
    n: 12, date: "2026-12-27", label: "Sun, Dec 27", shops: ["pb", "ob"],
    title: "Sunday Funday: $1 football beers",
    detail: "Game day pours: Best Day Galaxy Ripple, $1 a beer. Limit 2 per person.",
    link: { href: "/product/best-day-galaxy-ripple", text: "See Galaxy Ripple" },
  },
];

/** Today's date in San Diego as YYYY-MM-DD (en-CA formats that way). */
export function sanDiegoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

/** In the browser: San Diego today, or `?sdtest=YYYY-MM-DD` to preview a day (QA). */
export function siteToday(): string {
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search).get("sdtest");
    if (p && /^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
  }
  return sanDiegoToday();
}

export type Phase = "before" | "during" | "after";

export function twelveDaysPhase(today: string = sanDiegoToday()): Phase {
  if (today < TWELVE_DAYS.start) return "before";
  if (today > TWELVE_DAYS.end) return "after";
  return "during";
}

/** The promo (menu link, bar, page) is live until the last day ends. */
export const isTwelveDaysLive = (today: string = sanDiegoToday()) => twelveDaysPhase(today) !== "after";

export const dayFor = (today: string = sanDiegoToday()) => SOBER_DAYS.find((d) => d.date === today);

/** Next day still to come (for Christmas Day and the run-up). */
export const nextDay = (today: string = sanDiegoToday()) => SOBER_DAYS.find((d) => d.date > today);

const SITE = "https://mondaymorning-af.com";

/** schema.org Event per announced day (skips "Announced soon" days). Used by the
 *  page's Helmet and the static crawler HTML so both carry the same data. */
export function twelveDaysSchema() {
  return SOBER_DAYS.filter((d) => !d.soon).map((d) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${TWELVE_DAYS.name}, Day ${d.n}: ${d.title}`,
    description: d.detail,
    startDate: d.date,
    endDate: d.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${SITE}${TWELVE_DAYS.path}`,
    image: `${SITE}/og-monday-morning.png`,
    organizer: { "@type": "Organization", name: "Monday Morning", url: SITE },
    location: d.shops.map((s) => ({
      "@type": "Place",
      name: `Monday Morning ${SHOP_INFO[s].name}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: SHOP_INFO[s].street,
        addressLocality: "San Diego",
        addressRegion: "CA",
        postalCode: SHOP_INFO[s].zip,
        addressCountry: "US",
      },
    })),
  }));
}

export const whereLabel = (d: SoberDay) => d.where ?? shopsLabel(d.shops);

export const shopsLabel = (shops: Shop[]) =>
  shops.length === 2 ? "Pacific Beach + Ocean Beach" : `${SHOP_INFO[shops[0]].name} only`;

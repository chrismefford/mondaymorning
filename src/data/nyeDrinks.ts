// New Year's Eve 2026 batched Vibations: stop-by only, no online orders. ONE source for the
// /events section and calendar, the shop page lines and the announcement bar.
// PACIFIC BEACH ONLY, prices corrected by Zane Dec 29 (via Marketing). Do not change prices without Zane.
// It all hides itself when the pickup ends, Thu Dec 31, 2 PM.
import { siteNow } from "./obParty";

export interface NyePickup {
  slug: "ocean-beach" | "pacific-beach";
  short: "OB" | "PB";
  shop: string;
  address: string;
  date: string;
  startTime: string;
  endTime: string;
  /** Pickup ends, San Diego time. */
  end: string;
  day: string;
  dayShort: string;
  hours: string;
}

const PICKUPS: NyePickup[] = [
  {
    slug: "pacific-beach", short: "PB", shop: "Pacific Beach", address: "1854 Garnet Ave",
    date: "2026-12-31", startTime: "09:00", endTime: "14:00", end: "2026-12-31T14:00:00-08:00",
    day: "Thursday, December 31", dayShort: "Thu, Dec 31", hours: "9 AM to 2 PM",
  },
];

export const NYE = {
  path: "/events",
  title: "Batched Vibations for New Year's Eve",
  image: "/images/new-years-eve-batched-vibations-menu.jpg?v=2", // v=2: Dy's own menu, shown exactly as made
};

export const NYE_DRINKS = [
  {
    name: "Fireside Spritz", size: "Serves 6", price: "$75 or $99", made: "Free Spirit Elixir",
    text: "Spiced vanilla, piney rosemary and tart cranberry, with a sealed bottle to pour on top: Bolle Blanc de Blancs for $75, or Bolle Grand Reserve for $99.",
  },
  {
    name: "Peary Chill", size: "16 oz", price: "$50", made: "Tweedle CBD",
    text: "Crisp house-made pear juice with cardamom. Bright and deeply refreshing.",
  },
  {
    name: "Gin or Mezcal No-Groni", size: "16 oz", price: "$50", made: "Pathfinder",
    text: "Earthy, citrusy and elegantly bittersweet. Pick mezcal if you like it smoky.",
  },
  {
    name: "Pine & Dandy", size: "16 oz", price: "$50", made: "Drømme Awake",
    text: "Tart cranberry and piney rosemary in a crisp, ruby-red refresher.",
  },
  {
    name: "Summer Slay", size: "16 oz", price: "$50", made: "Kava Haven & Soul Hum Uplift",
    text: "Tropical pineapple with a subtle kick of mango habanero heat.",
  },
];

/** Pickups that haven't ended yet. Empty = everything is hidden. */
export const nyePickups = () => PICKUPS.filter((p) => siteNow() < Date.parse(p.end));

/** The Dec 28 email named Ocean Beach too, so say it plainly until that evening has passed. */
export const nyePickupNote = () =>
  siteNow() < Date.parse("2026-12-30T20:00:00-08:00")
    ? "Pickup is in Pacific Beach only this time. There's no Ocean Beach pickup on Wednesday."
    : "Pickup is in Pacific Beach only this time.";

/** The shop page line, or null once that shop's pickup has ended. */
export function nyeShopLine(slug: string): string | null {
  const p = nyePickups().find((x) => x.slug === slug);
  return p ? `Non-alcoholic New Year's Eve drinks: stop by ${p.dayShort}, ${p.hours}` : null;
}

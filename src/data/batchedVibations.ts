// Christmas 2026 batched Vibations (/batched-vibations). ONE source for the order
// page, home banner, menu link, 12 Days card and static crawler HTML, so they all
// switch off together at the last cutoff.
//
// Menu, prices and pickup days are Zane's (12-22, menu image in 01/.../2026-12-22
// Batched Vibations). Do not change prices without Zane.
//
// SAFE BY DEFAULT: a pickup with no `cutoff` takes no orders in production, and a
// drink with no variant ID can't be ordered.

export type PickupId = "ob" | "pb";

export interface Pickup {
  id: PickupId;
  shop: string;
  street: string;
  day: string;
  dayShort: string;
  hours: string;
  /** When pickup starts / ends, San Diego time (PST = -08:00). */
  start: string;
  end: string;
  /** Online orders close, e.g. "2026-12-22T21:00:00-08:00". null = not set by Zane yet. */
  cutoff: string | null;
}

export const BATCHED = {
  path: "/batched-vibations",
  navName: "Batched",
  title: "Christmas Batched Vibations: Zero-Proof by the Bottle",
  description:
    "Six batched, 100% alcohol-free Vibations in 16 oz bottles for Christmas. Pick up in Ocean Beach Wed, Dec 23 or Pacific Beach Thu, Dec 24. Order ahead or just stop by.",
};

export const PICKUPS: Pickup[] = [
  {
    id: "ob", shop: "Ocean Beach", street: "4967 Newport Ave",
    day: "Wednesday, December 23", dayShort: "Wed, Dec 23", hours: "3 to 8 PM",
    start: "2026-12-23T15:00:00-08:00", end: "2026-12-23T20:00:00-08:00",
    cutoff: "2026-12-23T12:00:00-08:00",
  },
  {
    id: "pb", shop: "Pacific Beach", street: "1854 Garnet Ave",
    day: "Thursday, December 24", dayShort: "Thu, Dec 24", hours: "9 AM to 2 PM",
    start: "2026-12-24T09:00:00-08:00", end: "2026-12-24T14:00:00-08:00",
    cutoff: "2026-12-23T20:00:00-08:00",
  },
];

export interface BatchedDrink {
  slug: string;
  name: string;
  price: number;
  /** From Zane's menu. */
  tagline: string;
  /** The functional bottles in it, as on Zane's menu. */
  functions: string;
  /** Shopify variant per pickup, so shop + day show in cart, checkout and receipt. */
  variants: Record<PickupId, string | null>;
}

export const DRINKS: BatchedDrink[] = [
  {
    slug: "pumpkin-elixir", name: "Pumpkin Elixir", price: 50,
    tagline: "Smooth pumpkin spice. The easy fall sipper.",
    functions: "Kava Haven",
    variants: { ob: "gid://shopify/ProductVariant/68210979045676", pb: "gid://shopify/ProductVariant/68210979078444" },
  },
  {
    slug: "dreamy-bananas", name: "Dreamy Bananas", price: 45,
    tagline: "Warm, creamy, and cozy. Banana bread in a glass.",
    functions: "Kava Haven and Drømme Calm",
    variants: { ob: "gid://shopify/ProductVariant/68210979209516", pb: "gid://shopify/ProductVariant/68210979242284" },
  },
  {
    // Zane's menu also says "or add Tweedle CBD". Online is Ceybon Chill only (12-22).
    slug: "dem-apples", name: "Dem Apples", price: 50,
    tagline: "Pure autumn in a glass: apple cider and apple crisp syrup over a soothing base of Ceybon Chill.",
    functions: "Ceybon Chill",
    variants: { ob: "gid://shopify/ProductVariant/68210979275052", pb: "gid://shopify/ProductVariant/68210979307820" },
  },
  {
    slug: "summer-euphoria", name: "Summer Euphoria", price: 45,
    tagline: "Pineapple juice and a subtle kick of habanero mango syrup for just the right amount of heat.",
    functions: "Aplos Arise and Ceybon Bright",
    variants: { ob: "gid://shopify/ProductVariant/68210979406124", pb: "gid://shopify/ProductVariant/68210979438892" },
  },
  {
    slug: "citrus-zen", name: "Citrus Zen", price: 42,
    tagline: "Brightened with fresh orange and tropical passionfruit for a relaxing, clear-headed buzz.",
    functions: "Sentia GABA Gold and Kava Haven",
    variants: { ob: "gid://shopify/ProductVariant/68210979504428", pb: "gid://shopify/ProductVariant/68210979537196" },
  },
  {
    slug: "new-fashioned", name: "New Fashioned", price: 58,
    tagline: "This spirit-free Old Fashioned blends deep oak and warming spice with a mellowing touch of calm.",
    functions: "Drømme Calm",
    variants: { ob: "gid://shopify/ProductVariant/68210979569964", pb: "gid://shopify/ProductVariant/68210979602732" },
  },
];

const DEV = Boolean(import.meta.env?.DEV);

/** Now, or `?now=2026-12-23T16:00` (San Diego time) on a dev server only. */
export function batchedNow(): number {
  if (DEV && typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search).get("now");
    if (p) return new Date(`${p}:00-08:00`).getTime();
  }
  return Date.now();
}

/** Dev server only: an unset cutoff falls back to pickup start so the page can be tested. */
const cutoffMs = (p: Pickup): number | null => {
  const c = p.cutoff ?? (DEV ? p.start : null);
  return c ? new Date(c).getTime() : null;
};

export const isPickupOpen = (p: Pickup, now: number = batchedNow()) => {
  const c = cutoffMs(p);
  return c !== null && now < c;
};

export const openPickups = (now: number = batchedNow()) => PICKUPS.filter((p) => isPickupOpen(p, now));

/** Banner, menu link and "order ahead" wording: on until the last cutoff. */
export const isBatchedOpen = (now: number = batchedNow()) => openPickups(now).length > 0;

/** "Wed, Dec 23 at noon" */
export function cutoffLabel(p: Pickup): string {
  const c = cutoffMs(p);
  if (c === null) return "";
  const d = new Date(c);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", ...o }).format(d);
  return `${f({ weekday: "short", month: "short", day: "numeric" })} at ${f({ hour: "numeric", minute: "2-digit" }).replace(":00", "").replace(/^12\sPM$/, "noon")}`;
}

/** Which pickup a cart line belongs to, if it's one of these bottles. */
export function pickupOfVariant(variantId: string): PickupId | null {
  for (const d of DRINKS) for (const p of PICKUPS) if (d.variants[p.id] === variantId) return p.id;
  return null;
}

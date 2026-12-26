import { siteToday } from "@/data/twelveDays";

// San Diego local delivery pause (Zane, Dec 2026: short on staff over the holidays;
// "starts again Jan 2nd"). ONE source for the Shipping page, Shop badge, intros and
// FAQ answers, and the static crawler HTML. Everything flips back by itself on
// `resumes` (San Diego time). To pause again, change the date.
//
// Shopify is separate: local delivery must also be switched on there
// (Settings > Shipping and delivery > Local delivery).
export const LOCAL_DELIVERY = {
  /** San Diego date delivery is back, YYYY-MM-DD. */
  resumes: "2027-01-02",
  resumesLabel: "Saturday, January 2",
};

export const isLocalDeliveryOn = (today: string = siteToday()) => today >= LOCAL_DELIVERY.resumes;

export const deliveryPauseNote =
  `Local delivery is taking a holiday break and comes back ${LOCAL_DELIVERY.resumesLabel}. ` +
  "Until then, pick up free at Pacific Beach or Ocean Beach, or have your order shipped.";

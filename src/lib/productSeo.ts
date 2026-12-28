// Titles, descriptions and related products for product pages. Shared by
// src/pages/Product.tsx and scripts/generate-static-pages.mjs so search engines read
// the same thing visitors do.
import { cleanMetaDescription, truncateForSEO } from "./seo";

interface Named {
  title: string;
  vendor?: string;
  productType?: string;
  description?: string;
}

// Shopify product type -> how a shopper would search for it, and its collection page.
const TYPES: Record<string, { label: string; collection: string; collectionName: string }> = {
  Beer: { label: "Non-Alcoholic Beer", collection: "na-beer", collectionName: "Non-Alcoholic Beer" },
  Wine: { label: "Non-Alcoholic Wine", collection: "wine-alternatives", collectionName: "Non-Alcoholic Wine" },
  Spirit: { label: "Non-Alcoholic Spirit", collection: "spirit-alternatives", collectionName: "Non-Alcoholic Spirits" },
  Aperitif: { label: "Non-Alcoholic Aperitif", collection: "aperitifs", collectionName: "Non-Alcoholic Aperitifs" },
  RTD: { label: "Non-Alcoholic Drink", collection: "canned", collectionName: "Canned Non-Alcoholic Drinks" },
  Functional: { label: "", collection: "functional", collectionName: "Functional Drinks" },
};

export const productCollection = (type?: string) => {
  const t = TYPES[type || ""];
  return t ? { slug: t.collection, name: t.collectionName } : { slug: "all", name: "All Products" };
};

const squash = (s?: string) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** "Go Brewing - Sunbeam Pils" -> "Go Brewing Sunbeam Pils"; adds the brand when the name leaves it out. */
export function productDisplayName(p: Named): string {
  const raw = p.title.trim();
  const name = raw.replace(/\s+[-\u2013\u2014]\s+/g, " ").replace(/\s+/g, " ");
  const vendor = (p.vendor || "").trim();
  // Names already written "Brand - Drink" lead with the brand shoppers know (Glen Dochus, Pathfinder).
  const hasBrand = !vendor || squash(name).includes(squash(vendor)) || /\s[-\u2013\u2014]\s/.test(raw);
  return hasBrand ? name : `${vendor} ${name}`;
}

export function productTitle(p: Named): string {
  const name = productDisplayName(p);
  let label = TYPES[p.productType || ""]?.label || "";
  if (label && /non-?\s?alcoholic|alcohol-free|\bNA\b/i.test(name)) label = "";
  const full = label ? `${name} ${label}` : name;
  const brand = " | Monday Morning";
  if ((full + brand).length <= 65) return full + brand;
  if (full.length <= 65) return full;
  if ((name + brand).length <= 65) return name + brand;
  return truncateForSEO(name, 65);
}

export function productDescription(p: Named): string {
  const desc = cleanMetaDescription(p.description);
  const close = "Order online or pick up in San Diego.";
  if (desc.length >= 50) return `${truncateForSEO(desc, 154 - close.length)} ${close}`;
  const label = (TYPES[p.productType || ""]?.label || "").replace("Non-Alcoholic", "non-alcoholic").replace(/(Beer|Wine|Spirit|Aperitif|Drink)$/, (w) => w.toLowerCase());
  return `${productDisplayName(p)}${label ? `, a ${label}` : ""} from Monday Morning, San Diego's non-alcoholic bottle shop. ${close}`;
}

/**
 * Related products: same brand first, then the same kind of drink. The second group
 * starts just after this product in the list and wraps around, so every product gets
 * linked from somewhere instead of the same best sellers everywhere.
 */
export function relatedProducts<T extends { handle: string; title: string; vendor?: string; productType?: string }>(
  product: { handle: string; vendor?: string; productType?: string },
  pool: T[],
  max: number
): T[] {
  const ok = pool.filter((p) => !/gift card|membership|subscription/i.test(p.title));
  const start = ok.findIndex((p) => p.handle === product.handle) + 1;
  const ring = [...ok.slice(start), ...ok.slice(0, start)].filter((p) => p.handle !== product.handle);
  const sameBrand = product.vendor ? ring.filter((p) => p.vendor === product.vendor).slice(0, 4) : [];
  const sameType = ring.filter((p) => p.productType === product.productType && !sameBrand.includes(p));
  const rest = ring.filter((p) => !sameBrand.includes(p) && !sameType.includes(p));
  return [...sameBrand, ...sameType, ...rest].slice(0, max);
}

// Clothing is final sale online and in the shops (Zane, 2026-12-27). Shown on the product page
// and in its static copy; matches /returns. Coasters are filed under Clothing in Shopify, so skip them.
export const CLOTHING_FINAL_SALE =
  "Clothing is final sale: no returns or exchanges. If it arrives damaged, or we sent you the wrong item, we'll make it right.";
export const isClothing = (type?: string, title?: string) =>
  (type || "").trim().toLowerCase() === "clothing" && !/coaster/i.test(title || "");

// One source of truth for collection and brand pages. Used by src/pages/Collection.tsx
// (what visitors see) and scripts/generate-static-pages.mjs (what search engines and AI
// crawlers read first), so the two can never drift apart.

// Map our collection slugs to Shopify collection handles
export const collectionMapping: Record<string, { shopifyHandle: string; title: string; description: string }> = {
  "na-beer": {
    shopifyHandle: "non-alcoholic-beer",
    title: "NA Beer",
    description: "Craft taste, zero-proof. The best non-alcoholic beers from around the world."
  },
  "wine-alternatives": {
    shopifyHandle: "non-alcoholic-wine",
    title: "Wine Alternatives",
    description: "All the ritual, reimagined. Dealcoholized wines that don't compromise on flavor."
  },
  "spirit-alternatives": {
    shopifyHandle: "non-alcoholic-spirits",
    title: "Spirit Alternatives",
    description: "Complex and bold. Alcohol-free spirits for craft cocktails."
  },
  "functional": {
    shopifyHandle: "non-alcoholic-functional-spirits",
    title: "Functional Drinks",
    description: "Beverages with benefits. Adaptogens, nootropics, and feel-good ingredients."
  },
  "canned": {
    shopifyHandle: "non-alcoholic-ready-to-drinks",
    title: "Canned Drinks",
    description: "Crack, pour, enjoy. Ready-to-drink NA cocktails, functional cans, and sparkling sips."
  },
  "beach-bonfire": {
    shopifyHandle: "non-alcoholic-ready-to-drinks",
    title: "Beach Bonfire Vibes",
    description: "Sip under the stars. Easy-drinking options for outdoor moments."
  },
  "weddings": {
    shopifyHandle: "non-alcoholic-wine",
    title: "Weddings & Events",
    description: "Toast-worthy moments. Elegant options for celebrations."
  },
  "best-sellers": {
    shopifyHandle: "frontpage",
    title: "Best Sellers",
    description: "Our community favorites. The drinks that keep people coming back."
  },
  "aperitifs": {
    shopifyHandle: "non-alcoholic-aperitifs-digestifs-liqueurs",
    title: "Aperitifs & Digestifs",
    description: "Golden hour essentials. Light, bitter, and perfect for pre-dinner sipping."
  }
};

// Vibe-based collections that filter by keywords and categories
export const vibeCollections: Record<string, { 
  title: string; 
  description: string; 
  categories: string[]; 
  keywords: string[];
  excludeKeywords?: string[];
  showAll?: boolean;
}> = {
  "all": {
    title: "All Products",
    description: "Browse our complete collection of 450+ non-alcoholic drinks.",
    categories: [],
    keywords: [],
    showAll: true,
  },
  "beach-day": {
    title: "Beach Day",
    description: "Sun, sand, and good sips. Refreshing drinks perfect for a day by the water.",
    categories: ["Ready to Drink", "RTD", "Beverages", "NA Beer", "Beer", "Sparkling"],
    keywords: ["tropical", "coconut", "citrus", "lime", "mango", "pineapple", "watermelon", "beach", "summer", "refreshing", "light", "crisp", "lager", "pilsner", "radler", "shandy", "seltzer", "agua fresca"],
  },
  "date-night": {
    title: "Date Night",
    description: "Intimate moments, elevated. Sophisticated sips for romantic evenings.",
    categories: ["Wine Alternative", "Wine", "Sparkling", "Spirit Alternative", "Aperitif", "Gummies"],
    keywords: ["red", "pinot", "cabernet", "rose", "champagne", "elegant", "romantic", "noir", "merlot", "shiraz", "chardonnay", "prosecco", "brut", "negroni", "manhattan", "old fashioned", "gummy", "gummies", "edible"],
  },
  "golden-hour": {
    title: "Golden Hour",
    description: "When the light hits just right. Aperitifs and spritzes for sunset sipping.",
    categories: ["Aperitif", "Aperitivo", "Spirit Alternative", "Sparkling", "Bitters"],
    keywords: ["aperitif", "aperitivo", "spritz", "bitter", "orange", "botanical", "herb", "vermouth", "amaro", "campari", "aperol", "blood orange", "citrus", "tonic", "g&t"],
  },
  "cozy-evening": {
    title: "Cozy Evening",
    description: "Unwind in your own way. Warming sips for nights in.",
    categories: ["Functional Elixir", "Functional", "Spirit Alternative", "Botanical"],
    keywords: ["calm", "relax", "lavender", "chamomile", "warm", "spice", "vanilla", "whiskey", "bourbon", "scotch", "rum", "brandy", "cognac", "cinnamon", "honey", "ginger", "cozy", "fireside"],
  },
  "party-mode": {
    title: "Party Mode",
    description: "Toast without the hangover. Celebratory drinks that keep the energy going.",
    categories: ["Sparkling", "Champagne Alternative", "Ready to Drink", "Wine Alternative"],
    keywords: ["celebration", "toast", "bubbly", "sparkling", "party", "prosecco", "champagne", "brut", "cava", "fizz", "bubbles", "festive", "cheers"],
  },
  "morning-ritual": {
    title: "Morning Ritual",
    description: "Start with intention. Energizing drinks and wellness elixirs for a mindful morning.",
    categories: ["Functional Elixir", "Functional", "Adaptogens", "Wellness", "Coffee"],
    keywords: ["morning", "energy", "focus", "clarity", "wellness", "ginger", "turmeric", "lemon", "coffee", "espresso", "matcha", "green tea", "immunity", "boost", "adaptogen", "nootropic", "mushroom", "lion's mane", "reishi"],
  },
};


// Old Shopify collection addresses still linked from old posts and Google. Each one
// redirects to the page we keep, so they stop competing with each other.
export const COLLECTION_ALIASES: Record<string, string> = {
  "non-alcoholic-beer": "na-beer",
  "non-alcoholic-wine": "wine-alternatives",
  "non-alcoholic-spirits": "spirit-alternatives",
  "non-alcoholic-tequila-mezcal": "spirit-alternatives",
  "non-alcoholic-functional-spirits": "functional",
  "non-alcoholic-ready-to-drinks": "canned",
  "non-alcoholic-aperitifs-digestifs-liqueurs": "aperitifs",
  "all-monday-morning-beverages": "all",
};

// The fields we need from a Shopify Storefront product.
export interface CatalogProduct {
  handle: string;
  title: string;
  vendor?: string;
  productType?: string;
  description?: string;
  priceRange?: { minVariantPrice: { amount: string } };
}

interface CollectionSeo {
  h1: string;
  title: string; // "| Monday Morning" is added where it fits
  metaDescription: string;
  intro: string;
  noun: string; // "non-alcoholic beers"
  faqs: { q: string; a: string }[];
}

const TASTE_ANSWER =
  "Yes, at both San Diego shops. We pour tastes of NA spirits and functional drinks at the tasting bar, sell beer by the single can, and give NA wine its own flight nights.";

export const collectionSeo: Record<string, CollectionSeo> = {
  "na-beer": {
    h1: "Non-Alcoholic Beer",
    title: "Non-Alcoholic Beer: NA IPAs, Lagers & Stouts",
    metaDescription: "Shop non-alcoholic craft beer: hazy and West Coast IPAs, lagers, stouts and sours. Buy a single can in San Diego or order online.",
    intro: "Hazy IPAs, crisp lagers, roasty stouts and a few sours, all without the alcohol. In San Diego you can grab a single can and try it before you commit to a pack.",
    noun: "non-alcoholic beers",
    faqs: [
      { q: "Does non-alcoholic beer have any alcohol in it?", a: "In the US, beer labeled non-alcoholic can have up to 0.5% ABV. Beer labeled 0.0% has none. The number is printed on the can, and our staff can point you to the 0.0% options." },
      { q: "Can I try an NA beer before I buy a pack?", a: "Yes. Both San Diego shops sell beer by the single can, so you can try one first." },
    ],
  },
  "wine-alternatives": {
    h1: "Non-Alcoholic Wine",
    title: "Non-Alcoholic Wine: Red, White & Sparkling",
    metaDescription: "Shop non-alcoholic wine: reds, whites, rosé and sparkling. Pick up in Pacific Beach or Ocean Beach, or order online and we'll ship it.",
    intro: "Reds for dinner, whites for the patio and bubbles for the toast. NA wine is the category people doubt most, so we keep the ones we'd pour at our own table.",
    noun: "non-alcoholic wines",
    faqs: [
      { q: "How is non-alcoholic wine made?", a: "Most NA wine starts as real wine. The winery then takes the alcohol out, usually with low-heat distillation or a very fine filter. Others are blended from grapes, tea or botanicals and never ferment at all." },
      { q: "Can I taste NA wine before I buy it?", a: "NA wine gets its own flight nights at our San Diego shops. Check the events page for the next one." },
    ],
  },
  "spirit-alternatives": {
    h1: "Non-Alcoholic Spirits",
    title: "Non-Alcoholic Spirits: NA Gin, Whiskey & Tequila",
    metaDescription: "Shop non-alcoholic spirits: NA gin, whiskey, tequila, rum and botanical bottles for real cocktails. Taste them in San Diego or order online.",
    intro: "NA gin, whiskey, tequila, rum and botanical bottles for building a real cocktail. Ask for a taste at either San Diego shop before you pick a bottle.",
    noun: "non-alcoholic spirits",
    faqs: [
      { q: "How do I use a non-alcoholic spirit?", a: "Start by swapping it one for one in a cocktail you already make. Most NA spirits are built for mixing, so citrus, bitters and good tonic bring them to life more than sipping them neat." },
      { q: "Can I taste NA spirits before I buy a bottle?", a: "Yes. Staff at our Pacific Beach and Ocean Beach tasting bars pour tastes of NA spirits." },
    ],
  },
  functional: {
    h1: "Functional Drinks",
    title: "Functional Drinks: Kava, Mushrooms & Botanicals",
    metaDescription: "Shop alcohol-free functional drinks made with kava, mushrooms, hemp and botanicals. Taste them at our San Diego shops or order online.",
    intro: "Drinks made with kava, mushrooms, hemp and botanicals, for when you want more than flavor from the glass. Tell us the mood you're after and we'll pour you a taste.",
    noun: "functional drinks",
    faqs: [
      { q: "What is a functional drink?", a: "It's a drink made with ingredients people choose for how they feel, like kava, mushrooms, hemp or botanicals. They affect everyone differently, so start small." },
      { q: "Who should be careful with functional drinks?", a: "Read the label, and talk to your doctor first if you're pregnant, nursing or taking medication. Don't mix kava with alcohol." },
    ],
  },
  canned: {
    h1: "Canned Non-Alcoholic Drinks",
    title: "Canned Non-Alcoholic Cocktails & Seltzers",
    metaDescription: "Shop ready-to-drink non-alcoholic cocktails, seltzers and functional cans. Grab them cold in San Diego or order online.",
    intro: "Canned cocktails, seltzers and functional cans that need nothing but a cooler. Good for the beach, the park and the party where nobody wants to play bartender.",
    noun: "canned non-alcoholic drinks",
    faqs: [
      { q: "What's the easiest non-alcoholic drink to bring to a party?", a: "A mixed bag of cans. Bring a couple of canned cocktails, a couple of seltzers and an NA beer, and everyone finds something." },
    ],
  },
  aperitifs: {
    h1: "Non-Alcoholic Aperitifs",
    title: "Non-Alcoholic Aperitifs, Amari & Spritz Bottles",
    metaDescription: "Shop non-alcoholic aperitifs and bitter bottles for spritzes and before-dinner drinks. Taste them in San Diego or order online.",
    intro: "Bright, bitter bottles for spritzes and the hour before dinner. Pour over ice with soda and an orange slice and you're there.",
    noun: "non-alcoholic aperitifs",
    faqs: [
      { q: "How do I make a non-alcoholic spritz?", a: "Fill a wine glass with ice, add about 2 oz of an NA aperitif, top with NA sparkling wine or soda, and finish with an orange slice." },
    ],
  },
  "best-sellers": {
    h1: "Best-Selling Non-Alcoholic Drinks",
    title: "Best-Selling Non-Alcoholic Drinks",
    metaDescription: "The 20 non-alcoholic beers, wines, spirits and functional drinks our customers buy most, based on real sales at Monday Morning.",
    intro: "The 20 drinks people buy from us most, in order, based on real sales. If you don't know where to start, start here.",
    noun: "best sellers",
    faqs: [
      { q: "How do you pick your best sellers?", a: "We don't. Customers do. This list is sorted by what sells the most in our store." },
    ],
  },
  all: {
    h1: "All Non-Alcoholic Drinks",
    title: "Shop All Non-Alcoholic Drinks: Beer, Wine & Spirits",
    metaDescription: "Every non-alcoholic beer, wine, spirit, functional drink and mixer we carry, in one place. Ships in the US, or pick up in San Diego.",
    intro: "Everything we carry, in one place: NA beer, wine, spirits, functional drinks, mixers and bar tools.",
    noun: "products",
    faqs: [
      { q: "What does non-alcoholic mean?", a: "In the US, a drink labeled non-alcoholic has less than 0.5% ABV. Many of ours are 0.0%. Check the label if that difference matters to you." },
    ],
  },
  "beach-bonfire": {
    h1: "Beach Bonfire Drinks",
    title: "Non-Alcoholic Drinks for a Beach Bonfire",
    metaDescription: "Easy non-alcoholic cans for a beach bonfire: NA cocktails, seltzers and functional drinks from two San Diego beach shops.",
    intro: "Cans that travel well, stay cold and taste right next to a fire. Both of our shops are a short walk from the sand.",
    noun: "bonfire-ready drinks",
    faqs: [],
  },
  weddings: {
    h1: "Non-Alcoholic Wedding Drinks",
    title: "Non-Alcoholic Wine & Bubbles for Weddings",
    metaDescription: "Non-alcoholic wine and sparkling bottles for weddings, showers and toasts, so every guest has a real glass to raise.",
    intro: "Real glasses for the guests who aren't drinking: NA sparkling for the toast, and reds and whites for dinner.",
    noun: "wines for weddings",
    faqs: [
      { q: "Can you help me plan NA drinks for a wedding?", a: "Yes. Stop by either San Diego shop or send us a note with your guest count, and we'll help you pick bottles and amounts." },
    ],
  },
  "beach-day": {
    h1: "Beach Day Drinks",
    title: "Non-Alcoholic Drinks for a Beach Day",
    metaDescription: "Light, cold and alcohol-free. NA lagers, seltzers and fruity cans for a San Diego beach day, from shops in PB and OB.",
    intro: "Light, cold and easy to carry. NA lagers, seltzers and fruity cans for a long day by the water.",
    noun: "beach day drinks",
    faqs: [],
  },
  "date-night": {
    h1: "Date Night Drinks",
    title: "Non-Alcoholic Date Night Drinks",
    metaDescription: "Non-alcoholic wines, spirits and cocktails for date night at home. Pick up in San Diego or order online.",
    intro: "Bottles that make a Tuesday feel like a reservation: NA reds, bubbles and spirits for a proper cocktail.",
    noun: "date night drinks",
    faqs: [],
  },
  "golden-hour": {
    h1: "Golden Hour Drinks",
    title: "Non-Alcoholic Spritzes & Sunset Drinks",
    metaDescription: "Non-alcoholic aperitifs, spritzes and botanical drinks for golden hour. Taste them in San Diego or order online.",
    intro: "Bitter, bright and a little botanical, for that hour when the light goes gold.",
    noun: "golden hour drinks",
    faqs: [],
  },
  "cozy-evening": {
    h1: "Cozy Evening Drinks",
    title: "Non-Alcoholic Drinks for a Cozy Night In",
    metaDescription: "Warm, spiced and calming drinks for a night in: NA whiskey, kava, botanical and functional bottles from Monday Morning.",
    intro: "Warm spice, dark oak and calmer botanicals for a night on the couch.",
    noun: "cozy evening drinks",
    faqs: [],
  },
  "party-mode": {
    h1: "Party Drinks",
    title: "Non-Alcoholic Party Drinks & Bubbles",
    metaDescription: "Non-alcoholic sparkling wine, canned cocktails and bubbly drinks for parties and toasts. Ships in the US or pick up in San Diego.",
    intro: "Bubbles, canned cocktails and easy crowd-pleasers, so nobody at the party is stuck holding a water.",
    noun: "party drinks",
    faqs: [],
  },
  "morning-ritual": {
    h1: "Morning Ritual Drinks",
    title: "Morning Drinks: Mushroom, Botanical & Focus Cans",
    metaDescription: "Alcohol-free drinks for a slower morning: mushroom, ginger, citrus and botanical bottles and cans from Monday Morning.",
    intro: "Ginger, citrus, mushrooms and botanicals for a slower start to the day.",
    noun: "morning drinks",
    faqs: [],
  },
};

const norm = (s?: string) => (s || "").toLowerCase();
// "Dr. Lo" and "dr lo" and "Dr.-Lo" are the same brand.
const key = (s?: string) => norm(s).normalize("NFD").replace(/[^a-z0-9]/g, "");

/** The brand's URL piece: "Go Brewing" -> "Go-Brewing". */
export const brandSlug = (vendor: string) => vendor.trim().replace(/\s+/g, "-");
export const brandPath = (vendor: string) => `/collections/brand/${encodeURIComponent(brandSlug(vendor))}`;

/** Products by this brand: match the Shopify vendor first, then fall back to the name. */
export function selectBrandProducts<T extends { name: string; vendor?: string }>(products: T[], brand: string): T[] {
  const byVendor = products.filter((p) => key(p.vendor) === key(brand));
  if (byVendor.length) return byVendor;
  return products.filter((p) => norm(p.name).includes(norm(brand)));
}

/** Products that belong to a vibe collection (keyword and category match). */
export function selectVibeProducts<T extends { name: string; category?: string; description?: string }>(
  products: T[],
  slug: string
): T[] {
  const vibe = vibeCollections[slug];
  if (!vibe || vibe.showAll) return products;
  return products.filter((p) => {
    const name = norm(p.name);
    const category = norm(p.category);
    const desc = norm(p.description);
    const categoryMatch = vibe.categories.some((c) => category.includes(norm(c)) || norm(c).includes(category));
    const keywordMatch = vibe.keywords.some((k) => name.includes(norm(k)) || desc.includes(norm(k)));
    const excluded = vibe.excludeKeywords?.some((k) => name.includes(norm(k))) || false;
    return (categoryMatch || keywordMatch) && !excluded;
  });
}

export const isDrinkListing = (name: string) => !/gift card|membership|subscription/i.test(name);

/** The brands with the most products in this list, biggest first. */
export function topBrands(products: { vendor?: string }[], max = 6): string[] {
  const counts = new Map<string, number>();
  for (const p of products) if (p.vendor && p.vendor !== "Monday Morning") counts.set(p.vendor, (counts.get(p.vendor) || 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, max).map(([v]) => v);
}

const joinList = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Questions and answers for a collection. Brand and price answers come from the live product list. */
export function collectionFaqs(slug: string, products: { vendor?: string; price: number }[]) {
  const seo = collectionSeo[slug];
  if (!seo) return [];
  const faqs = [...seo.faqs];
  const brands = topBrands(products);
  if (brands.length >= 3) {
    faqs.push({ q: `Which brands of ${seo.noun} do you carry?`, a: `Right now the list includes ${joinList(brands)}. It changes as new drinks land.` });
  }
  const prices = products.map((p) => p.price).filter((n) => n > 0);
  if (prices.length >= 5) {
    faqs.push({
      q: `How much do ${seo.noun} cost?`,
      a: `The ${seo.noun} on this page run from $${Math.min(...prices).toFixed(2)} to $${Math.max(...prices).toFixed(2)}.`,
    });
  }
  if (!faqs.some((f) => /tast|try/i.test(f.q))) faqs.push({ q: "Can I try drinks before I buy them?", a: TASTE_ANSWER });
  faqs.push({
    q: "Do you ship non-alcoholic drinks?",
    a: "Yes, we ship across the United States. In San Diego you can also pick up free at our Pacific Beach or Ocean Beach shop.",
  });
  return faqs;
}

/** Head and intro copy for a brand page. */
export function brandSeo(brand: string, count: number) {
  return {
    h1: `${brand} Non-Alcoholic Drinks`,
    title: `${brand} Non-Alcoholic Drinks`,
    metaDescription: `Shop ${count > 1 ? `all ${count} ${brand} drinks` : brand} at Monday Morning, San Diego's non-alcoholic bottle shop. Ships in the US, or pick up in PB or OB.`,
    intro: `Every ${brand} product we carry, online and at our Pacific Beach and Ocean Beach shops in San Diego.`,
  };
}

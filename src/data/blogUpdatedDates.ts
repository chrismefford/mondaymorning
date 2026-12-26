// Optional "updated" date for blog posts that were really rewritten. When a slug is
// listed, the post shows "Updated <date>" instead of its published date, and search
// engines get the same date as dateModified. Leave link fixes and typos out.
export const BLOG_UPDATED_DATES: Record<string, string> = {
  "where-to-get-kava-in-san-diego": "2026-12-26",
  "can-you-drink-non-alcoholic-beer-while-driving-a-state-by-state-legal-guide-2025": "2026-12-26",
};

/** Noon in San Diego, so the day reads the same in every time zone in the US. */
export const blogUpdatedDate = (slug?: string | null): string | null => {
  const day = slug ? BLOG_UPDATED_DATES[slug] : undefined;
  return day ? `${day}T12:00:00-08:00` : null;
};

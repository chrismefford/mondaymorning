// Blog posts that are no longer shown on the site. The rows stay in the database
// (nothing is deleted); the blog index, sitemap, and prerender skip them, and a
// visit to the old URL redirects to `redirectTo`.
//
// The Lab (San Marcos brewery) closed in September 2026, so the two posts that
// were entirely about it are retired. The five posts that only mentioned it
// (4th of July, back to school, San Diego scene, how NA beer is made, craft-beer
// pioneers) were edited in the database on 2026-12-16 to drop The Lab; SQL and a
// backup of the old text are in 01 - Brand & Creative/Marketing & Swag/Claude Drafts.
export const RETIRED_BLOG_POSTS: Record<string, string> = {
  "the-lab-opening-non-alcoholic-contract-brewing-san-marcos": "/locations",
  "non-alcoholic-brewery-taproom-san-marcos": "/locations",
  // 2026-12-20: four legacy imports with template slugs ("blog-post-title-one-...").
  // Google had indexed at least one; each points to the closest live page.
  "blog-post-title-one-cn935-2gb9j": "/about",
  "blog-post-title-one-cn935-fg3l2": "/about",
  "blog-post-title-one-cn935-s3eap": "/dry-january-san-diego",
  "blog-post-title-one-cn935-zbrdw": "/shop",
  // 2026-12-26: three older kava posts folded into the refreshed kava guide (Zane approved).
  "complete-guide-to-finding-kava-near-you-in-2025": "/blog/where-to-get-kava-in-san-diego",
  "kava-haven-nbspthe-exclusive-san-diego-kava-you-can-only-get-at-monday-morning-bottle-shop": "/blog/where-to-get-kava-in-san-diego",
  "kava-haven-the-non-alcoholic-relaxation-drink-now-exclusive-to-monday-morning-bottle-shop-in-san-diego": "/blog/where-to-get-kava-in-san-diego",
};

export const isRetiredBlogPost = (slug?: string | null) =>
  !!slug && Object.prototype.hasOwnProperty.call(RETIRED_BLOG_POSTS, slug);

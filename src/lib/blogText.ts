// Brand-safe cleanup for blog text coming from the CMS. The imported posts carry
// two defects: em dashes (banned brand-wide) and a handful of doubled excerpts
// (the meta description stored twice). We clean these at render so every post is
// compliant without editing the CMS, and so a future paste can never put an em
// dash back on the live site. Em dash = U+2014 (also catches the horizontal-bar
// lookalikes U+2013 en dash used as a separator, and U+2015).

const DASH = /[ \t]*[\u2013\u2014\u2015][ \t]*/g; // en/em/bar dash + surrounding spaces/tabs (never newlines)

// Titles read best as "hook: payoff"; body prose reads best with a comma.
export const cleanTitle = (s: string | null | undefined): string =>
  (s || "")
    .replace(DASH, ": ")
    .replace(/ ,/g, ",")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

// Markdown body: normalize every author byline to Monday Morning (the imported
// posts credit several individuals via a "Written By [Name](/blog?author=id)"
// line), then swap the dash. Never touch newlines or double-spaces (markdown
// uses a trailing double-space as a hard line break).
export const cleanBody = (s: string | null | undefined): string =>
  (s || "")
    .replace(/\[[^\]]*\]\(\/blog\?author=[^)]*\)/g, "Monday Morning")
    .replace(/Written [Bb]y\s+(?:Chris Mefford|Zane Curtis|Guest User)\b/g, "Written by Monday Morning")
    .replace(/Written By Monday Morning/g, "Written by Monday Morning")
    .replace(DASH, ", ")
    .replace(/ ,/g, ",")
    .replace(/,[ \t]*,/g, ", ");

// What a post's body should look like on the page and in the static HTML: the imported
// posts start with a copy of the title, a date, category links, a byline and stray
// "Play / 00:00 / Unmute" lines from the old site. The page already shows its own title
// and date, so drop those, and demote any other H1 so each page has exactly one.
const IMPORT_JUNK = [
  /^Tagged:?$/i,
  /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}$/,
  /^Written by\b.{0,60}$/i,
  /^(Play|00:00|Unmute\w*)$/,
];
// Links the old site had and this one doesn't.
const OLD_LINKS: Record<string, string> = {
  "/collections/non-alcoholic-beer": "/collections/na-beer",
  "/collections/non-alcoholic-wine": "/collections/wine-alternatives",
  "/collections/non-alcoholic-spirits": "/collections/spirit-alternatives",
  "/collections/non-alcoholic-tequila-mezcal": "/collections/spirit-alternatives",
  "/collections/all-monday-morning-beverages": "/collections/all",
  "/collections/monday-morning-memberships": "/events",
  "/community-events": "/events",
};
const fixLinks = (s: string): string =>
  s
    // Tag and category pages never existed here: remove the label lists that linked to them.
    .replace(/\[[^\]]*\]\(\/blog\/(?:tag|category)\/[^)]*\)[ \t]*/g, "")
    .replace(/\]\((\/[a-z-]+(?:\/[a-z-]+)?)(?=[)#?])/g, (m, path) => (OLD_LINKS[path] ? `](${OLD_LINKS[path]}` : m));

export const postBody = (s: string | null | undefined): string =>
  fixLinks(cleanBody(s))
    .replace(/^\s*#\s+[^\n]+\n+/, "")
    .split("\n")
    .filter((line) => !IMPORT_JUNK.some((re) => re.test(line.trim())))
    // A lone "!" before text is what's left of an image that didn't import.
    .map((line) => line.replace(/^!(?!\[)\s*/, "").replace(/^#\s+/, "## "))
    .join("\n")
    .replace(/^\s*\n/, "")
    // The bold subtitle line that used to sit under the title.
    .replace(/^\*\*[^*]+\*\*\n+/, "");

// Excerpt / meta description: strip any legacy import-link artifacts, collapse a
// doubled excerpt down to one copy, then swap dashes for commas.
export const cleanExcerpt = (raw: string | null | undefined): string => {
  if (!raw) return "";
  let s = raw
    .replace(/\[\d*\]\([^)]*\)/g, "")
    .replace(/\[\]\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const probe = s.slice(0, 50);
  const dup = probe.length >= 30 ? s.indexOf(probe, 40) : -1;
  if (dup > 40) s = s.slice(0, dup).replace(/[,;.\s]+$/, "") + ".";
  return s
    .replace(/\s*[\u2013\u2014\u2015]\s*/g, ", ")
    .replace(/ ,/g, ",")
    .replace(/,\s*,/g, ", ")
    .trim();
};

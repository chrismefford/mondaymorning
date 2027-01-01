import { SPECIAL_HOURS, monthHours, type SpecialDay } from "../../supabase/functions/_shared/specialHours";
import { sanDiegoToday } from "./twelveDays";

// Dated holiday hours for the website. The list itself lives in
// supabase/functions/_shared/specialHours.ts so the chat helpers read the same one.
// Dates Google reports that aren't listed there are added automatically.
export type { SpecialDay };
export { SPECIAL_HOURS };

/** Special days from today on. Our own list wins; Google fills in any other date. */
export function upcomingSpecialHours(
  slug: string,
  today: string = sanDiegoToday(),
  fromGoogle: SpecialDay[] = []
): SpecialDay[] {
  const ours = SPECIAL_HOURS[slug] || [];
  // A Google date that only repeats this month's hours isn't a holiday: leave it out.
  const repeatsMonth = (g: SpecialDay) => {
    const m = monthHours(slug, g.date);
    if (!m) return false;
    const open = m.week.find((w) => w.days.includes(fmt(g.date, { weekday: "long" })));
    return g.time === (open ? open.time : "Closed");
  };
  const extra = fromGoogle.filter((g) => !ours.some((d) => d.date === g.date) && !repeatsMonth(g));
  return [...ours, ...extra]
    .filter((d) => d.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

const asDate = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...o }).format(asDate(iso));

export const dayLabel = (iso: string) =>
  `${fmt(iso, { weekday: "short" })}, ${fmt(iso, { month: "short", day: "numeric" })}`;
export const shortDate = (iso: string) => fmt(iso, { month: "short", day: "numeric" });

export interface SpecialLine {
  label: string; // "Today", "Thu, Dec 31" or "Mon, Dec 28 to Wed, Dec 30"
  time: string;
  note?: string;
  closed: boolean;
}

/** Folds back-to-back days with the same hours into one line. Today stays on its own. */
export function specialHoursLines(days: SpecialDay[], today?: string): SpecialLine[] {
  const groups: SpecialDay[][] = [];
  for (const d of days) {
    const last = groups[groups.length - 1];
    const prev = last?.[last.length - 1];
    const nextDay = prev && asDate(d.date).getTime() - asDate(prev.date).getTime() === 86400000;
    if (prev && nextDay && prev.time === d.time && !prev.note && !d.note && prev.date !== today) last.push(d);
    else groups.push([d]);
  }
  return groups.map((g) => ({
    label:
      g[0].date === today
        ? "Today"
        : g.length > 1
          ? `${dayLabel(g[0].date)} to ${dayLabel(g[g.length - 1].date)}`
          : dayLabel(g[0].date),
    time: g[0].time,
    note: g[0].note,
    closed: /closed/i.test(g[0].time),
  }));
}

/** "Sat, Dec 26: 11 AM to 6 PM. Fri, Jan 1: Closed." for FAQs and plain text. */
export const specialHoursText = (days: SpecialDay[]) =>
  specialHoursLines(days).map((l) => `${l.label}: ${l.time.replace(" - ", " to ")}`).join(". ");

const to24 = (t: string) => {
  const m = t.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return null;
  const h = (Number(m[1]) % 12) + (/pm/i.test(m[3]) ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2] || "00"}`;
};

/** Google's format for one-off hours: same field as regular hours, with dates. */
export function specialHoursSchema(days: SpecialDay[]) {
  return days.flatMap((d) => {
    const [open, close] = d.time.split(" - ").map(to24);
    const closed = /closed/i.test(d.time);
    if (!closed && (!open || !close)) return [];
    return [{
      "@type": "OpeningHoursSpecification",
      opens: closed ? "00:00" : open,
      closes: closed ? "00:00" : close,
      validFrom: d.date,
      validThrough: d.date,
    }];
  });
}

// Dated holiday hours: the ONE list the website (src/data/specialHours.ts) and the
// two chat helpers read. They sit on top of the regular weekly hours (which come
// from Google) and never change them. Days drop off once they pass. After an edit,
// publish the site AND redeploy na-expert-chat and wholesale-chat.
// Plain TypeScript only: both Deno and the website build import this file.

export interface SpecialDay {
  date: string; // YYYY-MM-DD, San Diego
  time: string; // "11 AM - 6 PM" or "Closed"
  note?: string;
}

export const SPECIAL_HOURS: Record<string, SpecialDay[]> = {
  "pacific-beach": [
    { date: "2026-12-26", time: "11 AM - 6 PM", note: "closing early" },
    { date: "2026-12-27", time: "11 AM - 6 PM" },
    { date: "2026-12-28", time: "11 AM - 8 PM" },
    { date: "2026-12-29", time: "11 AM - 8 PM" },
    { date: "2026-12-30", time: "11 AM - 8 PM" },
    { date: "2026-12-31", time: "9 AM - 2 PM" },
    { date: "2027-01-01", time: "Closed" },
    { date: "2027-01-02", time: "11 AM - 8 PM" },
    { date: "2027-01-03", time: "11 AM - 6 PM" },
  ],
  "ocean-beach": [
    { date: "2026-12-26", time: "12 PM - 6 PM" },
    { date: "2026-12-27", time: "12 PM - 6 PM" },
    { date: "2026-12-28", time: "12 PM - 6 PM" },
    { date: "2026-12-29", time: "12 PM - 6 PM" },
    { date: "2026-12-30", time: "3 PM - 8 PM" },
    { date: "2026-12-31", time: "9 AM - 2 PM" },
    { date: "2027-01-01", time: "Closed" },
    { date: "2027-01-02", time: "12 PM - 6 PM", note: "1-year party 12 to 3 PM" },
    { date: "2027-01-03", time: "12 PM - 6 PM" },
  ],
};

// One month's hours for a shop, in place of its regular week (and of whatever Google's regular
// week says) until the last day. After that the site goes back to Google's hours by itself.
// OB January 2027 set by Zane Jan 1: Tuesdays added, Wednesday stays 3 to 8 PM. February is NOT decided: ask before adding or assuming it.
export interface MonthHours {
  month: string;
  from: string;
  through: string;
  week: { label: string; days: string[]; time: string; opens: string; closes: string }[]; // open days; the rest are closed
}

export const MONTH_HOURS: Record<string, MonthHours> = {
  "ocean-beach": {
    month: "January",
    from: "2027-01-01",
    through: "2027-01-31",
    week: [
      { label: "Tue", days: ["Tuesday"], time: "12 PM - 6 PM", opens: "12:00", closes: "18:00" },
      { label: "Wed", days: ["Wednesday"], time: "3 PM - 8 PM", opens: "15:00", closes: "20:00" },
      { label: "Thu - Sun", days: ["Thursday", "Friday", "Saturday", "Sunday"], time: "12 PM - 6 PM", opens: "12:00", closes: "18:00" },
    ],
  },
};

/** This month's hours for a shop, or undefined when it keeps its regular week. */
export function monthHours(slug: string, today: string = sanDiegoDate()): MonthHours | undefined {
  const m = MONTH_HOURS[slug];
  return m && today >= m.from && today <= m.through ? m : undefined;
}

const noonUTC = (iso: string) => new Date(`${iso}T12:00:00Z`);

export function sanDiegoDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

const longDay = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(noonUTC(iso));

/** Lines for the chat helpers: today's date, plus any holiday hours still ahead. */
export function hoursNoteForChat(today: string = sanDiegoDate()): string {
  const shops: [string, string][] = [["Pacific Beach", "pacific-beach"], ["Ocean Beach", "ocean-beach"]];
  const lines = shops.flatMap(([name, slug]) => {
    const days = (SPECIAL_HOURS[slug] || []).filter((d) => d.date >= today);
    return days.length
      ? [`- ${name} holiday hours: ${days.map((d) => `${longDay(d.date)}: ${d.time}${d.note ? ` (${d.note})` : ""}`).join("; ")}`]
      : [];
  });
  const monthly = shops.flatMap(([name, slug]) => {
    const m = monthHours(slug, today);
    return m
      ? [`\n- ${m.month.toUpperCase()} HOURS at ${name} replace its regular hours above through ${longDay(m.through)}: ${m.week.map((w) => `${w.days.join(", ")} ${w.time}`).join("; ")}; every other day closed. Don't state hours for after that date; say to check our Google listing.`]
      : [];
  }).join("");
  const head = `- Today in San Diego is ${longDay(today)}.${monthly}`;
  return lines.length
    ? `${head}\n- HOLIDAY HOURS replace the regular hours above on these dates. Always use them for these dates:\n${lines.join("\n")}`
    : head;
}

type GoogleDate = { year?: number; month?: number; day?: number };
type GooglePoint = { hour?: number; minute?: number; date?: GoogleDate };
export interface GoogleCurrentHours {
  specialDays?: { date?: GoogleDate }[];
  periods?: { open?: GooglePoint; close?: GooglePoint }[];
}

const isoOf = (d?: GoogleDate) =>
  d?.year && d.month && d.day
    ? `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`
    : "";

const clock = (p: GooglePoint) => {
  const h = p.hour ?? 0;
  const m = p.minute ? `:${String(p.minute).padStart(2, "0")}` : "";
  return `${h % 12 || 12}${m} ${h < 12 ? "AM" : "PM"}`;
};

/** Google's dated hours for the next 7 days, only the days it marks as special. */
export function googleSpecialDays(current?: GoogleCurrentHours): SpecialDay[] {
  const out: SpecialDay[] = [];
  for (const s of current?.specialDays ?? []) {
    const date = isoOf(s.date);
    if (!date || out.some((d) => d.date === date)) continue;
    const open = (current?.periods ?? []).filter((p) => p.open && isoOf(p.open.date) === date);
    if (open.some((p) => !p.close)) continue; // no closing time given: don't guess
    out.push({ date, time: open.length ? open.map((p) => `${clock(p.open!)} - ${clock(p.close!)}`).join(", ") : "Closed" });
  }
  return out;
}

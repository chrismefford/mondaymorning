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
  const head = `- Today in San Diego is ${longDay(today)}.`;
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

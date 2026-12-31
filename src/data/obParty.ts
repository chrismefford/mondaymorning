// Ocean Beach 1-year party, Sat Jan 2, 2027. ONE source for the /events card, calendar
// entry and Event data, the Ocean Beach shop page line and the announcement bar.
// Everything switches off by itself at 3 PM San Diego time that day.
import { siteToday } from "./twelveDays";

/** Brands pouring free samples. Add or remove a name here, then publish. */
const SAMPLE_BRANDS = ["Myce", "Groovy", "Free Spirit Elixir"];

export const OB_PARTY = {
  title: "OB turns one",
  fullName: "Monday Morning Ocean Beach 1-year party",
  date: "2027-01-02",
  startTime: "12:00",
  endTime: "15:00",
  start: "2027-01-02T12:00:00-08:00",
  end: "2027-01-02T15:00:00-08:00",
  when: "Sat, Jan 2",
  time: "12 to 3 PM",
  address: "4967 Newport Ave, San Diego, CA 92107",
  path: "/events",
  // Approved by Zane Dec 30. Always lowercase with the period, so never put it in an all-caps line (top bar).
  music: "Music by d.gray",
};

/** "A, B and C" */
export const sampleBrands =
  SAMPLE_BRANDS.length > 1
    ? `${SAMPLE_BRANDS.slice(0, -1).join(", ")} and ${SAMPLE_BRANDS[SAMPLE_BRANDS.length - 1]}`
    : SAMPLE_BRANDS.join("");

/** Now, or `?sdnow=2027-01-02T15:01` / `?sdtest=YYYY-MM-DD` to preview a moment (QA). */
export function siteNow(): number {
  if (typeof window !== "undefined") {
    const q = new URLSearchParams(window.location.search);
    const at = q.get("sdnow");
    if (at && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at)) return Date.parse(`${at}:00-08:00`);
    if (q.get("sdtest")) return Date.parse(`${siteToday()}T12:00:00-08:00`);
  }
  return Date.now();
}

/** True until the party ends. */
export const isObPartyOn = () => siteNow() < Date.parse(OB_PARTY.end);

export const obPartySchema = () => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${OB_PARTY.title}: ${OB_PARTY.fullName}`,
  description: `${OB_PARTY.music}. Free samples from ${sampleBrands}. Free to come, no RSVP: just stop by.`,
  startDate: OB_PARTY.start,
  endDate: OB_PARTY.end,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  url: "https://mondaymorning-af.com/events",
  image: "https://mondaymorning-af.com/images/ocean-beach-location.jpg",
  organizer: { "@type": "Organization", name: "Monday Morning", url: "https://mondaymorning-af.com" },
  location: {
    "@type": "Place",
    name: "Monday Morning Ocean Beach",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4967 Newport Ave",
      addressLocality: "San Diego",
      addressRegion: "CA",
      postalCode: "92107",
      addressCountry: "US",
    },
  },
});

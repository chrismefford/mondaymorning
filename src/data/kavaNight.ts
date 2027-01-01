// Kava Tasting Night at Pacific Beach, Thu Jan 14, 2027. ONE source for the /events card, calendar
// entry and Event data, and the Pacific Beach shop page line. OK'd by Zane Jan 1 (via Marketing).
// It all hides itself at 7 PM San Diego time that day.
// Keep out: health, sleep or calm claims, the words "free samples", a price, legal talk.
import { siteNow } from "./obParty";

export const KAVA_NIGHT = {
  title: "Kava Tasting Night",
  date: "2027-01-14",
  startTime: "17:00",
  endTime: "19:00",
  start: "2027-01-14T17:00:00-08:00",
  end: "2027-01-14T19:00:00-08:00",
  when: "Thu, Jan 14",
  time: "5 to 7 PM",
  address: "1854 Garnet Ave, San Diego, CA 92109",
  path: "/events",
  lead: "New to kava?", // links to the guide
  guide: "/blog/where-to-get-kava-in-san-diego",
  text: "Come try it with us. We'll pour you a taste and help you pick your first one.",
};

/** True until the tasting ends. */
export const isKavaNightOn = () => siteNow() < Date.parse(KAVA_NIGHT.end);

/** The Pacific Beach shop page line. */
export const kavaNightLine = `${KAVA_NIGHT.title}: ${KAVA_NIGHT.when}, ${KAVA_NIGHT.time}`;

export const kavaNightSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${KAVA_NIGHT.title} at Monday Morning Pacific Beach`,
  description: `${KAVA_NIGHT.lead} ${KAVA_NIGHT.text}`,
  startDate: KAVA_NIGHT.start,
  endDate: KAVA_NIGHT.end,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  url: "https://mondaymorning-af.com/events",
  organizer: { "@type": "Organization", name: "Monday Morning", url: "https://mondaymorning-af.com" },
  location: {
    "@type": "Place",
    name: "Monday Morning Pacific Beach",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1854 Garnet Ave",
      addressLocality: "San Diego",
      addressRegion: "CA",
      postalCode: "92109",
      addressCountry: "US",
    },
  },
});

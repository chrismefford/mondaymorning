import { siteToday } from "@/data/twelveDays";
import { shortDate, specialHoursLines, upcomingSpecialHours } from "@/data/specialHours";
import { getLocation } from "@/data/locations";
import { useLocationHours } from "@/hooks/useLocationHours";

/** Dated holiday hours for one shop, above its regular hours, plus a "January hours" title in a
 *  month with its own hours. Shows nothing when there is neither. */
const HolidayHours = ({
  slug,
  className = "",
  titleClass = "",
  lineClass = "",
}: {
  slug: string;
  className?: string;
  titleClass?: string;
  lineClass?: string;
}) => {
  const { data } = useLocationHours();
  const today = siteToday();
  const days = upcomingSpecialHours(slug, today, data?.[slug]?.specialDays);
  const label = getLocation(slug)?.hoursLabel;
  if (!days.length) {
    return label ? (
      <div className={className}>
        <p className={titleClass}>{label}</p>
      </div>
    ) : null;
  }
  // Pre-built pages can be read days later, so only a live browser says "Today".
  const liveToday = typeof window === "undefined" ? undefined : today;

  return (
    <div className={className}>
      <p className={titleClass}>Holiday hours through {shortDate(days[days.length - 1].date)}</p>
      {specialHoursLines(days, liveToday).map((l) => (
        <p key={l.label} className={`${lineClass} ${l.closed || l.label === "Today" ? "font-bold" : ""}`}>
          {l.label}: <span className="whitespace-nowrap">{l.time}</span>
          {l.note ? <> <span className="inline-block">({l.note})</span></> : null}
        </p>
      ))}
      <p className={`${titleClass} pt-3`}>{label ?? "Regular hours"}</p>
    </div>
  );
};

export default HolidayHours;

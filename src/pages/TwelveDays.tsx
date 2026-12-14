import { useMemo } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEO from "@/components/SEO";
import {
  SOBER_DAYS,
  SHOP_INFO,
  TWELVE_DAYS,
  dayFor,
  nextDay,
  shopsLabel,
  siteToday,
  twelveDaysPhase,
  twelveDaysSchema,
  type SoberDay,
} from "@/data/twelveDays";

type Status = "today" | "done" | "upcoming";

const DayCard = ({ day, status }: { day: SoberDay; status: Status }) => {
  const isToday = status === "today";
  const done = status === "done";
  return (
    <li
      id={`day-${day.n}`}
      className={`relative rounded-2xl border p-5 md:p-6 flex flex-col gap-3 transition-colors ${
        isToday
          ? "border-gold bg-teal-dark text-cream shadow-lg md:col-span-2 lg:col-span-3"
          : done
            ? "border-[#E7E1D5] bg-card opacity-55"
            : "border-[#E7E1D5] bg-card"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className={`font-sans text-[11px] font-bold uppercase tracking-[0.18em] ${isToday ? "text-gold" : "text-primary"}`}>
          Day {day.n} <span className="mx-1.5">✦</span> {day.label}
        </p>
        {isToday && (
          <span className="rounded-full bg-gold px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-forest">
            Today
          </span>
        )}
        {done && (
          <span className="rounded-full border border-[#E7E1D5] px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Done
          </span>
        )}
      </div>

      <h3 className={`font-serif leading-tight ${isToday ? "text-3xl md:text-4xl" : "text-xl md:text-2xl text-foreground"}`}>
        {day.title}
      </h3>

      <p className={`font-sans text-sm md:text-base ${isToday ? "text-cream/90" : "text-muted-foreground"}`}>
        {day.soon ? <span className="italic">Announced soon.</span> : day.detail}
      </p>

      {day.note && !day.soon && (
        <p className={`font-sans text-xs font-semibold ${isToday ? "text-gold" : "text-foreground"}`}>{day.note}</p>
      )}

      <div className="mt-auto pt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={`inline-flex items-center gap-1.5 font-sans text-xs ${isToday ? "text-cream/80" : "text-muted-foreground"}`}>
          <MapPin className="h-3.5 w-3.5" />
          {shopsLabel(day.shops)}
        </span>
        {day.link && !day.soon && !done && (
          <Link
            to={day.link.href}
            className={`font-sans text-xs font-bold uppercase tracking-wider underline-offset-4 hover:underline ${
              isToday ? "text-gold" : "text-primary"
            }`}
          >
            {day.link.text} &rarr;
          </Link>
        )}
      </div>
    </li>
  );
};

const TwelveDays = () => {
  const today = siteToday();
  const phase = twelveDaysPhase(today);
  const todayDay = dayFor(today);
  const upcoming = nextDay(today);

  const statusOf = (d: SoberDay): Status => (d.date === today ? "today" : d.date < today ? "done" : "upcoming");

  // Today's card first so it's the first thing people see; the rest stay in order.
  const ordered = useMemo(
    () => (todayDay ? [todayDay, ...SOBER_DAYS.filter((d) => d !== todayDay)] : SOBER_DAYS),
    [todayDay],
  );

  let lead: string;
  if (phase === "before") lead = `Starts ${SOBER_DAYS[0].label}. A new non-alcoholic deal every day through ${SOBER_DAYS[11].label}.`;
  else if (phase === "after") lead = "That's a wrap on the 12 Days of Sober. Thanks for drinking differently with us.";
  else if (!todayDay && upcoming) lead = `Merry Christmas! Day ${upcoming.n} is ${upcoming.label}.`;
  else lead = `Day ${todayDay?.n} of 12. A new non-alcoholic deal every day through ${SOBER_DAYS[11].label}.`;

  return (
    <>
      <SEO title={TWELVE_DAYS.title} description={TWELVE_DAYS.description} path={TWELVE_DAYS.path} schema={twelveDaysSchema()} />
      <Header forceSolid />

      <main id="main" className="bg-background pt-28 lg:pt-32">
        <section className="container mx-auto px-4 lg:px-8 pb-8 md:pb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-primary">Dec 15 to 27 ✦ PB + OB</p>
            <h1 className="font-serif text-4xl md:text-6xl text-foreground leading-[1.05]">{TWELVE_DAYS.name}</h1>
            <p className="font-sans text-sm md:text-base text-muted-foreground">{lead}</p>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 pb-12">
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ordered.map((d) => (
              <DayCard key={d.n} day={d} status={statusOf(d)} />
            ))}
          </ol>
        </section>

        <section className="container mx-auto px-4 lg:px-8 pb-20 lg:pb-28">
          <div className="rounded-2xl border border-[#E7E1D5] bg-card p-5 md:p-7 grid gap-5 md:grid-cols-2">
            {(["pb", "ob"] as const).map((s) => (
              <div key={s} className="space-y-1">
                <h2 className="font-serif text-xl text-foreground">Monday Morning {SHOP_INFO[s].name}</h2>
                <p className="font-sans text-sm text-muted-foreground">
                  {SHOP_INFO[s].street}, San Diego, CA {SHOP_INFO[s].zip}
                </p>
                <Link
                  to={SHOP_INFO[s].href}
                  className="font-sans text-xs font-bold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                >
                  Hours and directions &rarr;
                </Link>
              </div>
            ))}
            <p className="md:col-span-2 font-sans text-xs text-muted-foreground">
              Deals are in store, one day only, while supplies last. Holiday hours can differ, so check the shop page
              before you head over.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default TwelveDays;
